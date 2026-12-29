import { ease } from './deck.js';

const escape = document.querySelector('.escape');
const stage = escape.querySelector('.sunrise');
const gateway = stage.querySelector('.gateway');
const doors = stage.querySelector('.doors');
const [left, right] = doors.children;
const horizon = stage.querySelector('.horizon');
const light = stage.querySelector('.sunlight');
const question = stage.querySelector('h2');
const finale = stage.querySelector('.finale');
const vault = document.querySelector('.vault');
const room = vault.querySelector('.strongroom');
const begin = vault.querySelector('.begin');
const exhibit = vault.querySelector('.exhibit');
const outgoing = vault.querySelectorAll('header, .inscription, .relics');

// Door bounds in the two paintings, independent of the viewport's crop.
export function measureSunrise() {
  const tall = matchMedia('(max-aspect-ratio: 9/10)').matches;
  const [x, y, w, h] = tall ? [.5, .465, .201, .12] : [.503, .388, .193, .343];
  const width = room.offsetWidth;
  const height = room.offsetHeight;
  const doorWidth = width * w;
  const doorHeight = height * h;
  const dx = room.offsetLeft + (x - .5) * width - stage.offsetWidth / 2;
  const dy = room.offsetTop + (y - .5) * height - stage.offsetHeight / 2;
  // Move far enough through the arch for even its rounded corners to clear.
  return {
    footerHeight: document.querySelector('footer').offsetHeight,
    threshold: escape.offsetTop,
    length: escape.querySelector('#sunrise').offsetTop,
    width, height, doorWidth, doorHeight, dx, dy, x, y,
    fill: Math.min(stage.offsetWidth / doorWidth, stage.offsetHeight / doorHeight),
    zoom: 1.4 * Math.max(stage.offsetWidth / doorWidth, stage.offsetHeight / doorHeight),
    buttonX: begin.offsetLeft - finale.offsetLeft,
    buttonY: begin.offsetTop - finale.offsetTop,
  };
}

function openDoors(scene, progress) {
  const { x, y, width, height, dx, dy, doorWidth, doorHeight } = scene;
  const approach = ease(progress, .07, .53);
  const enter = ease(progress, .37, .84);
  const zoom = (1 + .85 * approach) * (scene.zoom / 1.85) ** enter;
  const swing = ease(progress, .27, .61);
  room.style.setProperty('--shade', 1 - ease(progress, 0, .29));
  room.style.transformOrigin = `${x * 100}% ${y * 100}%`;
  room.style.translate = `calc(-50% - ${dx * approach}px) calc(-50% - ${dy * approach}px)`;
  room.style.scale = zoom;

  // Keep the arch registered with the vault while the scenery beyond it
  // moves much more slowly. The two handles stay on their original panels.
  gateway.style.width = doorWidth * zoom + 'px';
  gateway.style.height = doorHeight * zoom + 'px';
  gateway.style.left = `calc(50% + ${dx * (1 - approach)}px)`;
  gateway.style.top = `calc(50% + ${dy * (1 - approach)}px)`;
  gateway.style.borderRadius = '50% 50% 0 0 / 44% 44% 0 0';
  gateway.style.opacity = ease(progress, .14, .26);
  doors.style.display = swing === 1 ? '' : 'block';
  if (swing < 1) {
    doors.style.perspective = doorWidth * zoom * 1.25 + 'px';
    for (const panel of [left, right]) {
      const offset = panel === left ? doorWidth / 2 : 0;
      panel.style.backgroundSize = `${width * zoom}px ${height * zoom}px`;
      panel.style.backgroundPosition = `${(offset - x * width) * zoom}px ${(doorHeight / 2 - y * height) * zoom}px`;
      panel.style.transform = `rotateY(${(panel === left ? 1 : -1) * 91 * swing}deg)`;
    }
  }
  light.style.opacity = 1 - ease(progress, .32, .72);
  horizon.style.opacity = ease(progress, .28, .59);
  // Keep the painting across the whole opening as its first edge clears the screen.
  const cover = Math.min(1, zoom / scene.fill);
  horizon.style.transform = `scale(${Math.max(cover, .72 + .28 * enter)})`;
}

export function enterSunrise(scene, progress, active, travel, footerReveal) {
  // Keep the whole question above the valley while the footer scrolls in.
  if (scene.footerReveal !== footerReveal) {
    scene.footerReveal = footerReveal;
    question.style.setProperty('--lift', footerReveal * scene.footerHeight + 'px');
    question.style.setProperty('--compact', footerReveal);
  }
  if (scene.previous === progress) return;
  scene.previous = progress;
  stage.inert = !active;
  stage.style.visibility = progress ? '' : 'hidden';
  stage.classList.toggle('arrived', progress === 1 && travel);
  const leave = travel ? ease(progress, .01, .21) : 0;
  for (const part of outgoing) part.style.filter = leave ? `opacity(${1 - leave})` : '';
  exhibit.style.scale = 1 - leave * .8;
  exhibit.style.opacity = 1 - leave;

  if (travel && progress > 0 && progress < .84) {
    openDoors(scene, progress);
  } else {
    room.style.removeProperty('--shade');
    room.style.transformOrigin = room.style.translate = room.style.scale = '';
    gateway.removeAttribute('style');
    doors.style.display = '';
    light.style.opacity = horizon.style.opacity = horizon.style.transform = '';
  }
  if (!progress) return;
  const reveal = ease(progress, .77, .97);
  question.style.opacity = reveal;
  question.style.transform = `translateY(${-16 * (1 - reveal)}%)`;
  const shift = 1 - ease(progress, .23, .73);
  finale.style.visibility = active ? '' : 'hidden';
  finale.style.transform = `translate(${scene.buttonX * shift}px, ${scene.buttonY * shift}px)`;
}
