import { icon } from '../components/Icon.js';
import { ease } from './deck.js';
import { firstRoom } from './encounter.js';

const encounter = document.querySelector('.encounter');
const temple = encounter.querySelector('.temple');
const ruins = temple.querySelector('.ruins');
const header = temple.querySelector('header');
const choices = temple.querySelector('.choices');
const launch = temple.querySelector('.play');
const health = header.querySelector('.health');
const blade = header.querySelector('.blade');
const reset = header.querySelector('.reset');
const prompt = header.querySelector('.prompt');
const announcement = header.querySelector('.announcement');
const buttons = [...choices.querySelectorAll('button')];
const hall = document.querySelector('.deal');
const enter = hall.querySelector('.play');
let room = firstRoom();

function instruction() {
  if (room.carried) return `${room.carried.name} follows you into room two.`;
  if (!room.weapon) return 'Equip Frostfang to begin.';
  if (!room.limit) return 'Which monster will you strike first?';
  if (room.action(3)?.armed === false) return 'Frostfang can’t hit the dragon. Drink or use your fists?';
  return 'Finish Elder Root or drink Remedy?';
}

function render() {
  health.querySelector('span').textContent = `${room.health} / ${room.maxHealth}`;
  health.style.setProperty('--hp', room.health / room.maxHealth);
  const target = room.limit ? `Strength ${room.limit} or less` : 'Any monster';
  blade.querySelector('span').textContent = room.weapon ? `${room.weapon.name}\n${target}` : 'Unarmed';
  prompt.textContent = instruction();
  reset.disabled = !room.weapon;
  buttons.forEach((button, i) => {
    const card = room.cards[i];
    const move = room.action(i);
    const taken = room.played(i);
    const held = room.carried === card;
    const past = { weapon: 'Equipped', potion: 'Used', monster: 'Defeated' };
    const label = taken ? past[card.type] : held ? 'Follows you' : move?.label || '';
    button.disabled = !move;
    button.classList.toggle('played', taken);
    button.classList.toggle('held', held);
    button.querySelector('.action').textContent = label;
    button.setAttribute('aria-label', `${card.name}, ${card.type} ${card.value}. ${label}`);
  });
}

function updateFocus(event) {
  render();
  announcement.textContent = `${room.health} health. ${blade.textContent}. ${prompt.textContent}`;
  // The last choice is now disabled. Keep keyboard users in the encounter.
  if (event.detail === 0) {
    const next = buttons.find((button) => !button.disabled) || reset;
    next.focus({ preventScroll: true });
  }
}

export function mountRoom() {
  encounter.hidden = false;
  enter.href = '#first-room';
  health.insertAdjacentHTML('afterbegin', icon('heart'));
  blade.insertAdjacentHTML('afterbegin', icon('weapon'));
  reset.insertAdjacentHTML('afterbegin', icon('replay'));
  reset.onclick = (event) => {
    room = firstRoom();
    health.querySelectorAll('b').forEach((delta) => delta.remove());
    buttons.forEach((button) => button.classList.remove('strike'));
    updateFocus(event);
  };
  buttons.forEach((button, index) => {
    button.onclick = (event) => {
      const result = room.choose(index);
      if (!result) return;
      if (result.armed) button.classList.add('strike');
      updateFocus(event);
      if (result.delta && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        const delta = document.createElement('b');
        delta.textContent = result.delta < 0 ? `−${-result.delta}` : `+${result.delta}`;
        delta.style.color = result.delta < 0 ? '#ff8072' : '#87ffb6';
        health.append(delta);
        delta.onanimationend = () => delta.remove();
      }
    };
  });
  render();
}

// Both scenes are pinned during the crossing. Read the untransformed slots
// once per layout so reversing the scroll retraces the exact same paths.
export function measureRoom() {
  const origins = ['weapon', 'potion', 'monster'].map((type) => hall.querySelector(`.${type} .flight`));
  const paths = buttons.map((button, i) => {
    const draw = button.querySelector('.draw');
    const from = origins[i];
    const x = from ? from.offsetLeft + from.offsetWidth / 2 : temple.offsetWidth * .5;
    const y = from ? from.offsetTop + from.offsetHeight / 2 : temple.offsetHeight * .65;
    return {
      draw,
      dx: x - button.offsetLeft - draw.offsetWidth / 2,
      dy: y - button.offsetTop - draw.offsetHeight / 2,
      scale: from ? from.offsetWidth / draw.offsetWidth : .35,
      tilt: from ? parseFloat(getComputedStyle(from).getPropertyValue('--slant')) : -12,
    };
  });
  return { paths, threshold: encounter.offsetTop, length: encounter.querySelector('#first-room').offsetTop };
}

export function enterRoom(crossing, progress, travel) {
  if (crossing.previous === progress) return;
  crossing.previous = progress;
  const moving = travel && progress > 0;
  const ready = progress >= .9;
  hall.classList.toggle('departing', moving);
  launch.style.visibility = progress <= .48 ? 'hidden' : '';
  header.inert = choices.inert = !ready;
  temple.classList.toggle('ready', ready);
  temple.style.visibility = progress ? '' : 'hidden';
  temple.style.setProperty('--arrival', ease(progress, .68, .95));
  ruins.style.opacity = ease(progress, .05, .53);
  ruins.style.transform = `scale(${1.12 - .12 * ease(progress, .15, .94)})`;
  header.style.opacity = ease(progress, .59, .9);
  if (!progress) return;
  crossing.paths.forEach(({ draw, dx, dy, scale, tilt }, i) => {
    const dragon = i === 3;
    const move = dragon ? ease(progress, .32, .94) : ease(progress, .04 + .055 * i, .69 + .055 * i);
    const lift = Math.sin(Math.PI * move);
    const left = 1 - move;
    const turn = dragon ? 180 * (1 - ease(progress, .48, .9)) : 0;
    // Opacity on the rotating element would flatten its two faces together.
    if (dragon) draw.parentElement.style.opacity = ease(progress, .31, .45);
    draw.style.transform = `translate(${dx * left}px, calc(${dy * left}px - ${lift * (i === 2 ? -5 : 7)}cqh))
      rotate(${tilt * left}deg) scale(${1 + (scale - 1) * left + lift * .09}) perspective(900px) rotateY(${turn}deg)`;
  });
}
