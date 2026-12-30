import { icon } from '../components/Icon.js';
import { ease } from './deck.js';

const catacombs = document.querySelector('.catacombs');
const stage = catacombs.querySelector('.crypt');
const passage = stage.querySelector('.passage');
const wisps = stage.querySelector('.wisps').getContext('2d');
const header = stage.querySelector('header');
const tablet = stage.querySelector('.tablet');
const grid = tablet.querySelector('.stones');
const tally = tablet.querySelector('.tally');
const sharing = stage.querySelector('.sharing');
const today = stage.querySelector('.today');
// The library comes before the crypt when Adventure is on. Otherwise the forge does.
const library = document.querySelector('.library');
const before = library ?? document.querySelector('.forge');
const wall = before.querySelector('.stacks, .furnace');
const outgoing = before.querySelectorAll('header, .summon, .selection, .dragon, .warning');

// The centre of the last Play button, which travels into this scene.
function handover() {
  const button = before.querySelector('.play');
  if (library) return [button.offsetLeft, button.offsetTop];
  return [button.offsetParent.offsetLeft + button.offsetLeft + button.offsetWidth / 2, button.offsetTop];
}

// Classic EXAMPLE1098, slots 03131201210302110201210223023002330130130101,
// always using the weapon when legal. No player data or today's cards.
const rooms = [-7, 4, 0, -5, 8, -6, -7, 5, -9, 0, 3, 4, 0, -1, -8];
const marks = {
  safe: '<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="currentColor" fill-rule="evenodd" d="M2 3h3V2h2V1h2v1h2v1h3v6h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3V9H2ZM8 4v8h1v-1h1v-1h1V8h1V5h-2V4Z"/></svg>',
  hurt: icon('weapon'),
  danger: icon('monster'),
};
for (const item of sharing.querySelectorAll('.key span')) {
  item.insertAdjacentHTML('afterbegin', marks[item.className]);
}

let hp = 20;
const stones = rooms.map((delta, index) => {
  hp += delta;
  const type = delta >= 0 ? 'safe' : delta > -8 ? 'hurt' : 'danger';
  const change = delta > 0 ? '+' + delta : String(delta).replace('-', '−');
  const description = delta ? Math.abs(delta) + (delta > 0 ? ' HP gained' : ' HP lost') : 'no HP change';
  const stone = document.createElement('label');
  stone.className = type;
  stone.innerHTML = `<input type="radio" name="sample" value="${index}"
    aria-label="Room ${index + 1}, ${description}, ${hp} HP left" />
    <span>${marks[type]}</span>`;
  stone.querySelector('input').defaultChecked = index === rooms.length - 1;
  grid.append(stone);
  return { stone, type, change, hp };
});

function inspect() {
  const index = Number(grid.querySelector(':checked').value);
  const room = stones[index];
  tally.innerHTML = `Room ${index + 1} <span class="${room.type}">${room.change} HP</span>
    ${icon('heart')} ${room.hp} left`;
}
grid.addEventListener('change', inspect);
window.addEventListener('pageshow', inspect);
inspect();

export function measureCrypt() {
  wisps.canvas.height = stage.offsetHeight > stage.offsetWidth ? 432 : 270;
  wisps.canvas.width = Math.round(wisps.canvas.height * stage.offsetWidth / stage.offsetHeight);
  const [x, y] = handover();
  return {
    threshold: catacombs.offsetTop,
    length: catacombs.querySelector('#crypt').offsetTop,
    x: x - today.offsetLeft,
    y: y - today.offsetTop,
  };
}

// Stretch sparks away from the vanishing point as we pass through the arch.
function flyThrough(progress) {
  const { width, height } = wisps.canvas;
  wisps.clearRect(0, 0, width, height);
  if (!progress || progress === 1) return;
  for (let i = 0; i < 110; i++) {
    const depth = (progress * 1.5 + i * .37) % 1;
    const radius = depth ** 3 * .8;
    const x = Math.cos(i * 2.4) * width;
    const y = Math.sin(i * 2.4) * height;
    wisps.globalAlpha = Math.sin(progress * Math.PI) * depth;
    wisps.fillStyle = progress < (i % 10) * .1 ? '#dfacff' : '#8dfaff';
    for (let j = 0; j < 6; j++) {
      const r = radius * (1 - .023 * j);
      wisps.fillRect(Math.round(width * .5 + x * r), Math.round(height * .46 + y * r), 2, 2);
      wisps.globalAlpha *= .84;
    }
  }
}

export function enterCrypt(scene, progress, travel, leaving) {
  if (scene.previous === progress && scene.leaving === leaving) return;
  scene.leaving = leaving;
  stage.classList.toggle('arrived', progress > .97 && !leaving);
  scene.previous = progress;
  const leave = travel ? ease(progress, 0, .32) : 0;
  wall.style.scale = leave ? 1 + leave * .85 : '';
  for (const part of outgoing) {
    part.style.visibility = leave >= .64 ? 'hidden' : '';
    part.style.filter = leave ? `opacity(${1 - ease(leave, 0, .74)})` : '';
    part.style.scale = leave ? 1 + leave * .32 : '';
  }
  stage.style.visibility = progress ? '' : 'hidden';
  stage.inert = progress <= .22 || leaving;
  if (!progress) return;
  const arrival = ease(progress, .13, .41);
  passage.style.opacity = arrival;
  passage.style.transform = `scale(${.76 + .24 * arrival})`;
  passage.style.maskImage = arrival === 1 ? '' :
    `radial-gradient(ellipse, black ${arrival * 85}%, transparent ${arrival * 85 + 16}%)`;
  flyThrough(ease(progress, 0, .55));

  const heading = ease(progress, .32, .51);
  header.style.opacity = heading;
  header.style.translate = `0 ${(1 - heading) * -22}%`;
  const rise = ease(progress, .39, .59);
  tablet.style.opacity = rise;
  tablet.style.transform = `translateY(${(1 - rise) * 24}%) scale(${.8 + rise * .2})`;
  for (const [i, { stone }] of stones.entries()) {
    const start = .49 + i * .028;
    const p = ease(progress, start, start + .088);
    stone.style.opacity = p;
    stone.style.transform = p === 1 ? '' : `translateY(${(1 - p) * -35}%) scale(${1.5 - p * .5})`;
  }
  tablet.inert = progress < .97;
  tally.style.opacity = ease(progress, .89, .99);
  sharing.style.opacity = ease(progress, .68, .9);
  const shift = 1 - ease(progress, .22, .62);
  today.style.visibility = stage.inert ? 'hidden' : '';
  today.style.transform = `translate(${scene.x * shift}px, ${scene.y * shift}px)`;
}
