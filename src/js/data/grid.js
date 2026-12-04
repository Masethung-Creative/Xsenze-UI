// Data grid: <div class="xz-datagrid" data-xz-datagrid><table>…</table></div>.
// For thousands of rows: only the rows on screen are in the page, so scrolling stays smooth. Columns can be resized
// (drag the edge of a heading, or Alt with Left and Right), pinned to the start or end (data-pin), sorted (click a
// heading or press Enter on it) and edited in place (data-edit: Enter, F2 or just type; Enter or Tab saves, Escape
// cancels). The arrow keys move between cells as in a spreadsheet; Tab leaves the grid.
// Rows come from the table in the page, from data-xz-datagrid-src (a JSON array), or from el.xzGrid.setRows([...]).
import { $$, ready, fire, esc, perFrame, dirKey } from '../shared.js';

const OVERSCAN = 8;
const MIN = 48;

let H = {};
export function initGrids(root, helpers) {
  H = helpers || H;
  for (const el of $$('[data-xz-datagrid]', root)) if (!ready(el, 'Grid')) grid(el);
}

function grid(el) {
  const table = el.querySelector('table');
  if (!table?.tHead) return;
  el.classList.add('xz-datagrid');
  const parse = H.format?.parse || Number;
  const headRow = table.tHead.rows[0];
  const cols = [...headRow.cells].map((th, i) => ({
    th,
    key: th.dataset.key || `c${i}`,
    label: th.textContent.trim(),
    type: th.dataset.type || 'text',
    edit: th.hasAttribute('data-edit'),
    pin: th.dataset.pin || '',
    width: 0,
  }));
  const read = (td, c) => {
    const v = td?.dataset.value ?? td?.textContent.trim() ?? '';
    return c.type === 'number' || c.type === 'inr' ? parse(v) : v;
  };
  let rows = [...(table.tBodies[0]?.rows || [])].map((tr) => Object.fromEntries(cols.map((c, i) => [c.key, read(tr.cells[i], c)])));
  let view = [];
  let sortKey = '';
  let sortDir = 0;
  let query = '';
  let test = null;
  let rowH = 40;
  let start = 0;
  let active = { r: -1, c: 0 };
  let editing = null;

  // Widths: as set, or as the browser first laid the table out; then the table keeps them.
  table.setAttribute('role', 'grid');
  const label = el.getAttribute('aria-label') || table.caption?.textContent.trim();
  if (label && !table.getAttribute('aria-label')) table.setAttribute('aria-label', label);
  el.removeAttribute('aria-label');
  for (const c of cols) c.width = Math.max(MIN, c.th.dataset.width ? toPx(c.th.dataset.width, el) : c.th.getBoundingClientRect().width || 120);
  const colgroup = document.createElement('colgroup');
  colgroup.innerHTML = cols.map(() => '<col>').join('');
  table.prepend(colgroup);
  table.classList.add('is-fixed');
  const body = table.tBodies[0] || table.createTBody();
  const status = Object.assign(document.createElement('p'), { className: 'xz-sr-only' });
  status.setAttribute('aria-live', 'polite');
  el.after(status);

  const fmt = (v, c) => {
    if (v == null || v === '' || (typeof v === 'number' && Number.isNaN(v))) return '';
    if (c.type === 'inr') return H.format?.inr ? H.format.inr(v) : String(v);
    if (c.type === 'number') return H.format?.number ? H.format.number(v) : String(v);
    if (c.type === 'date' && /^\d{4}-\d{2}-\d{2}/.test(v) && H.format?.date) return H.format.date(v);
    return String(v);
  };
  const isNum = (c) => c.type === 'number' || c.type === 'inr';

  // Pinned columns stay put while the rest scroll under them.
  // On a narrow box, pinned columns that would fill most of it scroll like the rest.
  const offsets = () => {
    const out = cols.map(() => null);
    const room = (el.clientWidth || 9999) * 0.6;
    let x = 0;
    cols.forEach((c, i) => {
      if (c.pin === 'start' && x + c.width <= room) (out[i] = ['start', x]), (x += c.width);
    });
    let y = 0;
    for (let i = cols.length - 1; i >= 0; i--) if (cols[i].pin === 'end' && x + y + cols[i].width <= room) (out[i] = ['end', y]), (y += cols[i].width);
    return out;
  };
  let pins = [];
  const pinStyle = (i) => (pins[i] ? ` style="inset-inline-${pins[i][0]}:${pins[i][1]}px"` : '');
  const pinClass = (i) => (pins[i] ? ` is-pinned is-pinned-${pins[i][0]}${isEdge(i) ? ' is-pin-edge' : ''}` : '');
  const isEdge = (i) => (pins[i]?.[0] === 'start' ? pins[i + 1]?.[0] !== 'start' : pins[i]?.[0] === 'end' && pins[i - 1]?.[0] !== 'end');
  const layout = () => {
    pins = offsets();
    [...colgroup.children].forEach((col, i) => (col.style.width = `${cols[i].width}px`));
    table.style.width = `${cols.reduce((s, c) => s + c.width, 0)}px`;
    cols.forEach((c, i) => {
      c.th.className = `xz-datagrid__head${isNum(c) ? ' xz-num' : ''}${pinClass(i)}`;
      c.th.style.insetInlineStart = pins[i]?.[0] === 'start' ? `${pins[i][1]}px` : '';
      c.th.style.insetInlineEnd = pins[i]?.[0] === 'end' ? `${pins[i][1]}px` : '';
    });
  };

  // Headings: the label, a sort mark and a handle to resize.
  cols.forEach((c, i) => {
    c.th.dataset.c = String(i);
    c.th.tabIndex = -1;
    c.th.setAttribute('aria-sort', 'none');
    c.th.innerHTML = `<span class="xz-datagrid__label">${esc(c.label)}</span><span class="xz-datagrid__sort" aria-hidden="true"></span>`;
    const sep = document.createElement('span');
    sep.className = 'xz-datagrid__resize';
    sep.setAttribute('aria-hidden', 'true');
    c.th.append(sep);
    c.th.setAttribute('aria-description', 'Enter sorts. Alt with Left or Right changes the width.');
    sep.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const x0 = e.clientX;
      const w0 = c.width;
      const rtl = getComputedStyle(el).direction === 'rtl';
      sep.setPointerCapture(e.pointerId);
      el.classList.add('is-resizing');
      const move = (ev) => {
        c.width = Math.max(MIN, w0 + (ev.clientX - x0) * (rtl ? -1 : 1));
        layout();
        draw();
      };
      const up = () => {
        sep.removeEventListener('pointermove', move);
        el.classList.remove('is-resizing');
        fire(el, 'xz:resize', { key: c.key, width: Math.round(c.width) });
      };
      sep.addEventListener('pointermove', move);
      sep.addEventListener('pointerup', up, { once: true });
      sep.addEventListener('pointercancel', up, { once: true });
    });
    sep.addEventListener('click', (e) => e.stopPropagation());
    sep.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      fit(i);
    });
  });
  // Double-click an edge: as wide as the longest value on screen.
  const fit = (i) => {
    const probe = Object.assign(document.createElement('span'), { className: 'xz-datagrid__probe' });
    el.append(probe);
    let w = 0;
    for (const t of [cols[i].label, ...view.slice(start, start + 60).map((r) => fmt(rows[r][cols[i].key], cols[i]))]) {
      probe.textContent = t;
      w = Math.max(w, probe.offsetWidth);
    }
    probe.remove();
    cols[i].width = Math.max(MIN, w + 40);
    layout();
    draw();
  };

  const apply = () => {
    const q = query.toLowerCase();
    view = rows.map((_, i) => i).filter((i) => (!test || test(rows[i])) && (!q || cols.some((c) => String(rows[i][c.key] ?? '').toLowerCase().includes(q))));
    if (sortKey && sortDir) {
      const c = cols.find((x) => x.key === sortKey);
      const coll = new Intl.Collator('en-IN', { numeric: true, sensitivity: 'base' });
      view.sort((a, b) => {
        const x = rows[a][sortKey];
        const y = rows[b][sortKey];
        const d = isNum(c) ? (Number.isNaN(x) ? -Infinity : x) - (Number.isNaN(y) ? -Infinity : y) : coll.compare(String(x ?? ''), String(y ?? ''));
        return d * sortDir || a - b;
      });
    }
    table.setAttribute('aria-rowcount', String(view.length + 1));
    table.setAttribute('aria-colcount', String(cols.length));
    active.r = Math.min(active.r, view.length - 1);
    draw(true);
  };

  const headH = () => table.tHead.offsetHeight;
  const draw = (force) => {
    if (editing && !force) return;
    const top = el.scrollTop;
    const h = el.clientHeight - headH();
    const first = Math.max(0, Math.floor(top / rowH) - OVERSCAN);
    const count = Math.ceil(Math.max(h, rowH * 10) / rowH) + OVERSCAN * 2;
    if (!force && first === start && body.dataset.n === String(count) && !body.dataset.dirty) return;
    start = first;
    body.dataset.n = String(count);
    delete body.dataset.dirty;
    const had = el.contains(document.activeElement) && document.activeElement !== el;
    const end = Math.min(view.length, first + count);
    let html = `<tr class="xz-datagrid__spacer" aria-hidden="true"><td colspan="${cols.length}" style="height:${first * rowH}px"></td></tr>`;
    for (let r = first; r < end; r++) {
      const row = rows[view[r]];
      html += `<tr aria-rowindex="${r + 2}" data-r="${r}">`;
      cols.forEach((c, i) => {
        const on = active.r === r && active.c === i;
        html += `<td role="gridcell" data-c="${i}" tabindex="${on ? 0 : -1}" class="${isNum(c) ? 'xz-num' : ''}${pinClass(i)}${c.edit ? ' is-editable' : ''}"${pinStyle(i)}${c.edit ? '' : ' aria-readonly="true"'}>${esc(fmt(row[c.key], c))}</td>`;
      });
      html += '</tr>';
    }
    html += `<tr class="xz-datagrid__spacer" aria-hidden="true"><td colspan="${cols.length}" style="height:${Math.max(0, view.length - end) * rowH}px"></td></tr>`;
    if (!view.length) html = `<tr><td class="xz-datagrid__empty" colspan="${cols.length}">${esc(el.dataset.empty || 'Nothing matches.')}</td></tr>`;
    body.innerHTML = html;
    cols.forEach((c, i) => (c.th.tabIndex = active.r === -1 && active.c === i ? 0 : -1));
    if (had && !editing) {
      const cell = cellAt(active.r, active.c);
      if (cell) cell.focus({ preventScroll: true });
      else el.focus({ preventScroll: true });
    }
  };
  const onScroll = perFrame(() => draw());
  el.addEventListener('scroll', onScroll, { passive: true });
  let boxW = 0;
  if (typeof ResizeObserver === 'function')
    new ResizeObserver(() => {
      if (el.clientWidth !== boxW) (boxW = el.clientWidth), layout(), draw(true);
      else onScroll();
    }).observe(el);

  const cellAt = (r, c) => (r < 0 ? cols[c]?.th : body.querySelector(`tr[data-r="${r}"] > [data-c="${c}"]`));
  // Bring a cell into view, then focus it.
  const go = (r, c) => {
    r = Math.max(-1, Math.min(view.length - 1, r));
    c = Math.max(0, Math.min(cols.length - 1, c));
    active = { r, c };
    if (r >= 0) {
      const y = r * rowH;
      const h = el.clientHeight - headH();
      if (y < el.scrollTop) el.scrollTop = y;
      else if (y + rowH > el.scrollTop + h) el.scrollTop = y + rowH - h;
    }
    // Pinned columns cover part of the box: keep the cell clear of them.
    if (!pins[c]) {
      const x = cols.slice(0, c).reduce((s, k) => s + k.width, 0);
      const left = cols.filter((k, i) => pins[i]?.[0] === 'start').reduce((s, k) => s + k.width, 0);
      const right = cols.filter((k, i) => pins[i]?.[0] === 'end').reduce((s, k) => s + k.width, 0);
      const sx = Math.abs(el.scrollLeft);
      const sign = el.scrollLeft < 0 || getComputedStyle(el).direction === 'rtl' ? -1 : 1;
      if (x - left < sx) el.scrollLeft = (x - left) * sign;
      else if (x + cols[c].width > sx + el.clientWidth - right) el.scrollLeft = (x + cols[c].width - el.clientWidth + right) * sign;
    }
    draw(true);
    cellAt(r, c)?.focus({ preventScroll: true });
  };

  const sortBy = (i) => {
    const c = cols[i];
    sortDir = sortKey === c.key ? (sortDir === 1 ? -1 : sortDir === -1 ? 0 : 1) : 1;
    sortKey = sortDir ? c.key : '';
    cols.forEach((k) => k.th.setAttribute('aria-sort', k.key === sortKey ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'));
    apply();
    status.textContent = sortKey ? `Sorted by ${c.label}, ${sortDir === 1 ? 'ascending' : 'descending'}` : 'Back to the first order';
    fire(el, 'xz:sort', { key: sortKey, dir: sortDir === 1 ? 'asc' : sortDir === -1 ? 'desc' : '' });
  };
  table.tHead.addEventListener('click', (e) => {
    const th = e.target.closest('th[data-c]');
    if (th && !el.classList.contains('is-resizing')) {
      active = { r: -1, c: Number(th.dataset.c) };
      sortBy(active.c);
      th.focus({ preventScroll: true });
    }
  });

  // Editing in place.
  const edit = (r, c, typed) => {
    const col = cols[c];
    const cell = cellAt(r, c);
    if (!col.edit || !cell) return;
    const row = rows[view[r]];
    const old = row[col.key];
    const input = document.createElement('input');
    input.className = 'xz-datagrid__input';
    input.type = 'text';
    if (isNum(col)) input.inputMode = 'decimal';
    input.value = typed ?? (old == null || Number.isNaN(old) ? '' : String(old));
    input.setAttribute('aria-label', `${col.label}, row ${r + 1}`);
    editing = { r, c, input };
    cell.textContent = '';
    cell.append(input);
    cell.classList.add('is-editing');
    input.focus();
    if (typed == null) input.select();
    let done = false;
    const finish = (save, move) => {
      if (done) return;
      done = true;
      editing = null;
      if (save) {
        const value = isNum(col) ? parse(input.value) : input.value;
        const same = value === old || (Number.isNaN(value) && Number.isNaN(old));
        if (!same && fire(el, 'xz:edit', { row, index: view[r], key: col.key, value, old }, true)) {
          row[col.key] = value;
          status.textContent = `${col.label} saved`;
        }
      }
      body.dataset.dirty = '1';
      if (move) go(r + move[0], c + move[1]);
      else go(r, c);
    };
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) (e.preventDefault(), finish(true, [1, 0]));
      else if (e.key === 'Tab') (e.preventDefault(), finish(true, [0, e.shiftKey ? -1 : 1]));
      else if (e.key === 'Escape') (e.preventDefault(), e.stopPropagation(), finish(false));
      e.stopPropagation();
    });
    input.addEventListener('blur', () => !done && finish(true));
  };
  body.addEventListener('dblclick', (e) => {
    const td = e.target.closest('td[data-c]');
    if (td) edit(Number(td.parentElement.dataset.r), Number(td.dataset.c));
  });
  body.addEventListener('click', (e) => {
    const td = e.target.closest('td[data-c]');
    if (td && !editing) go(Number(td.parentElement.dataset.r), Number(td.dataset.c));
  });

  table.addEventListener('keydown', (e) => {
    if (editing) return;
    const cell = e.target.closest('[data-c]');
    if (!cell) return;
    // The cell with focus is the active one, however it got focus.
    active = { r: cell.tagName === 'TH' ? -1 : Number(cell.parentElement.dataset.r), c: Number(cell.dataset.c) };
    const { r, c } = active;
    const page = Math.max(1, Math.floor((el.clientHeight - headH()) / rowH) - 1);
    const d = dirKey(e, el);
    if (e.altKey && d && r === -1) {
      e.preventDefault();
      cols[c].width = Math.max(MIN, cols[c].width + (d === 'next' ? 16 : -16) * (getComputedStyle(el).direction === 'rtl' ? -1 : 1));
      layout();
      draw(true);
      status.textContent = `${cols[c].label} is ${Math.round(cols[c].width)} pixels wide`;
      return fire(el, 'xz:resize', { key: cols[c].key, width: Math.round(cols[c].width) });
    }
    const to = {
      ArrowUp: [r - 1, c],
      ArrowDown: [r + 1, c],
      ArrowLeft: [r, d === 'next' ? c + 1 : c - 1],
      ArrowRight: [r, d === 'next' ? c + 1 : c - 1],
      PageUp: [Math.max(0, r - page), c],
      PageDown: [r + page, c],
      Home: e.ctrlKey ? [0, 0] : [r, 0],
      End: e.ctrlKey ? [view.length - 1, cols.length - 1] : [r, cols.length - 1],
    }[e.key];
    if (to) {
      e.preventDefault();
      return go(...to);
    }
    if (r === -1 && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      return sortBy(c);
    }
    if (r >= 0 && (e.key === 'Enter' || e.key === 'F2')) {
      e.preventDefault();
      return edit(r, c);
    }
    if (r >= 0 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && cols[c].edit) {
      e.preventDefault();
      edit(r, c, e.key);
    }
  });
  // After a scroll took the focused cell away, the next key brings it back.
  el.tabIndex = -1;
  el.addEventListener('keydown', (e) => {
    if (e.target === el && /^(Arrow|Page|Home|End|Enter)/.test(e.key)) (e.preventDefault(), go(active.r, active.c));
  });

  // Linked search box: data-xz-search="#id" on the grid.
  const search = el.dataset.xzSearch && document.querySelector(el.dataset.xzSearch);
  search?.addEventListener('input', () => {
    query = search.value.trim();
    el.scrollTop = 0;
    apply();
    status.textContent = `${H.format?.number ? H.format.number(view.length) : view.length} rows`;
  });

  const measure = () => {
    const td = body.querySelector('tr[data-r] > td');
    if (td) rowH = td.getBoundingClientRect().height || rowH;
  };
  const setRows = (list) => {
    rows = list.map((o) => Object.fromEntries(cols.map((c) => [c.key, isNum(c) && typeof o[c.key] !== 'number' ? parse(o[c.key]) : o[c.key]])));
    apply();
  };
  layout();
  apply();
  measure();
  draw(true);
  const src = el.dataset.xzDatagridSrc;
  if (src) {
    el.setAttribute('aria-busy', 'true');
    fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((list) => {
        setRows(Array.isArray(list) ? list : list.rows || []);
        measure();
        draw(true);
      })
      .catch(() => (status.textContent = 'The rows could not be loaded.'))
      .finally(() => el.removeAttribute('aria-busy'));
  }

  el.xzGrid = {
    setRows(list) {
      setRows(list);
      measure();
    },
    /** The rows, with any edits. */
    rows: () => rows,
    /** The rows shown, in the order shown. */
    visible: () => view.map((i) => rows[i]),
    search(text) {
      query = text || '';
      apply();
    },
    filter(fn) {
      test = typeof fn === 'function' ? fn : null;
      apply();
    },
    sort(key, dir = 'asc') {
      sortKey = key;
      sortDir = dir === 'desc' ? -1 : dir ? 1 : 0;
      cols.forEach((k) => k.th.setAttribute('aria-sort', k.key === sortKey && sortDir ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'));
      apply();
    },
    scrollTo(index) {
      el.scrollTop = Math.max(0, index) * rowH;
    },
    refresh: () => apply(),
  };
}

function toPx(v, el) {
  const n = parseFloat(v);
  if (/rem$/.test(v)) return n * parseFloat(getComputedStyle(document.documentElement).fontSize);
  if (/em$/.test(v)) return n * parseFloat(getComputedStyle(el).fontSize);
  return n;
}
