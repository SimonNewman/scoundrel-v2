import { $, q } from '../dom.js';
import { chargeText } from '../game/heroes.js';
import * as Rules from '../game/rules.js';
import { sound } from '../effects/audio.js';
import { tile, backdrop } from '../artwork.js';
import { frames, motion, floatText } from '../effects/animations.js';
import { burst, shatter } from '../effects/atmosphere.js';
import { makeCard, clearHint, markSpent } from './Card.js';
import { mountHUD, updateHUD } from './HUD.js';

export function mountBoard(main, avoid, undo, spells, tactics) {
  main.insertAdjacentHTML(
    'beforeend',
    `<section id="play" hidden>
    <div id="count" class="frame">
      <span id="pack"></span>
      <div><b id="left"></b> <span id="countLabel">Cards Left</span>
        <div id="charges" role="status" hidden></div>
      </div>
    </div>
    <div id="top">
      <div class="gilded"><h1 id="room"></h1></div>
      <div id="track"></div>
    </div>
    <div id="board">
      <div id="prompt" class="gilded"></div>
      <div id="hand"></div>
      <div id="hint" role="status"></div>
    </div></section>`,
  );
  $('pack').append(tile('icons', 2));
  mountHUD(avoid, undo, spells, tactics);
}

export function updateBoard(s, busy) {
  const remaining = Rules.left(s),
    n = Rules.needed(s);
  $('left').textContent = remaining;
  $('countLabel').textContent = s.practiceMoves ? 'left · Practice' : s.daily ? 'left · Daily' : s.hero ? 'left · Adventure' : remaining === 1 ? 'Card Left' : 'Cards Left';
  const charges = $('charges');
  charges.hidden = !s.hero?.charge;
  charges.textContent = charges.hidden ? '' : chargeText(s.hero, s.charges);
  $('count').title = `${s.deck.length} in the deck + ${remaining - s.deck.length} face up`;
  $('room').innerHTML = `Room ${s.room} <span>/ ${s.rooms}</span>`;
  $('track').innerHTML = Array.from(
    { length: s.rooms },
    (_, i) => `<i class="${i + 1 === s.room ? 'current' : i < s.room ? 'complete' : ''}"></i>`,
  ).join('');
  $('prompt').textContent = s.done
    ? ''
    : s.room === s.rooms
      ? n === 1
        ? 'Face the last card'
        : n === 2
          ? 'Face both cards'
          : `Face the last ${n} cards`
      : `Choose ${n} ${s.taken ? 'more ' : ''}card${n === 1 ? '' : 's'}`;

  updateHUD(s, busy);
  markSpent(s);
}

export function deal(state, actions, restoring = false) {
  backdrop(state.scene);
  $('hand').replaceChildren();
  clearHint();
  state.hand.forEach((c, i) => {
    const slot = document.createElement('div');
    slot.className = 'slot';
    $('hand').append(slot);
    if (!c) {
      slot.classList.add('empty');
      return;
    }
    slot.append(makeCard(c, i, state, actions));
    if (!restoring && state.held !== c.id)
      frames(
        slot,
        [
          {
            opacity: 0,
            transform: 'translate(28rem,-80rem) rotateY(-85deg) rotateZ(6deg) scale(.84)',
          },
          { opacity: 1, transform: 'translate(0,5rem) rotateY(5deg) scale(1.02)', offset: 0.77 },
          { opacity: 1, transform: 'none' },
        ],
        370,
        { delay: motion() ? i * 62 : 0, fill: 'backwards' },
      );
  });

  updateBoard(state, false);
  sound(restoring ? 'click' : 'deal');
}

export function animateAvoid() {
  const dest = $('pack').getBoundingClientRect();
  [...$('hand').children].forEach((slot, i) => {
    const r = slot.getBoundingClientRect();
    frames(
      slot,
      [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${dest.x - r.x - r.width * 0.4}px,${dest.y - r.y - r.height * 0.4}px) rotate(-24deg) scale(.13)`,
          opacity: 0.1,
        },
      ],
      345,
      { delay: i * 40, fill: 'forwards', easing: 'ease-in' },
    );
  });
}

export function animatePlay(index, event, lost) {
  const { card: c, delta, waste } = event;
  const slot = $('hand').children[index],
    b = slot.firstChild,
    box = slot.getBoundingClientRect();
  const type = waste ? 'waste' : c.type;
  const message = event.tactic === 'carry' ? 'Packed' : event.tactic === 'banish' ? 'Banished' : {
    joker: '+1 charge',
    potion: delta ? '+' + delta + ' HP' : 'Full health',
    waste: 'Discarded',
    weapon: 'Equipped',
    monster: event.spell === 'fireball' ? 'Fireball!' : lost ? 'Defeated' : delta ? delta + ' HP' : 'Blocked!',
  }[type];
  const color = {
    joker: '#ebc2ff',
    potion: '#95ffb7',
    waste: '#dfdcf4',
    weapon: '#8be7ff',
    monster: delta ? '#ff9a85' : '#ffe083',
  }[type];
  sound(event.tactic ? 'avoid' : event.armed ? 'strike' : type);
  burst(box, type);
  floatText(box, message, color);
  if (type === 'monster' && !event.tactic) {
    shatter(q('.art', b));
    frames(
      b,
      [
        { filter: 'brightness(3) contrast(1.5)', transform: 'translateX(-10rem) rotate(-2deg)' },
        { filter: 'brightness(1.4)', transform: 'translateX(9rem) rotate(3deg)', offset: 0.23 },
        {
          filter: 'brightness(.65) saturate(.4)',
          transform: 'scale(.83) translateY(25rem) rotate(6deg)',
          opacity: 0,
        },
      ],
      380,
      { fill: 'forwards' },
    );
    if (delta < 0) {
      frames(
        $('play'),
        [
          { transform: 'translate(-8rem,3rem)' },
          { transform: 'translate(9rem,-4rem)' },
          { transform: 'translate(-4rem,2rem)' },
          { transform: 'none' },
        ],
        215,
      );
      frames(
        $('veil'),
        [{ boxShadow: 'inset 0 0 125rem #fa1325c9' }, { boxShadow: 'inset 0 0 0 transparent' }],
        500,
      );
    }
  } else {
    const destination = event.tactic === 'carry' ? 'tactics' : event.tactic === 'banish' ? 'pack'
      : type === 'joker' ? 'charges' : type === 'weapon' ? 'equipped' : 'health';
    const r = $(destination).getBoundingClientRect();
    const dx = r.x + 45 - box.x - box.width / 2,
      dy = r.y + r.height / 2 - box.y - box.height / 2;
    frames(
      b,
      [
        { transform: 'scale(1.04)', filter: 'brightness(1.6)' },
        { opacity: 1, offset: 0.6 },
        {
          opacity: 0,
          transform:
            type === 'waste'
              ? 'scale(.65) translateY(70rem) rotate(17deg)'
              : `translate(${dx}px,${dy}px) rotate(8deg) scale(.12)`,
          filter: 'brightness(2)',
        },
      ],
      410,
      { fill: 'forwards', easing: 'cubic-bezier(.45,0,.3,1)' },
    );
  }

  return () => {
    if (!event.tactic && (type === 'potion' || type === 'weapon')) {
      const target = $(type === 'potion' ? 'hero' : 'equipped');
      frames(
        target,
        [{ filter: `brightness(1.8) drop-shadow(0 0 9rem ${color})` }, { filter: 'none' }],
        480,
      );
      burst(q('canvas', target).getBoundingClientRect(), type);
    }
  };
}
