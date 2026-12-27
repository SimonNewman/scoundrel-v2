import { $, q } from '../dom.js';
import { icon } from './Icon.js';
import { frames } from '../effects/animations.js';
import { bindSeed } from './Seed.js';
import { showAchievements } from '../dialogs/Achievements.js';
import { showDaily } from '../dialogs/Daily.js';

export function renderResult(state, actions) {
  const { start, home, undo, isBusy } = actions;
  const win = state.done === 'won';
  const adjustment = win
    ? ['Final potion bonus', `+${state.bonus}`]
    : ['Monsters left undefeated', `-${state.penalty}`];
  const fresh = state.unlocked ?? [];
  $('result').innerHTML = `<div class="summary ${state.done}">
    <div class="gilded">${icon(win ? 'crown' : 'monster')}</div>
    <h1>${win ? 'Dungeon Cleared' : 'You Have Fallen'}</h1>
    <div class="frame">
      ${state.practiceMoves
        ? '<h2>Practice</h2><button class="btn" id="undoResult">Undo last move</button>'
        : `<h2>Score &nbsp;${state.score}</h2>
          <dl class="tally">
            <div><dt>Health remaining</dt><dd>${state.hp}</dd></div>
            <div><dt>${adjustment[0]}</dt><dd>${adjustment[1]}</dd></div>
          </dl>`}
      <p>Room ${state.room} / ${state.rooms} &nbsp; · &nbsp; ${state.slain} monster${state.slain === 1 ? '' : 's'} slain</p>
      ${fresh.length ? `<button class="link" id="unlocked">${fresh.length} new achievement${fresh.length === 1 ? '' : 's'}</button>` : ''}
      <button class="seed-copy" id="endSeed"></button>
    </div>
    <button class="btn ruby" id="again">${state.daily ? 'Daily Results' : icon('play') + 'New Game'}</button>
    <button class="btn" id="replay">${icon('replay')}${state.daily ? 'Practice It' : 'Replay Seed'}</button>
    <button class="link" id="return">Main Menu</button>
  </div>`;
  bindSeed($('endSeed'), state.seed, isBusy);
  if (state.practiceMoves) $('undoResult').onclick = undo;
  if (fresh.length) $('unlocked').onclick = () => showAchievements(fresh);
  $('again').onclick = () => (state.daily ? showDaily(actions, state.daily) : start());
  $('return').onclick = home;
  $('replay').onclick = () => start(state.seed, !!(state.daily || state.practiceMoves));
  frames(
    q('.summary'),
    [
      { transform: 'translateY(30rem)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    560,
  );
}
