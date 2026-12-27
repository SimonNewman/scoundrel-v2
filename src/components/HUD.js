import { $, q } from '../dom.js';
import * as Rules from '../game/rules.js';
import { icon } from './Icon.js';
import { cardArt, tile } from '../artwork.js';
import { activeHint } from './Card.js';

export function mountHUD(avoid) {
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
        <button id="avoid" class="btn">${icon('exit')}Avoid Room</button>
      </div>
    </div>`,
  );
  $('hero').append(tile('icons', 0));
  $('avoid').onclick = avoid;
}

export function bindAvoidHint(state, isBusy) {
  $('actions').onmouseenter = () => {
    if (isBusy()) return;
    $('hint').textContent = Rules.canAvoid(state)
      ? 'Send all four cards to the bottom of the deck'
      : state.room === 15
        ? 'You must face the final two cards'
        : state.taken
          ? 'Avoid a room before taking a card'
          : 'You cannot avoid two rooms in a row';
  };
  $('actions').onmouseleave = () => {
    if (!activeHint) $('hint').textContent = '';
  };
}

export function updateHUD(s, busy) {
  $('life').innerHTML = `${s.hp} <span>/ 20</span>`;
  $('bar').innerHTML = Array.from(
    { length: 20 },
    (_, i) => `<i class="${i < s.hp ? (s.hp < 6 ? 'filled low' : 'filled') : ''}"></i>`,
  ).join('');
  const w = s.weapon,
    cap = s.kills.at(-1);
  $('equipped').innerHTML = `<div class="portrait"></div><div id="weaponText">
    <strong>${w ? w.name + ' <b>· ' + w.value + '</b>' : 'Bare Hands'}</strong>
    <p>${!w ? 'No weapon equipped' : icon('monster') + (cap ? 'Targets ' + cap.value + ' or less' : 'Any monster')}</p></div>`;
  q('.portrait', $('equipped')).append(w ? cardArt(w, 96) : tile('icons', 1));
  $('equipped').title = w
    ? `Blocks ${w.value} damage. ${cap ? 'Defeated with this weapon\n' + s.kills.map((c) => c.name + ' (' + c.value + ')').join(', ') : 'No monsters slain with this weapon yet.'}`
    : 'Take a weapon to reduce damage.';
  $('avoid').disabled = !Rules.canAvoid(s) || busy;
  $('avoid').setAttribute('aria-disabled', String($('avoid').disabled));
}
