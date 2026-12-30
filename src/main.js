import './styles/base.css';
import './styles/loading.css';
import './styles/home.css';
import './styles/board.css';
import './styles/cards.css';
import './styles/hud.css';
import './styles/dialogs.css';
import './styles/result.css';
import './styles/seed.css';
import './styles/tally.css';
import './styles/achievements.css';
import './styles/daily.css';
import './styles/adventure.css';
import './styles/play.css';
import './styles/animations.css';
import './styles/mobile.css';
import { loadArtwork } from './artwork.js';
import { arrived, initScenery, live } from './effects/scenery.js';
import { initGame } from './game/controller.js';
import { ADVENTURE } from './game/features.js';
import { heroes } from './game/heroes.js';
import { frames } from './effects/animations.js';

async function revealHome(loading) {
  const home = document.getElementById('home');
  const brand = document.getElementById('brand');
  const from = brand.getBoundingClientRect();
  home.prepend(brand);
  const to = brand.getBoundingClientRect();

  // Start at the loader's centre and finish at the responsive menu position.
  // Very short viewports hide the menu logo to keep the buttons accessible.
  const reveal = [];
  if (to.width) {
    const dx = from.left - to.left + (from.width - to.width) / 2;
    const dy = from.top - to.top + (from.height - to.height) / 2;
    reveal.push(frames(brand, [
      { transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width})` },
      { transform: 'none' },
    ], 720, { easing: 'cubic-bezier(.42,0,.16,1)', fill: 'backwards' }));
  } else {
    document.getElementById('load-brand').append(brand);
  }

  const fade = [{ opacity: 1 }, { opacity: 0 }];
  await Promise.all([...loading.children].map((child) =>
    frames(child, fade, 170, { fill: 'forwards' })));
  reveal.push(frames(loading, fade, 500, { fill: 'forwards' }));
  await Promise.all(reveal);
  if (!to.width) home.prepend(brand);
  loading.remove();
}

async function boot(loading) {
  // Embedded media accounts for 90% of startup. Reserve the rest for decoding
  // and show 100% only when the correct portrait or landscape intro is ready.
  const start = document.getElementById('load-bar').value;
  const stage = document.getElementById('load-stage');
  stage.textContent = 'Preparing artwork';
  await initScenery();
  await Promise.all([
    document.fonts.load('32px Jersey'),
    loadArtwork((fraction) => loading.setProgress(start + Math.floor((99 - start) * fraction))),
  ]);

  const main = document.querySelector('main');
  const { openSetup, dailyDialog } = initGame(main);
  await (live() ? arrived() : document.querySelector('#world img').decode());
  loading.setProgress(100);
  stage.textContent = 'Dungeon ready';
  await revealHome(loading);
  main.inert = false;
  // A dungeon link only fills out the usual form. Starting or replacing a
  // run is still a separate choice, including when a save already exists.
  const params = new URLSearchParams(location.search);
  const seed = params.get('seed')?.trim();
  const hero = ADVENTURE && heroes.find((item) => item.playable && item.id === params.get('hero'));
  const validSeed = seed && seed.length <= 32 ? seed : '';
  if (hero || validSeed) openSetup(validSeed, hero || undefined);
  else if (params.get('daily') === '1') dailyDialog();
}

boot(document.getElementById('loading')).catch((error) => {
  console.error(error);
  document.getElementById('loading').classList.add('failed');
  document.getElementById('load-stage').textContent = 'Could not load the game. Please reload the page.';
});
