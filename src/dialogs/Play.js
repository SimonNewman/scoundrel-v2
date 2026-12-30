import { $ } from '../dom.js';
import { openPanel } from './Dialog.js';
import { showAdventure } from './Adventure.js';
import { icon } from '../components/Icon.js';
import { sound } from '../effects/audio.js';
import { randomSeed } from '../game/deck.js';
import { ADVENTURE } from '../game/features.js';

export function showPlay(start, seed = '', selectedHero) {
  const adventure = (deal) => showAdventure((hero) => start(deal, false, hero), selectedHero);
  if (ADVENTURE && selectedHero) return adventure(seed);
  openPanel(
    ADVENTURE ? 'Choose Your Adventure' : 'Play Game',
    `<form class="choices" id="newRun" autocomplete="off">
      <button id="start" type="submit" class="choose">${icon('crown')}<strong>Classic<small>The original experience. 44 cards. One dungeon.</small></strong><span class="safe">Free</span></button>
      <button id="practice" type="submit" class="choose">${icon('replay')}<strong>Practice<small>Unscored Classic with unlimited undo.</small></strong><span class="safe">Free</span></button>
      ${ADVENTURE ? `<button id="adventure" type="button" class="choose">${icon('weapon')}<strong>Adventure<small>Choose your hero. An early prototype.</small></strong></button>` : ''}
      <div class="seed-entry">
        <label for="seed">Seed</label>
        <input id="seed" type="text" maxlength="32" placeholder="Random" autocomplete="off" autocapitalize="off" spellcheck="false" title="Enter a seed to repeat a deal. Leave blank for a random game.">
        <button type="button" id="clearSeed" aria-label="Clear seed" title="Clear seed">${icon('close')}</button>
        <button type="button" id="rollSeed" aria-label="Generate a random seed" title="Generate a random seed">${icon('dice')}</button>
      </div>
    </form>`,
    'modes',
  );
  $('seed').value = seed;
  $('newRun').onsubmit = (e) => {
    e.preventDefault();
    start($('seed').value, e.submitter === $('practice'));
  };
  if (ADVENTURE) $('adventure').onclick = () => adventure($('seed').value);
  $('rollSeed').onclick = () => {
    sound('click');
    $('seed').value = randomSeed();
    $('seed').focus();
  };
  $('clearSeed').onclick = () => {
    $('seed').value = '';
    $('seed').focus();
  };
}
