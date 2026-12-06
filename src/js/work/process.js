// Process editor: <figure class="xz-process" data-xz-process aria-label="..."> holding ol.xz-process__steps, one
// li.xz-process__node per step with an id, its place on a grid (data-x and data-y, in cells of data-grid pixels,
// 16 by default), data-kind (start, step, decision, wait or end) and an optional data-state (done, current or
// blocked). Inside a step: .xz-process__title, .xz-process__meta and ul.xz-process__next with a link to each step
// that follows (<a href="#pack">In stock</a>; the link's words label the line). Without the script it is an
// ordered list of steps, each with links to what comes next.
// With it, the steps sit on a grid joined by curved arrows. Drag a step to move it, or focus it and press Space to
// pick it up, the arrow keys to move it (Shift for four cells), Space or Enter to put it down and Escape to put it
// back. Enter on a step selects it. A switch shows the same steps as a list, which is how narrow screens start.
// Events: `xz:process` with { id, x, y, change, layout } after a move; `xz:select` with { id, node }.
// API: el.xzProcess.layout(), .set(layout), .view('diagram' | 'list'), .redraw().
import { $, $$, ready, fire, esc, perFrame, nextId, motionOn } from '../shared.js';

const NS = 'http://www.w3.org/2000/svg';
const NARROW = 520;

export function initProcesses(root) {
  for (const fig of $$('[data-xz-process]', root)) {
    if (ready(fig, 'Process')) continue;
    setup(fig);
  }
}

function setup(fig) {
  fig.classList.add('xz-process');
  const list = $('.xz-process__steps', fig) || $('ol', fig);
  if (!list) return;
  list.classList.add('xz-process__steps');
  const cell = Math.max(4, Number(fig.getAttribute('data-grid')) || 16);
  fig.style.setProperty('--_cell', `${cell}px`);
  const nodes = () => $$(':scope > li', list);
  const titleOf = (n) => ($('.xz-process__title', n) || n).textContent.trim().replace(/\s+/g, ' ');
  const uid = nextId('process');
  const icon = (n) => window.Xsenze?.icon?.(n, { size: 'sm' }) || '';

  // ---- the frame: a bar with the view switch, then a scrolling view holding the canvas ----
  const bar = document.createElement('div');
  bar.className = 'xz-process__bar';
  bar.innerHTML = `<div class="xz-process__views" role="group" aria-label="Show the process as"><button type="button" data-view="diagram" aria-pressed="true">${icon('share-2')}Diagram</button><button type="button" data-view="list" aria-pressed="false">${icon('list')}List</button></div><p class="xz-process__hint" id="${uid}-hint">Drag a step, or press Space and the arrow keys</p>`;
  const view = document.createElement('div');
  view.className = 'xz-process__view';
  const canvas = document.createElement('div');
  canvas.className = 'xz-process__canvas';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'xz-process__lines');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const labels = document.createElement('div');
  labels.className = 'xz-process__labels';
  labels.setAttribute('aria-hidden', 'true');
  list.before(bar);
  bar.after(view);
  view.append(canvas);
  canvas.append(svg, list, labels);
  const live = Object.assign(document.createElement('p'), { className: 'xz-sr-only' });
  live.setAttribute('aria-live', 'polite');
  fig.append(live);
  const say = (t) => {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = t));
  };

  const pos = (n) => ({ x: Math.max(0, Math.round(Number(n.dataset.x) || 0)), y: Math.max(0, Math.round(Number(n.dataset.y) || 0)) });
  const place = (n) => {
    const p = pos(n);
    n.style.insetInlineStart = `${p.x * cell}px`;
    n.style.insetBlockStart = `${p.y * cell}px`;
  };
  const layout = () => Object.fromEntries(nodes().map((n) => [n.id, pos(n)]));

  // ---- the lines between steps ----
  const marker = (name) => `<marker id="${uid}-${name}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="xz-process__arrow xz-process__arrow--${name}" d="M1,1 L9,5 L1,9 z"/></marker>`;
  const links = (n) => $$('.xz-process__next a[href^="#"]', n).map((a) => ({ to: document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))), label: a.textContent.trim() }))
      .filter((l) => l.to && list.contains(l.to))
      // a link that only names the next step needs no label on its arrow
      .map((l) => ({ ...l, label: l.label.toLowerCase() === titleOf(l.to).toLowerCase() ? '' : l.label }));
  const box = (n) => ({ x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, h: n.offsetHeight });

  const draw = () => {
    if (fig.classList.contains('is-list')) return;
    const all = nodes();
    let right = 0;
    let bottom = 0;
    for (const n of all) {
      const b = box(n);
      right = Math.max(right, b.x + b.w);
      bottom = Math.max(bottom, b.y + b.h);
    }
    // 1. which side each line leaves from and arrives at
    const NORMAL = { r: [1, 0], l: [-1, 0], t: [0, -1], b: [0, 1] };
    const edges = [];
    for (const n of all) {
      for (const { to, label } of links(n)) {
        const a = box(n);
        const b = box(to);
        const dx = b.x + b.w / 2 - (a.x + a.w / 2);
        const dy = b.y + b.h / 2 - (a.y + a.h / 2);
        // the clear space between the two boxes across and down; a line runs through the larger
        const gapX = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
        const gapY = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
        const across = gapY <= 0 || gapX > gapY * 1.5;
        // on to the right, side to side; back to the left, a loop over both steps, which leaves the space below for
        // what comes next; otherwise down or up
        const [sa, sb] = across ? (dx > 0 ? ['r', 'l'] : ['t', 't']) : dy > 0 ? ['b', 't'] : ['t', 'b'];
        edges.push({ n, to, label, a, b, sa, sb });
      }
    }
    // 2. lines sharing a side of a step spread out along it, in the order of where their other ends lie
    const ports = new Map();
    const port = (node, side, e, end, other) => {
      const k = `${node.id}|${side}`;
      if (!ports.has(k)) ports.set(k, []);
      ports.get(k).push({ e, end, at: side === 'l' || side === 'r' ? other.y + other.h / 2 : other.x + other.w / 2 });
    };
    for (const e of edges) port(e.n, e.sa, e, 'p1', e.b), port(e.to, e.sb, e, 'p2', e.a);
    for (const [k, list] of ports) {
      const side = k.slice(k.lastIndexOf('|') + 1);
      list.sort((p, q) => p.at - q.at);
      list.forEach(({ e, end }, i) => {
        const bx = end === 'p1' ? e.a : e.b;
        const t = (i + 1) / (list.length + 1);
        e[end] = side === 'r' || side === 'l' ? { x: side === 'r' ? bx.x + bx.w : bx.x, y: bx.y + bx.h * t } : { x: bx.x + bx.w * t, y: side === 'b' ? bx.y + bx.h : bx.y };
      });
    }
    // 3. the curves, with their labels at the middle
    let out = `<defs>${marker('line')}${marker('done')}</defs>`;
    let tags = '';
    const r = (v) => Math.round(v * 10) / 10;
    for (const { n, label, sa, sb, p1, p2 } of edges) {
      const n1 = NORMAL[sa];
      const n2 = NORMAL[sb];
      let c1, c2;
      if (sa === 't' && sb === 't') {
        // a loop back: both handles rise to the same height above the higher step
        const top = Math.max(4, Math.min(p1.y, p2.y) - cell * 4);
        (c1 = { x: p1.x, y: top }), (c2 = { x: p2.x, y: top });
      } else {
        const k = Math.min(120, Math.max(cell * 2, Math.hypot(p2.x - p1.x, p2.y - p1.y) / 2));
        (c1 = { x: p1.x + n1[0] * k, y: p1.y + n1[1] * k }), (c2 = { x: p2.x + n2[0] * k, y: p2.y + n2[1] * k });
      }
      const done = n.dataset.state === 'done';
      out += `<path class="xz-process__line${done ? ' is-done' : ''}" d="M${r(p1.x)},${r(p1.y)} C${r(c1.x)},${r(c1.y)} ${r(c2.x)},${r(c2.y)} ${r(p2.x)},${r(p2.y)}" marker-end="url(#${uid}-${done ? 'done' : 'line'})"/>`;
      if (label) tags += `<span class="xz-process__label" style="left:${r((p1.x + 3 * c1.x + 3 * c2.x + p2.x) / 8)}px;top:${r((p1.y + 3 * c1.y + 3 * c2.y + p2.y) / 8)}px">${esc(label)}</span>`;
    }
    const w = right;
    const h = bottom;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = out;
    labels.innerHTML = tags;
  };
  const redraw = perFrame(draw);

  // ---- diagram or list ----
  let chosen = null;
  const setView = (v, by) => {
    if (by) chosen = v;
    const isList = v === 'list';
    fig.classList.toggle('is-list', isList);
    for (const b of $$('[data-view]', bar)) b.setAttribute('aria-pressed', String(b.dataset.view === v));
    $(`#${uid}-hint`, bar).hidden = isList;
    for (const n of nodes()) {
      if (isList) n.removeAttribute('tabindex');
      else n.tabIndex = 0;
    }
    if (!isList) redraw();
  };
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (b) setView(b.dataset.view, true);
  });

  // ---- moving steps ----
  let held = null; // { n, from } while picked up from the keyboard
  const moved = (n, change) => {
    const p = pos(n);
    fire(fig, 'xz:process', { id: n.id, x: p.x, y: p.y, change, layout: layout() });
  };
  const move = (n, x, y) => {
    n.dataset.x = String(Math.max(0, x));
    n.dataset.y = String(Math.max(0, y));
    place(n);
    redraw();
  };
  const select = (n) => {
    for (const m of nodes()) m.classList.toggle('is-selected', m === n);
    fire(fig, 'xz:select', { id: n.id, node: n });
    say(`${titleOf(n)} selected.`);
  };

  list.addEventListener('pointerdown', (e) => {
    const n = e.target.closest('.xz-process__node');
    if (!n || fig.classList.contains('is-list') || e.button !== 0 || e.target.closest('a, button, input, select, textarea')) return;
    const start = { px: e.clientX, py: e.clientY, ...pos(n) };
    let dragging = false;
    n.setPointerCapture?.(e.pointerId);
    const onMove = (ev) => {
      const dx = ev.clientX - start.px;
      const dy = ev.clientY - start.py;
      if (!dragging && Math.hypot(dx, dy) < 4) return;
      if (!dragging) {
        dragging = true;
        n.classList.add('is-dragging');
      }
      const s = getComputedStyle(fig).direction === 'rtl' ? -1 : 1;
      move(n, start.x + Math.round((dx * s) / cell), start.y + Math.round(dy / cell));
    };
    const onUp = () => {
      n.removeEventListener('pointermove', onMove);
      n.removeEventListener('pointerup', onUp);
      n.removeEventListener('pointercancel', onUp);
      n.classList.remove('is-dragging');
      if (dragging) {
        const p = pos(n);
        if (p.x !== start.x || p.y !== start.y) moved(n, 'move');
      } else select(n);
    };
    n.addEventListener('pointermove', onMove);
    n.addEventListener('pointerup', onUp);
    n.addEventListener('pointercancel', onUp);
  });

  list.addEventListener('keydown', (e) => {
    const n = e.target.closest('.xz-process__node');
    if (!n || e.target !== n || fig.classList.contains('is-list')) return;
    const drop = (keep) => {
      const h = held;
      held = null;
      n.classList.remove('is-held');
      n.removeAttribute('aria-describedby');
      if (!keep) {
        move(n, h.from.x, h.from.y);
        say(`${titleOf(n)} put back.`);
        return;
      }
      const p = pos(n);
      if (p.x !== h.from.x || p.y !== h.from.y) moved(n, 'move');
      say(`${titleOf(n)} put down at column ${p.x + 1}, row ${p.y + 1}.`);
    };
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      if (held?.n === n) return drop(true);
      held = { n, from: pos(n) };
      n.classList.add('is-held');
      say(`${titleOf(n)} picked up. Arrow keys move it, Space puts it down, Escape puts it back.`);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (held?.n === n) drop(true);
      else select(n);
    } else if (e.key === 'Escape' && held?.n === n) {
      e.preventDefault();
      drop(false);
    } else if (held?.n === n && /^Arrow/.test(e.key)) {
      e.preventDefault();
      const step = e.shiftKey ? 4 : 1;
      const s = getComputedStyle(fig).direction === 'rtl' ? -1 : 1;
      const p = pos(n);
      const d = { ArrowLeft: [-step * s, 0], ArrowRight: [step * s, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      move(n, p.x + d[0], p.y + d[1]);
      n.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: motionOn() ? 'smooth' : 'auto' });
      const q = pos(n);
      say(`Column ${q.x + 1}, row ${q.y + 1}.`);
    }
  });
  list.addEventListener('focusout', (e) => {
    if (held && e.target === held.n && !held.n.contains(e.relatedTarget)) {
      const n = held.n;
      held = null;
      n.classList.remove('is-held');
      const p = pos(n);
      moved(n, 'move');
      say(`${titleOf(n)} put down at column ${p.x + 1}, row ${p.y + 1}.`);
    }
  });

  // ---- start ----
  for (const n of nodes()) {
    n.classList.add('xz-process__node');
    n.id ||= nextId('step');
    n.dataset.kind ||= 'step';
    place(n);
  }
  fig.classList.add('is-diagram');
  const fits = () => {
    if (chosen) return;
    setView(fig.clientWidth && fig.clientWidth < NARROW ? 'list' : 'diagram');
  };
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => (fits(), redraw())).observe(fig);
  document.fonts?.ready.then(redraw);
  fits();
  draw();

  fig.xzProcess = {
    layout,
    set: (l = {}) => {
      for (const n of nodes()) if (l[n.id]) (n.dataset.x = String(l[n.id].x)), (n.dataset.y = String(l[n.id].y)), place(n);
      redraw();
    },
    view: (v) => setView(v === 'list' ? 'list' : 'diagram', true),
    redraw: draw,
  };
}
