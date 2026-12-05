// Radial map: <div class="xz-radial" data-xz-radial> holding <ul class="xz-radial__groups">, one <li> per group with
// a .xz-radial__hub heading and a <ul class="xz-radial__items"> of links or buttons with class xz-radial__item.
// In a wide space the script sets the hubs near the middle and the items in rings around them, each group in its
// own slice and colour, joined to its hub by curved lines. Pointing at or focusing an item enlarges it, shows its
// name and lights its group. In a narrow space, and without the script, it is a list of groups.
// Options: data-xz-radial-min (width in px for the rings, default 560), --xz-radial-color on a group.
// Event `xz:radial` with { group, item } when an item is lit. API: el.xzRadial.redraw().
import { $$, ready, fire, motionOn, watch, perFrame } from '../shared.js';

const NS = 'http://www.w3.org/2000/svg';
const TAU = Math.PI * 2;

export function initRadials(root) {
  for (const map of $$('[data-xz-radial]', root)) {
    if (ready(map, 'Radial')) continue;
    map.classList.add('xz-radial');
    const groups = $$('.xz-radial__group', map).map((el, gi) => {
      const color = el.style.getPropertyValue('--xz-radial-color').trim() || `var(--xz-viz-${(gi % 8) + 1})`;
      el.style.setProperty('--xz-radial-color', color);
      return { el, color, hub: el.querySelector('.xz-radial__hub'), items: $$('.xz-radial__item', el) };
    });
    const all = groups.flatMap((g) => g.items);
    if (!groups.length || !all.length) continue;
    const min = Number(map.getAttribute('data-xz-radial-min')) || 560;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'xz-radial__lines');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    map.prepend(svg);
    const lines = new Map();

    const draw = () => {
      const W = map.clientWidth;
      const ring = W >= min;
      map.classList.toggle('is-ring', ring);
      svg.replaceChildren();
      lines.clear();
      if (!ring) return;
      const H = map.clientHeight;
      const size = all[0].offsetWidth || 40;
      const cx = W / 2;
      const cy = H / 2;
      const rx = W / 2 - size * 0.75;
      const ry = H / 2 - size * 0.75;
      // How many rings the items need: the outer ring holds as many as fit side by side.
      const perimeter = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
      const fit = Math.max(6, Math.floor(perimeter / (size * 1.3)));
      const rings = Math.min(5, Math.max(1, Math.ceil(all.length / (fit * 0.82))));
      const step = Math.min(0.17, 0.5 / rings);
      const hubR = Math.min(rx, ry) * 0.3;
      const pad = groups.length > 1 ? 0.05 : 0;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      let a0 = -Math.PI / 2;
      let n = 0;
      for (const g of groups) {
        const span = (TAU * g.items.length) / all.length;
        const mid = a0 + span / 2;
        const hx = cx + Math.cos(mid) * hubR;
        const hy = cy + Math.sin(mid) * hubR * (ry / rx);
        if (g.hub) {
          g.hub.style.left = `${hx}px`;
          g.hub.style.top = `${hy}px`;
        }
        g.items.forEach((item, j) => {
          const r = j % rings;
          const inRing = Math.ceil((g.items.length - r) / rings);
          const k = Math.floor(j / rings);
          const t = (k + 0.5 + (r % 2 ? 0.25 : 0)) / inRing;
          const a = a0 + pad + Math.min(t, 1) * (span - pad * 2);
          const f = 1 - r * step;
          const x = cx + Math.cos(a) * rx * f;
          const y = cy + Math.sin(a) * ry * f;
          item.style.left = `${x}px`;
          item.style.top = `${y}px`;
          item.style.setProperty('--xz-i', String(n++));
          // Out from the hub along its own direction first, then bending round to the item, like a branch.
          const c1x = cx + Math.cos(mid) * hubR * 1.9;
          const c1y = cy + Math.sin(mid) * hubR * 1.9 * (ry / rx);
          const c2x = cx + Math.cos(a) * rx * f * 0.62;
          const c2y = cy + Math.sin(a) * ry * f * 0.62;
          const p = document.createElementNS(NS, 'path');
          p.setAttribute('d', `M${hx},${hy} C${c1x},${c1y} ${c2x},${c2y} ${x},${y}`);
          p.setAttribute('class', 'xz-radial__line');
          p.setAttribute('pathLength', '100');
          p.style.stroke = g.color;
          p.style.setProperty('--xz-i', String(n));
          svg.append(p);
          lines.set(item, p);
        });
        a0 += span;
      }
    };

    let lit = null;
    const light = (group, item) => {
      if (lit) {
        lit.group.el.classList.remove('is-lit');
        lit.item?.classList.remove('is-lit');
        if (lit.item) lines.get(lit.item)?.classList.remove('is-lit');
        for (const it of lit.group.items) lines.get(it)?.classList.remove('is-near');
      }
      lit = group ? { group, item } : null;
      map.classList.toggle('is-focus', !!group);
      if (!group) return;
      group.el.classList.add('is-lit');
      for (const it of group.items) lines.get(it)?.classList.add('is-near');
      if (item) {
        item.classList.add('is-lit');
        lines.get(item)?.classList.add('is-lit');
      }
      fire(map, 'xz:radial', { group: group.el, item });
    };
    for (const g of groups) {
      for (const item of g.items) {
        item.addEventListener('pointerenter', () => light(g, item));
        item.addEventListener('focus', () => light(g, item));
        item.addEventListener('pointerleave', () => item !== document.activeElement && light(null));
        item.addEventListener('blur', () => light(null));
      }
      g.hub?.addEventListener('pointerenter', () => light(g, null));
      g.hub?.addEventListener('pointerleave', () => light(null));
    }

    const redraw = perFrame(draw);
    if (typeof ResizeObserver === 'function') new ResizeObserver(redraw).observe(map);
    addEventListener('resize', redraw);
    document.fonts?.ready.then(redraw);
    if (motionOn()) map.classList.add('is-armed');
    // Once the opening has played, items answer the pointer at once rather than in their opening order.
    watch(map, (v) => v && !map.classList.contains('is-seen') && requestAnimationFrame(() => (map.classList.add('is-seen'), setTimeout(() => map.classList.remove('is-armed'), 1800))), { threshold: 0.2 });
    draw();
    map.xzRadial = { redraw: draw };
  }
}
