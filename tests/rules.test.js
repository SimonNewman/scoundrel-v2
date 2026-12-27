import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as Rules from '../src/game/rules.js';

test('seeded deals and avoidance match the original game', () => {
  const s = Rules.start('TEST');
  assert.equal(new Set([...s.hand, ...s.deck]).size, 44);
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
});

test('armed kills limit later targets and a replacement weapon resets the limit', () => {
  const s = Rules.start('3');
  Rules.play(s, 0);
  assert.equal(Rules.play(s, 1, true).delta, 0);
  assert.equal(Rules.play(s, 2, true), undefined);
  assert.equal(Rules.play(s, 2).delta, -12);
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
  Rules.play(s, 1);
  Rules.play(s, 0);
  assert.equal(s.done, 'won');
  assert.equal(s.score, 20 + potion.value);
});
