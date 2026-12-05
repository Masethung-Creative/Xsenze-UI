// Radial map: <div class="xz-radial" data-xz-radial> holding <ul class="xz-radial__groups">, one <li> per group with
// a .xz-radial__hub heading and a <ul class="xz-radial__items"> of links or buttons with class xz-radial__item.
// In a wide space the script sets the hubs near the middle and the items in rings around them, each group in its
// own slice and colour, joined to its hub by curved lines. Pointing at or focusing an item enlarges it, shows its
// name and lights its group. In a narrow space, and without the script, it is a list of groups.
// Options: data-xz-radial-min (width in px for the rings, default 560), --xz-radial-color on a group,
// xz-radial--flow for sparks that keep running along every line (give it a pause button).
// Event `xz:radial` with { group, item } when an item is lit. API: el.xzRadial.redraw().
import { $$, ready, fire, motionOn, watch, perFrame } from '../shared.js';

const NS = 'http://www.w3.org/2000/svg';
const TAU = Math.PI * 2;
let uids = 0;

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
    const sparks = new Map();
    const uid = `xz-radial-${++uids}`;
    let lit = null;

    const draw = () => {
      const W = map.clientWidth;
      const ring = W >= min;
      map.classList.toggle('is-ring', ring);
      svg.replaceChildren();
      lines.clear();
      sparks.clear();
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
      // Hubs sit on a small ring, pushed out until no two of them (with their names below) touch.
      const q = Math.sqrt(ry / rx);
      const mids = [];
      let acc = -Math.PI / 2;
      for (const g of groups) {
        const span = (TAU * g.items.length) / all.length;
        mids.push(acc + span / 2);
        acc += span;
      }
      const gap = (groups[0].hub?.offsetWidth || 48) * 2.1;
      let hubR = Math.min(rx, ry) * 0.3;
      const tight = () => mids.some((m, i) => mids.some((o, k) => k > i && Math.hypot((Math.cos(m) - Math.cos(o)) * hubR, (Math.sin(m) - Math.sin(o)) * hubR * q) < gap));
      while (groups.length > 1 && tight() && hubR < Math.min(rx, ry) * 0.55) hubR *= 1.06;
      const pad = groups.length > 1 ? 0.05 : 0;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const el = (tag, cls, attrs) => {
        const e = document.createElementNS(NS, tag);
        if (cls) e.setAttribute('class', cls);
        for (const k in attrs) e.setAttribute(k, attrs[k]);
        return e;
      };
      const defs = document.createElementNS(NS, 'defs');
      const back = document.createElementNS(NS, 'g');
      const front = document.createElementNS(NS, 'g');
      svg.append(defs, back, front);
      // Faint orbits where the rings of items sit.
      for (let r = 0; r < rings; r++) back.append(el('ellipse', 'xz-radial__orbit', { cx, cy, rx: rx * (1 - r * step), ry: ry * (1 - r * step) }));
      let a0 = -Math.PI / 2;
      let n = 0;
      groups.forEach((g, gi) => {
        const span = (TAU * g.items.length) / all.length;
        const mid = mids[gi];
        const hx = cx + Math.cos(mid) * hubR;
        const hy = cy + Math.sin(mid) * hubR * q;
        if (g.hub) {
          g.hub.style.left = `${hx}px`;
          g.hub.style.top = `${hy}px`;
        }
        // A trunk from the middle to the hub, all bending the same way round.
        const tx = cx + Math.cos(mid - 0.9) * hubR * 0.7;
        const ty = cy + Math.sin(mid - 0.9) * hubR * 0.7 * q;
        const trunk = el('path', 'xz-radial__trunk', { d: `M${cx},${cy} Q${tx},${ty} ${hx},${hy}` });
        trunk.style.stroke = g.color;
        back.append(trunk);
        g.trunk = trunk;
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
          const reach = hubR + Math.min(hubR * 0.9, Math.min(rx, ry) * 0.25);
          const c1x = cx + Math.cos(mid) * reach;
          const c1y = cy + Math.sin(mid) * reach * q;
          const c2x = cx + Math.cos(a) * rx * f * 0.62;
          const c2y = cy + Math.sin(a) * ry * f * 0.62;
          // Strong at the hub, fading towards the item.
          const id = `${uid}-${n}`;
          const grad = el('linearGradient', 0, { id, gradientUnits: 'userSpaceOnUse', x1: hx, y1: hy, x2: x, y2: y });
          for (const [o, op] of [[0, 1], [1, 0.3]]) {
            const s = el('stop', 0, { offset: o, 'stop-opacity': op });
            s.style.stopColor = g.color;
            grad.append(s);
          }
          defs.append(grad);
          const d = `M${hx},${hy} C${c1x},${c1y} ${c2x},${c2y} ${x},${y}`;
          const p = el('path', 'xz-radial__line', { d, pathLength: 100, stroke: `url(#${id})` });
          p.style.setProperty('--xz-i', String(n));
          // A spark that runs along the line while its group is lit.
          const spark = el('path', 'xz-radial__spark', { d, pathLength: 100 });
          spark.style.color = g.color;
          spark.style.setProperty('--xz-j', String(j));
          spark.style.setProperty('--xz-i', String(n));
          back.append(p);
          front.append(spark);
          lines.set(item, p);
          sparks.set(item, spark);
        });
        a0 += span;
      });
      front.append(el('circle', 'xz-radial__core', { cx, cy, r: 4 }));
      // Lines drawn afresh keep the group that was lit.
      if (lit) light(lit.group, lit.item, true);
    };

    const light = (group, item, quiet) => {
      if (lit) {
        lit.group.el.classList.remove('is-lit');
        lit.item?.classList.remove('is-lit');
        if (lit.item) for (const m of [lines, sparks]) m.get(lit.item)?.classList.remove('is-lit');
        lit.group.trunk?.classList.remove('is-near');
        for (const it of lit.group.items) for (const m of [lines, sparks]) m.get(it)?.classList.remove('is-near');
      }
      lit = group ? { group, item } : null;
      map.classList.toggle('is-focus', !!group);
      if (!group) return;
      group.el.classList.add('is-lit');
      group.trunk?.classList.add('is-near');
      for (const it of group.items) for (const m of [lines, sparks]) m.get(it)?.classList.add('is-near');
      if (item) {
        item.classList.add('is-lit');
        for (const m of [lines, sparks]) m.get(item)?.classList.add('is-lit');
      }
      if (!quiet) fire(map, 'xz:radial', { group: group.el, item });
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
