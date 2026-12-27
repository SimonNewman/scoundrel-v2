import { $ } from '../dom.js';
import { canCast } from '../game/rules.js';
import { chargeText } from '../game/heroes.js';
import { openPanel, closePanel } from './Dialog.js';
import { icon } from '../components/Icon.js';

export function showSpells(state, cast) {
  const heal = Math.min(10, state.maxHp - state.hp);
  const limit = state.kills.at(-1)?.value;
  const weaponHint = !state.weapon ? 'Equip a weapon first'
    : limit ? `Remove the limit of ${limit} on ${state.weapon.name}` : 'Your weapon can already hit any monster';
  openPanel(
    'Spells',
    `<p class="details"><b>${chargeText(state.hero, state.charges)}</b><br>${
      state.charges ? 'Each spell costs one charge.' : 'Take a Joker to gain a charge.'
    }</p>
    <div class="choices">
      <button id="restoration" class="choose" ${canCast(state, 'restoration') ? '' : 'disabled'}>
        ${icon('heart')}<strong>Restoration<small>${heal ? 'Restore ' + heal + ' HP' : 'Health is full'}</small></strong>
      </button>
      <button id="enchantment" class="choose" ${canCast(state, 'enchantment') ? '' : 'disabled'}>
        ${icon('weapon')}<strong>Enchantment<small>${weaponHint}</small></strong>
      </button>
    </div>
    <p class="details">To cast <b>Fireball</b>, select a monster and choose Fireball in combat.</p>
    <button id="cancelSpells" class="link">Cancel</button>`,
  );
  $('restoration').onclick = () => cast('restoration');
  $('enchantment').onclick = () => cast('enchantment');
  $('cancelSpells').onclick = closePanel;
}
