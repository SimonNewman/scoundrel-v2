import { $ } from './dom.js';
import { sceneFX } from './effects/atmosphere.js';
import { frames } from './effects/animations.js';
import { live, loadRoom } from './effects/scenery.js';
import defeat from './assets/images/defeat.webp';
import intro from './assets/images/intro.webp';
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

const portraits = [tall1, tall2, tall3, tall4, tall5, tallVictory, tallDefeat, tallIntro];
const backgrounds = [room1, room2, room3, room4, room5, victory, defeat, intro].map(loadImage);
const sources = import.meta.glob('./assets/images/art/*/*.webp', { eager: true, import: 'default' });
const artwork = new Map();

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

export async function loadArtwork(onProgress) {
  const portrait = matchMedia('(orientation: portrait)').matches;
  const jobs = [
    ...backgrounds.map((image, n) => (live() ? loadRoom(portrait ? portraits[n] : image.src) : image.decode())),
    // Browsers drop decoded images they are not showing. A bitmap stays decoded for the next deal.
    ...Object.entries(sources).map(async ([path, src]) => {
      const key = path.slice('./assets/images/art/'.length, -'.webp'.length);
      const image = loadImage(src);
      await image.decode();
      artwork.set(key, await createImageBitmap(image));
    }),
    $('logo').decode(),
  ];
  let ready = 0;
  await Promise.all(jobs.map(async (job) => {
    await job;
    onProgress(++ready / jobs.length);
  }));
}

function drawArt(key, size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(artwork.get(key), 0, 0, size, size);
  return canvas;
}

export function iconArt(name) {
  return drawArt('icons/' + name, 96);
}

function abilityArt(key) {
  const canvas = drawArt(key, 96);
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

export const tacticArt = (name) => abilityArt('tactics/' + name);
export const magicArt = (name) => abilityArt('magic/' + name);

function cardArt(card, size = 198) {
  return drawArt(card.art, size);
}

function backdrop(n, forward = false) {
  // Lift the board shadow as the camera starts moving. The next deal brings it back.
  $('veil').classList.remove('dealt');
  const image = backgrounds[n].cloneNode();
  image.alt = '';
  if (n === 7) image.className = 'intro';
  const next = document.createElement('picture');
  const source = document.createElement('source');
  source.media = '(orientation: portrait)';
  source.srcset = portraits[n];
  next.append(source, image);
  const prior = $('world').lastElementChild;
  $('world').append(next);
  sceneFX(n, [image.src, portraits[n]], forward ? 'walk' : 'fade');
  if (!prior) return;
  if (live()) prior.remove();
  else frames(next, [{ opacity: 0 }, { opacity: 1 }], 450).then(() => prior.remove());
}

export { cardArt, backdrop };
