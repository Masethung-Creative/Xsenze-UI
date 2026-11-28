// Pixel preloader: a pixel picture that lights up square by square as the page loads, the word "Loading" and a
// thin bar. data-xz-preloader="page" follows the page's pictures and hides when the page has loaded;
// "manual" waits for el.xzPreloader.set(share) and .done(). The picture comes from data-xz-pixels: rows of
// 0 and 1, split by spaces. Without the script the preloader hides itself after a few seconds (CSS).
import { $$, ready, fire } from '../shared.js';

// A ring with a dot in the middle, used when no picture is given.
const RING = '0001111111000 0011000001100 0110000000110 1100000000011 1000000000001 1000011100001 1000011100001 1000011100001 1000000000001 1100000000011 0110000000110 0011000001100 0001111111000';

export function initPreloaders(root, H) {
  for (const el of $$('[data-xz-preloader]', root)) {
    if (ready(el, 'Preloader')) continue;
    el.classList.add('xz-preloader', 'is-running');
    if (!el.hasAttribute('role')) el.setAttribute('role', 'status');
    const mode = el.getAttribute('data-xz-preloader') || 'page';
    const rows = (el.getAttribute('data-xz-pixels') || RING).trim().split(/\s+/);
    const cols = Math.max(...rows.map((r) => r.length));
    const pixels = [];
    rows.forEach((r, y) => [...r].forEach((c, x) => c === '1' && pixels.push({ x, y, at: Math.random() })));
    pixels.sort((a, b) => a.at - b.at).forEach((p, i) => (p.at = (i + 1) / pixels.length));

    let art = el.querySelector('.xz-preloader__art');
    if (!art) {
      art = document.createElement('canvas');
      art.className = 'xz-preloader__art';
      el.prepend(art);
    }
    art.setAttribute('aria-hidden', 'true');
    let bar = el.querySelector('.xz-preloader__bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'xz-preloader__bar';
      el.append(bar);
    }
    bar.setAttribute('aria-hidden', 'true');
    const ctx = art.getContext('2d');
    const label = el.querySelector('.xz-preloader__label');
    const labelText = label ? label.textContent : '';

    let shown = 0;
    let target = 0;
    let frame = 0;
    let finished = false;
    const paint = () => {
      const size = parseFloat(getComputedStyle(art).getPropertyValue('--xz-preloader-pixel')) || 10;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = cols * size;
      const h = rows.length * size;
      if (art.width !== w * dpr) {
        art.width = w * dpr;
        art.height = h * dpr;
        art.style.width = `${w}px`;
        art.style.height = `${h}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const ink = getComputedStyle(el).color;
      ctx.fillStyle = ink;
      for (const p of pixels) {
        ctx.globalAlpha = p.at <= shown ? 1 : 0.12;
        ctx.fillRect(p.x * size + 1, p.y * size + 1, size - 2, size - 2);
      }
      ctx.globalAlpha = 1;
      el.style.setProperty('--xz-preloader-progress', `${(shown * 100).toFixed(1)}%`);
    };
    const step = () => {
      frame = 0;
      shown = H.motionOn() ? shown + (target - shown) * 0.12 : target;
      if (target - shown < 0.002) shown = target;
      paint();
      if (shown < target) frame = requestAnimationFrame(step);
      else if (finished && shown >= 1) hide();
    };
    const set = (share) => {
      target = Math.max(target, Math.min(1, Number(share) || 0));
      if (!frame) frame = requestAnimationFrame(step);
    };
    const hide = () => {
      el.classList.add('is-done');
      if (label) label.textContent = el.getAttribute('data-xz-done-label') || 'Ready';
      fire(el, 'xz:loaded', {});
    };
    const done = () => {
      finished = true;
      set(1);
    };
    const reset = () => {
      finished = false;
      shown = 0;
      target = 0;
      el.classList.remove('is-done');
      if (label) label.textContent = labelText;
      paint();
    };
    el.xzPreloader = { set, done, reset };
    paint();

    if (mode === 'page') {
      const pics = [...document.images];
      const total = pics.length + 1;
      const count = () => set((pics.filter((i) => i.complete).length / total) * 0.95);
      pics.forEach((i) => i.complete || i.addEventListener('load', count, { once: true }) || i.addEventListener('error', count, { once: true }));
      count();
      const min = parseFloat(el.getAttribute('data-xz-min')) || 600;
      const started = performance.now();
      const finish = () => setTimeout(done, Math.max(0, min - (performance.now() - started)));
      if (document.readyState === 'complete') finish();
      else window.addEventListener('load', finish, { once: true });
    }
  }
}
