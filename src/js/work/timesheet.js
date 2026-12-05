// Timesheet: <table class="xz-timesheet" data-xz-timesheet>, rows of work by the days of a week.
// Each day cell holds an input (.xz-timesheet__cell). People type hours as "7.5", "7:30", "7h 30m" or "45m"; on
// leaving the cell it is written the same way for everyone (7:30, or 7.5 with data-xz-timesheet="decimal").
// The script keeps the totals: each row's (.xz-timesheet__total in the row), each day's (tfoot cells with
// data-day="0".."6", in column order) and the week's (.xz-timesheet__week), against data-week="40" hours if given.
// A day over data-day-max (24 unless set) is marked as wrong. Arrow keys move between cells like a spreadsheet:
// up and down always, left and right at the ends of the text; Enter moves down.
// A button with data-xz-timesheet-copy fills the empty cells from each cell's data-last (last week's hours).
// data-state="submitted" on the table makes the cells read-only. Without the script the fields still post.
// Event `xz:timesheet` with { total, days, rows }. API: el.xzTimesheet.total(), .copyLast(), .lock(on), .value().
import { $, $$, ready, fire, composing } from '../shared.js';
import { number } from '../format.js';

/** "7:30", "7.5", "7h 30m", "45m", "7h" -> hours as a number; '' -> 0; nonsense -> NaN. */
export function hours(text) {
  const s = String(text || '').trim().toLowerCase().replace(',', '.');
  if (!s) return 0;
  let m = s.match(/^(\d{1,2}):([0-5]?\d)$/);
  if (m) return Number(m[1]) + Number(m[2]) / 60;
  m = s.match(/^(?:(\d+(?:\.\d+)?)\s*h(?:rs?|ours?)?)?\s*(?:(\d+)\s*m(?:in(?:utes?)?)?)?$/);
  if (m && (m[1] || m[2])) return Number(m[1] || 0) + Number(m[2] || 0) / 60;
  return /^\d+(?:\.\d+)?$/.test(s) ? Number(s) : NaN;
}

/** Hours -> "7:30" or "7.5". */
export function clock(h, decimal = false) {
  if (decimal) return number(Math.round(h * 100) / 100);
  const mins = Math.round(h * 60);
  return `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
}

export function initTimesheets(root) {
  for (const table of $$('[data-xz-timesheet]', root)) {
    if (ready(table, 'Timesheet')) continue;
    table.classList.add('xz-timesheet');
    const decimal = table.getAttribute('data-xz-timesheet') === 'decimal';
    const dayMax = Number(table.getAttribute('data-day-max')) || 24;
    const week = Number(table.getAttribute('data-week')) || 0;
    const rows = () => $$('tbody tr', table).filter((tr) => $('.xz-timesheet__cell', tr));
    const cellsOf = (tr) => $$('.xz-timesheet__cell', tr);
    const heads = $$('thead th', table).slice(1).map((th) => th.textContent.trim().replace(/\s+/g, ' '));

    // Names for each field: "Website refresh, Tue 9 Dec".
    for (const tr of rows()) {
      const name = $('th', tr)?.childNodes[0]?.textContent.trim() || $('th', tr)?.textContent.trim() || 'Work';
      cellsOf(tr).forEach((input, i) => {
        if (!input.hasAttribute('aria-label') && !input.hasAttribute('aria-labelledby')) input.setAttribute('aria-label', `${name}, ${heads[i] || `day ${i + 1}`}`);
        input.setAttribute('inputmode', 'decimal');
        input.setAttribute('autocomplete', 'off');
      });
    }

    const live = document.createElement('p');
    live.className = 'xz-sr-only';
    live.setAttribute('aria-live', 'polite');
    table.after(live);

    let last = '';
    const sum = () => {
      const days = [];
      const perRow = rows().map((tr) => {
        let t = 0;
        cellsOf(tr).forEach((input, i) => {
          const h = hours(input.value);
          const bad = Number.isNaN(h) || h > dayMax;
          if (bad) input.setAttribute('aria-invalid', 'true');
          else input.removeAttribute('aria-invalid');
          const v = bad ? 0 : h;
          t += v;
          days[i] = (days[i] || 0) + v;
        });
        const cell = $('.xz-timesheet__total', tr);
        if (cell) cell.textContent = clock(t, decimal);
        return t;
      });
      const total = perRow.reduce((a, b) => a + b, 0);
      for (const td of $$('tfoot [data-day]', table)) {
        const d = days[Number(td.getAttribute('data-day'))] || 0;
        td.textContent = d ? clock(d, decimal) : '–';
        td.classList.toggle('is-over', d > dayMax);
      }
      // In the table's foot, the total alone (the column is narrow); elsewhere, against the week's target.
      const scope = table.closest('form, section, .xz-card') || table.parentElement;
      for (const w of new Set([...$$('.xz-timesheet__week', table), ...$$('.xz-timesheet__week', scope)])) {
        const inTable = table.contains(w);
        w.textContent = week && !inTable ? `${clock(total, decimal)} of ${clock(week, decimal)}` : clock(total, decimal);
        w.classList.toggle('is-short', week > 0 && total < week);
      }
      scope.style.setProperty('--xz-fill', `${week ? Math.min(100, (total / week) * 100) : 0}%`);
      const key = `${total}|${days.join()}`;
      if (key !== last) {
        last = key;
        fire(table, 'xz:timesheet', { total, days, rows: perRow });
      }
      return total;
    };

    // Tidy each entry as people leave the cell.
    table.addEventListener('focusout', (e) => {
      const input = e.target.closest('.xz-timesheet__cell');
      if (!input || input.readOnly) return;
      const h = hours(input.value);
      if (!Number.isNaN(h)) input.value = h ? clock(h, decimal) : '';
    });
    table.addEventListener('input', (e) => e.target.closest('.xz-timesheet__cell') && sum());

    // Spreadsheet keys.
    table.addEventListener('keydown', (e) => {
      const input = e.target.closest('.xz-timesheet__cell');
      if (!input || composing(e) || e.altKey || e.ctrlKey || e.metaKey) return;
      const all = rows();
      const tr = input.closest('tr');
      const r = all.indexOf(tr);
      const c = cellsOf(tr).indexOf(input);
      const len = input.value.length;
      const allSelected = input.selectionStart === 0 && input.selectionEnd === len;
      const rtl = getComputedStyle(table).direction === 'rtl';
      let to = null;
      if (e.key === 'ArrowUp') to = [r - 1, c];
      else if (e.key === 'ArrowDown' || (e.key === 'Enter' && !e.shiftKey)) to = [r + 1, c];
      else if (e.key === 'Enter' && e.shiftKey) to = [r - 1, c];
      else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && (allSelected || input.selectionStart === 0)) to = [r, c - 1];
      else if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && (allSelected || input.selectionEnd === len)) to = [r, c + 1];
      if (!to) return;
      const next = all[to[0]] && cellsOf(all[to[0]])[to[1]];
      if (e.key === 'Enter') e.preventDefault();
      if (!next) return;
      e.preventDefault();
      next.focus();
      next.select();
    });

    const copyLast = () => {
      let n = 0;
      for (const input of $$('.xz-timesheet__cell', table)) {
        const v = input.getAttribute('data-last');
        if (v && !input.value && !input.readOnly) {
          input.value = clock(hours(v), decimal);
          n++;
        }
      }
      sum();
      live.textContent = n ? `Filled ${n} ${n === 1 ? 'cell' : 'cells'} from last week.` : 'Nothing to copy: the cells already have hours.';
      return n;
    };
    for (const b of $$('[data-xz-timesheet-copy]')) {
      const sel = b.getAttribute('data-xz-timesheet-copy');
      if (sel ? document.querySelector(sel) === table : table.closest('form, section, .xz-card')?.contains(b)) b.addEventListener('click', copyLast);
    }

    const lock = (on) => {
      table.setAttribute('data-state', on ? 'submitted' : 'draft');
      for (const input of $$('.xz-timesheet__cell', table)) input.readOnly = on;
    };
    if (table.getAttribute('data-state') === 'submitted') lock(true);

    const value = () => rows().map((tr) => ({ row: tr.getAttribute('data-row') || $('th', tr)?.textContent.trim(), hours: cellsOf(tr).map((i) => hours(i.value) || 0) }));
    table.xzTimesheet = { total: sum, copyLast, lock, value };
    sum();
  }
}
