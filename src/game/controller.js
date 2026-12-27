import * as Rules from './rules.js';
import { recordRun } from './stats.js';
import { award } from './achievements.js';
import { openDaily, isCurrent, saveMove } from './daily.js';
import { $ } from '../dom.js';
import { backdrop } from '../artwork.js';
import { sound, music } from '../effects/audio.js';
import { sleep } from '../effects/animations.js';
import { mountHome, animateHome } from '../components/Home.js';
import { mountNavigation } from '../components/Navigation.js';
import { mountBoard, deal, updateBoard, animatePlay, animateAvoid } from '../components/Board.js';
import { clearHint } from '../components/Card.js';
import { showAvoidHint } from '../components/HUD.js';
import { renderResult } from '../components/Result.js';
import { closePanel } from '../dialogs/Dialog.js';
import { guide } from '../dialogs/Guide.js';
import { showMenu } from '../dialogs/Menu.js';
import { showDaily } from '../dialogs/Daily.js';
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
  mountHome(main, start, () => showDaily(actions));
  mountBoard(main, avoid, undo);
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
  animateHome();
}

function start(seed = '', practice = !!state?.practiceMoves, hero = state?.hero) {
  state = practice ? Rules.practice(seed) : Rules.start(seed, undefined, hero);
  show('play');
  music('play');
  deal(state, actions);
}

function daily(date) {
  const attempt = openDaily(date);
  // Another tab may have finished it since the dialog opened.
  if (!attempt) return showDaily(actions, date);
  state = attempt;
  show('play');
  music('play');
  deal(state, actions);
}

// Stops a tab that has fallen behind from replacing the scored attempt.
function leaveIfStale() {
  if (!state.daily || isCurrent(state)) return false;
  home();
  $('notice').textContent = 'This Daily attempt was continued in another tab.';
  return true;
}

function undo() {
  if (busy || $('panel').open || !state?.practiceMoves?.length) return;
  state = Rules.undo(state);
  show('play');
  music('play');
  deal(state, actions, true);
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
  if (state.daily) saveMove(state, { avoid: true });
  unlock();
  setBusy(false);
  deal(state, actions);
}

function unlock(event) {
  if (isScored()) (state.unlocked ??= []).push(...award(state, event));
}

function pick(index, touch = false) {
  if (busy || state.done || !state.hand[index] || $('panel').open) return;
  const card = state.hand[index];
  if (touch) clearHint();
  if (card.type === 'monster' && (touch || state.weapon || card.value >= state.hp))
    fight(state, index, resolve);
  else if (touch) previewSupply(state, index, resolve);
  else resolve(index, false);
}

async function resolve(index, armed) {
  if (busy || leaveIfStale()) return;
  const event = Rules.play(state, index, armed);
  if (!event) return;
  unlock(event);
  // Save before the animations so closing the page cannot lose the result.
  if (state.daily) saveMove(state, { index, armed });
  const unsaved = state.done && isScored() && !recordRun(state);
  closePanel();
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
