import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as Rules from '../src/game/rules.js';
import { readStats, recordRun } from '../src/game/stats.js';
import './adventure-on.js';
import { heroes } from '../src/game/heroes.js';
import { adventurePool } from '../src/game/deck.js';
import * as Save from '../src/game/save.js';
import * as Daily from '../src/game/daily.js';
import { achievements, award, readUnlocked } from '../src/game/achievements.js';

test('Practice can rewind avoidance, room changes and weapon history without shifting the deal', () => {
  let s = Rules.practice('BATTLE');
  Rules.play(s, 0);
  Rules.play(s, 3, true);
  Rules.play(s, 2);
  const room = s.hand.slice();
  const scene = s.scene;
  Rules.avoid(s);
  const avoided = s.hand.slice();
  const nextScene = s.scene;
  assert.equal(Rules.avoid(s), false);
  s = Rules.undo(s);
  assert.deepEqual(s.hand, room);
  assert.equal(s.scene, scene);
  assert(Rules.canAvoid(s));
  s = Rules.undo(s);
  assert.equal(s.room, 1);
  assert.equal(s.hp, 16);
  assert.equal(s.weapon.name, 'Warhammer');
  assert.equal(s.kills[0].name, 'Void Mage');
  assert.equal(Rules.canAvoid(s), false);
  Rules.play(s, 2);
  Rules.avoid(s);
  assert.deepEqual(s.hand, avoided);
  assert.equal(s.scene, nextScene);
  while (s.practiceMoves.length) s = Rules.undo(s);
  assert.deepEqual(s.hand, Rules.start('BATTLE').hand);
  assert.equal(s.weapon, null);
  assert.equal(Rules.undo(s), s);
});

test('Practice restores potion restrictions and can undo a loss without scoring', () => {
  const s = Rules.practice('PLAY');
  Rules.play(s, 0);
  Rules.play(s, 2);
  Rules.play(s, 3);
  const prior = Rules.undo(s);
  assert(prior.drank);
  assert(Rules.play(prior, 3).waste);
  const loss = Rules.practice('TEST');
  Rules.play(loss, 3);
  Rules.play(loss, 2);
  assert.equal(loss.done, 'lost');
  assert.equal(loss.score, null);
  const live = Rules.undo(loss);
  assert.equal(live.done, null);
  assert.equal(live.hp, 8);
  assert.equal(live.hand[2].name, 'War Troll');
  const classic = Rules.start('TEST');
  Rules.play(classic, 3);
  assert.equal(Rules.undo(classic), classic);
});

test('Classic starts at 20 HP with only the 44 standard cards', () => {
  const s = Rules.start('classic');
  assert.equal(s.hp, 20);
  assert.equal(s.weapon, null);
  assert.equal(Rules.left(s), 44);
  const values = (type) => [...s.hand, ...s.deck]
    .filter((c) => c.type === type)
    .map((c) => c.value)
    .sort((a, b) => a - b);
  assert.deepEqual(values('monster'), Array.from({ length: 26 }, (_, i) => 2 + Math.floor(i / 2)));
  for (const type of ['weapon', 'potion'])
    assert.deepEqual(values(type), [2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('seeded deals and avoidance match the original game', () => {
  const s = Rules.start('TEST');
  assert.deepEqual([...s.hand, ...s.deck].map((c) => c.id), [
    35, 11, 14, 21, 8, 2, 25, 10, 23, 24, 43, 32, 29, 26, 6, 7, 9, 34, 30, 0, 5, 3,
    1, 18, 38, 40, 28, 19, 20, 13, 31, 41, 36, 12, 42, 22, 37, 33, 39, 15, 4, 17, 27, 16,
  ]);
  assert.deepEqual(
    s.hand.map((c) => c.name),
    ['Herb Vial', 'Dire Wolf', 'War Troll', 'Hydra'],
  );
  assert.deepEqual(s.deck, Rules.start(' test ').deck);
  assert.equal(s.scene, 0);
  const hand = s.hand.slice();
  assert.ok(Rules.avoid(s));
  assert.deepEqual(s.deck.slice(-4), hand);
  assert.equal(s.scene, 1);
  assert.equal(Rules.avoid(s), false);
  const held = s.hand[2];
  Rules.play(s, 0);
  Rules.play(s, 1);
  Rules.play(s, 3);
  assert.equal(s.hand[2], held);
  assert.equal(s.held, held.id);
  assert.equal(Rules.canAvoid(s), true);
});

test('a 5 weapon blocks 5 against both 11s, including the equal target', () => {
  const weapon = Rules.pool.find((c) => c.type === 'weapon' && c.value === 5);
  const jacks = Rules.pool.filter((c) => c.type === 'monster' && c.value === 11);
  const s = Rules.start('combat', [weapon, ...jacks]);
  assert.equal(Rules.play(s, 1, true), undefined);
  Rules.play(s, 0);
  assert.equal(Rules.play(s, 1, true).delta, -6);
  assert.equal(Rules.play(s, 2, true).delta, -6);
  assert.equal(s.score, 8);
});

test('armed and barehanded previews match the HP lost even on lethal hits', () => {
  for (const armed of [true, false]) {
    const s = Rules.start('223');
    Rules.play(s, 0);
    Rules.play(s, 1);
    const loss = Rules.hpLoss(s, s.hand[2], armed);
    assert.equal(loss, 8);
    assert.equal(Rules.play(s, 2, armed).delta, -loss);
    assert.equal(s.done, 'lost');
  }
});

test('armed kills limit later targets and a replacement weapon resets the limit', () => {
  const s = Rules.start('3');
  Rules.play(s, 0);
  assert.equal(Rules.play(s, 1, true).delta, 0);
  assert.equal(Rules.play(s, 2, true), undefined);
  assert.equal(Rules.play(s, 2).delta, -12);
  assert.equal(s.kills.at(-1).value, 3);
  assert.equal(s.room, 2);
  assert.equal(s.held, s.hand[3].id);
  assert.equal(Rules.canStrike(s, s.hand[3]), false);
  const weapon = Rules.pool.find((c) => c.type === 'weapon');
  s.hand[0] = weapon;
  Rules.play(s, 0);
  assert.equal(Rules.canStrike(s, s.hand[3]), true);
});

test('only the first potion in a room heals', () => {
  const s = Rules.start('PLAY');
  Rules.play(s, 0);
  assert.equal(Rules.avoid(s), false);
  assert.equal(Rules.play(s, 2).delta, 5);
  assert.equal(Rules.play(s, 3).waste, true);
  assert.equal(s.hp, 16);
  assert.equal(s.drank, false);
});

test('death counts remaining monster damage and stops play', () => {
  const s = Rules.start('TEST');
  Rules.play(s, 3);
  Rules.play(s, 2);
  assert.equal(s.done, 'lost');
  assert.equal(s.hp, 0);
  assert.equal(s.penalty, 187);
  assert.equal(s.score, -187);
  assert.equal(Rules.play(s, 1), undefined);
});

test('the last room has two cards and awards a full-health potion bonus', () => {
  const weapon = Rules.pool.find((c) => c.type === 'weapon');
  const potion = Rules.pool.find((c) => c.type === 'potion');
  const s = Rules.start('end', [...Array(43).fill(weapon), potion]);
  for (let room = 1; room < 15; room++) {
    for (let i = 0; i < 3; i++) Rules.play(s, i);
  }
  assert.equal(s.room, 15);
  assert.equal(Rules.needed(s), 2);
  assert.equal(Rules.left(s), 2);
  assert.equal(Rules.avoid(s), false);
  Rules.play(s, 1);
  Rules.play(s, 0);
  assert.equal(s.done, 'won');
  assert.equal(s.score, 20 + potion.value);
});

test('a final potion must reach the health cap to earn its full bonus', () => {
  const potion = Rules.pool.find((c) => c.type === 'potion' && c.value === 5);
  for (const damage of [4, 5, 6]) {
    const monster = Rules.pool.find((c) => c.type === 'monster' && c.value === damage);
    const s = Rules.start('finish', [monster, potion]);
    Rules.play(s, 0);
    Rules.play(s, 1);
    assert.equal(s.done, 'won');
    assert.equal(s.hp, damage === 6 ? 19 : 20);
    assert.equal(s.score, damage === 6 ? 19 : 25);
  }
});

test('statistics add up runs and survive blocked or damaged storage', () => {
  let saved = null;
  globalThis.localStorage = { getItem: () => saved, setItem: (_, value) => (saved = value) };
  try {
    assert.deepEqual(readStats(), { runs: 0, wins: 0, slain: 0, total: 0, best: null });
    assert(recordRun({ done: 'lost', slain: 3, score: -187 }));
    assert.equal(readStats().best, -187);
    assert(recordRun({ done: 'won', slain: 26, score: 12 }));
    assert(recordRun({ done: 'lost', slain: 10, score: -50 }));
    assert.deepEqual(readStats(), { runs: 3, wins: 1, slain: 39, total: -225, best: 12 });
    for (saved of ['{broken', 'null', '{"runs":"x"}']) assert.equal(readStats().runs, 0);
    globalThis.localStorage = undefined;
    assert.equal(readStats().runs, 0);
    assert.equal(recordRun({ done: 'won', slain: 26, score: 1 }), false);
  } finally {
    delete globalThis.localStorage;
  }
});

test('achievements unlock on their exact requirement', () => {
  const earned = (changes, event) => {
    const s = { ...Rules.start('goals'), ...changes };
    return achievements.filter((a) => a.test(s, event)).map((a) => a.id);
  };
  const win = { done: 'won', slain: 26, avoids: 1, hp: 7, score: 7 };
  const base = ['first-blood', 'dungeon-delver'];
  assert.deepEqual(earned({}), []);
  assert.deepEqual(earned({ slain: 1 }), ['first-blood']);
  assert.deepEqual(earned(win), base);
  assert.deepEqual(earned({ ...win, hp: 1, score: 1 }), [...base, 'against-all-odds']);
  assert.deepEqual(earned({ ...win, hp: 20, score: 29 }), [...base, 'unscathed']);
  assert.deepEqual(earned({ ...win, hp: 20, score: 30 }), [...base, 'unscathed', 'perfect-score']);
  assert.deepEqual(earned({ ...win, avoids: 0 }), [...base, 'true-scoundrel']);
  assert.deepEqual(earned({ avoids: 4 }), []);
  assert.deepEqual(earned({ avoids: 5 }), ['pacifists-luck']);
  assert.deepEqual(earned({ kills: Array(5) }), []);
  assert.deepEqual(earned({ kills: Array(6) }), ['master-swordsman']);
  const hit = (value, armed) => earned({}, { card: { type: 'monster', value }, armed });
  assert.deepEqual(hit(14, false), ['david-and-goliath']);
  assert.deepEqual(hit(14, true), []);
  assert.deepEqual(hit(13, false), []);
});

test('achievements unlock once, persist and ignore a fatal blow', () => {
  let saved = '{broken';
  globalThis.localStorage = { getItem: () => saved, setItem: (_, value) => (saved = value) };
  try {
    const ace = Rules.pool.find((c) => c.type === 'monster' && c.value === 14);
    const s = Rules.start('aces', [ace, ace, ace, ace]);
    assert.deepEqual(award(s, Rules.play(s, 0)), ['first-blood', 'david-and-goliath']);
    assert.deepEqual(JSON.parse(saved), ['first-blood', 'david-and-goliath']);
    assert.deepEqual(award(s), []);
    s.kills = Array(6);
    assert.deepEqual(award(s, Rules.play(s, 1)), []);
    const avoider = Rules.start('avoid');
    assert.equal(avoider.avoids, 0);
    Rules.avoid(avoider);
    Rules.avoid(avoider);
    assert.equal(avoider.avoids, 1);
    globalThis.localStorage = undefined;
    avoider.avoids = 5;
    assert.deepEqual(award(avoider), ['pacifists-luck']);
    assert.deepEqual(award(avoider), []);
    assert(readUnlocked().has('first-blood'));
  } finally {
    delete globalThis.localStorage;
  }
});

test('Daily uses the local date, resumes its first attempt and keeps the result', () => {
  let saved = null;
  globalThis.localStorage = { getItem: () => saved, setItem: (_, value) => (saved = value) };
  try {
    const date = Daily.today(new Date(2026, 11, 28, 0, 5));
    assert.equal(date, '2026-12-28');
    assert.equal(Daily.today(new Date(2026, 11, 28, 23, 55)), date);
    assert.equal(Daily.dailyNumber(date), 2);
    let s = Daily.openDaily(date);
    assert.deepEqual(s.deck, Rules.start('Daily 2026-12-28').deck);
    assert.notDeepEqual(s.deck, Rules.start('Daily 2026-12-29').deck);
    const behind = Daily.openDaily(date);
    Rules.avoid(s);
    assert(Daily.saveMove(s, { avoid: true }));
    assert(Daily.isCurrent(s));
    assert.equal(Daily.isCurrent(behind), false);
    s = Daily.openDaily(date);
    assert.equal(s.avoids, 1);
    while (!s.done) {
      const index = s.hand.findIndex((c) => c?.type === 'monster');
      const move = { index: index < 0 ? s.hand.findIndex(Boolean) : index, armed: false };
      Rules.play(s, move.index);
      Daily.saveMove(s, move);
      if (!s.done) assert.deepEqual(Daily.openDaily(date).hand, s.hand);
    }
    const result = Daily.readDaily()[date];
    assert.equal(result.score, s.score);
    assert.equal(result.rooms.length, s.room);
    assert.equal(result.rooms.reduce((a, b) => a + b, 20), s.hp);
    assert.equal(Daily.openDaily(date), undefined);
    assert.equal(Daily.isCurrent(s), false);
  } finally {
    delete globalThis.localStorage;
  }
});

test('Daily streaks cross months and appear in the shared summary', () => {
  const rooms = [0, 2, -7, 0, -8, 1, 0];
  const win = { won: true, score: 7, hp: 7, avoids: 3, slain: 26, rooms };
  const days = { '2027-02-28': win, '2027-03-01': win, '2027-03-02': win };
  globalThis.localStorage = { getItem: () => JSON.stringify(days) };
  try {
    assert.equal(Daily.streak('2027-03-02'), 3);
    assert.equal(Daily.streak('2027-03-03'), 3);
    days['2027-03-03'] = { moves: [] };
    assert.equal(Daily.streak('2027-03-03'), 3);
    assert.equal(Daily.streak('2027-03-04'), 0);
    days['2027-03-03'] = { ...win, won: false };
    assert.equal(Daily.streak('2027-03-03'), 0);
    assert.equal(
      Daily.shareText('2027-03-02'),
      'SCOUNDREL\nDaily Dungeon #66\n\nDungeon cleared\nHealth remaining: 7\nRooms avoided: 3\nMonsters defeated: 26\n\nScore: 7\nWin streak: 3\n\n🟩🟩🟧🟩🟥\n🟩🟩',
    );
  } finally {
    delete globalThis.localStorage;
  }
});

test('every deck size plays to exhaustion in four-card rooms', () => {
  const weapon = Rules.pool.find((c) => c.type === 'weapon');
  for (const [size, rooms, last] of [[44, 15, 2], [46, 16, 1], [48, 16, 3], [50, 17, 2], [52, 18, 1], [54, 18, 3]]) {
    const s = Rules.start('size', Array(size).fill(weapon));
    assert.equal(s.rooms, rooms);
    let played = 0;
    while (!s.done) {
      const cards = Rules.left(s);
      assert.equal(s.hand.length, Math.min(4, cards));
      assert.equal(Rules.needed(s), s.room === rooms ? last : 3);
      // Avoiding with an empty deck would only deal the same cards again.
      assert.equal(Rules.canAvoid(s), cards > 4);
      for (const room = s.room; s.room === room && !s.done; played++)
        Rules.play(s, s.hand.findIndex(Boolean));
    }
    assert.deepEqual([s.done, played, s.room], ['won', size, rooms]);
  }
});

test('Adventure decks depend on the class and leave Classic deals alone', () => {
  const count = (s, type) => [...s.hand, ...s.deck].filter((c) => c.type === type).length;
  for (const hero of heroes) {
    const s = Rules.start('TEST', undefined, hero);
    const scoundrel = hero.id === 'scoundrel';
    assert.equal(s.hp, hero.id === 'knight' ? 25 : 20);
    assert.deepEqual([s.weapon, s.kills], [null, []]);
    assert.equal(count(s, 'joker'), scoundrel ? 0 : 2);
    assert.equal(count(s, 'merchant'), 0);
    assert.equal(count(s, 'monster'), 26);
    assert.equal(Rules.left(s), scoundrel ? 44 : 46);
    assert.equal(new Set(adventurePool(hero).map((c) => c.id)).size, Rules.left(s));
    assert.deepEqual(s.deck, Rules.start(' test ', undefined, hero).deck);
  }
  const classic = Rules.start('TEST');
  assert.equal(classic.hero, undefined);
  assert.equal(count(classic, 'merchant') + count(classic, 'joker'), 0);
});

test('each played Joker grants one class charge and spending stops at zero', () => {
  for (const [id, type, start] of [['wizard', 'spell', 1], ['ranger', 'tactical', 0], ['knight', 'shield', 1]]) {
    const hero = heroes.find((h) => h.id === id);
    const jokers = adventurePool(hero).filter((c) => c.type === 'joker');
    const s = Rules.start(id, [...jokers, ...Rules.pool.slice(0, 4)], hero);
    assert.equal(s.hero.charge.type, type);
    assert.equal(s.charges, start);
    assert.equal(Rules.play(s, 0, true), undefined);
    assert.equal(s.charges, start);
    Rules.play(s, 0);
    assert.equal(Rules.play(s, 0), undefined);
    assert.equal(s.charges, start + 1);
    Rules.play(s, 2);
    Rules.play(s, 3);
    assert.equal(s.room, 2);
    assert.equal(s.charges, start + 1);
    Rules.play(s, 1);
    assert.equal(s.charges, start + 2);
    for (let n = start + 2; n > 0; n--) {
      assert.equal(Rules.spendCharge(s), true);
      assert.equal(s.charges, n - 1);
    }
    assert.equal(Rules.spendCharge(s), false);
    assert.equal(s.charges, 0);
    assert.equal(Rules.start(id, undefined, hero).charges, start);
  }
});

test('avoiding Jokers grants nothing and a finished run cannot spend charges', () => {
  const hero = heroes.find((h) => h.id === 'ranger');
  const jokers = adventurePool(hero).filter((c) => c.type === 'joker');
  const s = Rules.start('avoid', [...jokers, ...Rules.pool.slice(0, 3)], hero);
  assert(Rules.avoid(s));
  assert.equal(s.charges, 0);
  while (!s.done) Rules.play(s, s.hand.findIndex(Boolean));
  assert.equal(s.charges, 2);
  assert.equal(Rules.spendCharge(s), false);
  assert.equal(s.charges, 2);
});

test('Classic and Adventure Scoundrel have no charges to spend', () => {
  for (const hero of [undefined, heroes[0]]) {
    const s = Rules.start('TEST', undefined, hero);
    assert.equal(s.charges, 0);
    assert.equal(Rules.spendCharge(s), false);
  }
});

test('both Jokers use a choice each without harm, and healing stops at class health', () => {
  const knight = heroes.find((h) => h.id === 'knight');
  const jokers = adventurePool(knight).filter((c) => c.type === 'joker');
  const monster = Rules.pool.find((c) => c.type === 'monster' && c.value === 3);
  const potion = Rules.pool.find((c) => c.type === 'potion' && c.value === 10);
  const s = Rules.start('knight', [...jokers, monster, potion], knight);
  assert.deepEqual([Rules.play(s, 0).delta, Rules.play(s, 1).delta], [0, 0]);
  assert.deepEqual([s.hp, s.slain, s.taken], [25, 0, 2]);
  assert.equal(Rules.play(s, 2).delta, -3);
  assert.equal(Rules.play(s, 0).delta, 3);
  assert.deepEqual([s.done, s.hp, s.score], ['won', 25, 35]);
});

const wizard = heroes.find((h) => h.id === 'wizard');

test('Fireball resolves a monster, preserves the weapon limit and can win the final room', () => {
  const [axe, small, boss] = [['weapon', 3], ['monster', 4], ['monster', 14]].map(
    ([type, value]) => Rules.pool.find((c) => c.type === type && c.value === value),
  );
  const s = Rules.start('fire', [axe, small, boss], wizard);
  assert(wizard.playable);
  assert.deepEqual([s.hp, s.charges], [20, 1]);
  Rules.play(s, 0);
  Rules.play(s, 1, true);
  assert.equal(Rules.canStrike(s, boss), false);
  const event = Rules.castSpell(s, 'fireball', 2);
  assert.deepEqual([event.card, event.delta, event.spell], [boss, 0, 'fireball']);
  assert.deepEqual([s.hp, s.charges, s.slain, s.taken], [19, 0, 2, 3]);
  assert.deepEqual([s.weapon, s.kills, s.score, s.done], [axe, [small], 19, 'won']);
});

test('Restoration caps healing without using a potion or another room choice', () => {
  for (const [damage, healed] of [[4, 4], [14, 10]]) {
    const s = Rules.start('heal', undefined, wizard);
    s.hp -= damage;
    const event = Rules.castSpell(s, 'restoration');
    assert.deepEqual([event.delta, s.hp, s.charges], [healed, 20 - damage + healed, 0]);
    assert.deepEqual([s.drank, s.taken, s.room], [false, 0, 1]);
    assert.equal(Rules.castSpell(s, 'restoration'), undefined);
  }
});

test('Enchantment removes the weapon restriction and replay restores both utility spells', () => {
  // Dagger, Hydra, Joker, Red Dragon.
  const s = Rules.start('47892', undefined, wizard);
  Rules.play(s, 0);
  Rules.play(s, 1, true);
  assert.equal(Rules.canStrike(s, s.hand[3]), false);
  const weapon = s.weapon;
  Rules.castSpell(s, 'enchantment');
  assert.equal(Rules.canStrike(s, s.hand[3]), true);
  assert.equal(s.weapon, weapon);
  assert.deepEqual([s.charges, s.taken, s.slain], [0, 2, 1]);
  Rules.play(s, 2);
  Rules.castSpell(s, 'restoration');
  const replayed = Rules.replay(Rules.start('47892', undefined, wizard), [
    { index: 0 }, { index: 1, armed: true }, { spell: 'enchantment' },
    { index: 2 }, { spell: 'restoration' },
  ]);
  for (const run of [s, replayed]) {
    assert.deepEqual([run.hp, run.charges, run.room, run.kills, run.weapon], [20, 0, 2, [], weapon]);
  }
});

test('invalid spells cannot change a run or waste a charge', () => {
  const s = Rules.start('901', undefined, wizard);
  for (const spell of ['fireball', 'enchantment', 'restoration', 'unknown'])
    assert.equal(Rules.castSpell(s, spell, 0), undefined);
  assert.equal(Rules.castSpell(s, 'fireball', 99), undefined);
  assert.deepEqual([s.charges, s.taken, Rules.left(s)], [1, 0, 46]);
  Rules.castSpell(s, 'fireball', 3);
  assert.equal(Rules.castSpell(s, 'fireball', 3), undefined);
  assert.deepEqual([s.charges, s.taken, s.slain], [0, 1, 1]);
  for (const hero of [undefined, ...heroes.filter((h) => h !== wizard)]) {
    const other = Rules.start('other', Rules.pool.slice(0, 4), hero);
    other.hp = 5;
    const before = other.charges;
    assert.equal(Rules.castSpell(other, 'fireball', 0), undefined);
    assert.equal(Rules.castSpell(other, 'restoration'), undefined);
    assert.deepEqual([other.hp, other.charges, other.taken], [5, before, 0]);
  }
});

const ranger = heroes.find((h) => h.id === 'ranger');

test('Carry stores one supply for free, reuses the slot and respects the potion limit', () => {
  const [blade, tonic, spare, rat, other] = [26, 35, 36, 0, 1].map((i) => Rules.pool[i]);
  const s = Rules.start('pack', [blade, tonic, spare, rat, other], ranger);
  assert(ranger.playable);
  assert.equal(s.hp, 20);
  assert.equal(s.charges, 0);
  assert.equal(Rules.useTactic(s, 'carry', 3), undefined);
  assert.equal(Rules.useTactic(s, 'carry', 0).card, blade);
  assert.equal(s.weapon, null);
  assert.equal(s.backpack, blade);
  assert.equal(Rules.useTactic(s, 'carry', 1), undefined);
  Rules.useTactic(s, 'unpack');
  assert.equal(s.weapon, blade);
  assert.equal(s.taken, 1);
  assert.equal(s.backpack, null);
  s.hp = 14;
  Rules.play(s, 1);
  assert.equal(s.hp, 16);
  const event = Rules.useTactic(s, 'carry', 2);
  assert(event.advance && !event.waste);
  assert.equal(s.hp, 16);
  assert.equal(s.backpack, spare);
  Rules.useTactic(s, 'unpack');
  assert.equal(s.hp, 19);
  assert(s.drank);
  assert.equal(s.taken, 0);
  assert.equal(s.charges, 0);
});

test('a stored potion cannot bypass the room limit or earn a final potion bonus', () => {
  const s = Rules.start('limit', [35, 36, 0, 1].map((i) => Rules.pool[i]), ranger);
  Rules.useTactic(s, 'carry', 0);
  Rules.play(s, 1);
  assert.equal(Rules.useTactic(s, 'unpack'), undefined);
  assert.equal(s.backpack, Rules.pool[35]);
  const last = Rules.start('last', [Rules.pool[35]], ranger);
  Rules.useTactic(last, 'carry', 0);
  assert.equal(last.done, 'won');
  assert.equal(last.bonus, 0);
  assert.equal(Rules.useTactic(last, 'unpack'), undefined);
});

test('Distract pins one monster through two choices, then releases it', () => {
  const s = Rules.start('trap', Rules.pool.slice(0, 6), ranger);
  const monster = s.hand[2];
  assert.equal(Rules.useTactic(s, 'distract', 2), undefined);
  s.charges = 2;
  Rules.useTactic(s, 'distract', 2);
  assert.equal(s.charges, 1);
  assert.equal(Rules.needed(s), 2);
  assert.equal(Rules.avoid(s), false);
  assert.equal(Rules.play(s, 2), undefined);
  assert.equal(Rules.useTactic(s, 'banish', 2), undefined);
  assert.equal(Rules.useTactic(s, 'distract', 1), undefined);
  assert.equal(s.charges, 1);
  assert.equal(Rules.play(s, 0).advance, false);
  assert.equal(Rules.play(s, 1).advance, true);
  assert.equal(s.room, 2);
  assert.equal(s.rooms, 3);
  assert.equal(s.slain, 2);
  assert.equal(s.pinned, null);
  assert.equal(s.hand[2], monster);
  assert.equal(Rules.play(s, 2).card, monster);
});

test('Banish moves a monster to the bottom without combat or a kill', () => {
  const s = Rules.start('17', undefined, ranger);
  const target = s.hand[3];
  Rules.play(s, 2);
  assert.equal(Rules.useTactic(s, 'banish', 0), undefined);
  assert.equal(Rules.useTactic(s, 'distract', 3), undefined);
  Rules.useTactic(s, 'banish', 3);
  assert.equal(s.deck.at(-1), target);
  assert.equal(s.hand[3], null);
  assert.equal(s.hp, 20);
  assert.equal(s.slain, 0);
  assert.equal(s.taken, 2);
  assert.equal(s.charges, 0);
  assert.equal(Rules.left(s), 45);
});

test('Scout spends on reveal and only accepts a permutation of the revealed cards', () => {
  const s = Rules.start('901', undefined, ranger);
  const [first, second, third, ...rest] = s.deck;
  assert.equal(Rules.useTactic(s, 'carry', 0), undefined);
  Rules.play(s, 0);
  Rules.play(s, 2);
  Rules.useTactic(s, 'scout');
  assert.equal(s.charges, 1);
  assert(s.scouting);
  assert.equal(Rules.useTactic(s, 'scout'), undefined);
  for (const order of [[0, 0, 1], [0, 1], [3, 1, 2], null])
    assert.equal(Rules.useTactic(s, 'reorder', undefined, order), undefined);
  assert.deepEqual(s.deck, [first, second, third, ...rest]);
  Rules.useTactic(s, 'reorder', undefined, [2, 0, 1]);
  assert.deepEqual(s.deck, [third, first, second, ...rest]);
  assert.equal(s.charges, 1);
  assert.equal(s.taken, 2);
  assert.equal(s.scouting, false);
  Rules.useTactic(s, 'scout');
  Rules.play(s, 1);
  assert.equal(s.scouting, false);
  assert.equal(Rules.useTactic(s, 'reorder', undefined, [1, 0, 2]), undefined);
});

test('Scout handles a short deck and tactics cannot leak to another class', () => {
  const s = Rules.start('short', Rules.pool.slice(0, 6), ranger);
  s.charges = 2;
  Rules.useTactic(s, 'scout');
  Rules.useTactic(s, 'reorder', undefined, [1, 0]);
  assert.deepEqual(s.deck, [Rules.pool[5], Rules.pool[4]]);
  Rules.useTactic(s, 'scout');
  Rules.avoid(s);
  assert.equal(s.scouting, false);
  const empty = Rules.start('empty', Rules.pool.slice(0, 2), ranger);
  empty.charges = 1;
  for (const tactic of ['scout', 'banish', 'distract'])
    assert.equal(Rules.useTactic(empty, tactic, 0), undefined);
  assert.equal(empty.charges, 1);
  const mage = Rules.start('17', undefined, wizard);
  for (const tactic of ['carry', 'unpack', 'banish', 'distract', 'scout', 'reorder'])
    assert.equal(Rules.useTactic(mage, tactic, tactic === 'carry' ? 0 : 3), undefined);
  assert.equal(mage.charges, 1);
});

test('a saved run resumes in the same position, and stale or damaged saves are ignored', () => {
  const store = {};
  globalThis.localStorage = {
    getItem: (key) => store[key] ?? null,
    setItem: (key, value) => { store[key] = value; },
    removeItem: (key) => { delete store[key]; },
  };
  const same = (a, b) => {
    for (const key of ['seed', 'hero', 'hp', 'charges', 'weapon', 'kills', 'slain', 'room', 'taken', 'drank', 'avoided', 'avoids', 'held', 'scene', 'hand', 'deck', 'moves', 'practiceMoves'])
      assert.deepEqual(a[key], b[key], key);
  };
  try {
    assert.equal(Save.openRun(), undefined);
    for (const [practice, hero, name] of [[false, undefined, 'Classic'], [true, undefined, 'Practice'], [false, heroes[0], 'Adventure']]) {
      const s = Save.createRun('BATTLE', practice, hero);
      assert.equal(Save.runName(s), name);
      Rules.avoid(s);
      Save.saveRun(s, { avoid: true });
      while (!s.done) {
        same(Save.openRun(), s);
        assert(Save.isCurrentRun(s));
        const index = s.hand.findIndex(Boolean);
        const armed = s.hand[index].type === 'monster' && Rules.canStrike(s, s.hand[index]);
        Rules.play(s, index, armed);
        Save.saveRun(s, { index, armed });
      }
      assert.deepEqual(store, {});
      assert.equal(Save.openRun(), undefined);
    }

    const mage = Save.createRun('901', false, wizard);
    Rules.castSpell(mage, 'fireball', 3);
    Save.saveRun(mage, { spell: 'fireball', index: 3 });
    same(Save.openRun(), mage);

    const trail = Save.createRun('901', false, ranger);
    const moves = [
      { index: 0 }, { index: 2 }, { tactic: 'scout' },
      { tactic: 'reorder', order: [1, 0, 2] }, { index: 1 },
      { tactic: 'distract', index: 3 }, { tactic: 'carry', index: 0 },
      { tactic: 'unpack' },
    ];
    for (const move of moves) {
      Rules.replay(trail, [move]);
      Save.saveRun(trail, move);
      const restored = Save.openRun();
      same(restored, trail);
      for (const key of ['charges', 'backpack', 'pinned', 'scouting', 'weapon'])
        assert.deepEqual(restored[key], trail[key]);
    }
    assert.equal(trail.pinned, 3);
    assert.equal(trail.weapon.name, 'Dagger');

    const s = Save.createRun('BATTLE');
    const tab = Save.openRun();
    Rules.play(s, 0);
    Save.saveRun(s, { index: 0 });
    assert(Save.isCurrentRun(s));
    assert.equal(Save.isCurrentRun(tab), false);
    const [key] = Object.keys(store);
    const saved = store[key];
    for (const change of [{ cards: 'other rules' }, { moves: null }, { hero: 'wizard' }]) {
      store[key] = JSON.stringify({ ...JSON.parse(saved), ...change });
      assert.equal(Save.openRun(), undefined);
    }
    store[key] = '{';
    assert.equal(Save.openRun(), undefined);
    Save.createRun('OTHER');
    assert.equal(Save.isCurrentRun(s), false);
    delete store[key];
    assert.equal(Save.isCurrentRun(s), false);
  } finally {
    delete globalThis.localStorage;
  }
});

test('an unfinished run lasts for the visit when storage is blocked', () => {
  const s = Save.createRun('BATTLE');
  Rules.play(s, 0);
  Save.saveRun(s, { index: 0 });
  assert.equal(Save.openRun().hp, s.hp);
  assert(Save.isCurrentRun(s));
});
