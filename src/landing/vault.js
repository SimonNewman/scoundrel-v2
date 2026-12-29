import { icon } from '../components/Icon.js';
import { ease } from './deck.js';

const treasury = document.querySelector('.treasury');
const stage = treasury.querySelector('.vault');
const room = stage.querySelector('.strongroom');
const header = stage.querySelector('header');
const exhibit = stage.querySelector('.exhibit');
const prize = stage.querySelector('.prize');
const rays = stage.querySelector('.rays');
const inscription = stage.querySelector('.inscription');
const relics = stage.querySelector('.relics');
const begin = stage.querySelector('.begin');
const crypt = document.querySelector('.crypt');
const tablet = crypt.querySelector('.tablet');
const passage = crypt.querySelector('.passage');
const previous = crypt.querySelector('.today');
const outgoing = crypt.querySelectorAll('header, .sharing');
const heart = document.createElement('div');
heart.className = 'last-heart';
heart.innerHTML = icon('heart');
exhibit.append(heart);

relics.addEventListener('change', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  prize.animate([
    { scale: .5, rotate: '-12deg', opacity: .4 },
    { scale: 1.09, rotate: '3deg', offset: .7 },
    { scale: 1, rotate: '0deg', opacity: 1 },
  ], { duration: 300, easing: 'steps(7)' });
});

export function measureVault() {
  return {
    threshold: treasury.offsetTop,
    length: treasury.querySelector('#vault').offsetTop,
    x: previous.offsetLeft - begin.offsetLeft,
    y: previous.offsetTop - begin.offsetTop,
  };
}

// Use the live heart position, even if the visitor inspected an earlier room.
// The tablet can still be scaled by its own entrance when layout is measured.
function heartOrigin() {
  const bounds = tablet.getBoundingClientRect();
  const source = tablet.querySelector('.heart').getBoundingClientRect();
  const x = (source.x + source.width / 2 - bounds.x) / bounds.width - .5;
  const y = (source.y + source.height / 2 - bounds.y) / bounds.height - .5;
  return {
    x: tablet.offsetLeft + tablet.offsetWidth * x - exhibit.offsetLeft,
    y: tablet.offsetTop + tablet.offsetHeight * y - exhibit.offsetTop,
    scale: source.width / bounds.width * tablet.offsetWidth / exhibit.offsetWidth,
  };
}

export function enterVault(scene, progress, active, travel, departing) {
  if (scene.previous === progress && scene.active === active && scene.departing === departing) return;
  scene.active = active;
  scene.departing = departing;
  scene.previous = progress;
  const leave = travel ? ease(progress, .02, .31) : 0;
  if (travel && progress && progress < .55) scene.origin ??= heartOrigin();
  if (!progress) scene.origin = null;
  for (const part of outgoing) part.style.filter = leave ? `opacity(${1 - ease(leave, 0, .7)})` : '';
  tablet.style.filter = leave ? `brightness(${1 + 2 * Math.sin(leave * Math.PI)}) opacity(${1 - leave})` : '';
  tablet.style.visibility = leave === 1 ? 'hidden' : '';
  passage.style.scale = leave ? 1 + 1.1 * ease(progress, .07, .56) : '';
  stage.style.visibility = progress ? '' : 'hidden';
  stage.inert = !active;
  stage.classList.toggle('resting', progress === 1 && travel && !departing);
  if (!progress) return;

  const arrival = ease(progress, .22, .57);
  room.style.opacity = arrival;
  room.style.transform = `scale(${.78 + .22 * arrival})`;
  room.style.maskImage = arrival === 1 ? '' :
    `radial-gradient(ellipse, black ${arrival * 82}%, transparent ${arrival * 82 + 18}%)`;
  const flight = ease(progress, .025, .51);
  heart.style.opacity = ease(progress, 0, .05) * (1 - ease(progress, .45, .55));
  if (scene.origin) {
    const { x, y, scale } = scene.origin;
    const arc = Math.sin(flight * Math.PI);
    heart.style.transform = `translate(${x * (1 - flight)}px, ${y * (1 - flight) - arc * 48}px)
      scale(${scale + (.52 - scale) * flight + .13 * arc})`;
  }
  const shine = ease(progress, .44, .71);
  prize.style.opacity = ease(progress, .44, .56);
  prize.style.transform = `scale(${.55 + .45 * shine + .22 * Math.sin(shine * Math.PI)})`;
  rays.style.transform = `scale(${shine}) rotate(${shine * 65}deg)`;
  header.style.opacity = ease(progress, .53, .74);
  header.style.translate = `-50% ${(shine - 1) * 33}%`;
  inscription.style.opacity = ease(progress, .59, .78);
  for (const [i, choice] of [...relics.children].entries()) {
    const p = ease(progress, .66 + .046 * i, .795 + .046 * i);
    choice.style.opacity = p;
    choice.style.transform = `translateY(${(1 - p) * 34}%)`;
  }
  relics.inert = progress < .95 || departing;
  const shift = 1 - ease(progress, .24, .65);
  begin.style.visibility = active ? '' : 'hidden';
  begin.style.transform = `translate(${scene.x * shift}px, ${scene.y * shift}px)`;
}

// Coordinates follow the two vault paintings on the game's 12 fps pixel grid.
export function lightVault(ctx, t, tall) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  const flames = tall ? [[17, 194], [198, 194], [60, 205], [155, 205]]
    : [[39, 85], [442, 85], [138, 109], [344, 109]];
  for (const [x, y] of flames) {
    const glow = ctx.createRadialGradient(x, y, 1, x, y, 28);
    glow.addColorStop(0, '#fff68a');
    glow.addColorStop(1, '#ff701000');
    ctx.fillStyle = glow;
    ctx.globalAlpha = .37 + .14 * Math.sin(11 * t + x) + .07 * Math.sin(23 * t + y);
    ctx.fillRect(x - 28, y - 28, 56, 56);
    for (let i = 0; i < 9; i++) {
      const lift = (i * .31 + t * (.5 + i / 22)) % 1;
      ctx.globalAlpha = 1 - lift;
      ctx.fillStyle = i % 2 ? '#ffe76b' : '#ff931f';
      ctx.fillRect(Math.round(x + Math.cos(i + t * 3) * (4 + lift * 6)), Math.round(y - lift * 30), 1, 2);
    }
  }
  const coins = tall ? [[19, 261], [45, 287], [177, 268], [204, 282]]
    : [[48, 191], [93, 236], [414, 188], [387, 228]];
  ctx.fillStyle = '#ffffd6';
  for (const [i, [x, y]] of coins.entries()) {
    const pulse = Math.max(0, Math.cos(t * 2.4 + i * 4)) ** 8;
    const r = Math.round(5 * pulse);
    ctx.globalAlpha = pulse;
    ctx.fillRect(x - r, y, r * 2 + 1, 1);
    ctx.fillRect(x, y - r, 1, r * 2 + 1);
  }
  ctx.restore();
}
