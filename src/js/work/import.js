// Import mapper: <form class="xz-import" data-xz-import>, bring rows in from a CSV file in three steps.
// 1. Choose or drop a file (input[type=file] inside .xz-import__drop). It is read in the browser: commas, semicolons
//    or tabs, quoted cells with commas and line breaks in them, and a byte-order mark are all fine.
// 2. Match each column of the file to a field. The fields are the li of ul.xz-import__fields, each with data-key and
//    optionally data-required, data-type (text, email, number, date, phone) and data-match (other names the column
//    may have, comma separated). Columns are matched by name to begin with; "Don't import" leaves one out.
// 3. Check: the first rows as they will come in, and every row with a problem (a required value missing, an email or
//    date that does not read), which is skipped and can be downloaded to fix. Then import.
// Without the script it is a plain file field, and the list of fields says what the file needs.
// Event `xz:import` (cancellable) with { rows, skipped, mapping, file }: rows are objects by field key, with numbers
// as numbers, dates as YYYY-MM-DD and phone numbers as their digits.
// data-xz-import-sample="#id" on a button loads the CSV text inside that element, to try it out.
// API: el.xzImport.load(text, name) reads CSV text; .rows() gives what would be imported; .reset().
import { $, $$, ready, fire, esc, nextId } from '../shared.js';
import { number, parse, phone, date } from '../format.js';

const MAX_SHOWN = 50;
const PREVIEW = 5;

/** Reads CSV text into rows of cells. Finds the separator from the first line. */
export function readCsv(text) {
  const src = String(text).replace(/^﻿/, '');
  const first = src.slice(0, src.search(/\r?\n|$/));
  const sep = [',', ';', '\t'].map((c) => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"' && cell === '') quoted = true;
    else if (c === sep) {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

const simple = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, '');
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) => {
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? `${y}-${pad(m)}-${pad(d)}` : null;
};
// Dates as people write them in India: 2026-03-14, 14/03/2026, 14-3-26, 14 Mar 2026.
function readDate(v) {
  let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return iso(+m[1], +m[2], +m[3]);
  m = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/);
  if (m) return iso(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]);
  m = v.match(/^(\d{1,2})[\s-]+([a-z]{3})[a-z]*[\s-,]+(\d{4})$/i);
  if (m && MONTHS.includes(m[2].toLowerCase())) return iso(+m[3], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]);
  return null;
}
// Each type turns the text into a value, or says what is wrong with it.
const TYPES = {
  text: (v) => ({ value: v }),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? { value: v.toLowerCase() } : { problem: 'is not an email address' }),
  number: (v) => {
    const n = parse(v);
    return Number.isFinite(n) ? { value: n } : { problem: 'is not a number' };
  },
  date: (v) => {
    const d = readDate(v);
    return d ? { value: d } : { problem: 'is not a date' };
  },
  phone: (v) => {
    const d = v.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
    return d.length === 10 ? { value: d } : { problem: 'is not a 10-digit phone number' };
  },
};

export function initImports(root) {
  for (const box of $$('[data-xz-import]', root)) {
    if (ready(box, 'Import')) continue;
    setup(box);
  }
}

function setup(box) {
  box.classList.add('xz-import');
  const id = nextId('import');
  const drop = $('.xz-import__drop', box);
  const input = $('input[type="file"]', box);
  const fieldList = $('.xz-import__fields', box);
  const fields = $$('li[data-key]', fieldList || box).map((li) => ({
    key: li.getAttribute('data-key'),
    label: (li.getAttribute('data-label') || li.firstChild?.textContent || li.textContent).trim(),
    required: li.hasAttribute('data-required'),
    type: TYPES[li.getAttribute('data-type')] ? li.getAttribute('data-type') : 'text',
    match: (li.getAttribute('data-match') || '').split(','),
  }));
  for (const f of fields) f.names = [f.key, f.label, ...f.match].map(simple).filter(Boolean);
  const thing = box.getAttribute('data-xz-import-noun') || 'row';
  const things = (n) => `${number(n)} ${n === 1 ? thing : `${thing}s`}`;

  // ---- the steps and panels the script adds ----
  const steps = Object.assign(document.createElement('ol'), { className: 'xz-import__steps' });
  steps.innerHTML = ['Choose a file', 'Match columns', 'Check and import'].map((t, i) => `<li data-step="${i + 1}"><span class="xz-import__num" aria-hidden="true">${i + 1}</span><span>${t}</span></li>`).join('');
  box.prepend(steps);
  const panel = (cls) => {
    const p = Object.assign(document.createElement('div'), { className: `xz-import__panel ${cls}`, hidden: true });
    box.append(p);
    return p;
  };
  const upload = drop?.closest('.xz-import__start') || drop;
  const mapPanel = panel('xz-import__map');
  const checkPanel = panel('xz-import__check');
  const donePanel = panel('xz-import__done');
  const live = Object.assign(document.createElement('div'), { className: 'xz-sr-only' });
  live.setAttribute('aria-live', 'polite');
  box.append(live);
  const say = (t) => {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = t));
  };
  const errorEl = Object.assign(document.createElement('p'), { className: 'xz-import__error', hidden: true });
  errorEl.setAttribute('role', 'alert');
  upload?.after(errorEl);

  let file = { name: '', head: [], rows: [] };
  let mapping = [];
  let step = 1;

  const go = (n, focus = true) => {
    step = n;
    if (upload) upload.hidden = n !== 1;
    if (fieldList && fieldList !== upload && !upload?.contains(fieldList)) fieldList.hidden = n !== 1;
    mapPanel.hidden = n !== 2;
    checkPanel.hidden = n !== 3;
    donePanel.hidden = n !== 4;
    box.setAttribute('data-step', String(n));
    for (const li of $$('li', steps)) {
      const s = Number(li.dataset.step);
      li.classList.toggle('is-done', s < n);
      if (s === Math.min(n, 3)) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    }
    if (focus) {
      const target = { 1: input, 2: $('h3', mapPanel), 3: $('h3', checkPanel), 4: $('h3', donePanel) }[n];
      if (target) {
        if (target.tagName === 'H3') target.tabIndex = -1;
        target.focus({ preventScroll: false });
      }
    }
  };

  // ---- reading the file ----
  const fail = (text) => {
    errorEl.textContent = text;
    errorEl.hidden = !text;
    if (text) say(text);
  };
  const load = (text, name = 'pasted.csv') => {
    const rows = readCsv(text);
    if (rows.length < 2) return fail(rows.length ? 'The file has a header row but no rows under it.' : 'The file is empty.');
    const width = Math.max(...rows.map((r) => r.length));
    const head = Array.from({ length: width }, (_, i) => (rows[0][i] || '').trim() || `Column ${i + 1}`);
    file = { name, head, rows: rows.slice(1).map((r) => head.map((_, i) => (r[i] ?? '').trim())) };
    fail('');
    mapping = suggest(head);
    drawMap();
    go(2);
    say(`${name} read: ${things(file.rows.length)} and ${head.length} columns. Match each column to a field.`);
  };
  const read = (f) => {
    if (!f) return;
    if (!/\.(csv|tsv|txt)$/i.test(f.name) && !/csv|tab-separated|plain/.test(f.type)) return fail(`${f.name} is not a CSV file. Save the sheet as CSV and try again.`);
    if (f.size > 20 * 1024 * 1024) return fail(`${f.name} is larger than 20 MB. Split it into smaller files.`);
    const r = new FileReader();
    r.onload = () => load(r.result, f.name);
    r.onerror = () => fail(`${f.name} could not be read.`);
    r.readAsText(f);
  };
  input?.addEventListener('change', () => read(input.files[0]));
  if (drop) {
    const over = (on) => (e) => {
      e.preventDefault();
      drop.classList.toggle('is-dragover', on);
    };
    drop.addEventListener('dragenter', over(true));
    drop.addEventListener('dragover', over(true));
    drop.addEventListener('dragleave', (e) => !drop.contains(e.relatedTarget) && drop.classList.remove('is-dragover'));
    drop.addEventListener('drop', (e) => {
      over(false)(e);
      read(e.dataTransfer.files[0]);
    });
  }
  for (const b of $$('[data-xz-import-sample]', box)) {
    b.addEventListener('click', () => {
      const src = document.querySelector(b.getAttribute('data-xz-import-sample'));
      if (src) load(src.textContent.replace(/^\s*\n/, '').replace(/^[ \t]+/gm, ''), b.getAttribute('data-name') || 'sample.csv');
    });
  }

  // ---- step 2: match columns ----
  function suggest(head) {
    const taken = new Set();
    // exact names first, then names that contain each other
    const out = head.map((h) => {
      const n = simple(h);
      const f = fields.find((f) => !taken.has(f.key) && f.names.includes(n));
      if (f) taken.add(f.key);
      return f ? f.key : '';
    });
    head.forEach((h, i) => {
      if (out[i]) return;
      const n = simple(h);
      const f = n.length > 2 && fields.find((f) => !taken.has(f.key) && f.names.some((x) => x.length > 2 && (n.includes(x) || x.includes(n))));
      if (f) {
        taken.add(f.key);
        out[i] = f.key;
      }
    });
    return out;
  }
  const samples = (i) => [...new Set(file.rows.map((r) => r[i]).filter(Boolean))].slice(0, 3);
  function drawMap() {
    const options = (i) => `<option value="">Don't import</option>${fields.map((f) => `<option value="${esc(f.key)}"${mapping[i] === f.key ? ' selected' : ''}>${esc(f.label)}${f.required ? ' (required)' : ''}</option>`).join('')}`;
    mapPanel.innerHTML = `<div class="xz-import__head"><div><h3>Match the columns</h3><p class="xz-import__file">${esc(file.name)} · ${things(file.rows.length)} · ${file.head.length} columns</p></div><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-do="again">Choose another file</button></div>
<ul class="xz-import__columns">${file.head
      .map((h, i) => {
        const sid = `${id}-c${i}`;
        return `<li class="xz-import__column${mapping[i] ? ' is-mapped' : ''}"><div class="xz-import__name"><label for="${sid}">${esc(h)}</label><span class="xz-import__sample">${samples(i).map(esc).join(' · ') || 'Empty'}</span></div><span class="xz-import__arrow" aria-hidden="true">${window.Xsenze?.icon?.('arrow-right', { size: 'sm' }) || '→'}</span><select class="xz-select xz-select--sm" id="${sid}" data-col="${i}">${options(i)}</select></li>`;
      })
      .join('')}</ul>
<p class="xz-import__need" role="status"></p>
<div class="xz-import__foot"><button class="xz-btn" type="button" data-do="back">Back</button><button class="xz-btn xz-btn--primary" type="button" data-do="check">Check the rows</button></div>`;
    need();
  }
  const missing = () => fields.filter((f) => f.required && !mapping.includes(f.key));
  function need() {
    const miss = missing();
    const el = $('.xz-import__need', mapPanel);
    const used = mapping.filter(Boolean).length;
    el.textContent = miss.length ? `Match a column to ${miss.map((f) => f.label).join(', ')} to go on.` : `${used} of ${file.head.length} columns will be imported.`;
    el.classList.toggle('is-blocked', miss.length > 0);
    $('[data-do="check"]', mapPanel).setAttribute('aria-disabled', String(miss.length > 0));
  }
  mapPanel.addEventListener('change', (e) => {
    const sel = e.target.closest('select[data-col]');
    if (!sel) return;
    const i = Number(sel.dataset.col);
    const key = sel.value;
    // one column per field: the column that had this field lets go of it
    const before = key ? mapping.indexOf(key) : -1;
    if (before > -1 && before !== i) {
      mapping[before] = '';
      const other = $(`select[data-col="${before}"]`, mapPanel);
      other.value = '';
      other.closest('li').classList.remove('is-mapped');
      say(`${file.head[before]} is no longer imported, as ${file.head[i]} now goes to ${fields.find((f) => f.key === key).label}.`);
    }
    mapping[i] = key;
    sel.closest('li').classList.toggle('is-mapped', Boolean(key));
    need();
  });

  // ---- step 3: check ----
  const convert = () => {
    const good = [];
    const bad = [];
    file.rows.forEach((r, n) => {
      const out = {};
      const problems = [];
      for (const f of fields) {
        const col = mapping.indexOf(f.key);
        if (col < 0) continue;
        const raw = r[col];
        if (!raw) {
          if (f.required) problems.push({ field: f.label, value: '', problem: 'is missing' });
          else out[f.key] = null;
          continue;
        }
        const res = TYPES[f.type](raw);
        if (res.problem) problems.push({ field: f.label, value: raw, problem: res.problem });
        else out[f.key] = res.value;
      }
      // line numbers as in the file, counting the header as line 1
      if (problems.length) bad.push({ line: n + 2, cells: r, problems });
      else good.push(out);
    });
    return { good, bad };
  };
  let result = { good: [], bad: [] };
  function drawCheck() {
    result = convert();
    const used = fields.filter((f) => mapping.includes(f.key));
    const shown = (v, f) => (v == null ? '' : f.type === 'number' ? number(v) : f.type === 'phone' ? phone(v) : f.type === 'date' ? date(`${v}T00:00`) : String(v));
    const preview = result.good.slice(0, PREVIEW);
    const { good, bad } = result;
    checkPanel.innerHTML = `<div class="xz-import__head"><div><h3>Check and import</h3><p class="xz-import__file">${esc(file.name)}</p></div></div>
<ul class="xz-import__tally"><li class="is-good"><b>${number(good.length)}</b> ready to import</li><li class="${bad.length ? 'is-bad' : ''}"><b>${number(bad.length)}</b> with problems</li></ul>
${preview.length ? `<p class="xz-import__label" id="${id}-pv">The first ${preview.length === 1 ? 'row' : `${preview.length} rows`} as they will come in</p><div class="xz-table-wrap"><table class="xz-table xz-table--compact xz-import__preview" aria-labelledby="${id}-pv"><thead><tr>${used.map((f) => `<th scope="col"${f.type === 'number' ? ' class="xz-table__num"' : ''}>${esc(f.label)}</th>`).join('')}</tr></thead><tbody>${preview.map((row) => `<tr>${used.map((f) => `<td${f.type === 'number' ? ' class="xz-table__num"' : ''}>${esc(shown(row[f.key], f))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
${
  bad.length
    ? `<div class="xz-import__problems"><div class="xz-import__problems-head"><p class="xz-import__label" id="${id}-pb">${bad.length === 1 ? 'This row' : `These ${number(bad.length)} rows`} will be skipped</p><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-do="download">${window.Xsenze?.icon?.('download', { size: 'sm' }) || ''}Download ${bad.length === 1 ? 'it' : 'them'} to fix</button></div><div class="xz-table-wrap"><table class="xz-table xz-table--compact" aria-labelledby="${id}-pb"><thead><tr><th scope="col" class="xz-table__num">Line</th><th scope="col">Problem</th></tr></thead><tbody>${bad
        .slice(0, MAX_SHOWN)
        .map((b) => `<tr><td class="xz-table__num">${b.line}</td><td>${b.problems.map((p) => `<span class="xz-import__problem"><b>${esc(p.field)}</b> ${p.value ? `<q>${esc(p.value)}</q> ` : ''}${esc(p.problem)}</span>`).join('')}</td></tr>`)
        .join('')}</tbody></table></div>${bad.length > MAX_SHOWN ? `<p class="xz-import__more">And ${number(bad.length - MAX_SHOWN)} more in the download.</p>` : ''}</div>`
    : '<p class="xz-import__clean">Every row reads correctly.</p>'
}
<div class="xz-import__foot"><button class="xz-btn" type="button" data-do="map">Back</button><button class="xz-btn xz-btn--primary" type="submit" data-do="import"${good.length ? '' : ' aria-disabled="true"'}>Import ${things(good.length)}</button></div>`;
  }
  const download = () => {
    const q = (c) => (/[",\n\r]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c);
    const lines = [[...file.head, 'Problem'], ...result.bad.map((b) => [...b.cells, b.problems.map((p) => `${p.field} ${p.problem}`).join('; ')])].map((r) => r.map(q).join(','));
    const url = URL.createObjectURL(new Blob([`﻿${lines.join('\r\n')}`], { type: 'text/csv' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: file.name.replace(/(\.\w+)?$/, '-to-fix.csv') });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // ---- importing ----
  const run = () => {
    if (!result.good.length) return;
    const map = Object.fromEntries(file.head.map((h, i) => [h, mapping[i] || null]));
    const ok = fire(box, 'xz:import', { rows: result.good, skipped: result.bad.map((b) => ({ line: b.line, problems: b.problems })), mapping: map, file: file.name }, true);
    if (!ok) return;
    donePanel.innerHTML = `<div class="xz-import__finish"><span class="xz-import__tick" aria-hidden="true">${window.Xsenze?.icon?.('check') || '✓'}</span><h3>${things(result.good.length)} imported</h3><p>${result.bad.length ? `${things(result.bad.length)} skipped because of problems.` : `Everything in ${esc(file.name)} came in.`}</p><div class="xz-row">${result.bad.length ? `<button class="xz-btn" type="button" data-do="download">${window.Xsenze?.icon?.('download', { size: 'sm' }) || ''}Download the skipped ${result.bad.length === 1 ? thing : `${thing}s`}</button>` : ''}<button class="xz-btn" type="button" data-do="again">Import another file</button></div></div>`;
    go(4);
    say(`${things(result.good.length)} imported.`);
  };
  box.addEventListener('submit', (e) => {
    e.preventDefault();
    if (step === 3) run();
  });

  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-do]');
    if (!b || !box.contains(b)) return;
    const what = b.dataset.do;
    if (b.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      if (what === 'check') {
        $('.xz-import__need', mapPanel)?.classList.add('is-shake');
        say($('.xz-import__need', mapPanel).textContent);
        setTimeout(() => $('.xz-import__need', mapPanel)?.classList.remove('is-shake'), 400);
      }
      return;
    }
    if (what === 'again') reset();
    else if (what === 'back') go(1);
    else if (what === 'map') go(2);
    else if (what === 'check') {
      drawCheck();
      go(3);
      say(`${things(result.good.length)} ready, ${things(result.bad.length)} with problems.`);
    } else if (what === 'download') download();
    else if (what === 'import' && b.type !== 'submit') run();
  });

  const reset = () => {
    file = { name: '', head: [], rows: [] };
    mapping = [];
    if (input) input.value = '';
    mapPanel.innerHTML = '';
    checkPanel.innerHTML = '';
    fail('');
    go(1);
  };

  box.xzImport = {
    load,
    rows: () => convert().good,
    reset,
  };
  go(1, false);
}
