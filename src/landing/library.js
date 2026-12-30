import { ADVENTURE } from '../game/features.js';
import { ease } from './deck.js';

// This section introduces the Adventure heroes, so it only exists with that mode.
export const archives = ADVENTURE ? mountLibrary() : null;

function mountLibrary() {
  const archives = document.querySelector('.archives');
  const stage = archives.querySelector('.library');
  const stacks = stage.querySelector('.stacks');
  const motes = stage.querySelector('.motes').getContext('2d');
  const header = stage.querySelector('header');
  const summon = stage.querySelector('.summon');
  const champion = summon.querySelector('.champion');
  const selection = stage.querySelector('.selection');
  const explore = stage.querySelector('.explore');
  const challenge = document.querySelector('.challenge');
  const previous = challenge.querySelector('.play');
  const dragon = document.querySelector('.dragon');
  const warning = challenge.querySelector('.warning');

  function selectHero() {
    const hero = selection.querySelector('input:checked').value;
    explore.href = './play/?hero=' + hero;
  }

  selection.addEventListener('change', () => {
    selectHero();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    champion.animate([
      { opacity: .2, translate: '0 4%', filter: 'brightness(2.1)' },
      { opacity: 1, translate: '0 -1%', offset: .72 },
      { translate: '0 0' },
    ], { duration: 340, easing: 'steps(7)' });
  });
  selectHero();
  window.addEventListener('pageshow', selectHero);

  // These sparks travel with the scroll, so rolling back towards the dragon
  // restores their original positions and warm colours.
  function scatter(progress) {
    const { width, height } = motes.canvas;
    motes.clearRect(0, 0, width, height);
    if (progress === 0 || progress === 1) return;
    const change = ease(progress, .17, .59);
    const start = width < height ? [.1, .76] : [.43, .84];
    for (let i = 0; i < 140; i++) {
      const p = Math.min(1, Math.max(0, (progress - (i % 9) * .029) / .76));
      const angle = i * 2.4;
      const x = start[0] + Math.sin(angle) * (.05 + p * .58);
      const y = start[1] - p * (.4 + (i % 7) * .105) + Math.cos(angle) * .16;
      motes.globalAlpha = Math.sin(p * Math.PI);
      motes.fillStyle = (i % 10) / 10 < change
        ? (i % 3 ? '#cf7cff' : '#edfaff') : (i % 3 ? '#ff781d' : '#ffdd71');
      motes.fillRect(Math.round(width * x), Math.round(height * y), 1 + i % 2, 2 + i % 3);
    }
  }

  function measure() {
    motes.canvas.height = stage.offsetHeight > stage.offsetWidth ? 432 : 270;
    motes.canvas.width = Math.round(motes.canvas.height * stage.offsetWidth / stage.offsetHeight);
    return {
      threshold: archives.offsetTop,
      length: archives.querySelector('#library').offsetTop,
      x: challenge.offsetLeft + previous.offsetLeft + previous.offsetWidth / 2 - explore.offsetLeft,
      y: previous.offsetTop - explore.offsetTop,
    };
  }

  function enter(scene, progress, active, travel) {
    if (scene.previous === progress && scene.active === active) return;
    scene.active = active;
    stage.classList.toggle('arrived', active && progress > .96);
    scene.previous = progress;
    const leave = travel ? ease(progress, .02, .49) : 0;
    dragon.style.translate = `${leave * 55}% 0`;
    warning.style.translate = `0 ${-leave * 12}%`;
    warning.style.filter = leave ? `opacity(${1 - ease(leave, 0, .55)})` : '';
    stage.style.visibility = progress ? '' : 'hidden';
    stage.inert = !active;
    if (!progress) return;

    const arrival = ease(progress, .15, .55);
    const materialize = ease(progress, .4, .79);
    const choose = ease(progress, .66, .95);
    const handover = 1 - ease(progress, .26, .86);
    stacks.style.opacity = arrival;
    stacks.style.transform = `scale(${1.14 - .14 * ease(progress, .25, 1)})`;
    header.style.opacity = ease(progress, .52, .78);
    header.style.translate = `0 ${-35 * (1 - materialize)}%`;
    summon.style.opacity = materialize;
    summon.style.transform = `translateY(${(1 - materialize) * 18}%)`;
    selection.inert = choose < .9;
    selection.style.opacity = choose;
    selection.style.transform = `translateY(${(1 - choose) * 9}%)`;
    explore.style.visibility = active ? '' : 'hidden';
    explore.style.transform = `translate(${scene.x * handover}px, ${scene.y * handover}px)`;
    scatter(progress);
  }

  return { measure, enter };
}
