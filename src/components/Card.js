import { $, q } from '../dom.js';
import { icon } from './Icon.js';
import * as Rules from '../game/rules.js';
import { cardArt } from '../artwork.js';

export let activeHint = null;

export function clearHint() {
  activeHint = null;
  $('hint').textContent = '';
}

export function markSpent(s) {
  if (s.drank && !s.done)
    for (const b of document.querySelectorAll('.card.potion')) {
      if (s.hand[b.dataset.index] && !q('.spent', b)) {
        q('.face', b).insertAdjacentHTML('beforeend', '<span class="spent">Discard only</span>');
        b.setAttribute('aria-label', b.getAttribute('aria-label') + ', discard only');
      }
    }
}

export function describe(c, state) {
  const v = c.value,
    w = state.weapon;
  if (c.type === 'merchant') return 'The Merchant has nothing to trade yet. Pass by to use one choice.';
  if (c.type === 'joker') return 'Jokers have no power yet. Pass by to use one choice.';
  if (c.type === 'weapon')
    return `Equip <b>${c.name}</b> to block ${v} damage${w ? ' and replace ' + w.name : ''}`;
  if (c.type === 'potion')
    return state.drank
      ? 'Potion already used this room. Discard without healing.'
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
  b.dataset.index = i;
  b.setAttribute('aria-label', c.name + ', ' + (c.kind ?? c.type + ' ' + c.value));
  b.innerHTML = `<div class="face"><div class="placard"><span class="cardname">${c.name}</span><span class="kind">${icon(c.symbol ?? c.type)}${c.kind ?? c.type}</span></div></div>
   <span class="banner"><b>${c.rank ?? c.value}</b></span><i class="trim"></i><i class="trim bl"></i><i class="trim br"></i>
   <i class="reflect"></i>`;
  const art = cardArt(c);
  art.className = 'art';
  q('.face', b).prepend(art);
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
    b.style.removeProperty('--tx');
    b.style.removeProperty('--ty');
  }
  // Some touch browsers dispatch click as a MouseEvent without pointerType.
  let touch = false;
  b.onpointerdown = (e) => {
    touch = e.pointerType === 'touch';
  };
  b.onpointerenter = (e) => {
    if (e.pointerType !== 'touch') hint();
  };
  b.onfocus = () => {
    if (!touch || b.matches(':focus-visible')) hint();
  };
  b.onpointerleave = off;
  b.onblur = off;
  b.onpointermove = (e) => {
    if (isBusy() || e.pointerType === 'touch') return;
    if (activeHint !== b) hint();
    const box = b.parentNode.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height;
    b.style.setProperty('--tx', ((0.5 - y) * 19).toFixed(2) + 'deg');
    b.style.setProperty('--ty', ((x - 0.5) * 23).toFixed(2) + 'deg');
    b.style.setProperty('--mx', x * 100 + '%');
    b.style.setProperty('--my', y * 100 + '%');
  };
  b.onclick = (e) => pick(i, touch && e.detail > 0);
  return b;
}
