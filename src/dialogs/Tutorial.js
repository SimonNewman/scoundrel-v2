import { $ } from '../dom.js';
import { cardArt } from '../artwork.js';
import { start, play, avoid } from '../game/rules.js';
import { openPanel } from './Dialog.js';
import { fight } from './Combat.js';

const steps = [
  [0, 'Normally you choose three of four cards in any order. Here, take the Hand Axe first. It blocks 3 damage and replaces any old weapon.'],
  [1, 'Fight the Husk with the axe. Its strength is 5, so you’ll lose just 2 health.'],
  [2, 'Drink the Balm to reach the 20 HP limit. Only the first potion in a room heals. Leave the Fire Warden for the next room.'],
  ['avoid', 'The Fire Warden came with you. Choose Avoid Room to send all four cards to the bottom before taking any.'],
  [0, 'You can’t avoid twice in a row. The axe can only hit monsters of 5 or less after the Husk. Fight the Lich King barehanded.'],
];

export function tutorial(back) {
  const state = start('842');
  let step = 0;

  function render() {
    if (step === steps.length) {
      openPanel('Lesson complete', `
        <p class="details">Bare hands cost you 13 health and kept your weapon limit. You have <b>${state.hp} HP</b> left. This lesson is unscored.</p>
        <p class="details">Survive all 44 cards to score your remaining health. Finish at 20 HP with a potion as your last card to add its full value.</p>
        <p class="details">If you fall, add up the monsters left in the room and deck. That total becomes your negative score.</p>
        <button class="btn ruby" id="repeatLesson">Play Again</button>
        <button class="link" id="lessonBack">Back to Guide</button>`);
      $('repeatLesson').onclick = () => tutorial(back);
    } else {
      const [target, instruction] = steps[step];
      openPanel('Tutorial', `
        <strong>Step ${step + 1} / ${steps.length} · Room ${state.room} · ${state.hp} HP</strong>
        <p class="details" id="instruction" role="status">${instruction}</p>
        <div class="lesson-hand"></div>
        <button class="btn" id="lessonAvoid" ${target === 'avoid' ? '' : 'disabled'}>Avoid Room</button>
        <button class="link" id="lessonBack">Back to Guide</button>`, 'lesson');
      const hand = document.querySelector('.lesson-hand');
      state.hand.forEach((card, index) => {
        const slot = document.createElement(card ? 'button' : 'div');
        hand.append(slot);
        if (!card) return;
        slot.className = 'choose';
        slot.disabled = index !== target;
        slot.innerHTML = `<strong>${card.name}<small>${state.held === card.id ? 'Held · ' : ''}${card.type} · ${card.value}</small></strong>`;
        slot.prepend(cardArt(card, 96));
        slot.onclick = () => {
          if (card.type === 'monster') fight(state, index, take, render);
          else take(index);
        };
      });
      $('lessonAvoid').onclick = () => {
        if (avoid(state)) step++;
        render();
      };
    }
    $('lessonBack').onclick = back;
    const message = $('instruction') ?? $('panelTitle');
    message.tabIndex = -1;
    message.focus();
  }

  function take(index, armed) {
    if (step === 1 && !armed) {
      render();
      $('instruction').textContent = 'Bare hands would cost 5 health. Choose the Husk again and use your Hand Axe to block 3.';
      return;
    }
    play(state, index, armed);
    step++;
    render();
  }

  render();
}
