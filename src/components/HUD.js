import { $, q } from '../dom.js';
import * as Rules from '../game/rules.js';
import { icon } from './Icon.js';
import { heroes } from '../game/heroes.js';
import { cardArt, iconArt } from '../artwork.js';
import { activeHint, clearHint } from './Card.js';

export function mountHUD(avoid, undo, spells, tactics) {
  $('play').insertAdjacentHTML(
    'beforeend',
    `<div id="hud" class="frame">
      <div id="health">
        <div class="portrait" id="hero"></div>
        <div class="health-data">
          <div class="stat"><span>${icon('heart')}Health</span><b id="life"></b></div>
          <div id="bar"></div>
        </div>
      </div>
      <i class="sep"></i>
      <div id="equipped"></div>
      <i class="sep"></i>
      <div id="actions">
        <span id="avoidArea"><button id="avoid" class="btn">${icon('exit')}Avoid Room</button></span>
        <button id="tactics" class="btn secondary" hidden title="Tactics and backpack (T)">Tactics</button>
        <button id="spells" class="btn secondary" hidden title="Spells (S)">Spells</button>
        <button id="undo" class="btn secondary" hidden title="Undo last move (U)">Undo</button>
      </div>
    </div>`,
  );
  $('avoid').onclick = avoid;
  $('undo').onclick = undo;
  $('spells').onclick = spells;
  $('tactics').onclick = tactics;
  $('avoidArea').onpointerenter = $('avoid').onfocus = showAvoidHint;
  $('avoidArea').onpointerleave = $('avoid').onblur = (event) => {
    if (!activeHint && event.pointerType !== 'touch') $('hint').textContent = '';
  };
}

export function showAvoidHint() {
  clearHint();
  $('hint').textContent = $('avoid').ariaDescription;
}

export function updateHUD(s, busy) {
  $('hero').replaceChildren(cardArt(s.hero ?? heroes[0], 96));
  $('life').innerHTML = `${s.hp} <span>/ ${s.maxHp}</span>`;
  $('bar').innerHTML = Array.from(
    { length: s.maxHp },
    (_, i) => `<i class="${i < s.hp ? (s.hp < 6 ? 'filled low' : 'filled') : ''}"></i>`,
  ).join('');
  const w = s.weapon,
    cap = s.kills.at(-1);
  $('equipped').innerHTML = `<div class="portrait"></div><div id="weaponText">
    <strong>${w ? w.name + ' <b>· ' + w.value + '</b>' : 'Bare Hands'}</strong>
    <p>${!w ? 'No weapon equipped' : icon('monster') + (cap ? 'Targets ' + cap.value + ' or less' : 'Any monster')}</p></div>`;
  q('.portrait', $('equipped')).append(w ? cardArt(w, 96) : iconArt('bare-hands'));
  $('equipped').title = w
    ? `Blocks ${w.value} damage. ${cap ? 'Defeated with this weapon\n' + s.kills.map((c) => c.name + ' (' + c.value + ')').join(', ') : 'No monsters slain with this weapon yet.'}`
    : 'Take a weapon to reduce damage.';
  const canAvoid = Rules.canAvoid(s);
  $('tactics').hidden = s.hero?.id !== 'ranger';
  $('tactics').disabled = busy || !!s.done;
  $('tactics').classList.toggle('packed', !!s.backpack);
  $('tactics').title = s.backpack ? 'Backpack (T) · ' + s.backpack.name : 'Tactics and backpack (T)';
  $('spells').hidden = s.hero?.id !== 'wizard';
  $('spells').disabled = busy || !!s.done;
  $('undo').hidden = !s.practiceMoves;
  $('undo').disabled = busy || !s.practiceMoves?.length;
  $('avoid').disabled = !canAvoid || busy;
  $('avoid').setAttribute('aria-disabled', String($('avoid').disabled));
  $('avoid').ariaDescription = canAvoid
    ? 'Send all four cards to the bottom of the deck'
    : s.room === s.rooms
      ? 'You must face the final cards'
      : s.taken
        ? 'Avoid a room before taking a card'
        : !s.deck.length
          ? 'The deck is empty, so there is no other room to draw'
          : 'You cannot avoid two rooms in a row';
}
