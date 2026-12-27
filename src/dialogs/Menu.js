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
  $('quit').onclick = () =>
    confirm(
      'Back to Title',
      daily
        ? 'Your Daily attempt is saved. Resume it today from the title screen.'
        : 'Your run is saved. Continue it from the title screen.',
      home,
    );
  if (daily) return;
  bindSeed($('menuSeed'), seed, isBusy);
  $('restartSeed').onclick = () =>
    confirm('Replay Seed', 'Restart this dungeon from room one?', () => start(seed));
  $('restart').onclick = () =>
    confirm('New Game', 'End this run and start with a random seed?', () => start());
}

export function confirm(label, question, action, back = 'Keep Playing') {
  openPanel(
    label,
    `<div class="details">${question}</div><button id="confirm" class="btn ruby">${label}</button><button id="back" class="btn">${back}</button>`,
  );
  $('confirm').onclick = action;
  $('back').onclick = closePanel;
}
