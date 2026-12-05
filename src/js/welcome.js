// Welcome dialog: <dialog class="xz-modal xz-welcome" data-xz-welcome="tour-2026"> opens by itself the first time
// someone visits, and not again once closed. A checkbox with data-xz-welcome-keep, when ticked, shows it next time
// too. Buttons with data-xz-open="#id" open it again at any time. Xsenze.welcome.reset('tour-2026') forgets it.
import { $$, ready, store } from './shared.js';

const key = (name) => `xz-welcome:${name}`;

export const welcome = {
  reset: (name) => store.set(key(name), false),
};

export function initWelcomes(root) {
  for (const dlg of $$('dialog[data-xz-welcome]', root)) {
    if (ready(dlg, 'Welcome')) continue;
    const name = dlg.getAttribute('data-xz-welcome') || dlg.id;
    if (!name) continue;
    dlg.addEventListener('close', () => {
      const keep = dlg.querySelector('[data-xz-welcome-keep]');
      store.set(key(name), !keep?.checked);
    });
    if (!store.get(key(name), false) && !dlg.open) requestAnimationFrame(() => dlg.isConnected && !dlg.open && dlg.showModal());
  }
}
