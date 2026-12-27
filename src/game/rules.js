/* Scoundrel • rules adapted from Zach Gage & Kurt Bieg, v1.0 */
import { pool, adventurePool, randomSeed, stream, shuffle } from './deck.js';

const left = (s) => s.deck.length + s.hand.filter(Boolean).length;
const canAvoid = (s) => !s.done && !s.avoided && !s.taken && s.hand.length === 4 && s.deck.length > 0;
const canStrike = (s, c) => !!s.weapon && (!s.kills.length || s.kills.at(-1).value >= c.value);
const hpLoss = (s, monster, armed = false) =>
  Math.min(s.hp, Math.max(0, monster.value - (armed ? s.weapon.value : 0)));
// Take three cards per room, or every card once fewer remain.
const needed = (s) => Math.min(3 - s.taken, s.hand.filter(Boolean).length);
function fill(s, held) {
  s.hand = s.hand.map((c) => c || s.deck.shift()).filter(Boolean);
  s.taken = 0;
  s.drank = false;
  const step = Math.floor(s.nextScene() * (s.scene == null ? 5 : 4));
  s.scene = s.scene == null ? step : (s.scene + 1 + step) % 5;
  s.held = held?.id ?? -1;
}

// Pass a hero from heroes.js for Adventure, or none for Classic.
function start(seed = '', deck, hero) {
  seed = String(seed).trim() || randomSeed();
  const key = seed.normalize('NFC').toLowerCase();
  deck ??= hero
    ? shuffle(adventurePool(hero), stream('adventure/' + key))
    : shuffle([...pool], stream('deal/' + key));
  const maxHp = hero?.hp ?? 20;
  const s = {
    seed,
    nextScene: stream('rooms/' + key),
    deck,
    hand: [null, null, null, null],
    hero,
    charges: hero?.charge?.start ?? 0,
    hp: maxHp,
    maxHp,
    weapon: null,
    kills: [],
    slain: 0,
    avoided: false,
    avoids: 0,
    room: 1,
    // Each room but the last uses three cards.
    rooms: Math.ceil(deck.length / 3),
    done: null,
    score: 0,
    bonus: 0,
    penalty: 0,
  };
  fill(s);
  return s;
}

function practice(seed) {
  const s = start(seed);
  s.practiceMoves = [];
  s.score = null;
  return s;
}

function undo(s) {
  if (!s.practiceMoves?.length) return s;
  // Replay also restores the room random stream, which a shallow copy would share.
  return replay(practice(s.seed), s.practiceMoves.slice(0, -1));
}

function replay(s, moves) {
  for (const move of moves) {
    if (move.avoid) avoid(s);
    else if (move.spell) castSpell(s, move.spell, move.index);
    else play(s, move.index, move.armed);
  }
  return s;
}

function avoid(s) {
  if (!canAvoid(s)) return false;
  s.practiceMoves?.push({ avoid: true });
  s.deck.push(...s.hand);
  s.hand.fill(null);
  s.avoided = true;
  s.avoids++;
  fill(s);
  return true;
}

export function spendCharge(s) {
  if (s.done || !s.hero?.charge || s.charges < 1) return false;
  s.charges--;
  return true;
}

export function canCast(s, spell, index) {
  if (s.hero?.id !== 'wizard' || s.done || s.charges < 1) return false;
  switch (spell) {
    case 'fireball': return Number.isInteger(index) && s.hand[index]?.type === 'monster';
    case 'restoration': return s.hp < s.maxHp;
    case 'enchantment': return !!s.weapon && s.kills.length > 0;
    default: return false;
  }
}

export function castSpell(s, spell, index) {
  if (!canCast(s, spell, index) || !spendCharge(s)) return;
  // Only Fireball resolves a card and counts towards the room's three choices.
  if (spell === 'fireball') return takeCard(s, index, false, true);
  const before = s.hp;
  if (spell === 'restoration') s.hp = Math.min(s.hp + 10, s.maxHp);
  if (spell === 'enchantment') s.kills = [];
  return { spell, delta: s.hp - before };
}

function play(s, index, armed = false) {
  const c = s.hand[index];
  if (!c || s.done || (armed && (c.type !== 'monster' || !canStrike(s, c)))) return;
  return takeCard(s, index, armed, false);
}

function takeCard(s, index, armed, fireball) {
  const c = s.hand[index];
  s.practiceMoves?.push({ index, armed });
  const before = s.hp;
  const waste = c.type === 'potion' && s.drank;
  s.hand[index] = null;
  s.taken++;
  if (c.type === 'weapon') {
    s.weapon = c;
    s.kills = [];
  } else if (c.type === 'potion') {
    if (!waste) s.hp = Math.min(s.maxHp, s.hp + c.value);
    s.drank = true;
  } else if (c.type === 'monster') {
    if (!fireball) s.hp -= hpLoss(s, c, armed);
    if (armed) s.kills.push(c);
    if (s.hp > 0) s.slain++;
  } else if (c.type === 'joker' && s.hero?.charge) {
    s.charges++;
  }
  // Merchants only use up a choice until TASK-15.
  const advance = needed(s) === 0;
  if (s.hp === 0) {
    s.done = 'lost';
    s.penalty = [...s.deck, ...s.hand].reduce(
      (n, m) => n + (m?.type === 'monster' ? m.value : 0),
      0,
    );
    if (!s.practiceMoves) s.score = 0 - s.penalty;
  } else if (left(s) === 0) {
    s.done = 'won';
    if (c.type === 'potion' && s.hp === s.maxHp) s.bonus = c.value;
    if (!s.practiceMoves) s.score = s.hp + s.bonus;
  } else if (advance) {
    s.room++;
    s.avoided = false;
    fill(s, s.hand.find(Boolean));
  }
  const event = { card: c, delta: s.hp - before, advance, waste, armed };
  if (fireball) event.spell = 'fireball';
  return event;
}

export { pool, start, practice, undo, replay, randomSeed, avoid, canAvoid, play, needed, canStrike, hpLoss, left };
