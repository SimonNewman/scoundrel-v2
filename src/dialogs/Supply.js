import { $ } from '../dom.js';
import { cardArt } from '../artwork.js';
import { describe } from '../components/Card.js';
import { openPanel, closePanel } from './Dialog.js';

export function previewSupply(state, index, resolve) {
  const card = state.hand[index];
  const shrine = card.type === 'joker';
  const action = {
    weapon: 'Equip',
    potion: state.drank ? 'Discard' : 'Drink',
    joker: 'Channel Power',
  }[card.type];
  openPanel(
    card.name,
    `<p class="details">${describe(card, state)}</p>
    <button class="btn${shrine ? '' : ' ruby'}" id="take">${action}</button>
    <button class="link" id="cancelSupply" autofocus>Cancel</button>`,
    shrine ? 'supply shrine' : 'supply',
  );
  $('panelTitle').after(cardArt(card, 128));
  $('take').onclick = () => resolve(index, false);
  $('cancelSupply').onclick = closePanel;
}
