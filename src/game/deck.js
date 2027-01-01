const pool = [];
function add(type, value, name, group) {
  const art = group + '/' + name.toLowerCase().replaceAll(' ', '-');
  pool.push(Object.freeze({ type, value, name, art, id: pool.length }));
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
small.forEach((name, i) => add('monster', 2 + (i >> 1), name, 'minions'));
great.forEach((name, i) => add('monster', 8 + (i >> 1), name, 'bosses'));
weapons.forEach((name, i) => add('weapon', 2 + i, name, 'weapons'));
tonics.forEach((name, i) => add('potion', 2 + i, name, 'potions'));
Object.freeze(pool);
// Only classes that use charges receive Jokers. Keep them out of Classic's pool.
const jokers = [0, 1].map((n) =>
  Object.freeze({
    type: 'joker', name: 'Shrine', art: 'magic/shrine', kind: '+1 charge', rank: '♦', symbol: 'crystal',
    value: 0, id: pool.length + n,
  }),
);
const adventurePool = (hero) => hero.charge ? [...pool, ...jokers] : [...pool];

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
