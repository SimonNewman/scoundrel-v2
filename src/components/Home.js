import { $ } from '../dom.js';
import { icon } from './Icon.js';
import { sound } from '../effects/audio.js';
import { guide } from '../dialogs/Guide.js';
import { statistics } from '../dialogs/Statistics.js';
import { showAchievements } from '../dialogs/Achievements.js';
import { showAdventure } from '../dialogs/Adventure.js';
import { frames } from '../effects/animations.js';
import { randomSeed } from '../game/deck.js';
import { logo } from '../artwork.js';

export function mountHome(main, start, daily) {
  main.insertAdjacentHTML(
    'beforeend',
    `<section id="home" hidden>
    <div id="brand">
      <img id="logo" alt="Scoundrel" draggable="false">
      <i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i><i class="spark s4"></i>
    </div>
    <form class="options" id="newRun" autocomplete="off">
      <button id="start" type="submit" class="btn ruby">${icon('play')}New Game</button>
      <div class="home-links">
        <button id="adventure" type="button" class="btn">Adventure</button>
        <button id="daily" type="button" class="btn">Daily Dungeon</button>
        <button id="practice" type="submit" class="btn">Practice</button>
        <button id="learn" type="button" class="btn">How to Play</button>
      </div>
      <div class="home-links records">
        <button id="stats" type="button" class="link">Statistics</button>
        <button id="trophies" type="button" class="link">Achievements</button>
      </div>
      <div class="seed-entry">
        <label for="seed">Seed</label>
        <input id="seed" type="text" maxlength="32" placeholder="Random" autocomplete="off" autocapitalize="off" spellcheck="false" title="Enter a seed to repeat a deal. Leave blank for a random game.">
        <button type="button" id="clearSeed" aria-label="Clear seed" title="Clear seed">${icon('close')}</button>
        <button type="button" id="rollSeed" aria-label="Generate a random seed" title="Generate a random seed">${icon('dice')}</button>
      </div>
    </form>
    <div id="credit">Original game by Zach Gage &amp; Kurt Bieg</div>
  </section>`,
  );
  $('logo').src = logo;
  document
    .querySelectorAll('.options > .btn')
    .forEach((btn) =>
      btn.insertAdjacentHTML('beforeend', '<i class="stud"></i><i class="stud end"></i>'),
    );
  $('newRun').onsubmit = (e) => {
    e.preventDefault();
    start($('seed').value, e.submitter === $('practice'));
    $('seed').value = '';
  };
  $('rollSeed').onclick = () => {
    sound('click');
    $('seed').value = randomSeed();
    $('seed').focus();
  };
  $('clearSeed').onclick = () => {
    $('seed').value = '';
    $('seed').focus();
  };

  $('learn').onclick = () => guide();
  $('adventure').onclick = () =>
    showAdventure((hero) => {
      start($('seed').value, false, hero);
      $('seed').value = '';
    });
  $('daily').onclick = daily;
  $('stats').onclick = statistics;
  $('trophies').onclick = () => showAchievements();
}

export function animateHome() {
  frames(
    $('brand'),
    [
      { opacity: 0, transform: 'translateY(-18rem)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    450,
  );
}
