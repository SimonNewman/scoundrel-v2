import { $ } from '../dom.js';
import { openPanel, closePanel } from './Dialog.js';
import { muted } from '../effects/audio.js';

const canFill = () => document.fullscreenEnabled || document.webkitFullscreenEnabled;

export function showSettings() {
  openPanel(
    'Settings',
    `<button class="btn" id="setSound">Sound<b></b></button>
    ${$('expand') ? '<button class="btn" id="setFull">Full Screen<b></b></button>' : ''}
    <button class="btn ruby" id="settingsDone">Done</button>`,
    'settings',
  );
  // The corner buttons own these controls, so both always agree.
  $('setSound').onclick = () => $('audio').click();
  if ($('setFull')) {
    $('setFull').onclick = () => $('expand').click();
    $('setFull').disabled = !canFill();
  }
  $('settingsDone').onclick = closePanel;
  updateSettings();
}

export function updateSettings() {
  if (!$('setSound')) return;
  const full = !!(document.fullscreenElement || document.webkitFullscreenElement);
  for (const [id, on] of [['setSound', !muted], ['setFull', full]]) {
    const button = $(id);
    if (!button) continue;
    button.setAttribute('aria-pressed', on);
    button.lastChild.textContent = button.disabled ? 'Unavailable' : on ? 'On' : 'Off';
  }
}
