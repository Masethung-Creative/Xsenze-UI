// Path diagram: <ol class="xz-path" data-xz-path aria-label="..."> with one <li> per step. A step holds a round
// .xz-path__dot, a .xz-path__tag or a .xz-path__media (a picture or a small card), and may add a .xz-path__label
// under it and a .xz-path__note beside it. The script joins the steps with curved lines and draws them in, step by
// step, the first time the path is seen and each time it is shown again (inside a tab, say).
// Without the script it is an ordered list. API: el.xzPath.redraw(), .replay().
import { $$, ready, motionOn, watch, perFrame } from '../shared.js';

const NS = 'http://www.w3.org/2000/svg';

export function initPaths(root) {
  for (const list of $$('[data-xz-path]', root)) {
    if (ready(list, 'Path')) continue;
    list.classList.add('xz-path');
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'xz-path__lines');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    list.append(svg);
    const steps = () => Array.from(list.children).filter((el) => el.tagName === 'LI');
    const anchor = (li) => li.querySelector('[data-xz-path-anchor]') || li.querySelector('.xz-path__dot, .xz-path__tag, .xz-path__media') || li;
    steps().forEach((li, i) => li.style.setProperty('--xz-i', String(i)));
    let width = 0;

    const draw = () => {
      const box = list.getBoundingClientRect();
      if (!box.width) return;
      const dashed = list.classList.contains('xz-path--dashed');
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      svg.replaceChildren();
      const all = steps();
      for (let i = 0; i < all.length - 1; i++) {
        const a = anchor(all[i]).getBoundingClientRect();
        const b = anchor(all[i + 1]).getBoundingClientRect();
        const from = all[i].getBoundingClientRect();
        const to = all[i + 1].getBoundingClientRect();
        const x1 = a.left + a.width / 2 - box.left;
        const y1 = from.bottom - box.top + 4;
        const x2 = b.left + b.width / 2 - box.left;
        const y2 = to.top - box.top - 4;
        const mid = (y1 + y2) / 2;
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`);
        p.setAttribute('class', 'xz-path__line');
        if (!dashed) p.setAttribute('pathLength', '100');
        p.style.setProperty('--xz-i', String(i));
        svg.append(p);
      }
    };
    const replay = () => {
      if (!motionOn()) return list.classList.add('is-seen');
      list.classList.remove('is-seen');
      list.classList.add('is-armed');
      requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add('is-seen')));
    };
    const redraw = perFrame(draw);
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(() => {
        const w = list.clientWidth;
        // Shown again after being hidden, as when its tab is opened: draw it in again.
        if (!width && w && list.classList.contains('is-seen')) replay();
        width = w;
        redraw();
      }).observe(list);
    }
    addEventListener('resize', redraw);
    document.fonts?.ready.then(redraw);
    for (const img of list.querySelectorAll('img')) if (!img.complete) img.addEventListener('load', redraw, { once: true });
    let seen = false;
    watch(list, (v) => {
      if (!v || seen) return;
      seen = true;
      replay();
    });
    if (motionOn()) list.classList.add('is-armed');
    draw();
    list.xzPath = { redraw: draw, replay };
  }
}
