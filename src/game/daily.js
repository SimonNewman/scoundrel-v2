import { start, replay } from './rules.js';

const KEY = 'scoundrel.daily';
const DAY = 864e5;
const FIRST = Date.parse('2026-12-27');
// Holds the history for this visit when the browser refuses to save.
let session;

export function today(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// The seed and first day are shared by all players. Changing them changes every Daily.
export const dailySeed = (date) => 'Daily ' + date;
export const dailyNumber = (date) => Math.round((Date.parse(date) - FIRST) / DAY) + 1;

// Maps each date to { moves } while unfinished, then to its result.
export function readDaily() {
  if (session) return session;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {
    // Storage can be blocked or hold invalid JSON.
  }
  return {};
}

function write(date, entry) {
  const days = { ...readDaily(), [date]: entry };
  try {
    localStorage.setItem(KEY, JSON.stringify(days));
    return true;
  } catch {
    session = days;
    return false;
  }
}

// Starts or resumes the scored attempt. Returns nothing once that day has a result.
export function openDaily(date) {
  const entry = readDaily()[date];
  if (entry && !entry.moves) return;
  if (!entry) write(date, { moves: [] });
  const s = replay(start(dailySeed(date)), entry?.moves ?? []);
  s.daily = date;
  s.moves = [...(entry?.moves ?? [])];
  return s;
}

// False when another tab has played on or finished this attempt.
export const isCurrent = (s) => readDaily()[s.daily]?.moves?.length === s.moves.length;

export function saveMove(s, move) {
  s.moves.push(move);
  return write(s.daily, s.done ? result(s) : { moves: s.moves });
}

function result(s) {
  // Net health change in each room, for the shared squares.
  const rooms = [];
  const run = start(s.seed);
  let hp = run.hp;
  for (const move of s.moves) {
    const room = run.room;
    replay(run, [move]);
    if (run.room === room && !run.done) continue;
    rooms.push(run.hp - hp);
    hp = run.hp;
  }
  const { score, avoids, slain } = s;
  return { won: s.done === 'won', score, hp: s.hp, avoids, slain, rooms };
}

// Consecutive days won up to a date. A day without a result yet does not break the streak.
export function streak(date) {
  const days = readDaily();
  const before = (d) => new Date(Date.parse(d) - DAY).toISOString().slice(0, 10);
  if (!days[date] || days[date].moves) date = before(date);
  let n = 0;
  for (; days[date]?.won; date = before(date)) n++;
  return n;
}

export const squares = (rooms) =>
  rooms.map((n, i) => (i && i % 5 === 0 ? '\n' : '') + (n >= 0 ? '🟩' : n > -8 ? '🟧' : '🟥')).join('');

export function shareText(date) {
  const r = readDaily()[date];
  return `SCOUNDREL
Daily Dungeon #${dailyNumber(date)}

${r.won ? 'Dungeon cleared' : `Fell in room ${r.rooms.length}`}
Health remaining: ${r.hp}
Rooms avoided: ${r.avoids}
Monsters defeated: ${r.slain}

Score: ${r.score}
Win streak: ${streak(date)}

${squares(r.rooms)}`;
}
