import * as Rules from './rules.js';
import { recordRun } from './stats.js';
import { award } from './achievements.js';
import { openDaily, isCurrent, saveMove } from './daily.js';
import { createRun, openRun, saveRun, isCurrentRun, runName } from './save.js';
import { $ } from '../dom.js';
import { backdrop } from '../artwork.js';
import { sound, music } from '../effects/audio.js';
import { sleep, floatText } from '../effects/animations.js';
import { mountHome, updateHome, animateHome } from '../components/Home.js';
import { mountNavigation } from '../components/Navigation.js';
import { mountBoard, deal, updateBoard, animatePlay, animateAvoid } from '../components/Board.js';
import { clearHint } from '../components/Card.js';
import { showAvoidHint } from '../components/HUD.js';
import { renderResult } from '../components/Result.js';
import { closePanel } from '../dialogs/Dialog.js';
import { guide } from '../dialogs/Guide.js';
import { showMenu, confirm } from '../dialogs/Menu.js';
import { showDaily } from '../dialogs/Daily.js';
import { showSpells } from '../dialogs/Spells.js';
import { fight } from '../dialogs/Combat.js';
import { previewSupply } from '../dialogs/Supply.js';

let state,
  view,
  busy = false;
const isBusy = () => busy;
// Practice and Adventure stay out of Classic records.
const isScored = () => !state.practiceMoves && !state.hero;
const actions = { start, daily, home, menu, pick, undo, isBusy };

export function initGame(main) {
  mountNavigation(main, menu);
  mountHome(main, { start, resume, daily: () => showDaily(actions) });
  mountBoard(main, avoid, undo, spells);
  main.insertAdjacentHTML('beforeend', '<section id="result" hidden></section>');
  document.addEventListener('keydown', handleKey);
  home();
}

function show(page) {
  view = page;
  document.body.dataset.view = page;
  for (const id of ['play', 'home', 'result']) $(id).hidden = page !== id;
  $('guide').hidden = $('pause').hidden = page !== 'play';
  closePanel();
  clearHint();
  $('notice').textContent = '';
}

function home() {
  show('home');
  state = null;
  backdrop(7);
  music('home');
  $('hand').replaceChildren();
  $('result').replaceChildren();
  updateHome(openRun());
  animateHome();
}

function start(seed = '', practice = !!state?.practiceMoves, hero = state?.hero) {
  const begin = () => enter(createRun(seed, practice, hero));
  // The game menu has already asked before replacing the run in play.
  const saved = openRun();
  if (!saved?.moves.length || saved.id === state?.id) return begin();
  confirm(
    'Start New Run',
    `This ends your saved ${runName(saved)} run in room ${saved.room}.`,
    begin,
    'Keep Saved Run',
  );
}

function resume() {
  const saved = openRun();
  if (saved) return enter(saved);
  // Another tab may have finished it since the title screen opened.
  home();
  $('notice').textContent = 'That run is no longer saved.';
}

function enter(next, restoring) {
  state = next;
  show('play');
  music('play');
  deal(state, actions, restoring);
}

function daily(date) {
  const attempt = openDaily(date);
  // Another tab may have finished it since the dialog opened.
  if (!attempt) return showDaily(actions, date);
  enter(attempt);
}

// Stops a tab that has fallen behind from replacing newer progress.
function leaveIfStale() {
  if (state.daily ? isCurrent(state) : isCurrentRun(state)) return false;
  const message = state.daily
    ? 'This Daily attempt was continued in another tab.'
    : 'This run was continued or replaced in another tab.';
  home();
  $('notice').textContent = message;
  return true;
}

function undo() {
  if (busy || $('panel').open || !state?.practiceMoves?.length) return;
  if (leaveIfStale()) return;
  const { id } = state;
  const next = Object.assign(Rules.undo(state), { id, moves: [] });
  saveRun(next);
  enter(next, true);
}

function save(move) {
  if (state.daily) saveMove(state, move);
  else saveRun(state, move);
}

function menu() {
  if (!busy && view === 'play') showMenu(state, actions);
}

function handleKey(e) {
  if (
    e.repeat ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.target instanceof HTMLInputElement ||
    e.isComposing
  )
    return;
  const key = e.key.toLowerCase();
  if (key === 'm') $('audio').click();
  if (key === 'f') $('expand').click();
  if ($('panel').open || busy) return;
  if (key === 'h') guide();
  if (key === 'u') undo();
  if (view !== 'play') return;
  if (key === 'escape') {
    e.preventDefault();
    menu();
  }
  if (/^[1-4]$/.test(key)) pick(Number(key) - 1);
  if (key === 'a') avoid();
  if (key === 's') spells();
}

function setBusy(locked) {
  busy = locked;
  $('actions').inert = locked;
  $('guide').disabled = $('pause').disabled = locked;
  if (locked) {
    $('avoid').disabled = true;
    clearHint();
  }
  document.querySelectorAll('.slot').forEach((el) => el.classList.toggle('busy', locked));
}

async function avoid() {
  if (busy) return;
  if (!Rules.canAvoid(state)) return showAvoidHint();
  if (leaveIfStale()) return;
  setBusy(true);
  sound('avoid');
  animateAvoid();
  await sleep(480);
  Rules.avoid(state);
  save({ avoid: true });
  unlock();
  setBusy(false);
  deal(state, actions);
}

function unlock(event) {
  if (isScored()) (state.unlocked ??= []).push(...award(state, event));
}

function spells() {
  if (busy || $('panel').open || state?.hero?.id !== 'wizard' || state.done) return;
  clearHint();
  showSpells(state, (spell) => resolve(undefined, false, spell));
}

function pick(index, touch = false) {
  if (busy || state.done || !state.hand[index] || $('panel').open) return;
  const card = state.hand[index];
  if (touch) clearHint();
  if (
    card.type === 'monster' &&
    (touch || state.weapon || card.value >= state.hp || Rules.canCast(state, 'fireball', index))
  )
    fight(state, index, resolve);
  else if (touch) previewSupply(state, index, resolve);
  else resolve(index, false);
}

async function resolve(index, armed, spell) {
  if (busy || leaveIfStale()) return;
  const event = spell ? Rules.castSpell(state, spell, index) : Rules.play(state, index, armed);
  if (!event) return;
  unlock(event);
  // Save before the animations so closing the page cannot lose the result.
  save(spell ? { spell, index } : { index, armed });
  const unsaved = state.done && isScored() && !recordRun(state);
  closePanel();
  if (!event.card) {
    updateBoard(state, false);
    const healing = spell === 'restoration';
    sound(healing ? 'potion' : 'weapon');
    const box = $(healing ? 'health' : 'equipped').getBoundingClientRect();
    floatText(box, healing ? '+' + event.delta + ' HP' : 'Limit reset', healing ? '#95ffb7' : '#8be7ff');
    return;
  }
  setBusy(true);
  const highlightReward = animatePlay(index, event, state.done === 'lost');
  if (!event.advance || state.done) updateBoard(state, busy);
  await sleep(410);
  const slot = $('hand').children[index];
  slot.replaceChildren();
  slot.classList.add('empty');
  if (state.done) {
    await sleep(475);
    setBusy(false);
    show('result');
    backdrop(state.done === 'won' ? 5 : 6);
    sound(state.done);
    if (state.done === 'won') music('won');
    renderResult(state, actions);
    if (unsaved) $('notice').textContent = 'This browser could not save your progress.';
    return;
  }
  if (event.advance) await sleep(200);
  setBusy(false);
  if (event.advance) deal(state, actions);
  else updateBoard(state, busy);
  highlightReward();
}
