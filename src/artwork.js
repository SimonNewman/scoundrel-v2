import { passage } from './effects/parallax.js';
import { $ } from './dom.js';
import { sceneFX } from './effects/atmosphere.js';
import { frames, motion, reduced } from './effects/animations.js';
import bosses from './assets/images/bosses.webp';
import defeat from './assets/images/defeat.webp';
import heroes from './assets/images/heroes.webp';
import icons from './assets/images/icons.webp';
import intro from './assets/images/intro.webp';
import logo from './assets/images/logo.webp';
import tactics from './assets/images/tactics.png';
import magic from './assets/images/magic.png';
import minions from './assets/images/minions.webp';
import potions from './assets/images/potions.webp';
import room1 from './assets/images/room-1.webp';
import room2 from './assets/images/room-2.webp';
import room3 from './assets/images/room-3.webp';
import room4 from './assets/images/room-4.webp';
import room5 from './assets/images/room-5.webp';
import tall1 from './assets/images/room-1-portrait.webp';
import tall2 from './assets/images/room-2-portrait.webp';
import tall3 from './assets/images/room-3-portrait.webp';
import tall4 from './assets/images/room-4-portrait.webp';
import tall5 from './assets/images/room-5-portrait.webp';
import tallVictory from './assets/images/victory-portrait.webp';
import tallDefeat from './assets/images/defeat-portrait.webp';
import tallIntro from './assets/images/intro-portrait.webp';
import victory from './assets/images/victory.webp';
import weapons from './assets/images/weapons.webp';

const portraits = [tall1, tall2, tall3, tall4, tall5, tallVictory, tallDefeat, tallIntro];
const backgrounds = [room1, room2, room3, room4, room5, victory, defeat, intro].map(loadImage);
const sheets = {
  bosses: loadImage(bosses),
  heroes: loadImage(heroes),
  icons: loadImage(icons),
  magic: loadImage(magic),
  tactics: loadImage(tactics),
  minions: loadImage(minions),
  potions: loadImage(potions),
  weapons: loadImage(weapons),
};

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

export async function loadArtwork(onProgress) {
  const images = [...backgrounds, ...Object.values(sheets), loadImage(logo)];
  let ready = 0;
  await Promise.all(images.map(async (image) => {
    await image.decode();
    onProgress(++ready / images.length);
  }));
}

function crop(sheet, x, y, w, h, size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sheets[sheet], x, y, w, h, 0, 0, size, size);
  return canvas;
}

function tile(sheet, k, sz) {
  const n = ['icons', 'heroes', 'magic', 'tactics'].includes(sheet) ? 2
    : sheet === 'weapons' || sheet === 'potions' ? 3 : 4;
  const step = 1254 / n;
  const row = Math.floor(k / n);
  const start =
    sheet === 'potions' ? [0, 389, 782, 1254] : Array.from({ length: n + 1 }, (_, i) => i * step);
  const x = Math.round((k % n) * step),
    y = Math.round(start[row]);
  const w = Math.floor(step) - 7,
    h = Math.round(start[row + 1]) - y - 7;
  const d = sz || (sheet === 'icons' ? 96 : 198);
  return crop(sheet, x + 4, y + 4, w, h, d);
}

const tacticTiles = { carry: 0, distract: 1, banish: 2, scout: 3 };

export function tacticArt(name) {
  const canvas = tile('tactics', tacticTiles[name], 96);
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

const magicTiles = { joker: 0, fireball: 1, restoration: 2, enchantment: 3 };

export function magicArt(name, size = 96) {
  const canvas = tile('magic', magicTiles[name], size);
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

function cardArt(c, sz) {
  if (c.type === 'joker') return magicArt('joker', sz ?? 198);
  return tile(c.sheet, c.tile, sz);
}

// The doorway expands faster than the room beyond it. Keep the camera
// moving forward on both sides of the threshold, independently of the hand.
let travel = [];
function finishTravel() {
  for (const animation of travel) animation.finish();
  travel = [];
}
window.addEventListener('resize', finishTravel);
reduced.addEventListener('change', () => {
  if (reduced.matches) finishTravel();
});

function walkThrough(prior, next) {
  const duration = 900;
  const { shell, animations } = passage(prior, duration);
  const outgoing = shell.animate([
    { scale: 1, opacity: 1, easing: 'cubic-bezier(.54,0,.83,.38)' },
    { scale: 2, opacity: 1, offset: 0.46 },
    { scale: 3.8, opacity: 0, offset: 0.74 },
    { scale: 3.8, opacity: 0 },
  ], { duration, fill: 'forwards' });
  // Blend the two floors at the threshold, then uncover the entire scene.
  const floor = next.querySelector('img').animate({
    maskImage: ['linear-gradient(black 77%, transparent)', 'linear-gradient(black 77%, transparent)'],
    maskSize: ['100% 100%', '100% 130%'],
  }, { duration: duration * 0.23, delay: duration * 0.53, fill: 'backwards' });
  const incoming = next.animate([
    { scale: 0.36, opacity: 0 },
    { scale: 0.36, opacity: 0, clipPath: 'inset(20% 30% round 50% 50% 0 0)', offset: 0.26 },
    { scale: 0.62, opacity: 0.85, clipPath: 'inset(7% 14% round 42% 42% 0 0)', offset: 0.53 },
    { scale: 0.9, opacity: 1, clipPath: 'inset(0% 0% round 9% 9% 0 0)', offset: 0.74, easing: 'ease-out' },
    { scale: 1, opacity: 1, clipPath: 'inset(0% 0% round 0% 0% 0 0)' },
  ], duration);
  travel = [outgoing, incoming, floor, ...animations];
  for (const id of ['ambience', 'air']) {
    travel.push($(id).animate([{ opacity: 0 }, { opacity: 0, offset: 0.79 }, { opacity: 1 }], duration));
  }
  outgoing.finished.then(() => {
    shell.remove();
    outgoing.cancel();
    if (travel[0] === outgoing) travel = [];
  });
}

function backdrop(n, forward = false) {
  finishTravel();
  const image = backgrounds[n].cloneNode();
  image.alt = '';
  if (n === 7) image.className = 'intro';
  const next = document.createElement('picture');
  if (n < 5) next.className = 'dungeon';
  const source = document.createElement('source');
  source.media = '(orientation: portrait)';
  source.srcset = portraits[n];
  next.append(source, image);
  const prior = $('world').lastElementChild;
  $('world').append(next);
  sceneFX(n);
  if (!prior) return;
  if (forward && motion()) walkThrough(prior, next);
  else frames(next, [{ opacity: 0 }, { opacity: 1 }], 450).then(() => prior.remove());
}

export { logo, tile, cardArt, backdrop };
