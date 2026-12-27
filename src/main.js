import './styles/base.css';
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

async function boot() {
  await Promise.all([document.fonts.load('32px Jersey'), loadArtwork()]);
  initGame(document.querySelector('main'));
}

boot().catch((error) => {
  console.error(error);
  document.getElementById('notice').textContent =
    'Could not load the game. Please reload the page.';
});
