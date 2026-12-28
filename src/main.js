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
import { initGame } from './game/controller.js';
import { frames } from './effects/animations.js';

async function boot(loading) {
  // Embedded media accounts for 90% of startup. Reserve the rest for decoding
  // and show 100% only when the correct portrait or landscape intro is ready.
  const start = document.getElementById('load-bar').value;
  const stage = document.getElementById('load-stage');
  stage.textContent = 'Preparing artwork';
  await Promise.all([
    document.fonts.load('32px Jersey'),
    loadArtwork((fraction) => loading.setProgress(start + Math.floor((99 - start) * fraction))),
  ]);

  const main = document.querySelector('main');
  initGame(main);
  await Promise.all([document.querySelector('#world img').decode(), document.getElementById('logo').decode()]);
  loading.setProgress(100);
  stage.textContent = 'Dungeon ready';
  // Clear the label before the menu buttons become visible underneath it.
  const fade = [{ opacity: 1 }, { opacity: 0 }];
  await Promise.all([...loading.children].map((child) =>
    frames(child, fade, 160, { fill: 'forwards' })));
  await frames(loading, fade, 320);
  loading.remove();
  main.inert = false;
}

boot(document.getElementById('loading')).catch((error) => {
  console.error(error);
  document.getElementById('loading').classList.add('failed');
  document.getElementById('load-stage').textContent = 'Could not load the game. Please reload the page.';
});
