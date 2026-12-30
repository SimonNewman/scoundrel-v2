import 'pixi.js/graphics';
import 'pixi.js/mesh';
import 'pixi.js/particle-container';
import { Color, Container, Graphics, ImageSource, MeshPlane, Particle, ParticleContainer, Texture, WebGLRenderer } from 'pixi.js';
import { $ } from '../dom.js';
import { motion } from './animations.js';
import { perspective, walkPose, WALK_MS } from './parallax.js';

// One opaque canvas holds the room, its sprites and the lighting, so a phone
// composites a single layer. Without WebGL the plain picture in #world shows.
let renderer = null,
  room,
  travel,
  latest = 0,
  arrival = Promise.resolve();
const stage = new Container();
const rooms = stage.addChild(new Container());
const effects = stage.addChild(new Container());
const textures = new Map();

export const live = () => renderer !== null;
// Settles once the most recently requested room is on screen.
export const arrived = () => arrival;

export async function initScenery() {
  const canvas = $('scene');
  const next = new WebGLRenderer();
  try {
    await next.init({
      canvas,
      background: '#070615',
      // The artwork has no more detail than this, and denser screens would redraw it for nothing.
      resolution: Math.min(devicePixelRatio, 2),
      // Leaves out Pixi's own input and accessibility layers. The board stays in HTML.
      skipExtensionImports: true,
    });
  } catch (error) {
    console.warn('Animated scenery needs WebGL.', error);
    return;
  }
  renderer = next;
  canvas.hidden = false;
  document.body.classList.add('scenic');
  // Android can drop the context in the background, even while the scene is still.
  canvas.addEventListener('webglcontextrestored', () => renderer.render(stage));
}

// Canvas-style drawing calls backed by pooled particles, so roomAmbience.js can
// draw on this and on the landing page's 2D canvases.
function brush(texture, blendMode) {
  const pool = [];
  const layer = effects.addChild(new ParticleContainer({
    texture, blendMode, dynamicProperties: { position: true, vertex: true, color: true, rotation: false },
  }));
  const shown = layer.particleChildren;
  return {
    layer,
    canvas: { width: 0, height: 0 },
    fillStyle: '#ffffff',
    globalAlpha: 1,
    clearRect() {
      shown.length = 0;
      layer.update();
    },
    fillRect(x, y, w, h) {
      const dot = (pool[shown.length] ??= new Particle({ texture }));
      dot.x = x;
      dot.y = y;
      dot.scaleX = w / texture.width;
      dot.scaleY = h / texture.height;
      dot.tint = tint(this.fillStyle);
      dot.alpha = this.globalAlpha;
      shown.push(dot);
    },
  };
}

const tints = new Map();
function tint(color) {
  if (!tints.has(color)) tints.set(color, new Color(color).toNumber());
  return tints.get(color);
}

function softDisc() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, '#fff');
  fade.addColorStop(1, 'transparent');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 64, 64);
  return Texture.from(canvas);
}

export const sprites = brush(Texture.WHITE, 'normal');
export const glows = brush(softDisc(), 'screen');
export const sparks = brush(Texture.WHITE, 'screen');

export function sizeScenery(region, unit) {
  if (!live()) return;
  renderer.resize(innerWidth, innerHeight);
  const { width, height } = sprites.canvas;
  sprites.layer.position.set(region.left, region.top);
  sprites.layer.scale.set(region.width / width, region.height / height);
  glows.layer.scale.set(unit);
  sparks.layer.scale.set(unit);
}

// Decoding from a blob keeps the work off the main thread.
export function loadRoom(src) {
  if (!textures.has(src)) textures.set(src, fetch(src)
    .then((response) => response.blob())
    .then(createImageBitmap)
    .then((resource) => new Texture({ source: new ImageSource({ resource, scaleMode: 'nearest' }) })));
  return textures.get(src);
}

const ACROSS = 25;
const DOWN = 41;
function hang(texture, region, tall) {
  const box = new Container();
  const originY = tall ? 0.52 : 0.6;
  const picture = box.addChild(new MeshPlane({ texture, verticesX: ACROSS, verticesY: DOWN }));
  const door = new Graphics();
  picture.autoResize = false;
  box.position.set(region.left + region.width / 2, region.top + region.height * originY);
  box.scale.set(region.width, region.height);
  const buffer = picture.geometry.getBuffer('aPosition');

  return {
    box,
    size(scale) {
      box.scale.set(region.width * scale, region.height * scale);
    },
    lean(progress) {
      for (let i = 0; i < ACROSS * DOWN; i++) {
        const x = (i % ACROSS) / (ACROSS - 1);
        const y = Math.floor(i / ACROSS) / (DOWN - 1);
        const depth = perspective(x, y, tall, progress);
        buffer.data[2 * i] = (x - 0.5) / depth;
        buffer.data[2 * i + 1] = (y - originY) / depth;
      }
      buffer.update();
    },
    // Show only an arched doorway. No arch shows the whole picture.
    frame({ top, side, round } = {}) {
      if (!side) {
        picture.mask = null;
        door.removeFromParent();
        return;
      }
      const radius = round * Math.min(1, (1 - 2 * side) / (2 * round));
      const points = [1 - side - 0.5, 1 - originY, side - 0.5, 1 - originY];
      for (const [centre, start] of [[side + radius, Math.PI], [1 - side - radius, Math.PI * 1.5]])
        for (let i = 0; i <= 12; i++) {
          const angle = start + (i / 12) * Math.PI / 2;
          points.push(centre + radius * Math.cos(angle) - 0.5, top + radius * (1 + Math.sin(angle)) - originY);
        }
      door.clear().poly(points).fill('#fff');
      if (!door.parent) {
        box.addChild(door);
        picture.mask = door;
      }
    },
    remove() {
      this.frame();
      door.destroy();
      box.destroy({ children: true });
    },
  };
}

function finishTravel() {
  if (!travel) return;
  travel.from.remove();
  room.size(1);
  room.frame();
  room.box.alpha = effects.alpha = 1;
  travel = null;
}

// Travel is 'walk', 'fade' or nothing, which swaps the picture at once.
export function showRoom(src, region, how) {
  arrival = hangRoom(src, region, how, ++latest);
}

async function hangRoom(src, region, how, ticket) {
  const texture = await loadRoom(src);
  // A newer room or a rotation overtook this one while it was decoding.
  if (ticket !== latest) return;
  finishTravel();
  const from = room;
  room = hang(texture, region, region.height > region.width);
  room.lean(0);
  rooms.addChild(room.box);
  if (from && how && motion()) {
    travel = { from, how, start: performance.now(), length: how === 'walk' ? WALK_MS : 450 };
    step(0);
  } else from?.remove();
  renderer.render(stage);
}

function step(progress) {
  if (travel.how === 'fade') {
    room.box.alpha = progress;
    return;
  }
  const { leaving, entering, effects: light } = walkPose(progress);
  travel.from.size(leaving.scale);
  travel.from.lean(leaving.lean);
  travel.from.box.alpha = leaving.alpha;
  room.size(entering.scale);
  room.frame(entering);
  room.box.alpha = entering.alpha;
  effects.alpha = light;
}

export function drawScenery(now) {
  if (travel) {
    const progress = Math.max(0, (now - travel.start) / travel.length);
    if (progress < 1) step(progress);
    else finishTravel();
  }
  renderer.render(stage);
}

// Reduced motion keeps the room and drops everything that moves.
export function stillScenery() {
  if (!live()) return;
  finishTravel();
  for (const { clearRect } of [sprites, glows, sparks]) clearRect();
  renderer.render(stage);
}
