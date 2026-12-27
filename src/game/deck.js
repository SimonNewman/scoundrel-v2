const pool = [];
function add(type, value, name, sheet, tile) {
  pool.push(Object.freeze({ type, value, name, sheet, tile, id: pool.length }));
}
const small = [
  'Sewer Rat',
  'Acid Slime',
  'Cave Bat',
  'Widow',
  'Maw Worm',
  'Goblin',
  'Grave Crow',
  'Husk',
  'Skeleton',
  'Imp',
  'Mimic',
  'Dire Wolf',
];
const great = [
  'Elder Root',
  'Stone Golem',
  'War Troll',
  'Werewolf',
  'Vampire',
  'Minotaur',
  'Fire Warden',
  'Void Mage',
  'Dread Knight',
  'Hydra',
  'Archfiend',
  'Lich King',
  'Red Dragon',
  'Doom Lord',
];
const weapons = [
  'Dagger',
  'Hand Axe',
  'Shortsword',
  'Iron Mace',
  'Longsword',
  'Warhammer',
  'Storm Axe',
  'Frostfang',
  'Dawnbreaker',
];
const tonics = [
  'Herb Vial',
  'Dewdrop',
  'Remedy',
  'Balm',
  'Life Tonic',
  'Moondew',
  'Ambrosia',
  'Soul Elixir',
  'Panacea',
];
small.forEach((name, i) => add('monster', 2 + (i >> 1), name, 'minions', i));
great.forEach((name, i) => add('monster', 8 + (i >> 1), name, 'bosses', i));
weapons.forEach((name, i) => add('weapon', 2 + i, name, 'weapons', i));
tonics.forEach((name, i) => add('potion', 2 + i, name, 'potions', i));
Object.freeze(pool);
// Adventure extras. They stay out of the pool so Classic seeds keep their deals.
const extra = (type, name, kind, rank, symbol, n) =>
  Object.freeze({ type, name, kind, rank, symbol, value: 0, id: pool.length + n });
const merchants = [
  extra('merchant', 'Merchant', 'K Hearts', 'K', 'crown', 0),
  extra('merchant', 'Merchant', 'K Diamonds', 'K', 'crown', 1),
];
const jokers = [
  extra('joker', 'Joker', 'Ability', '★', 'dice', 2),
  extra('joker', 'Joker', 'Ability', '★', 'dice', 3),
];
// The Scoundrel has no abilities to charge, so gets no Jokers.
const adventurePool = (hero) => [...pool, ...merchants, ...(hero.id === 'scoundrel' ? [] : jokers)];
function randomSeed() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const code = Array.from(bytes, (b) => chars[b & 31]).join('');
  return code.slice(0, 4) + '-' + code.slice(4);
}
// FNV-1a over UTF-16, then Mulberry32. Separate streams keep the deal
// independent of the scenery, sound and animation timing.
function stream(key) {
  let x = 2166136261;
  for (let i = 0; i < key.length; i++) x = Math.imul(x ^ key.charCodeAt(i), 16777619);
  return () => {
    x = (x + 0x6d2b79f5) | 0;
    let t = Math.imul(x ^ (x >>> 15), x | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(pack, random) {
  for (let i = pack.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pack[i], pack[j]] = [pack[j], pack[i]];
  }
  return pack;
}

export { pool, adventurePool, randomSeed, stream, shuffle };
