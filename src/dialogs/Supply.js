import { $ } from '../dom.js';
import { cardArt } from '../artwork.js';
import { describe } from '../components/Card.js';
import { openPanel, closePanel } from './Dialog.js';

export function previewSupply(state, index, resolve) {
  const card = state.hand[index];
  const action =
    card.type === 'weapon' ? 'Equip' : card.type !== 'potion' ? 'Pass By' : state.drank ? 'Discard' : 'Drink';
  openPanel(
    card.name,
    `<p class="details">${describe(card, state)}</p>
    <button class="btn ruby" id="take">${action}</button>
    <button class="link" id="cancelSupply" autofocus>Cancel</button>`,
    'supply',
  );
  $('panelTitle').after(cardArt(card, 128));
  $('take').onclick = () => resolve(index, false);
  $('cancelSupply').onclick = closePanel;
}
