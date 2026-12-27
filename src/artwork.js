import { $ } from './dom.js';
import { sceneFX } from './effects/atmosphere.js';
import { frames } from './effects/animations.js';
import { shapes } from './components/Icon.js';
import bosses from './assets/images/bosses.webp';
import defeat from './assets/images/defeat.webp';
import heroes from './assets/images/heroes.webp';
import icons from './assets/images/icons.webp';
import intro from './assets/images/intro.webp';
import logo from './assets/images/logo.webp';
import magic from './assets/images/magic.png';
import minions from './assets/images/minions.webp';
import potions from './assets/images/potions.webp';
import room1 from './assets/images/room-1.webp';
import room2 from './assets/images/room-2.webp';
import room3 from './assets/images/room-3.webp';
import room4 from './assets/images/room-4.webp';
import room5 from './assets/images/room-5.webp';
import victory from './assets/images/victory.webp';
import weapons from './assets/images/weapons.webp';

const backgrounds = [room1, room2, room3, room4, room5, victory, defeat, intro].map(loadImage);
const sheets = {
  bosses: loadImage(bosses),
  heroes: loadImage(heroes),
  icons: loadImage(icons),
  magic: loadImage(magic),
  minions: loadImage(minions),
  potions: loadImage(potions),
  weapons: loadImage(weapons),
};

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

export async function loadArtwork() {
  const images = [...backgrounds, ...Object.values(sheets), loadImage(logo)];
  await Promise.all(images.map((image) => image.decode()));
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
  const n = ['icons', 'heroes', 'magic'].includes(sheet) ? 2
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

const magicTiles = { joker: 0, fireball: 1, restoration: 2, enchantment: 3 };

export function magicArt(name, size = 96) {
  const canvas = tile('magic', magicTiles[name], size);
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

// Merchants still use the crown emblem.
function emblem(symbol, size = 198) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#1c1033';
  ctx.fillRect(0, 0, size, size);
  ctx.scale(size / 28, size / 28);
  ctx.translate(6, 6);
  ctx.fillStyle = '#ffda89';
  ctx.fill(new Path2D(shapes[symbol]), 'evenodd');
  return canvas;
}

function cardArt(c, sz) {
  if (c.type === 'joker') return magicArt('joker', sz ?? 198);
  return c.symbol ? emblem(c.symbol, sz) : tile(c.sheet, c.tile, sz);
}

function backdrop(n) {
  const next = backgrounds[n].cloneNode();
  next.alt = '';
  if (n === 7) next.className = 'intro';
  const prior = $('world').lastElementChild;
  $('world').append(next);
  sceneFX(n);
  if (prior) frames(next, [{ opacity: 0 }, { opacity: 1 }], 450).then(() => prior.remove());
}

export { logo, tile, cardArt, backdrop };
