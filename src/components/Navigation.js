import { $ } from '../dom.js';
import { icon } from './Icon.js';
import { guide } from '../dialogs/Guide.js';
import { updateSettings } from '../dialogs/Settings.js';
import { muted, toggleMute } from '../effects/audio.js';

let noticeTimer;
function notice(message) {
  clearTimeout(noticeTimer);
  $('notice').textContent = message;
  noticeTimer = setTimeout(() => ($('notice').textContent = ''), 2900);
}

function updateControls() {
  const full = !!(document.fullscreenElement || document.webkitFullscreenElement);
  for (const [id, key, name, hotkey] of [
    ['audio', muted ? 'silent' : 'sound', muted ? 'Enable sounds' : 'Mute sounds', 'M'],
    ['expand', full ? 'shrink' : 'expand', full ? 'Exit full screen' : 'Full screen', 'F'],
  ]) {
    const b = $(id);
    if (!b) continue;
    b.innerHTML = icon(key);
    b.setAttribute('aria-label', name);
    b.title = `${name} (${hotkey})`;
  }
  updateSettings();
}

async function fullScreen() {
  const el = document.documentElement;
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement)
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else await (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
  } catch (e) {
    notice('Full screen is unavailable here. Try your browser’s full screen command.');
  }
}

export function mountNavigation(main, menu) {
  main.insertAdjacentHTML(
    'beforeend',
    `<nav>
    <button id="guide" class="square" aria-label="How to play" title="How to play (H)" hidden>${icon('book')}</button>
    <button id="audio" class="square" aria-label="Mute sounds" title="Mute sounds (M)">${icon('sound')}</button>
    <button id="expand" class="square" aria-label="Full screen" title="Full screen (F)">${icon('expand')}</button>
    <button id="pause" class="square" aria-label="Game menu" title="Game menu (Esc)" hidden>${icon('menu')}</button>
  </nav>`,
  );
  $('guide').onclick = () => guide();
  $('pause').onclick = menu;
  $('audio').onclick = () => {
    toggleMute();
    updateControls();
  };
  if (window.Capacitor?.getPlatform() === 'android') {
    $('expand').remove();
  } else {
    $('expand').onclick = fullScreen;
    document.addEventListener('fullscreenchange', updateControls);
    document.addEventListener('webkitfullscreenchange', updateControls);
  }
  updateControls();
}
