import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { adventurePool, pool } from '../src/game/deck.js';
import { heroes } from '../src/game/heroes.js';

// The two charge cards intentionally share the Shrine. Every Classic card has its own file.
const cards = adventurePool(heroes.find((hero) => hero.charge));
assert.equal(new Set(pool.map((card) => card.art)).size, pool.length);
const expected = new Set([...cards, ...heroes].map((item) => item.art + '.webp'));
expected.add('icons/bare-hands.webp');
expected.add('icons/deck.webp');
for (const hero of heroes) {
  const group = { wizard: 'magic', ranger: 'tactics' }[hero.id];
  if (group) for (const [name] of hero.abilities) expected.add(group + '/' + name + '.webp');
}

const root = new URL('../src/assets/images/art/', import.meta.url);
const files = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap(({ name }) => readdirSync(new URL(name + '/', root))
    .filter((file) => file.endsWith('.webp')).map((file) => name + '/' + file));
assert.deepEqual(new Set(files), expected, 'the game should bundle exactly the artwork it uses');
