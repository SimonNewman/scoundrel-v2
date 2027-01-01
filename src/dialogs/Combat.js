import { $, q } from '../dom.js';
import * as Rules from '../game/rules.js';
import { openPanel, closePanel } from './Dialog.js';
import { cardArt, magicArt, tacticArt, iconArt } from '../artwork.js';

export function fight(state, index, resolve, cancel = closePanel, tactic) {
  const c = state.hand[index];
  const w = state.weapon,
    can = Rules.canStrike(state, c);
  function cost(armed) {
    const n = Rules.hpLoss(state, c, armed);
    return n === state.hp
      ? `<span class="dead">-${n} HP · Lethal</span>`
      : n
        ? `<span>-${n} HP</span>`
        : '<span class="safe">No damage</span>';
  }
  const armed = w
    ? `<button id="armed" class="choose" ${can ? '' : 'disabled'}>
    <strong>${w.name} · ${w.value}<small>${can ? 'Next target up to ' + c.value : 'Targets ' + state.kills.at(-1).value + ' or less'}</small></strong>
    ${can ? cost(true) : '<span>Too strong</span>'}</button>`
    : '';
  const fireball = state.hero?.id === 'wizard'
    ? `<button id="fireball" class="choose" ${Rules.canCast(state, 'fireball', index) ? '' : 'disabled'}>
        <strong>Fireball<small>${state.charges ? 'Spend 1 spell charge' : 'No charges left'}</small></strong>
        <span class="safe">No damage</span></button>`
    : '';
  const tactics = state.hero?.id === 'ranger' ? [
    ['distract', 'Distract', state.taken || state.hand.length < 4
      ? 'Needs a full, untouched room' : 'Pin it and choose two other cards'],
    ['banish', 'Banish', state.deck.length ? 'Send to the bottom of the deck' : 'Deck is empty'],
  ] : [];
  openPanel(
    'Fight Monster',
    `<div class="enemy"><div><h3>${c.name} · ${c.value}</h3><span>${state.hp} health remaining</span></div></div>
    <div class="choices">${armed}
      <button id="bare" class="choose"><strong>Bare Hands<small>${w ? 'Keep weapon limit' : 'Take full damage'}</small></strong>${cost(false)}</button>
      ${fireball}
      ${tactics.map(([id, name, hint]) => `<button id="${id}" class="choose" ${Rules.canTactic(state, id, index) ? '' : 'disabled'}>
        <strong>${name} · 1 charge<small>${state.charges ? hint : 'Channel a Shrine first'}</small></strong>
      </button>`).join('')}
    </div><button class="link" id="cancelFight">Cancel</button>`,
    'battle',
  );
  q('.enemy').prepend(cardArt(c, 112));
  if (w) {
    $('armed').prepend(cardArt(w, 84));
    $('armed').onclick = () => resolve(index, true);
  }
  $('bare').prepend(iconArt('bare-hands'));
  $('bare').onclick = () => resolve(index, false);
  if (fireball) {
    $('fireball').prepend(magicArt('fireball'));
    $('fireball').onclick = () => resolve(index, false, 'fireball');
  }
  for (const [id] of tactics) {
    $(id).prepend(tacticArt(id));
    $(id).onclick = () => tactic(id, index);
  }
  $('cancelFight').onclick = cancel;
}
