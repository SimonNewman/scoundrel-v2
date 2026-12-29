import { icon } from '../components/Icon.js';
import { ease } from './deck.js';

const temple = document.querySelector('.temple');
const slot = temple.querySelector('.choices button:last-child');
const trial = temple.querySelector('.play');
const smithy = document.querySelector('.smithy');
const stage = smithy.querySelector('.forge');
const furnace = stage.querySelector('.furnace');
const dragon = stage.querySelector('.dragon');
const frame = stage.querySelector('.breakout');
const pieces = [...frame.children];
const challenge = stage.querySelector('.challenge');
const warning = challenge.querySelector('.warning');
const play = challenge.querySelector('.play');
const fire = dragon.querySelector('canvas').getContext('2d');
warning.querySelector('.crest').innerHTML = icon('monster');
const hearts = warning.querySelector('.hearts');
hearts.innerHTML = icon('heart').repeat(20);

// Match the eye in the 504 × 722 card to the full illustration. Read the
// untransformed slots so rotation halfway through a reveal stays reversible.
export function measureForge() {
  const draw = slot.querySelector('.draw');
  const x = stage.offsetWidth / 2;
  const y = stage.offsetHeight * .30;
  breatheFire(0);
  return {
    threshold: smithy.offsetTop,
    length: smithy.querySelector('#forge').offsetTop,
    x, y,
    cardX: slot.offsetLeft + draw.offsetWidth * .507,
    cardY: slot.offsetTop + draw.offsetHeight * .301,
    cardScale: frame.offsetWidth ? draw.offsetWidth / frame.offsetWidth : 1,
    originX: frame.offsetWidth * .507,
    originY: frame.offsetHeight * .301,
    dragonX: dragon.offsetLeft + dragon.offsetWidth * .308,
    dragonY: dragon.offsetTop + dragon.offsetHeight * .43,
    dragonScale: frame.offsetWidth * 2.42 / dragon.offsetWidth,
    buttonX: trial.offsetLeft - (challenge.offsetLeft + play.offsetLeft + play.offsetWidth / 2),
    buttonY: trial.offsetTop - play.offsetTop,
  };
}

const scatter = [[-72, -69, -32], [92, -28, 38], [31, 68, -21], [-104, 35, 51]];

export function enterForge(scene, progress, travel, leaving) {
  if (scene.previous === progress && scene.leaving === leaving) return;
  scene.previous = progress;
  scene.leaving = leaving;
  // Allow a little overscroll while playing the temple on a touchscreen.
  const rising = travel && progress > .045;
  temple.inert = rising;
  temple.classList.toggle('rising', rising);
  stage.inert = (travel && !rising) || leaving;
  stage.classList.toggle('arrived', progress > .94 && !leaving);
  stage.style.visibility = travel && !rising ? 'hidden' : '';
  if (travel && !rising) return;

  const lift = ease(progress, .045, .28);
  const split = ease(progress, .34, .61);
  const emerge = ease(progress, .35, .8);
  const reveal = ease(progress, .59, .82);
  const handover = 1 - ease(progress, .32, .76);

  // Let the same play button travel from the temple to the final caption.
  play.style.transform = `translate(${scene.buttonX * handover}px, ${scene.buttonY * handover}px)`;
  warning.style.opacity = reveal;
  warning.style.transform = `translateY(${(1 - reveal) * 10}%)`;
  const hp = 20 - Math.round(14 * ease(progress, .8, .97));
  if (hp !== scene.health) {
    [...hearts.children].forEach((heart, i) => heart.classList.toggle('spent', i >= hp));
    scene.health = hp;
  }
  furnace.style.opacity = ease(progress, .075, .3);
  furnace.style.transform = `scale(${1.18 - .18 * emerge})`;

  const left = 1 - lift;
  const x = scene.x + (scene.cardX - scene.x) * left - scene.originX;
  const y = scene.y + (scene.cardY - scene.y) * left - scene.originY;
  const tilt = Math.sin(lift * Math.PI) * -7;
  const scale = 1 + (scene.cardScale - 1) * left;
  frame.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${scale})`;
  frame.style.setProperty('--portrait', 1 - ease(progress, .3, .38));
  frame.style.opacity = 1 - ease(progress, .4, .59);
  pieces.forEach((piece, i) => {
    const [dx, dy, angle] = scatter[i];
    piece.style.transform = `translate(${dx * split}%, ${dy * split}%) rotate(${angle * split}deg)`;
  });

  const dx = (scene.x - scene.dragonX) * (1 - emerge);
  const dy = (scene.y - scene.dragonY) * (1 - emerge);
  const zoom = 1 + (scene.dragonScale - 1) * (1 - emerge) + .18 * Math.sin(Math.PI * emerge);
  const opening = ease(progress, .32, .61);
  dragon.style.opacity = ease(progress, .27, .34);
  dragon.style.maskImage = opening === 1 ? '' :
    `radial-gradient(ellipse ${22 + 100 * opening}% ${27 + 105 * opening}% at 30.8% 43%, black 74%, transparent)`;
  dragon.style.transform = `translate(${dx}px, ${dy}px) scale(${zoom})`;
}

// Fire travels out along the jaw. Individual sparks peel away and rise
// through the airflow. The game's 12 fps room clock drives both canvases.
export function breatheFire(t) {
  fire.clearRect(0, 0, 420, 308);
  fire.save();
  fire.translate(52, 0);
  const pulse = .55 + .22 * Math.sin(t * 8) + .12 * Math.sin(t * 19);
  const glow = fire.createRadialGradient(108, 121, 1, 108, 121, 11);
  glow.addColorStop(0, '#ffff86');
  glow.addColorStop(.35, '#ff8300bf');
  glow.addColorStop(1, '#ff190000');
  fire.globalAlpha = pulse * .52;
  fire.fillStyle = glow;
  fire.fillRect(96, 109, 24, 24);
  // The canvas extends past the silhouette to light the floor and catch
  // the sparks that bounce away from the foot of the flame.
  const pool = fire.createRadialGradient(10, 268, 1, 10, 268, 59);
  pool.addColorStop(0, '#fff266');
  pool.addColorStop(.3, '#ff6400b0');
  pool.addColorStop(1, '#ff240000');
  fire.globalAlpha = .74 + .24 * pulse;
  fire.fillStyle = pool;
  fire.fillRect(-50, 205, 121, 103);
  for (let i = 0; i < 65; i++) {
    const p = (t * (1 + i % 4 / 3) + i * .73) % 1;
    const x = Math.round(11 + (i % 2 ? 1 : -1) * p * (12 + i % 37));
    const y = Math.round(270 - (i % 8) * 13 * p * (1 - p) + 8 * p * p);
    fire.globalAlpha = 1 - p;
    fire.fillStyle = i % 3 ? '#ff7500' : '#fff7ad';
    fire.fillRect(x, y, 3, 2);
  }
  for (let i = 0; i < 90; i++) {
    const p = (t * (.55 + .09 * (i % 8)) + i * .618) % 1;
    const drift = Math.sin(i * 31) * p;
    const x = Math.round(111 - 109 * p + 39 * drift);
    const y = Math.round(135 + 141 * p + 34 * drift - (i % 3 ? 0 : 110 * p * p));
    fire.globalAlpha = Math.min(1, (1 - p) * 4) * pulse;
    fire.fillStyle = i % 2 ? '#ff7300' : '#ffff9d';
    fire.fillRect(x, y, 1 + Math.floor(p * 3), 2);
  }
  fire.restore();
}
