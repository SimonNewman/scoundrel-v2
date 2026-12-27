import { $, q } from '../dom.js';
import { icon } from './Icon.js';
import { frames } from '../effects/animations.js';
import { bindSeed } from './Seed.js';

export function renderResult(state, { start, home, undo, isBusy }) {
  const win = state.done === 'won';
  const note = win
    ? state.bonus
      ? `20 health + ${state.bonus} final potion bonus`
      : `${state.hp} health remaining`
    : `${state.penalty} damage from remaining monsters`;
  $('result').innerHTML = `<div class="summary ${state.done}">
    <div class="gilded">${icon(win ? 'crown' : 'monster')}</div>
    <h1>${win ? 'Dungeon Cleared' : 'You Have Fallen'}</h1>
    <div class="frame">
      ${state.practiceMoves
        ? '<h2>Practice</h2><button class="btn" id="undoResult">Undo last move</button>'
        : `<h2>Score &nbsp;${state.score}</h2><p>${note}</p>`}
      <p>Room ${state.room} / 15 &nbsp; · &nbsp; ${state.slain} monster${state.slain === 1 ? '' : 's'} slain</p>
      <button class="seed-copy" id="endSeed"></button>
    </div>
    <button class="btn ruby" id="again">${icon('play')}New Game</button>
    <button class="btn" id="replay">${icon('replay')}Replay Seed</button>
    <button class="link" id="return">Main Menu</button>
  </div>`;
  bindSeed($('endSeed'), state.seed, isBusy);
  if (state.practiceMoves) $('undoResult').onclick = undo;
  $('again').onclick = () => start();
  $('return').onclick = home;
  $('replay').onclick = () => start(state.seed);
  frames(
    q('.summary'),
    [
      { transform: 'translateY(30rem)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    560,
  );
}
