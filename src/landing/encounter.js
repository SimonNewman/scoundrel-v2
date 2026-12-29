import { start, canStrike, hpLoss, play } from '../game/rules.js';

// Keep the four original slots on display even after the game deals room two.
// This guided encounter never creates a saved run or records a result.
export function firstRoom() {
  const state = start('ACES');
  const cards = state.hand.slice();

  function action(index) {
    const card = state.hand[index];
    if (state.room !== 1 || !card) return;
    if (card.type === 'weapon') return { label: 'Equip' };
    if (!state.weapon) return;
    if (card.type === 'potion') {
      if (!state.kills.length) return;
      const heal = Math.min(state.maxHp - state.hp, card.value);
      return { label: `Drink · +${heal} HP` };
    }
    const armed = canStrike(state, card);
    const loss = hpLoss(state, card, armed);
    const cost = loss ? `−${loss} HP` : '0 HP';
    return { armed, label: `${armed ? 'Strike' : 'Fists'} · ${cost}` };
  }

  return {
    cards,
    action,
    choose(index) {
      const move = action(index);
      if (move) return play(state, index, move.armed);
    },
    get health() { return state.hp; },
    get maxHealth() { return state.maxHp; },
    get weapon() { return state.weapon; },
    get limit() { return state.kills.at(-1)?.value; },
    get carried() { return state.hand.find((card) => card?.id === state.held); },
    played(index) { return cards[index] !== state.hand[index]; },
  };
}
