import { $, q } from '../dom.js';
import { icon } from './Icon.js';
import { guide } from '../dialogs/Guide.js';
import { statistics } from '../dialogs/Statistics.js';
import { showAchievements } from '../dialogs/Achievements.js';
import { showPlay } from '../dialogs/Play.js';
import { showSettings } from '../dialogs/Settings.js';
import { frames } from '../effects/animations.js';
import { runName } from '../game/save.js';
import { logo } from '../artwork.js';

export function mountHome(main, { start, resume, daily }) {
  main.insertAdjacentHTML(
    'beforeend',
    `<section id="home" hidden>
    <div id="brand">
      <img id="logo" alt="Scoundrel" draggable="false">
      <i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i><i class="spark s4"></i>
    </div>
    <div class="options">
      <button id="continue" class="btn ruby" hidden>${icon('play')}<span>Continue<small></small></span></button>
      <button id="playGame" class="btn">Play Game</button>
      <button id="daily" class="btn">Daily Dungeon</button>
      <div class="home-links">
        <button id="trophies" class="btn">Achievements</button>
        <button id="stats" class="btn">Statistics</button>
        <button id="learn" class="btn">How to Play</button>
        <button id="settings" class="btn">Settings</button>
      </div>
    </div>
    <div id="credit">Original game by Zach Gage &amp; Kurt Bieg</div>
  </section>`,
  );
  $('logo').src = logo;
  document
    .querySelectorAll('.options > .btn')
    .forEach((btn) =>
      btn.insertAdjacentHTML('beforeend', '<i class="stud"></i><i class="stud end"></i>'),
    );
  $('continue').onclick = resume;
  $('playGame').onclick = () => showPlay(start);
  $('daily').onclick = daily;
  $('trophies').onclick = () => showAchievements();
  $('stats').onclick = statistics;
  $('learn').onclick = () => guide();
  $('settings').onclick = showSettings;
}

// Offers the saved run, or leads with Play Game when there is none.
export function updateHome(run) {
  $('continue').hidden = !run;
  $('playGame').classList.toggle('ruby', !run);
  if (run) q('#continue small').textContent = `${runName(run)} · Room ${run.room} · ${run.hp} HP`;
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
