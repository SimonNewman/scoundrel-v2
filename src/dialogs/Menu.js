import { $ } from '../dom.js';
import { openPanel, closePanel } from './Dialog.js';
import { icon } from '../components/Icon.js';
import { guide } from './Guide.js';
import { bindSeed } from '../components/Seed.js';

export function showMenu({ seed, daily }, { start, home, isBusy, menu }) {
  openPanel(
    'Game Menu',
    `${daily ? '' : '<button class="seed-copy" id="menuSeed"></button>'}
    <button class="btn ruby" id="resume">${icon('play')}Resume</button>
    <button class="btn" id="rules">${icon('book')}How to Play</button>
    ${daily ? '' : `<button class="btn" id="restartSeed">${icon('replay')}Replay Seed</button>
    <button class="btn" id="restart">New Game</button>`}<button id="quit" class="link">Back to Title</button>`,
  );
  $('resume').onclick = closePanel;
  $('rules').onclick = () => guide(0, menu);
  if (daily) {
    $('quit').onclick = () =>
      quit('Back to Title', 'Your Daily attempt is saved. Resume it today from the title screen.', home);
    return;
  }
  bindSeed($('menuSeed'), seed, isBusy);
  $('restartSeed').onclick = () =>
    quit('Replay Seed', 'Restart this dungeon from room one?', () => start(seed));
  $('restart').onclick = () =>
    quit('New Game', 'End this run and start with a random seed?', () => start());
  $('quit').onclick = () =>
    quit('Back to Title', 'End this run and return to the title screen?', home);
}

function quit(label, question, action) {
  openPanel(
    label,
    `<div class="details">${question}</div><button id="confirm" class="btn ruby">${label}</button><button id="back" class="btn">Keep Playing</button>`,
  );
  $('confirm').onclick = action;
  $('back').onclick = closePanel;
}
