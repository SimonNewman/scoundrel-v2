import { $ } from '../dom.js';
import { openPanel, closePanel } from './Dialog.js';
import { icon } from '../components/Icon.js';
import { tutorial } from './Tutorial.js';

export function guide(page = 0, back) {
  const chapters = ['The Dungeon', 'Scoring', 'Controls'];
  const entries = [
    [
      [
        'play',
        'Survive all 44 cards',
        'Start with 20 health. Choose three of the four cards in any order. The fourth stays for the next room. Clear both cards in the final room.',
      ],
      [
        'exit',
        'Avoid a room',
        'Before taking a card, you may send all four to the bottom of the deck. You cannot avoid two rooms in a row.',
      ],
      [
        'monster',
        'Monsters',
        'Fight barehanded to take full damage, or use your weapon to reduce damage by its value, down to zero. You lose at zero health.',
      ],
      [
        'weapon',
        'Weapons',
        'Taking a weapon replaces the old one. After a weapon kills a monster, it can only strike monsters of equal or lower value. Fighting barehanded leaves that limit unchanged.',
      ],
      [
        'potion',
        'Potions',
        'Your first potion each room restores its value, up to 20 health. Further potions in that room are discarded without healing.',
      ],
    ],
    [
      [
        'crown',
        'Victory',
        'Score your remaining health. If you finish at 20 health and the final card is a potion, add its full value as a bonus.',
      ],
      [
        'monster',
        'Defeat',
        'Health stops at zero. Subtract the total value of all monsters still in the deck and face up in the room. The monster you just fought is excluded.',
      ],
      [
        'book',
        'Rules notes',
        'The printed rules say both “lower” and “less than equal.” Equal values are allowed here. The example of 11 against 5 deals 6 damage. The deck ends with two cards, so both must be faced.',
      ],
      [
        'play',
        'Scoundrel',
        'Original game by Zach Gage and Kurt Bieg, 2011. This edition uses the supplied version 1.0 rules.',
      ],
    ],
    [
      [
        '1–4',
        'Choose a card',
        'Tap a card to preview it, then choose an action or cancel. With a mouse, click to play. Keys 1–4 follow the cards from left to right, then top to bottom.',
      ],
      ['A', 'Avoid Room', 'Send a fresh room to the bottom of the deck.'],
      ['U', 'Undo in Practice', 'Choose Practice under Play Game for an unscored run. Undo any number of moves, even after defeat.'],
      ['H', 'How to Play', 'Open this guide at any time during your run.'],
      ...($('expand') ? [['F', 'Full screen', 'Switch between full screen and windowed play.']] : []),
      ['M', 'Action sounds', 'Mute or enable sound effects.'],
      ['Esc', 'Game menu', 'Open the game menu or dismiss a window.'],
      [
        'Seed',
        'Replay a dungeon',
        'Click the seed to copy it. Enter it under Play Game for the same deck and rooms. Seeds ignore letter case. Leave blank for a random deal.',
      ],
    ],
  ];
  const tabs = chapters
    .map(
      (name, i) =>
        `<button class="tab ${i === page ? 'selected' : ''}" aria-pressed="${i === page}">${name}</button>`,
    )
    .join('');
  const rows = entries[page]
    .map(
      ([symbol, name, text]) =>
        `<div class="row">${page === 2 ? '<span class="key">' + symbol + '</span>' : icon(symbol)}<div><h3>${name}</h3><p>${text}</p></div></div>`,
    )
    .join('');
  openPanel(
    'How to Play',
    `<div class="tabs">${tabs}</div><div class="page">${rows}</div>
    <div class="guide-actions"><button class="btn ruby" id="tutorial">Try Tutorial</button>
    <button class="btn" id="guideClose">${back ? 'Back' : 'Got It'}</button></div>`,
    'guide',
  );
  document.querySelectorAll('.tab').forEach((el, i) => (el.onclick = () => guide(i, back)));
  $('guideClose').onclick = back ?? closePanel;
  $('tutorial').onclick = () => tutorial(() => guide(page, back));
}
