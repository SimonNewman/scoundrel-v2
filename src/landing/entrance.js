import { drawRoom } from '../effects/roomAmbience.js';

const entrance = document.querySelector('.entrance');
const scene = entrance.querySelector('.scene');
const valley = scene.querySelector('.valley');
const picture = valley.querySelector('picture');
const hall = scene.querySelector('.hall');
const shade = scene.querySelector('.shade');
const title = scene.querySelector('h1');
const pitch = scene.querySelector('.pitch');
const play = scene.querySelector('.play');
const discover = scene.querySelector('.discover');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const portrait = matchMedia(picture.querySelector('source').media);
const tallHall = matchMedia('(max-aspect-ratio: 9/10)');

// Keep the game's clouds, bats and cloak on the artwork's own pixel grid.
const outside = valley.querySelector('canvas').getContext('2d');
const inside = hall.querySelector('canvas').getContext('2d');
let active, timer;
function atmosphere() {
  const t = performance.now() / 1000;
  const tall = active.canvas.height > active.canvas.width;
  const torches = active === outside
    ? (tall ? [[16, 117], [202, 117]] : [[37, 101], [459, 103]])
    : (tall ? [[21, 160], [196, 160]] : [[45, 96], [435, 96]]);
  drawRoom(active, active === outside ? 7 : 0, t);
  for (const [x, y] of torches) {
    const glow = active.createRadialGradient(x, y, 1, x, y, 33);
    glow.addColorStop(0, '#ffca5a');
    glow.addColorStop(1, 'transparent');
    active.globalAlpha = .27 + .13 * Math.sin(11 * t + x) + .07 * Math.sin(23 * t + x);
    active.fillStyle = glow;
    active.fillRect(x - 33, y - 33, 66, 66);
    for (let i = 0; i < 16; i++) {
      const life = (t * (.45 + .12 * (i % 4)) + i * .39) % 1;
      const drift = Math.sin(i + t * 2) * (2 + 10 * life);
      active.globalAlpha = 1 - life;
      active.fillStyle = i % 2 ? '#ffdc7b' : '#ff761d';
      active.fillRect(Math.round(x + drift), Math.round(y - 4 - 39 * life), 1, 2);
    }
  }
}

function animate(ctx) {
  if (ctx === active) return;
  clearInterval(timer);
  if (active) active.clearRect(0, 0, active.canvas.width, active.canvas.height);
  active = ctx;
  if (active) {
    atmosphere();
    timer = setInterval(atmosphere, 1000 / 12);
  }
}

// Project only the nearby edges. At the inner rectangle the depth is zero,
// so each plane meets the undistorted skyline along its whole inner edge.
function createArch(left, top, right, bottom) {
  function plane(polygon, dx, dy) {
    const layer = picture.cloneNode(true);
    layer.style.clipPath = 'polygon(' + polygon + ')';
    picture.after(layer);
    return { layer, dx, dy };
  }
  const nw = `${left}% ${top}%`, ne = `${right}% ${top}%`;
  const sw = `${left}% ${bottom}%`, se = `${right}% ${bottom}%`;
  return [
    plane(`0 0, ${nw}, ${sw}, 0 100%`, -100 / left, 0),
    plane(`100% 0, ${ne}, ${se}, 100% 100%`, 100 / (100 - right), 0),
    plane(`0 0, 100% 0, ${ne}, ${nw}`, 0, -100 / top),
    plane(`0 100%, ${sw}, ${se}, 100% 100%`, 0, 100 / (100 - bottom)),
  ];
}

function ease(value, start, end) {
  const p = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return p * p * (3 - 2 * p);
}

let distance, width, height, drop, frame, arch;
function update() {
  frame = null;
  const progress = distance ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  const step = ease(progress, 0, .52);
  const approach = ease(progress, .12, .87);
  const arrival = ease(progress, .69, 1);
  // By the time the bridge fills the frame, the arch is outside the viewport.
  const depth = progress < .55 ? .38 * step : 0;
  if (depth && !arch) arch = createArch(17, 8, 90, 86);
  for (const { layer, dx, dy } of arch ?? []) {
    layer.hidden = !depth;
    if (layer.hidden) continue;
    const far = (Math.abs(dx + dy) / 2 - 1) * depth;
    layer.style.transform = `matrix3d(1,0,0,${-dx * depth / width},
      0,1,0,${-dy * depth / height},0,0,1,0,0,0,0,${1 + far})`;
  }

  // Start on the bridge, then turn toward the lit gate on the right.
  const zoom = .41 * step + 2.2 * approach;
  const pan = -(portrait.matches ? .32 : .365) * zoom * ease(progress, .08, .73);
  const lift = (portrait.matches ? .22 : .12) * zoom;
  valley.style.transform = `translate(${pan * 100}%, ${lift * 100}%) scale(${1 + zoom})`;
  valley.style.opacity = 1 - ease(progress, .62, .86);
  hall.style.opacity = arrival * .88;
  hall.style.transform = `scale(${1 + arrival * .075})`;
  outside.canvas.style.opacity = 1 - ease(progress, .015, .12);

  const leave = ease(progress, .015, .26);
  shade.style.opacity = 1 - leave;
  title.style.opacity = pitch.style.opacity = 1 - leave;
  title.style.transform = `translateY(${-60 * leave}%)`;
  pitch.style.transform = `translateY(${-25 * leave}%)`;
  play.style.transform = `translateY(${drop * step}px)`;

  const back = progress > .78;
  if (back !== (discover.hash === '#entrance')) {
    discover.href = back ? '#entrance' : '#threshold';
    discover.querySelector('span').textContent = back ? 'Back to the Entrance' : 'Discover the Dungeon';
  }
  const hint = 1 - ease(progress, .03, .22) + ease(progress, .84, 1);
  discover.style.setProperty('--hint', hint);
  discover.style.pointerEvents = hint ? '' : 'none';

  if (!distance || document.hidden || scrollY >= entrance.offsetHeight) animate(null);
  else if (progress < .12) animate(outside);
  else if (arrival > 0) animate(inside);
  else animate(null);
}

function requestUpdate() {
  frame ??= requestAnimationFrame(update);
}

function layout() {
  const travel = motion.matches && scene.offsetHeight <= innerHeight;
  entrance.classList.toggle('travel', travel);
  discover.hidden = !travel;
  distance = entrance.offsetHeight - scene.offsetHeight;
  width = valley.offsetWidth;
  height = valley.offsetHeight;
  const target = Math.min(.8 * scene.offsetHeight - play.offsetHeight / 2,
    discover.offsetTop - play.offsetHeight - 8);
  drop = target - play.offsetTop;
  for (const [ctx, tall] of [[outside, portrait.matches], [inside, tallHall.matches]]) {
    ctx.canvas.width = tall ? 216 : 480;
    ctx.canvas.height = tall ? 432 : 270;
  }
  requestUpdate();
}

layout();
new ResizeObserver(layout).observe(scene);
document.fonts.ready.then(layout);
motion.addEventListener('change', layout);
document.addEventListener('visibilitychange', () => document.hidden ? animate(null) : requestUpdate());
window.addEventListener('scroll', requestUpdate);
