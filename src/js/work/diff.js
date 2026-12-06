// Diff view: <div class="xz-diff" data-xz-diff data-file="src/fare.js"> with the change in one of two forms:
// two texts, <pre class="xz-diff__old"> and <pre class="xz-diff__new">, which the script compares line by line; or a
// patch as git writes it (@@ -12,6 +12,8 @@ hunks of " ", "-" and "+" lines) in <pre class="xz-diff__patch">.
// Without the script people read the texts or the patch. With it: a table with line numbers, added and removed lines
// and, inside a changed line, the words that changed; long runs of unchanged lines fold into a button that opens
// them (data-context, 3 lines kept around each change). A bar gives the file, the counts, and Split or Unified;
// narrow boxes start unified. A server can also write the table itself (see the docs), and the styles still apply.
// Event `xz:diff` with { view, added, removed }. API: el.xzDiff.view('split' | 'unified'), .stats(), .set(old, new).
import { $, ready, fire, esc } from '../shared.js';
import { number } from '../format.js';

// Myers' diff of two lists: a list of ['=', i, j], ['-', i] and ['+', , j], in order.
export function diffLists(a, b, same = (x, y) => x === y) {
  let s = 0;
  while (s < a.length && s < b.length && same(a[s], b[s])) s++;
  let ea = a.length;
  let eb = b.length;
  while (ea > s && eb > s && same(a[ea - 1], b[eb - 1])) ea--, eb--;
  const n = ea - s;
  const m = eb - s;
  const mid = [];
  const max = n + m;
  if (max) {
    const off = max + 1;
    const v = new Int32Array(2 * max + 3);
    const trace = [];
    let done = false;
    // very different texts give up after a while and show all of one removed and all of the other added
    const limit = Math.min(max, 3000);
    for (let d = 0; d <= limit && !done; d++) {
      trace.push(v.slice());
      for (let k = -d; k <= d; k += 2) {
        let x = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]) ? v[off + k + 1] : v[off + k - 1] + 1;
        let y = x - k;
        while (x < n && y < m && same(a[s + x], b[s + y])) x++, y++;
        v[off + k] = x;
        if (x >= n && y >= m) {
          done = true;
          break;
        }
      }
    }
    if (!done) {
      for (let i = 0; i < n; i++) mid.push(['-', s + i]);
      for (let j = 0; j < m; j++) mid.push(['+', undefined, s + j]);
    } else {
      let x = n;
      let y = m;
      for (let d = trace.length - 1; d >= 0; d--) {
        const t = trace[d];
        const k = x - y;
        const pk = k === -d || (k !== d && t[off + k - 1] < t[off + k + 1]) ? k + 1 : k - 1;
        const px = d ? t[off + pk] : 0;
        const py = d ? px - pk : 0;
        while (x > px && y > py) mid.push(['=', s + --x, s + --y]);
        if (d) mid.push(x === px ? ['+', undefined, s + --y] : ['-', s + --x]);
        x = px;
        y = py;
      }
      mid.reverse();
    }
  }
  const out = [];
  for (let i = 0; i < s; i++) out.push(['=', i, i]);
  out.push(...mid);
  for (let i = 0; i < a.length - ea; i++) out.push(['=', ea + i, eb + i]);
  return out;
}

// The words that changed between two lines, as HTML with <mark> round them; null when most of the line changed.
const TOKENS = /\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu;
function words(oldText, newText) {
  const a = oldText.match(TOKENS) || [];
  const b = newText.match(TOKENS) || [];
  if (a.length * b.length > 40000) return null;
  const ops = diffLists(a, b);
  let changed = 0;
  let o = '';
  let n = '';
  for (const [t, i, j] of ops) {
    if (t === '=') (o += esc(a[i])), (n += esc(b[j]));
    else if (t === '-') (o += `<mark>${esc(a[i])}</mark>`), (changed += a[i].length);
    else (n += `<mark>${esc(b[j])}</mark>`), (changed += b[j].length);
  }
  if (changed > 0.6 * (oldText.length + newText.length)) return null;
  return [o.replace(/<\/mark><mark>/g, ''), n.replace(/<\/mark><mark>/g, '')];
}

// rows: { t: '=' | '-' | '+' | '@', o, n, text, html }
function fromTexts(oldText, newText) {
  const a = oldText.replace(/\r/g, '').replace(/\n$/, '').split('\n');
  const b = newText.replace(/\r/g, '').replace(/\n$/, '').split('\n');
  return diffLists(a, b).map(([t, i, j]) => (t === '=' ? { t, o: i + 1, n: j + 1, text: b[j] } : t === '-' ? { t, o: i + 1, text: a[i] } : { t, n: j + 1, text: b[j] }));
}
function fromPatch(patch) {
  const rows = [];
  let o = 0;
  let n = 0;
  let file = '';
  for (const line of patch.replace(/\r/g, '').split('\n')) {
    const h = line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@ ?(.*)$/);
    if (h) {
      o = +h[1];
      n = +h[2];
      rows.push({ t: '@', text: line, o, n, note: h[3] });
    } else if (/^(\+\+\+|---) /.test(line)) {
      if (line.startsWith('+++')) file = line.slice(4).replace(/^b\//, '');
    } else if (!rows.length || /^(diff |index |\\ No newline)/.test(line)) continue;
    else if (line[0] === '+') rows.push({ t: '+', n: n++, text: line.slice(1) });
    else if (line[0] === '-') rows.push({ t: '-', o: o++, text: line.slice(1) });
    else rows.push({ t: '=', o: o++, n: n++, text: line.slice(1) });
  }
  return { rows, file };
}

// Pair the removed and added lines of each change, and mark the words that changed in each pair.
function pairWords(rows) {
  for (let i = 0; i < rows.length; ) {
    if (rows[i].t !== '-' && rows[i].t !== '+') {
      i++;
      continue;
    }
    const del = [];
    const add = [];
    while (i < rows.length && (rows[i].t === '-' || rows[i].t === '+')) (rows[i].t === '-' ? del : add).push(rows[i++]);
    // each removed line pairs with the next added line close enough to it, keeping their order
    let from = 0;
    for (const d of del) {
      for (let k = from; k < add.length; k++) {
        const w = words(d.text, add[k].text);
        if (!w) continue;
        [d.html, add[k].html] = w;
        d.pair = add[k];
        add[k].pair = d;
        from = k + 1;
        break;
      }
    }
  }
  return rows;
}

export function initDiffs(root) {
  for (const box of root.querySelectorAll('[data-xz-diff]')) if (!ready(box, 'Diff')) setup(box);
}

function setup(box) {
  box.classList.add('xz-diff');
  const ctx = Number(box.dataset.context ?? 3);
  const icon = (n) => window.Xsenze?.icon?.(n, { size: 'sm' }) || '';
  const sources = [$('.xz-diff__old', box), $('.xz-diff__new', box), $('.xz-diff__patch', box)];
  let rows = [];
  let file = box.dataset.file || '';
  const read = (oldText, newText, patch) => {
    if (patch != null) {
      const p = fromPatch(patch);
      rows = p.rows;
      file ||= p.file;
    } else rows = fromTexts(oldText ?? '', newText ?? '');
    pairWords(rows);
  };
  if (!sources[2] && !(sources[0] && sources[1])) return;
  read(sources[0]?.textContent, sources[1]?.textContent, sources[2]?.textContent);
  box.classList.add('is-ready');
  for (const s of sources) if (s) s.hidden = true;

  const bar = document.createElement('div');
  bar.className = 'xz-diff__bar';
  const wrap = document.createElement('div');
  wrap.className = 'xz-diff__scroll';
  box.append(bar, wrap);
  const opened = new Set();
  let view = box.dataset.view || '';
  let chosen = Boolean(view);

  const stats = () => ({ added: rows.filter((r) => r.t === '+').length, removed: rows.filter((r) => r.t === '-').length });
  const paintBar = () => {
    const { added, removed } = stats();
    const total = added + removed || 1;
    const greens = Math.round((added / total) * 5);
    const blocks = Array.from({ length: 5 }, (_, i) => `<span class="${i < greens ? 'is-add' : 'is-del'}"></span>`).join('');
    bar.innerHTML =
      `<span class="xz-diff__file">${icon('file-text')}<span>${esc(file || 'Changes')}</span></span>` +
      `<span class="xz-diff__counts"><span class="xz-diff__plus">+${number(added)}</span><span class="xz-diff__minus">−${number(removed)}</span><span class="xz-diff__blocks" aria-hidden="true">${added + removed ? blocks : ''}</span><span class="xz-sr-only">${number(added)} ${added === 1 ? 'line' : 'lines'} added, ${number(removed)} removed</span></span>` +
      `<span class="xz-diff__views" role="group" aria-label="Show the changes"><button type="button" data-view="split" aria-pressed="${view === 'split'}">Split</button><button type="button" data-view="unified" aria-pressed="${view === 'unified'}">Unified</button></span>`;
  };

  // the rows to show: changes, the lines near them, and a fold for each long unchanged run
  const groups = () => {
    const out = [];
    const near = rows.map(() => false);
    rows.forEach((r, i) => {
      if (r.t === '=') return;
      for (let k = Math.max(0, i - ctx); k <= Math.min(rows.length - 1, i + ctx); k++) near[k] = true;
    });
    for (let i = 0; i < rows.length; ) {
      if (rows[i].t !== '=' || near[i]) {
        out.push(rows[i++]);
        continue;
      }
      const start = i;
      while (i < rows.length && rows[i].t === '=' && !near[i]) i++;
      const run = rows.slice(start, i);
      if (run.length < 4 || opened.has(start)) out.push(...run);
      else out.push({ t: 'fold', at: start, count: run.length, from: run[0].n });
    }
    return out;
  };

  const sr = { '+': 'Added', '-': 'Removed' };
  const code = (r) => `<td class="xz-diff__code">${r.t === '+' || r.t === '-' ? `<span class="xz-sr-only">${sr[r.t]}: </span>` : ''}${r.html ?? esc(r.text)}</td>`;
  const num = (v) => `<td class="xz-diff__n">${v ?? ''}</td>`;
  const cls = { '+': 'is-add', '-': 'is-del', '=': '' };
  const fold = (g, span) => `<tr class="xz-diff__fold"><td colspan="${span}"><button type="button" data-open="${g.at}">${icon('chevrons-up-down')}Show ${number(g.count)} unchanged ${g.count === 1 ? 'line' : 'lines'}</button></td></tr>`;
  const hunk = (g, span) => `<tr class="xz-diff__hunk"><td colspan="${span}"><span aria-hidden="true">${esc(g.text)}</span><span class="xz-sr-only">From line ${g.o} before and line ${g.n} after${g.note ? `, in ${esc(g.note)}` : ''}</span></td></tr>`;

  const unified = (list) =>
    list
      .map((g) => {
        if (g.t === 'fold') return fold(g, 4);
        if (g.t === '@') return hunk(g, 4);
        return `<tr class="${cls[g.t]}">${num(g.o)}${num(g.n)}<td class="xz-diff__sign" aria-hidden="true">${g.t === '=' ? '' : g.t === '-' ? '−' : '+'}</td>${code(g)}</tr>`;
      })
      .join('');
  const split = (list) => {
    let html = '';
    for (let i = 0; i < list.length; ) {
      const g = list[i];
      if (g.t === 'fold' || g.t === '@') {
        html += g.t === 'fold' ? fold(g, 4) : hunk(g, 4);
        i++;
      } else if (g.t === '=') {
        html += `<tr>${num(g.o)}${code(g)}${num(g.n)}${code(g)}</tr>`;
        i++;
      } else {
        const del = [];
        const add = [];
        while (i < list.length && (list[i].t === '-' || list[i].t === '+')) (list[i].t === '-' ? del : add).push(list[i++]);
        // line up each pair side by side; lines with no pair sit across from an empty cell
        const lines = [];
        let j = 0;
        for (const d of del) {
          if (d.pair) {
            while (add[j] && add[j] !== d.pair) lines.push([null, add[j++]]);
            lines.push([d, add[j++]]);
          } else lines.push([d, null]);
        }
        while (add[j]) lines.push([null, add[j++]]);
        // an unpaired removed line and an unpaired added line next to each other share a row
        for (let k = 0; k < lines.length - 1; k++) {
          if (lines[k][0] && !lines[k][1] && !lines[k + 1][0] && lines[k + 1][1]) lines.splice(k, 2, [lines[k][0], lines[k + 1][1]]);
        }
        for (const [d, a] of lines) {
          html += `<tr>${d ? `<td class="xz-diff__n is-del">${d.o}</td>${code(d).replace('<td class="xz-diff__code">', '<td class="xz-diff__code is-del">')}` : '<td class="xz-diff__n is-none"></td><td class="xz-diff__code is-none"></td>'}${a ? `<td class="xz-diff__n is-add">${a.n}</td>${code(a).replace('<td class="xz-diff__code">', '<td class="xz-diff__code is-add">')}` : '<td class="xz-diff__n is-none"></td><td class="xz-diff__code is-none"></td>'}</tr>`;
        }
      }
    }
    return html;
  };

  const draw = () => {
    const { added, removed } = stats();
    const list = groups();
    const cols = view === 'split' ? '<col class="xz-diff__ncol"><col><col class="xz-diff__ncol"><col>' : '<col class="xz-diff__ncol"><col class="xz-diff__ncol"><col class="xz-diff__scol"><col>';
    const head = view === 'split' ? '<tr><th scope="col"><span class="xz-sr-only">Line before</span></th><th scope="col">Before</th><th scope="col"><span class="xz-sr-only">Line after</span></th><th scope="col">After</th></tr>' : '<tr><th scope="col"><span class="xz-sr-only">Line before</span></th><th scope="col"><span class="xz-sr-only">Line after</span></th><th scope="col"><span class="xz-sr-only">Change</span></th><th scope="col"><span class="xz-sr-only">Code</span></th></tr>';
    wrap.innerHTML = `<table class="xz-diff__table xz-diff__table--${view}"><caption class="xz-sr-only">${esc(file || 'Changes')}: ${number(added)} added, ${number(removed)} removed</caption><colgroup>${cols}</colgroup><thead class="${view === 'split' ? '' : 'xz-sr-only'}">${head}</thead><tbody>${view === 'split' ? split(list) : unified(list)}</tbody></table>`;
    box.classList.toggle('is-split', view === 'split');
  };
  const setView = (v, by) => {
    if (v !== 'split' && v !== 'unified') return;
    if (by) chosen = true;
    if (v === view) return;
    view = v;
    paintBar();
    draw();
    fire(box, 'xz:diff', { view, ...stats() });
  };
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (b) {
      setView(b.dataset.view, true);
      $(`[data-view="${b.dataset.view}"]`, bar)?.focus();
    }
  });
  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (!b) return;
    const at = Number(b.dataset.open);
    opened.add(at);
    draw();
    // focus the first line that opened, so keyboard people keep their place
    const tr = [...wrap.querySelectorAll('tbody tr')].find((t) => t.querySelector('.xz-diff__n')?.textContent === String(rows[at].o));
    if (tr) {
      tr.tabIndex = -1;
      tr.focus();
    }
  });
  const fits = () => {
    if (chosen) return;
    const want = box.clientWidth < 640 ? 'unified' : box.dataset.view || 'split';
    if (want !== view) {
      view = want;
      paintBar();
      draw();
    }
  };
  if (!view) view = 'split';
  paintBar();
  draw();
  if (!chosen && typeof ResizeObserver === 'function') new ResizeObserver(fits).observe(box);
  fits();

  box.xzDiff = {
    view: (v) => setView(v, true),
    stats,
    set: (oldText, newText) => {
      read(oldText, newText);
      opened.clear();
      paintBar();
      draw();
      fire(box, 'xz:diff', { view, ...stats() });
    },
  };
}
