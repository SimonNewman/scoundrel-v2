import { $, q } from '../dom.js';
import { icon } from './Icon.js';
import { chargeText } from '../game/heroes.js';
import * as Rules from '../game/rules.js';
import { cardArt } from '../artwork.js';

export let activeHint = null;

// Seconds per drift cycle. Matches the float animation in cards.css.
const FLOAT = 6;
// Where the current touch began, and whether it has moved too far to be a tap.
let press;

export function clearHint() {
  activeHint = null;
  $('hint').textContent = '';
}

export function markSpent(s) {
  if (s.drank && !s.done)
    for (const b of document.querySelectorAll('.card.potion')) {
      const index = Number(b.dataset.index);
      const card = s.hand[index];
      if (!card) continue;
      const label = Rules.canTactic(s, 'carry', index) ? 'Carry or discard' : 'Discard only';
      if (!q('.spent', b)) q('.face', b).insertAdjacentHTML('beforeend', '<span class="spent"></span>');
      q('.spent', b).textContent = label;
      b.setAttribute('aria-label', `${card.name}, potion ${card.value}, ${label.toLowerCase()}`);
    }
}

export function describe(c, state) {
  const v = c.value,
    w = state.weapon;
  if (c.type === 'joker') return `Gain <b>${chargeText(state.hero, 1)}</b> for your ${state.hero.name}.`;
  if (c.type === 'weapon')
    return `Equip <b>${c.name}</b> to block ${v} damage${w ? ' and replace ' + w.name : ''}`;
  if (c.type === 'potion')
    return state.drank
      ? state.hero?.id === 'ranger' && !state.backpack
        ? 'Potion already used this room. Carry for later or discard.'
        : 'Potion already used this room. Discard without healing.'
      : state.hp === state.maxHp
        ? 'Health is full. Drinking this uses your potion for the room.'
        : `Drink to restore <b>${Math.min(state.maxHp - state.hp, v)} health</b>`;
  function cost(armed) {
    const loss = Rules.hpLoss(state, c, armed);
    return `${loss} health${loss === state.hp ? ' (lethal)' : ''}`;
  }
  const bare = `Bare hands cost <b>${cost(false)}</b>`;
  if (!w) return bare;
  if (!Rules.canStrike(state, c))
    return `${w.name} targets <b>${state.kills.at(-1).value} or less</b>. ${bare}`;
  return `${w.name} costs <b>${cost(true)}</b> &nbsp;·&nbsp; ${bare}`;
}

export function makeCard(c, i, state, { pick, isBusy }) {
  const b = document.createElement('button');
  const strength = Math.max(0, (c.value - 2) / (c.type === 'monster' ? 12 : 8));
  const rare = strength >= 0.7 || !!c.rank;
  b.className = `card ${c.type}${rare ? ' rare' : ''}`;
  b.style.cssText = `--radius:${2 + strength * strength * 18}rem;--halo:color-mix(in srgb,var(--glow) ${Math.round(15 + strength * 70)}%,transparent)`;
  // Following the clock keeps a held card from jumping when the next room is dealt.
  b.style.animationDelay = `${(-(performance.now() / 1000 + i * 2.3) % FLOAT).toFixed(2)}s`;
  b.dataset.index = i;
  const label = c.type === 'joker' ? '+' + chargeText(state.hero, 1) : c.kind;
  b.setAttribute('aria-label', c.name + ', ' + (label ?? c.type + ' ' + c.value));
  b.innerHTML = `<i class="shade"></i><div class="face"><div class="placard"><span class="cardname">${c.name}</span><span class="kind">${icon(c.symbol ?? c.type)}${c.kind ?? c.type}</span></div></div>
   <span class="banner"><b>${c.rank ?? c.value}</b></span><i class="trim"></i><i class="trim bl"></i><i class="trim br"></i>
   <i class="reflect"></i>`;
  const art = cardArt(c);
  art.className = 'art';
  q('.face', b).prepend(art);
  if (state.pinned === i) {
    b.disabled = true;
    b.insertAdjacentHTML('beforeend', '<span class="carried">Pinned</span>');
    b.setAttribute('aria-label', b.getAttribute('aria-label') + ', pinned until next room');
    return b;
  }
  if (state.held === c.id) {
    b.insertAdjacentHTML('beforeend', '<span class="carried">Held</span>');
    b.setAttribute('aria-label', b.getAttribute('aria-label') + ', carried from last room');
  }
  function hint() {
    if (!isBusy() && !$('panel').open && state?.hand[i] === c) {
      activeHint = b;
      $('hint').innerHTML = describe(c, state);
    }
  }
  function off() {
    if (activeHint === b) {
      clearHint();
    }
    b.classList.remove('lifted');
    b.style.removeProperty('--tx');
    b.style.removeProperty('--ty');
  }
  // Some touch browsers dispatch click as a MouseEvent without pointerType.
  let touch = false;
  b.onpointerdown = (e) => {
    touch = e.pointerType === 'touch';
    if (!touch || !e.isPrimary) return;
    press = { card: b, id: e.pointerId, x: e.clientX, y: e.clientY, dragged: false };
    // Browsers tie a touch to the part it began on. Releasing it lets a finger slide between cards.
    e.target.releasePointerCapture(e.pointerId);
    tilt(e);
  };
  b.onpointerenter = (e) => {
    if (e.pointerType !== 'touch') hint();
    else if (e.isPrimary) tilt(e);
  };
  b.onfocus = () => {
    if (!touch || b.matches(':focus-visible')) hint();
  };
  b.onpointerleave = off;
  b.onpointercancel = (e) => {
    if (press?.id === e.pointerId) press = null;
    off();
  };
  b.onblur = off;
  b.onpointermove = (e) => {
    if (isBusy() || !e.isPrimary) return;
    if (e.pointerType !== 'touch') {
      if (activeHint !== b) hint();
    } else if (press?.id === e.pointerId && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 16) press.dragged = true;
    tilt(e);
  };
  function tilt(e) {
    if (isBusy()) return;
    b.classList.toggle('lifted', e.pointerType === 'touch');
    const box = b.parentNode.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height;
    b.style.setProperty('--tx', ((0.5 - y) * 19).toFixed(2) + 'deg');
    b.style.setProperty('--ty', ((x - 0.5) * 23).toFixed(2) + 'deg');
    b.style.setProperty('--mx', x * 100 + '%');
    b.style.setProperty('--my', y * 100 + '%');
  }
  // A browser can omit the synthetic click after a touch gesture.
  // Stop the compatibility click from hitting a newly opened dialog.
  b.addEventListener('touchend', (e) => {
    if (!e.touches.length) e.preventDefault();
  }, { passive: false });
  b.onpointerup = (e) => {
    if (e.pointerType !== 'touch' || press?.id !== e.pointerId) return;
    const start = press;
    press = null;
    off();
    if (start.card === b && !start.dragged && Math.hypot(e.clientX - start.x, e.clientY - start.y) <= 16)
      pick(i, true);
  };
  b.onclick = (e) => {
    // Ignore the follow-up touch click, keeping keyboard and mouse activation.
    if (!touch || !e.detail) pick(i, false);
  };
  return b;
}
