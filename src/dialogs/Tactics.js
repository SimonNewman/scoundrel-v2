import { $ } from '../dom.js';
import { canTactic } from '../game/rules.js';
import { chargeText } from '../game/heroes.js';
import { cardArt, tacticArt } from '../artwork.js';
import { openPanel, closePanel } from './Dialog.js';

export function showTactics(state, tactic) {
  const item = state.backpack;
  const action = item?.type === 'weapon' ? 'Equip' : 'Drink';
  const supply = !item ? 'Choose a weapon or potion to carry'
    : !canTactic(state, 'unpack') ? 'Already drank a potion this room'
    : action + ' · No room choice needed';
  const count = Math.min(3, state.deck.length);
  const scout = state.scouting ? 'Review your revealed cards'
    : !count ? 'Deck is empty'
    : !state.charges ? 'Channel a Shrine first'
    : `Reveal and reorder ${count} card${count === 1 ? '' : 's'} · 1 charge`;
  openPanel(
    'Tactics',
    `<p class="details"><b>${chargeText(state.hero, state.charges)}</b></p>
    <div class="choices">
      <button id="unpack" class="choose" ${canTactic(state, 'unpack') ? '' : 'disabled'}>
        <strong>${item ? item.name + ' · ' + item.value : 'Empty backpack'}<small>${supply}</small></strong>
      </button>
      <button id="scout" class="choose" ${state.scouting || canTactic(state, 'scout') ? '' : 'disabled'}>
        <strong>Scout<small>${scout}</small></strong>
      </button>
    </div>
    <p class="details">Select a monster to <b>Distract</b> or <b>Banish</b> it for one charge.</p>
    <button id="cancelTactics" class="link">Cancel</button>`,
  );
  $('unpack').prepend(item ? cardArt(item, 96) : tacticArt('carry'));
  $('unpack').onclick = () => tactic('unpack');
  $('scout').prepend(tacticArt('scout'));
  $('scout').onclick = () => state.scouting ? showScout(state, tactic) : tactic('scout');
  $('cancelTactics').onclick = closePanel;
}

export function showScout(state, tactic) {
  const cards = state.deck.slice(0, 3);
  const order = cards.map((_, i) => i);
  openPanel(
    'Scout',
    `<p class="details">Top of the deck first. Use the arrows to change the draw order.</p>
    <div class="choices" id="drawOrder" aria-live="polite"></div>
    <button id="confirmOrder" class="btn ruby">Keep Order</button>`,
  );
  function render() {
    $('drawOrder').innerHTML = order.map((index, i) => {
      const card = cards[index];
      return `<div class="scout-card">
        <strong>${i + 1}. ${card.name}<small>${card.kind ?? card.type + ' · ' + card.value}</small></strong>
        <button aria-label="Move ${card.name} up" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button aria-label="Move ${card.name} down" ${i === order.length - 1 ? 'disabled' : ''}>↓</button>
      </div>`;
    }).join('');
    const rows = $('drawOrder').children;
    order.forEach((index, i) => {
      rows[i].prepend(cardArt(cards[index], 96));
      rows[i].querySelectorAll('button').forEach((button, direction) => {
        button.onclick = () => {
          const to = i + (direction ? 1 : -1);
          [order[i], order[to]] = [order[to], order[i]];
          render();
          const buttons = rows[to].querySelectorAll('button');
          buttons[buttons[direction].disabled ? 1 - direction : direction].focus();
        };
      });
    });
    $('confirmOrder').textContent = order.every((n, i) => n === i) ? 'Keep Order' : 'Confirm Order';
  }
  render();
  $('confirmOrder').onclick = () => tactic('reorder', undefined, order);
}
