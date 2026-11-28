// Showcase: an index list beside a curved screen. Choosing a row shows its slide on the screen, with a glitch
// when the screen has data-xz-glitch. Up and Down move between rows. data-xz-autoplay="6000" moves on by itself,
// pausing while the pointer or focus is inside, off screen, or with less motion.
// Without the script every slide shows, one under the other.
import { $$, ready, fire } from '../shared.js';

export function initShowcases(root, H) {
  for (const box of $$('[data-xz-showcase]', root)) {
    if (ready(box, 'Showcase')) continue;
    const items = $$('.xz-index__item[aria-controls]', box);
    const slides = items.map((b) => document.getElementById(b.getAttribute('aria-controls')));
    if (!items.length || slides.some((s) => !s)) continue;
    const screen = box.querySelector('.xz-showcase__screen');
    box.classList.add('is-ready');
    let current = Math.max(0, items.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
    const show = (i, user) => {
      i = (i + items.length) % items.length;
      const changed = i !== current;
      current = i;
      items.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      slides.forEach((s, k) => {
        s.classList.toggle('is-current', k === i);
        s.toggleAttribute('inert', k !== i);
        s.setAttribute('aria-hidden', String(k !== i));
      });
      if (changed) {
        if (screen && screen.xzGlitch) screen.xzGlitch.run();
        fire(box, 'xz:change', { index: i, user: Boolean(user) });
      }
    };
    show(current);
    items.forEach((b, i) => {
      b.addEventListener('click', () => show(i, true));
      b.addEventListener('keydown', (e) => {
        const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = (i + step + items.length) % items.length;
        items[next].focus();
        show(next, true);
      });
    });

    const every = parseFloat(box.getAttribute('data-xz-autoplay'));
    if (every > 0) {
      let timer = 0;
      let paused = false;
      let visible = false;
      const tick = () => {
        clearTimeout(timer);
        if (visible && !paused && H.motionOn()) timer = setTimeout(() => (show(current + 1), tick()), every);
      };
      box.addEventListener('pointerenter', () => ((paused = true), tick()));
      box.addEventListener('pointerleave', () => ((paused = false), tick()));
      box.addEventListener('focusin', () => ((paused = true), tick()));
      box.addEventListener('focusout', () => ((paused = box.matches(':hover')), tick()));
      H.watch(box, (v) => ((visible = v), tick()));
      H.onMotion(tick);
    }
    box.xzShowcase = { show: (i) => show(i, false), get index() { return current; } };
  }
}
