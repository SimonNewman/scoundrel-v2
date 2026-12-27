import { $, q } from '../dom.js';
import { icon } from './Icon.js';
import { openPanel, closePanel } from '../dialogs/Dialog.js';

export function bindSeed(button, seed, isBusy) {
  button.title = 'Copy seed • ' + seed;
  button.setAttribute('aria-label', 'Copy seed ' + seed);
  button.innerHTML =
    '<span>Seed</span><b dir="auto"></b>' +
    icon('copy') +
    '<span class="copied" role="status"></span>';
  q('b', button).textContent = seed;
  let timeout;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(seed);
      if (!button.getClientRects().length || button.onclick !== copy) return;
      const status = q('.copied', button);
      status.textContent = 'Seed copied';
      clearTimeout(timeout);
      timeout = setTimeout(() => (status.textContent = ''), 1600);
    } catch {
      // Local pages may not have clipboard permissions.
      if (!button.getClientRects().length || button.onclick !== copy || isBusy()) return;
      openPanel(
        'Copy Seed',
        '<input id="manualSeed" aria-label="Game seed" readonly><p class="details">Press Ctrl+C or Command+C to copy.</p><button id="copiedDone" class="btn">Done</button>',
      );
      $('manualSeed').value = seed;
      $('manualSeed').focus();
      $('manualSeed').select();
      $('copiedDone').onclick = closePanel;
    }
  };
  button.onclick = copy;
}
