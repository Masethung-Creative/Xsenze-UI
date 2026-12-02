// Words and letters in motion, and things that wait to come on screen.
//   data-xz-words, data-xz-letters: the text is split into words or letters that arrive in turn when it comes on screen.
//     The value picks the motion: "rise" (default) or "blur"; data-xz-letters="wave" bobs the letters under the pointer.
//     Screen readers get the whole text from aria-label; the pieces are hidden from them.
//   .xz-marker and .xz-wipe: a highlight that draws itself in and a picture uncovered from one side, once on screen.
// With less motion everything simply shows.
import { $$, ready } from '../shared.js';

export function initSplitText(root, H) {
  for (const el of $$('[data-xz-words], [data-xz-letters]', root)) {
    if (ready(el, 'Split')) continue;
    const letters = el.hasAttribute('data-xz-letters');
    const kind = el.getAttribute(letters ? 'data-xz-letters' : 'data-xz-words') || 'rise';
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
    let i = 0;
    const unit = (t) => `<span class="xz-words__unit" aria-hidden="true" style="--i: ${i++}">${t.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`;
    el.innerHTML = letters
      ? text.split(' ').map((w) => `<span style="display: inline-block; white-space: nowrap">${[...w].map(unit).join('')}</span>`).join(' ')
      : text.split(' ').map(unit).join(' ');
    el.classList.add('xz-words', `xz-words--${kind}`);
    if (kind === 'wave') continue;
    if (!H.motionOn()) {
      el.classList.add('is-in');
      continue;
    }
    el.classList.add('is-waiting');
    const io = H.watch(el, (on) => {
      if (!on) return;
      el.classList.remove('is-waiting');
      el.classList.add('is-in');
      io?.disconnect();
    }, { threshold: 0.3 });
  }
  for (const el of $$('.xz-marker, .xz-wipe', root)) {
    if (ready(el, 'Onscreen') || !H.motionOn()) continue;
    el.classList.add('is-waiting');
    const io = H.watch(el, (on) => {
      if (!on) return;
      el.classList.remove('is-waiting');
      io?.disconnect();
    }, { threshold: 0.4 });
  }
}
