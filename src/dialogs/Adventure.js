import { $, q } from '../dom.js';
import { cardArt, magicArt } from '../artwork.js';
import { openPanel } from './Dialog.js';
import { icon } from '../components/Icon.js';
import { heroes, chargeText } from '../game/heroes.js';
import { adventurePool } from '../game/deck.js';

export function showAdventure(play, hero = heroes[0]) {
  const facts = [
    ['Difficulty', `${hero.difficulty} (provisional)`],
    ['Health', hero.hp],
    ['Starts with', hero.starts ?? chargeText(hero, hero.charge.start)],
    ['Each Joker', hero.charge ? '+' + chargeText(hero, 1) : 'No Jokers in the deck'],
  ];
  openPanel(
    'Adventure',
    `<div class="tabs">${heroes
      .map((h) => `<button class="tab ${h === hero ? 'selected' : ''}" aria-pressed="${h === hero}">${h.name}</button>`)
      .join('')}</div>
    <div class="page">
      <p class="details">“${hero.motto}”<br><b>${hero.style}</b></p>
      <div class="hero-card"><dl class="tally">${facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl></div>
      ${hero.abilities.map(([symbol, name, text]) => `<div class="row">${hero.id === 'wizard' ? '' : icon(symbol)}<div><h3>${name}</h3><p>${text}</p></div></div>`).join('')}
      <p class="details">${
        hero.playable
          ? `Early prototype: ${adventurePool(hero).length} cards, including two Merchants who have nothing to trade yet.`
          : 'Not playable yet. These abilities are still being built.'
      }</p>
    </div>
    <button id="playHero" class="btn ruby" ${hero.playable ? '' : 'disabled'}>${hero.playable ? 'Play ' + hero.name : 'Coming Later'}</button>`,
    'guide adventure',
  );
  q('.hero-card').prepend(cardArt(hero, 198));
  if (hero.id === 'wizard') {
    document.querySelectorAll('.adventure .row').forEach((row, i) => {
      row.prepend(magicArt(hero.abilities[i][0]));
    });
  }
  document.querySelectorAll('.tab').forEach((tab, i) => {
    tab.onclick = () => {
      showAdventure(play, heroes[i]);
      document.querySelectorAll('.tab')[i].focus();
    };
  });
  $('playHero').onclick = () => play(hero);
}
