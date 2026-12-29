import assert from 'node:assert/strict';
import test from 'node:test';
import { firstRoom } from '../src/landing/encounter.js';

test('the exported faces match the Classic deal and the guided room opens with the blade', () => {
  const room = firstRoom();
  assert.deepEqual(room.cards.map(({name, value}) => [name, value]), [
    ['Frostfang', 9], ['Remedy', 4], ['Elder Root', 8], ['Red Dragon', 14],
  ]);
  assert.equal(room.health, 20);
  assert.equal(room.carried, undefined);
  assert.equal(room.choose(2), undefined);
  assert.equal(room.choose(1), undefined);
  room.choose(0);
  assert.equal(room.weapon, room.cards[0]);
  assert.equal(room.choose(0), undefined);
  assert.equal(room.choose(1), undefined);
  assert.equal(room.action(2).label, 'Strike · 0 HP');
  assert.equal(room.action(3).label, 'Strike · −5 HP');
});

for (const [first, last, label, health, carried, limit] of [
  [2, 3, 'Fists · −14 HP', 6, 'Remedy', 8],
  [2, 1, 'Drink · +0 HP', 20, 'Red Dragon', 8],
  [3, 2, 'Strike · 0 HP', 15, 'Remedy', 8],
  [3, 1, 'Drink · +4 HP', 19, 'Elder Root', 14],
]) {
  test(`after monster ${first}, ${label} carries ${carried} forward at ${health} HP`, () => {
    const room = firstRoom();
    room.choose(0);
    assert(room.choose(first).armed);
    assert.equal(room.health, first === 2 ? 20 : 15);
    assert.equal(room.limit, room.cards[first].value);
    assert.equal(room.action(last).label, label);
    assert(room.choose(last).advance);
    assert.equal(room.health, health);
    assert.equal(room.limit, limit);
    assert.equal(room.carried.name, carried);
    room.cards.forEach((card, i) => {
      assert.equal(room.played(i), card !== room.carried);
      assert.equal(room.choose(i), undefined);
    });
    assert.equal(firstRoom().weapon, null);
    assert.equal(firstRoom().health, 20);
  });
}
