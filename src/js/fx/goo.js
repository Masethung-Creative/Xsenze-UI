// Goo reveal: a heading that melts into view. Each element with data-xz-goo starts as a few soft blobs that run
// together into its letters over 1.2 s: an SVG filter blurs it by half its font size and lifts the edge of what
// remains, then lets both go. Elements that come into view together follow each other 0.1 s apart. It plays once;
// with less motion, or without the script, the text simply shows. Pairs with the glowing heading (xz-glow).
import { $$, ready } from '../shared.js';

const NS = 'http://www.w3.org/2000/svg';
const TIME = 1200;
const STAGGER = 100;
let defs = null;
let uid = 0;
const ease = (t) => 1 - (1 - t) ** 4;

function filter() {
  if (!defs) {
    defs = document.createElementNS(NS, 'svg');
    defs.setAttribute('aria-hidden', 'true');
    defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    document.body.prepend(defs);
  }
  const f = document.createElementNS(NS, 'filter');
  f.id = `xz-goo-${++uid}`;
  for (const [k, v] of [['x', '-50%'], ['y', '-50%'], ['width', '200%'], ['height', '200%'], ['color-interpolation-filters', 'sRGB']]) f.setAttribute(k, v);
  const blur = document.createElementNS(NS, 'feGaussianBlur');
  blur.setAttribute('in', 'SourceGraphic');
  const matrix = document.createElementNS(NS, 'feColorMatrix');
  matrix.setAttribute('type', 'matrix');
  f.append(blur, matrix);
  defs.append(f);
  return { f, blur, matrix };
}

function play(el, delay) {
  const fx = filter();
  const size = parseFloat(getComputedStyle(el).fontSize) || 16;
  const kept = getComputedStyle(el).filter;
  const extra = kept && kept !== 'none' ? ` ${kept}` : '';
  let start = 0;
  const tick = (now) => {
    if (!start) start = now + delay;
    const t = Math.min(Math.max((now - start) / TIME, 0), 1);
    // Blur from half the font size to none; the edge stays hard (alpha × 20 − 8) until 65% of the way, then softens.
    const n = Math.min(Math.max((t - 0.65) / 0.35, 0), 1);
    fx.blur.setAttribute('stdDeviation', (size * 0.5 * (1 - ease(t))).toFixed(2));
    fx.matrix.setAttribute('values', `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${(20 - 19 * n).toFixed(3)} ${(-8 * (1 - n)).toFixed(3)}`);
    if (now >= start) {
      el.classList.remove('is-waiting');
      el.style.filter = `url(#${fx.f.id})${extra}`;
    }
    if (t < 1) return requestAnimationFrame(tick);
    el.style.filter = '';
    fx.f.remove();
  };
  requestAnimationFrame(tick);
}

export function initGoo(root, H) {
  const list = $$('[data-xz-goo]', root).filter((el) => !ready(el, 'Goo'));
  if (!list.length || !H.motionOn() || typeof IntersectionObserver !== 'function') return;
  for (const el of list) el.classList.add('xz-goo', 'is-waiting');
  const io = new IntersectionObserver(
    (entries) => {
      const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      shown.sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
      shown.forEach((el, i) => {
        io.unobserve(el);
        if (!H.motionOn()) el.classList.remove('is-waiting');
        else play(el, i * STAGGER);
      });
    },
    { threshold: 0.4 },
  );
  for (const el of list) io.observe(el);
  H.onMotion((on) => on || list.forEach((el) => el.classList.remove('is-waiting')));
}
