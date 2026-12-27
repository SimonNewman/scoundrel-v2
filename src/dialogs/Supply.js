import { $ } from '../dom.js';
import { canTactic } from '../game/rules.js';
import { cardArt, tacticArt } from '../artwork.js';
import { describe } from '../components/Card.js';
import { openPanel, closePanel } from './Dialog.js';

export function previewSupply(state, index, resolve, tactic) {
  const card = state.hand[index];
  const shrine = card.type === 'joker';
  const carry = state.hero?.id === 'ranger' && !shrine;
  const action = {
    weapon: 'Equip',
    potion: state.drank ? 'Discard' : 'Drink',
    joker: 'Channel Power',
  }[card.type];
  openPanel(
    card.name,
    `<p class="details">${describe(card, state)}</p>
    <button class="btn${shrine ? '' : ' ruby'}" id="take">${action}</button>
    ${carry ? `<button class="choose" id="carry" ${canTactic(state, 'carry', index) ? '' : 'disabled'}>
      <strong>Carry<small>${state.backpack ? 'Backpack full · ' + state.backpack.name : 'Save in backpack · Free'}</small></strong>
    </button>` : ''}
    <button class="link" id="cancelSupply" autofocus>Cancel</button>`,
    shrine ? 'supply shrine' : 'supply',
  );
  $('panelTitle').after(cardArt(card, 128));
  if (carry) {
    $('carry').prepend(tacticArt('carry'));
    $('carry').onclick = () => tactic('carry', index);
  }
  $('take').onclick = () => resolve(index, false);
  $('cancelSupply').onclick = closePanel;
}
