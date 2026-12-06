// Gantt chart: <figure class="xz-gantt" data-xz-gantt> with a table of tasks inside.
// Each row is a task: its name, start, end (yyyy-mm-dd), how much is done and, optionally, the task it follows.
// Headings say which column is which with data-key="task | start | end | progress | after | owner"; without them the
// columns are read in that order. A row with data-group starts a group; start and end on the same day make a
// milestone; data-status="success | warning | danger" colours the bar. The script draws the bars on a time line with
// today marked and lines from each task to the ones after it, and keeps the table a button away for screen readers
// and printing. Without the script the table is shown. Event `xz:task` when a bar is chosen.
import { $$, ready, fire, esc } from '../shared.js';

const DAY = 864e5;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const iso = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '').trim());
  return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : NaN;
};
const show = (t) => {
  const d = new Date(t);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};

export function initGantts(root) {
  for (const el of $$('[data-xz-gantt]', root)) if (!ready(el, 'Gantt')) gantt(el);
}

function gantt(el) {
  const table = el.querySelector('table');
  if (!table?.tBodies[0]) return;
  el.classList.add('xz-gantt');
  const heads = [...(table.tHead?.rows[0]?.cells || [])].map((th) => th.dataset.key || '');
  const order = ['task', 'start', 'end', 'progress', 'after', 'owner'];
  const col = (k) => (heads.includes(k) ? heads.indexOf(k) : heads.some(Boolean) ? -1 : order.indexOf(k));
  const chart = document.createElement('div');
  chart.className = 'xz-gantt__chart';
  const caption = el.querySelector('figcaption')?.textContent.trim();
  chart.setAttribute('role', 'group');
  chart.setAttribute('aria-label', caption ? `${caption}, as a chart` : 'Tasks on a time line');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'xz-btn xz-btn--ghost xz-btn--sm xz-gantt__toggle';
  toggle.setAttribute('aria-pressed', 'false');
  toggle.textContent = 'Show table';
  toggle.addEventListener('click', () => {
    const on = table.hidden;
    table.hidden = !on;
    chart.hidden = on;
    toggle.setAttribute('aria-pressed', String(on));
    toggle.textContent = on ? 'Show chart' : 'Show table';
  });
  const wrap = document.createElement('div');
  wrap.className = 'xz-gantt__scroll';
  table.before(toggle, wrap);
  wrap.append(chart, table);
  table.hidden = true;

  const draw = () => {
    const cell = (tr, k) => (col(k) >= 0 ? tr.cells[col(k)]?.textContent.trim() || '' : '');
    const tasks = [...table.tBodies[0].rows].map((tr, i) => {
      const start = iso(tr.cells[col('start')]?.dataset.value || cell(tr, 'start'));
      let end = iso(tr.cells[col('end')]?.dataset.value || cell(tr, 'end'));
      if (Number.isNaN(end)) end = start;
      return {
        tr,
        i,
        id: tr.dataset.id || cell(tr, 'task'),
        name: cell(tr, 'task'),
        start,
        end,
        progress: Math.max(0, Math.min(100, parseFloat(cell(tr, 'progress')) || 0)),
        after: cell(tr, 'after').split(/\s*,\s*/).filter(Boolean),
        owner: cell(tr, 'owner'),
        group: tr.dataset.group || '',
        status: tr.dataset.status || '',
        // A milestone is a single day marked data-milestone, or a task with no end.
        ms: tr.hasAttribute('data-milestone') || !cell(tr, 'end'),
      };
    }).filter((t) => !Number.isNaN(t.start));
    if (!tasks.length) return;
    // a milestone on the first or last day would poke out of the chart, so the time line gets a day of room there
    const pad = (at) => (tasks.some((t) => t.ms && t.start === at) ? DAY : 0);
    const lo = Math.min(...tasks.map((t) => t.start));
    const hi = Math.max(...tasks.map((t) => t.end));
    const first = Number.isNaN(iso(el.dataset.start)) ? lo - pad(lo) : iso(el.dataset.start);
    const last = Number.isNaN(iso(el.dataset.end)) ? hi + pad(hi) : iso(el.dataset.end);
    const days = Math.round((last - first) / DAY) + 1;
    const scale = el.dataset.scale || (days <= 45 ? 'day' : days <= 200 ? 'week' : 'month');
    const px = { day: 32, week: 12, month: 4 }[scale] || 12;
    chart.style.setProperty('--xz-gantt-width', `${days * px}px`);
    const pos = (t) => ((t - first) / DAY / days) * 100;
    const now = new Date();
    const today = el.dataset.today ? iso(el.dataset.today) : Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

    // The time line: months above, then days or weeks.
    let months = '';
    let ticks = '';
    for (let d = 0; d < days; d++) {
      const t = first + d * DAY;
      const date = new Date(t);
      if (d === 0 || date.getUTCDate() === 1) {
        const left = pos(t);
        months += `<span class="xz-gantt__month" style="inset-inline-start:${left}%">${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}</span>`;
      }
      const mark = scale === 'day' || (scale === 'week' && date.getUTCDay() === 1) || (scale === 'month' && date.getUTCDate() === 1);
      if (mark && scale !== 'month') ticks += `<span class="xz-gantt__tick${scale === 'day' && (date.getUTCDay() === 0 || date.getUTCDay() === 6) ? ' is-weekend' : ''}" style="inset-inline-start:${pos(t)}%;width:${Math.min((scale === 'day' ? 1 : 7) * (100 / days), 100 - pos(t))}%">${date.getUTCDate()}</span>`;
    }
    let rows = '';
    let group = null;
    for (const t of tasks) {
      if (t.group && t.group !== group) {
        group = t.group;
        rows += `<div class="xz-gantt__group" role="presentation"><span class="xz-gantt__name">${esc(group)}</span><span class="xz-gantt__track"></span></div>`;
      }
      const { ms } = t;
      const left = pos(t.start);
      const width = ((t.end - t.start) / DAY + 1) * (100 / days);
      const label = `${t.name}, ${ms ? show(t.start) : `${show(t.start)} to ${show(t.end)}`}${ms ? ', milestone' : `, ${t.progress}% done`}${t.owner ? `, ${t.owner}` : ''}${t.after.length ? `, after ${t.after.join(' and ')}` : ''}`;
      rows += `<div class="xz-gantt__row" data-i="${t.i}">
        <span class="xz-gantt__name">${esc(t.name)}${t.owner ? `<small>${esc(t.owner)}</small>` : ''}</span>
        <span class="xz-gantt__track">${
          ms
            ? `<button type="button" class="xz-gantt__milestone${t.status ? ` is-${t.status}` : ''}" data-i="${t.i}" style="inset-inline-start:${left + width / 2}%" aria-label="${esc(label)}" title="${esc(label)}"></button>`
            : `<button type="button" class="xz-gantt__bar${t.status ? ` is-${t.status}` : ''}${t.progress >= 100 ? ' is-done' : ''}" data-i="${t.i}" style="inset-inline-start:${left}%;width:${width}%;--xz-done:${t.progress}%" aria-label="${esc(label)}" title="${esc(label)}"><span class="xz-gantt__bar-text">${esc(t.name)}</span></button>`
        }</span>
      </div>`;
    }
    const todayLine = today >= first && today <= last ? `<span class="xz-gantt__today" style="inset-inline-start:calc(var(--xz-gantt-name) + (100% - var(--xz-gantt-name)) * ${(pos(today) + 50 / days) / 100})"><span>Today</span></span>` : '';
    chart.innerHTML = `<div class="xz-gantt__head" aria-hidden="true"><span class="xz-gantt__name"></span><span class="xz-gantt__track"><span class="xz-gantt__months">${months}</span><span class="xz-gantt__ticks">${ticks}</span></span></div><div class="xz-gantt__body">${rows}</div>${todayLine}<svg class="xz-gantt__links" aria-hidden="true"></svg>`;
    links(tasks);
  };

  // Lines from the end of each task to the start of the tasks that follow it.
  const links = (tasks) => {
    const svg = chart.querySelector('.xz-gantt__links');
    if (!svg) return;
    const box = chart.getBoundingClientRect();
    const rtl = getComputedStyle(chart).direction === 'rtl';
    const x = (r, side) => (rtl ? box.right - r[side === 'end' ? 'left' : 'right'] : r[side === 'end' ? 'right' : 'left'] - box.left);
    const byName = new Map(tasks.map((t) => [t.id, t]));
    let paths = '';
    for (const t of tasks) {
      const to = chart.querySelector(`button[data-i="${t.i}"]`);
      for (const name of t.after) {
        const from = byName.get(name) && chart.querySelector(`button[data-i="${byName.get(name).i}"]`);
        if (!from || !to) continue;
        const a = from.getBoundingClientRect();
        const b = to.getBoundingClientRect();
        const x1 = x(a, 'end');
        const y1 = a.top + a.height / 2 - box.top;
        const x2 = x(b, 'start');
        const y2 = b.top + b.height / 2 - box.top;
        // Along the first task's row to just before the next one, then down to it.
        const d = x2 - 10 >= x1 + 4 ? `M${x1} ${y1}H${x2 - 10}V${y2}H${x2 - 2}` : `M${x1} ${y1}h8V${(y1 + y2) / 2}H${x2 - 10}V${y2}H${x2 - 2}`;
        paths += `<path d="${d}"/><path class="xz-gantt__arrow" d="M${x2 - 6} ${y2 - 4}L${x2} ${y2}L${x2 - 6} ${y2 + 4}"/>`;
      }
    }
    svg.setAttribute('width', String(chart.scrollWidth));
    svg.setAttribute('height', String(chart.scrollHeight));
    svg.style.transform = rtl ? 'scaleX(-1)' : '';
    svg.innerHTML = paths;
  };

  chart.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    const tr = table.tBodies[0].rows[Number(b.dataset.i)];
    fire(el, 'xz:task', { row: tr, index: Number(b.dataset.i), name: b.getAttribute('aria-label') });
  });
  draw();
  if (typeof ResizeObserver === 'function') {
    let w = 0;
    new ResizeObserver(() => {
      if (chart.offsetWidth === w) return;
      w = chart.offsetWidth;
      draw();
    }).observe(el);
  }
  el.xzGantt = { update: draw };
}
