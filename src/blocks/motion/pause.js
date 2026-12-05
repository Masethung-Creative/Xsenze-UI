// Pause button for one moving part: <button data-xz-pause="#id" aria-label="Pause the map">.
// It stops that part and everything moving inside it, and starts them again on the next press. Without a target it
// pauses its parent. The button keeps its name and aria-pressed says whether the part is paused. Event `xz:pause`.
// It hides while the page's motion button or the system has already stopped all motion.
import { $$, ready, fire } from '../shared.js';

// Parts with their own timers expose pause() and play() or resume() on an el.xz... object.
function each(target, paused) {
  for (const el of [target, ...target.querySelectorAll('*')]) {
    for (const key of Object.keys(el)) {
      const api = key.startsWith('xz') ? el[key] : null;
      if (!api || typeof api.pause !== 'function') continue;
      if (paused) api.pause();
      else (api.resume || api.play)?.call(api);
    }
  }
}

export function initPauses(root, { icon }) {
  for (const btn of $$('[data-xz-pause]', root)) {
    if (ready(btn, 'Pause')) continue;
    const sel = btn.getAttribute('data-xz-pause');
    const target = (sel && document.querySelector(sel)) || btn.parentElement;
    if (!target) continue;
    btn.classList.add('xz-pause');
    if (!btn.hasAttribute('aria-label') && !btn.textContent.trim()) btn.setAttribute('aria-label', 'Pause animation');
    if (target.id) btn.setAttribute('aria-controls', target.id);
    const set = (paused) => {
      target.toggleAttribute('data-xz-paused', paused);
      btn.setAttribute('aria-pressed', String(paused));
      const old = btn.querySelector('svg.xz-icon, [data-xz-icon]');
      const svg = icon(paused ? 'play' : 'pause', { size: 'sm' });
      if (old) old.outerHTML = svg;
      else btn.insertAdjacentHTML('afterbegin', svg);
    };
    btn.addEventListener('click', () => {
      const paused = btn.getAttribute('aria-pressed') !== 'true';
      set(paused);
      each(target, paused);
      fire(target, 'xz:pause', { paused });
    });
    const start = target.hasAttribute('data-xz-paused');
    set(start);
    if (start) requestAnimationFrame(() => each(target, true));
  }
}
