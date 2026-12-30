import { $ } from '../dom.js';
import { drawRoom } from './roomAmbience.js';
import { motion, reduced } from './animations.js';
import { drawScenery, glows, live, showRoom, sizeScenery, sparks as a, sprites, stillScenery } from './scenery.js';

const fx = $('fx'),
  f = fx.getContext('2d');
const touchIdleMs = 60_000;
const touch = matchMedia('(pointer: coarse)');
let frame = null,
  idleAt,
  region,
  lights = [],
  lastTick = 0,
  particles = [],
  cuts = [],
  sky,
  sources;
// Normalised flame centres on the tall room artwork.
const portraitFires = [
  [[0.096, 0.371], [0.908, 0.371]],
  [[0.095, 0.371], [0.905, 0.371]],
  [[0.089, 0.369], [0.911, 0.369]],
  [[0.084, 0.369], [0.917, 0.369]],
  [[0.086, 0.369], [0.917, 0.369]],
  [],
  [],
  [[0.073, 0.272], [0.934, 0.272]],
];
const fireLocations = [
  [
    [0.094, 0.355],
    [0.906, 0.355],
  ],
  [
    [0.093, 0.355],
    [0.907, 0.355],
  ],
  [
    [0.101, 0.354],
    [0.899, 0.354],
  ],
  [
    [0.098, 0.353],
    [0.902, 0.353],
  ],
  [
    [0.083, 0.324],
    [0.92, 0.324],
  ],
  [],
  [],
  [
    [0.078, 0.375],
    [0.957, 0.38],
  ],
];
function sizeCanvases(travel) {
  const u = Math.max(1, Math.min(innerWidth / 630, innerHeight / 350));
  fx.width = Math.round(innerWidth / u);
  fx.height = Math.round(innerHeight / u);
  if (sky == null) return;
  const world = $('world');
  region = (world.lastElementChild?.querySelector('img') ?? world).getBoundingClientRect();
  const tall = region.height > region.width;
  lights = tall ? portraitFires[sky] : fireLocations[sky];
  sprites.canvas.width = tall ? 216 : 480;
  sprites.canvas.height = tall ? 432 : 270;
  // An Android WebView can start before it has a size. A resize follows.
  sizeScenery(region, innerWidth / fx.width || 1);
  if (live()) showRoom(sources[tall ? 1 : 0], region, travel);
  wake();
}
window.addEventListener('resize', () => sizeCanvases());
// Sources are the landscape and portrait versions of the same room.
function sceneFX(n, artwork, travel) {
  sky = n;
  sources = artwork;
  sizeCanvases(travel);
}

function glow(ctx, x, y, r, color, amount) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  ctx.globalAlpha = amount;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function shine(x, y, r, color, amount) {
  glows.globalAlpha = amount;
  glows.fillStyle = color;
  glows.fillRect(x - r, y - r, r * 2, r * 2);
}
const motes = Array.from({ length: 96 }, () => Array.from({ length: 5 }, Math.random));
function atmosphere(t) {
  const w = fx.width,
    h = fx.height;
  drawRoom(sprites, sky, t);
  glows.clearRect();
  a.clearRect();
  const size = Math.min(h, w);
  lights.forEach(([px, py], j) => {
    const x = ((region.left + px * region.width) * w) / innerWidth;
    const y = ((region.top + py * region.height) * h) / innerHeight;
    const u = t + 3 * j;
    const burn = 0.35 + 0.1 * Math.sin(14 * u) + 0.1 * Math.sin(26 * u) + Math.random() * 0.12;
    shine(x, y, size * 0.16, '#ff600c', burn);
    shine(x, y, size * 0.055, '#ffc147', burn);
    for (let i = 0; i < 20; i++) {
      const life = (u * (0.6 + (i % 5) * 0.1) + i * 0.394) % 1;
      const drift = (Math.sin(i * 54) + Math.cos(i * 31 + u * 3)) * (1 + life * 10);
      a.globalAlpha = (1 - life) * (0.7 + Math.sin(i * 4 + u) * 0.3);
      a.fillStyle = i % 2 ? '#ffa528' : '#ff721b';
      a.fillRect(Math.floor(x + drift), Math.floor(y - life * size * 0.21), 1, 2);
    }
    for (let i = 0; i < 6; i++) {
      const p = (u * (1.7 + i * 0.074) + i * 0.62) % 1;
      const px = Math.round(x + Math.sin(i * 42 + u * 4) * 5 * (1 - p) + Math.sin(p * 5 + i) * 3);
      const py = Math.round(y + 7 - p * (18 + 6 * Math.cos(i * 3)));
      a.globalAlpha = (1 - p) * 0.9;
      a.fillStyle = '#ffbd26';
      a.fillRect(px - 1, py, 4, 4);
      a.fillRect(px, py - 4, 2, 4);
      a.fillStyle = '#ffe582';
      a.fillRect(px, py, 2, 5);
    }
  });
  const shade = [
    '#aae0ff',
    '#70ff97',
    '#d5a3ff',
    '#ff792e',
    '#6efff7',
    '#ffdf64',
    '#ff6338',
    '#ffd297',
  ][sky];
  motes.forEach(([px, py, speed, phase, wave], i) => {
    const life = (py + t * (0.01 + 0.058 * speed)) % 1;
    const x = ~~(w * px + Math.sin(t * (0.35 + speed) + phase * 40) * wave * 11);
    const y = ~~((1 - life) * h);
    const sz = wave > 0.89 ? 2 : 1;
    const blink = 0.6 + 0.4 * Math.cos(phase * 7 + t * (2 + speed));
    a.globalAlpha = Math.sin(life * Math.PI) * blink * 0.85;
    a.fillStyle = shade;
    a.fillRect(x, y, sz, sz);
    if (sky === 5 && wave > 0.7) {
      a.fillRect(x - 1, y + 1, 4, 1);
      a.fillRect(x, y - 1, 1, 5);
    }
  });
  if (sky === 7) {
    const tall = region.height > region.width;
    const moonX = ((region.left + region.width * (tall ? 0.32 : 0.255)) * w) / innerWidth;
    const moonY = ((region.top + region.height * (tall ? 0.134 : 0.159)) * h) / innerHeight;
    shine(moonX, moonY, size * 0.11, '#92cdff', 0.16 + 0.08 * Math.sin(t * 1.6));
    for (let i = 0; i < 21; i++) {
      const m = motes[i];
      a.globalAlpha = Math.max(0, Math.sin(t * 1.8 + i * 2.5)) * 0.8;
      const x = ~~(w * (0.24 + m[0] * 0.48)),
        y = ~~(h * m[2] * 0.21);
      a.fillStyle = '#d0eeff';
      a.fillRect(x - 1, y, 3, 1);
      a.fillRect(x, y - 1, 1, 3);
    }
  }
}

function burst(box, kind) {
  if (!motion() || document.hidden) return;
  wake();
  const x = ((box.x + box.width / 2) * fx.width) / innerWidth,
    y = ((box.y + box.height * 0.43) * fx.height) / innerHeight;
  const colors = {
    monster: ['#ff3626', '#ffb44b', '#fff0c1', '#c11e37'],
    potion: ['#27ed89', '#77ffbd', '#b8ff5b', '#fcffc1'],
    weapon: ['#54bdff', '#fbfbea', '#5684ff', '#ffde81'],
    joker: ['#ea86ff', '#f7dfff', '#b36bff'],
    waste: ['#a9b6c8', '#d1c6b6'],
  }[kind];
  if (kind === 'monster') cuts.push({ x, y, age: 0 });
  for (let i = 0; i < 68; i++) {
    const angle = Math.random() * Math.PI * 2,
      power = 32 + Math.random() * 132;
    const potion = kind === 'potion';
    particles.push({
      x: x + (Math.random() - 0.5) * (potion ? 74 : 35),
      y: y + (Math.random() - 0.5) * 60,
      dx: Math.cos(angle) * power * (potion ? 0.28 : 1),
      dy: potion ? -power : Math.sin(angle) * power - 20,
      g: potion ? -70 : 260,
      color: colors[i % colors.length],
      age: 0,
      life: 0.24 + Math.random() * 0.56,
      sz: Math.ceil(Math.random() * 3),
      plus: potion && i % 5 === 0,
    });
  }
}

function shatter(canvas) {
  if (!motion() || document.hidden) return;
  const r = canvas.getBoundingClientRect(),
    scale = fx.width / innerWidth;
  const step = canvas.width / 18,
    len = (r.width * scale) / 18;
  for (let i = 0; i < 18; i++)
    for (let j = 0; j < 18; j++) {
      if (Math.random() > 0.48) continue;
      const right = i + j > 17 ? 1 : -1;
      const x = Math.round(r.x * scale + i * len),
        y = Math.round(r.y * scale + j * len);
      particles.push({
        x,
        y,
        dx: right * (16 + Math.random() * 55),
        dy: (j - 14) * 6 - Math.random() * 40,
        g: 490,
        age: -Math.random() * 0.1,
        life: 0.3 + Math.random() * 0.34,
        sz: Math.ceil(len),
        source: canvas,
        sx: step * i,
        sy: step * j,
        step,
      });
    }
}
function stop() {
  cancelAnimationFrame(frame);
  frame = null;
  document.body.classList.add('still');
}

function wake() {
  if (sky == null || document.hidden || !motion()) return;
  idleAt = performance.now() + touchIdleMs;
  if (frame !== null) return;
  document.body.classList.remove('still');
  lastTick = 0;
  frame = requestAnimationFrame(tick);
}

function syncEffects() {
  if (document.hidden || !motion()) {
    stop();
    if (!motion()) {
      stillScenery();
    }
    fx.hidden = true;
    particles = [];
    cuts = [];
  } else wake();
}
document.addEventListener('visibilitychange', syncEffects);
reduced.addEventListener('change', syncEffects);
document.addEventListener('pointerdown', wake);
document.addEventListener('keydown', wake);

function tick(time) {
  // Leave the last lighting frame in place while the player considers a move.
  if (touch.matches && time >= idleAt && !particles.length && !cuts.length) return stop();
  frame = requestAnimationFrame(tick);
  // Draws every frame at 60 or 90 Hz and every other frame at 120 Hz.
  if (time - lastTick < 10) return;
  const dt = Math.min(0.06, (time - lastTick) / 1000);
  lastTick = time;
  if (live()) {
    atmosphere(time / 1000);
    drawScenery(time);
  }
  // An empty full-screen layer still costs a phone time to composite.
  fx.hidden = !particles.length && !cuts.length;
  if (fx.hidden) return;
  f.clearRect(0, 0, fx.width, fx.height);
  f.imageSmoothingEnabled = false;
  particles = particles.filter((p) => {
    p.age += dt;
    if (p.age < 0) return true;
    p.x += p.dx * dt;
    p.y += p.dy * dt;
    p.dy += p.g * dt;
    if (p.age >= p.life) return false;
    f.globalAlpha = Math.min(1, (1 - p.age / p.life) * 2);
    const x = Math.round(p.x),
      y = Math.round(p.y);
    if (p.source) {
      const size = Math.ceil(p.sz * (1 - p.age / p.life));
      f.drawImage(p.source, p.sx, p.sy, p.step, p.step, x, y, size, size);
    } else {
      f.fillStyle = p.color;
      if (p.plus) {
        f.fillRect(x - 2, y, 6, 2);
        f.fillRect(x, y - 2, 2, 6);
      } else f.fillRect(x, y, p.sz, p.sz);
    }
    return true;
  });
  cuts = cuts.filter((p) => {
    p.age += dt;
    if (p.age > 0.25) return false;
    glow(f, p.x, p.y, 75, '#ff4e32', 1 - p.age * 4);
    for (let i = -64; i < 64; i += 2) {
      const k = Math.floor((1 - Math.abs(i) / 64) * 8 * (1 - p.age * 4));
      f.fillStyle = '#ffdfa1';
      f.fillRect(Math.floor(p.x) + i, Math.floor(p.y) - i - k, 2, k * 2);
      f.fillStyle = 'white';
      f.fillRect(Math.floor(p.x) + i, Math.floor(p.y) - i - (k >> 1), 2, k);
    }
    return true;
  });
  f.globalAlpha = 1;
}

export { sceneFX, burst, shatter };
