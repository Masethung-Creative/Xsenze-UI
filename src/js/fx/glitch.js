// Glitch band: for a moment, a few horizontal bands of a picture or title slide sideways with a colour split,
// like a bad signal. On hover and focus (the default), now and then while in view ("auto"), or only from script.
// Nothing happens with less motion or the motion button off.
import { $$, ready } from '../shared.js';

const SKIP = 'video, canvas, iframe, .xz-glitch__band';

export function initGlitches(root, H) {
  for (const el of $$('[data-xz-glitch]', root)) {
    if (ready(el, 'Glitch')) continue;
    el.classList.add('xz-glitch');
    const mode = el.getAttribute('data-xz-glitch') || 'hover';
    let busy = false;

    const run = () => {
      if (busy || !H.motionOn()) return;
      busy = true;
      const n = 3 + Math.floor(Math.random() * 4);
      const bands = [];
      for (let i = 0; i < n; i++) {
        const band = document.createElement('span');
        band.className = 'xz-glitch__band';
        band.setAttribute('aria-hidden', 'true');
        band.inert = true;
        for (const child of el.childNodes) {
          if (child.nodeType === 1 && child.matches(SKIP)) continue;
          const copy = child.cloneNode(true);
          if (copy.nodeType === 1) {
            copy.removeAttribute('id');
            copy.querySelectorAll?.('[id]').forEach((c) => c.removeAttribute('id'));
          }
          band.append(copy);
        }
        const top = Math.random() * 92;
        const h = 2 + Math.random() * 12;
        band.style.clipPath = `inset(${top.toFixed(1)}% 0 ${Math.max(0, 100 - top - h).toFixed(1)}% 0)`;
        band.style.setProperty('--_x', `${((Math.random() - 0.5) * 14).toFixed(1)}%`);
        band.style.animationDelay = `${Math.round(Math.random() * 80)}ms`;
        if (i % 2) band.classList.add('xz-glitch__band--split');
        bands.push(band);
      }
      el.append(...bands);
      el.classList.add('is-glitching');
      setTimeout(() => {
        bands.forEach((b) => b.remove());
        el.classList.remove('is-glitching');
        busy = false;
      }, 420);
    };

    if (mode === 'hover') {
      el.addEventListener('pointerenter', run);
      el.addEventListener('focusin', run);
    } else if (mode === 'auto') {
      let timer = 0;
      const next = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          run();
          next();
        }, 2500 + Math.random() * 4000);
      };
      H.watch(el, (visible) => (visible ? next() : clearTimeout(timer)));
    }
    el.xzGlitch = { run };
  }
}
