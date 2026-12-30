import { drawRoom } from '../effects/roomAmbience.js';
import { deal, ease, measureDeck } from './deck.js';
import { enterRoom, measureRoom, mountRoom } from './room.js';
import { breatheFire, enterForge, measureForge } from './forge.js';
import { archives } from './library.js';
import { enterCrypt, measureCrypt } from './crypt.js';
import { enterVault, measureVault, lightVault } from './vault.js';
import { enterSunrise, measureSunrise } from './sunrise.js';

const journey = document.querySelector('.journey');
const footer = document.querySelector('footer');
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
const upright = matchMedia('(orientation: portrait)');
const portrait = matchMedia(picture.querySelector('source').media);
const tallHall = matchMedia('(max-aspect-ratio: 9/10)');

// Keep the game's clouds, bats and cloak on the artwork's own pixel grid.
const outside = valley.querySelector('canvas').getContext('2d');
const inside = hall.querySelector('canvas').getContext('2d');
const temple = document.querySelector('.temple canvas').getContext('2d');
const forge = document.querySelector('.furnace canvas').getContext('2d');
const library = document.querySelector('.stacks canvas')?.getContext('2d');
const crypt = document.querySelector('.passage canvas').getContext('2d');
const vault = document.querySelector('.strongroom canvas').getContext('2d');
const sunrise = document.querySelector('.horizon canvas').getContext('2d');
const rooms = new Map([[outside, 7], [inside, 0], [temple, 1], [forge, 3], [crypt, 4], [sunrise, 5]]);
if (library) rooms.set(library, 2);
let active, timer;
function atmosphere() {
  const t = performance.now() / 1000;
  const tall = active.canvas.height > active.canvas.width;
  if (active === vault) return lightVault(active, t, tall);
  const torches = active === outside
    ? (tall ? [[16, 117], [202, 117]] : [[37, 101], [459, 103]])
    : (tall ? [[21, 160], [196, 160]] : [[45, 96], [435, 96]]);
  drawRoom(active, rooms.get(active), t);
  if (active === sunrise) return;
  if (active === forge) breatheFire(t);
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

let distance, width, height, drop, frame, arch, deck, crossing, reveal, descent, tunnel, ascent, exit, end;
let vertical = upright.matches;
let position = 0;
let footerReveal = 0;

// CSS viewport units can leave anchors between whole scroll pixels. Snap
// both ends before carrying the scene position over to another orientation.
function phase(offset, length) {
  if (offset <= 1) return 0;
  if (offset >= length - 1) return 1;
  return offset / length;
}

function update() {
  frame = null;
  const progress = distance ? phase(scrollY, distance) : 0;
  const dealt = distance ? phase(scrollY - distance, deck.length) : 1;
  const through = distance ? phase(scrollY - crossing.threshold, crossing.length) : 1;
  const fire = distance ? phase(scrollY - reveal.threshold, reveal.length) : 1;
  const magic = distance ? phase(scrollY - descent.threshold, descent.length) : 1;
  const daily = distance ? phase(scrollY - tunnel.threshold, tunnel.length) : 1;
  const gold = distance ? phase(scrollY - ascent.threshold, ascent.length) : 1;
  const dawn = distance ? phase(scrollY - exit.threshold, exit.length) : 1;
  if (distance && vertical === upright.matches) {
    position = progress + dealt + through + fire + magic + daily + gold + dawn;
    footerReveal = dawn === 1 ? phase(scrollY - exit.threshold - exit.length, exit.footerHeight) : 0;
  }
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
  hall.style.transform = `scale(${1 + arrival * .075 + .65 * ease(through, 0, .52)})`;
  outside.canvas.style.opacity = 1 - ease(progress, .015, .12);

  const leave = ease(progress, .015, .26);
  shade.style.opacity = 1 - leave;
  title.style.opacity = pitch.style.opacity = 1 - leave;
  title.style.transform = `translateY(${-60 * leave}%)`;
  pitch.style.transform = `translateY(${-25 * leave}%)`;
  const handover = distance ? ease(dealt, .05, .17) : 0;
  const offset = drop * step + handover * deck.buttonShift;
  play.style.transform = `translateY(${offset}px)`;
  play.style.visibility = handover === 1 ? 'hidden' : '';
  discover.style.visibility = handover === 1 ? 'hidden' : '';
  const hint = 1 - ease(progress, .03, .22) + ease(progress, .84, 1) * (1 - ease(dealt, 0, .06));
  discover.style.setProperty('--hint', hint);
  discover.style.pointerEvents = hint ? '' : 'none';
  deal(deck, dealt, !distance || (handover === 1 && through <= .48), distance ? through : 0);
  enterRoom(crossing, through, !!distance);
  const leavingForge = !!distance && (archives ? magic > .25 : daily > .22);
  enterForge(reveal, fire, !!distance, leavingForge);
  const leavingLibrary = !!distance && daily > .22;
  archives?.enter(descent, magic, !distance || (leavingForge && !leavingLibrary), !!distance);
  const leavingCrypt = !!distance && gold > .24;
  enterCrypt(tunnel, daily, !!distance, leavingCrypt);
  const leavingVault = !!distance && dawn > .23;
  enterVault(ascent, gold, !distance || (leavingCrypt && !leavingVault), !!distance, !!distance && dawn > 0);
  enterSunrise(exit, dawn, !distance || leavingVault, !!distance, distance ? footerReveal : 0);

  if (!distance || document.hidden || scrollY >= end) animate(null);
  else if (dawn > .49) animate(sunrise);
  else if (gold > .43) animate(vault);
  else if (daily > .34) animate(crypt);
  else if (library && magic > .4) animate(library);
  else if (fire > .39) animate(forge);
  else if (through > .4) animate(temple);
  else if (progress < .12) animate(outside);
  else if (arrival > 0) animate(inside);
  else animate(null);
}

function requestUpdate() {
  frame ??= requestAnimationFrame(update);
}

function layout() {
  const travel = motion.matches && scene.offsetHeight <= innerHeight;
  const rotated = vertical !== upright.matches && distance && travel;
  vertical = upright.matches;
  journey.classList.toggle('travel', travel);
  width = valley.offsetWidth;
  height = valley.offsetHeight;
  end = journey.offsetHeight;
  const target = Math.min(.8 * scene.offsetHeight - play.offsetHeight / 2,
    discover.offsetTop - play.offsetHeight - 8);
  drop = target - play.offsetTop;
  deck = measureDeck(target);
  crossing = measureRoom();
  reveal = measureForge();
  tunnel = measureCrypt();
  // Without the library its stage has no length, and the forge leads to the crypt.
  descent = archives?.measure() ?? { threshold: tunnel.threshold, length: 0 };
  ascent = measureVault();
  exit = measureSunrise();
  distance = travel ? deck.threshold : 0;
  // A fixed pixel offset can take a reader back outside the castle on rotation.
  if (rotated && position > 0) {
    const stages = [{ threshold: 0, length: distance }, deck, crossing, reveal, descent, tunnel, ascent, exit];
    const index = Math.min(Math.floor(position), stages.length - 1);
    const top = stages[index].threshold + (position - index) * stages[index].length;
    window.scrollTo({ top: top + footerReveal * exit.footerHeight, behavior: 'instant' });
  }
  for (const ctx of [...rooms.keys(), vault]) {
    const tall = ctx === outside ? portrait.matches : tallHall.matches;
    ctx.canvas.width = tall ? 216 : 480;
    ctx.canvas.height = tall ? 432 : 270;
  }
  requestUpdate();
}

mountRoom();
const demo = footer.querySelector('a[href="#deck"]');
demo.href = '#first-room';
demo.querySelector('span').textContent = 'Try a Room';
layout();
new ResizeObserver(layout).observe(scene);
// A quick turn back can restore the original size before ResizeObserver
// runs, even though the browser already clamped the old scroll offset.
upright.addEventListener('change', layout);
document.fonts.ready.then(layout);
motion.addEventListener('change', layout);
document.addEventListener('visibilitychange', () => document.hidden ? animate(null) : requestUpdate());
window.addEventListener('scroll', requestUpdate);

// After a manual scroll the URL can still name a much earlier room.
// Remember the visible stop so Back also works after a rotation.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const section = link.closest('section, footer');
  const anchor = section === entrance ? journey : section.querySelector(':scope > [id]') ?? section;
  const atStop = anchor === footer || Math.abs(anchor.getBoundingClientRect().top) <= 1;
  const returnTo = atStop ? anchor.id : null;
  // Give a shortcut its own history entry even if it repeats a stale hash.
  const url = returnTo && link.hash === location.hash ? '#' + returnTo : location.href;
  history.replaceState({ ...history.state, returnTo }, '', url);
});
window.addEventListener('popstate', ({ state }) => {
  if (state?.returnTo) requestAnimationFrame(() => {
    document.getElementById(state.returnTo)?.scrollIntoView({ behavior: 'instant' });
  });
});
