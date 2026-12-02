// Learning pieces in the apps file:
//   data-xz-lesson="course-id": a lesson player. Links in .xz-lesson__list carry data-src (the video) and the lesson's
//     name; choosing one plays it in the player, and "Mark as done" ticks it. Done lessons are kept on this device under
//     the course id. Event: xz:lesson { index, done }. Without the script the links simply open each lesson.
//   data-xz-attendance: a table of students by dates. Each td[data-date] holds P, A, L or nothing; the script turns it
//     into a button that cycles Present, Absent, Late and not marked (or takes the letter typed), keeps a hidden field
//     for a form post (name from data-name, such as attendance[s1][2026-12-01]), and counts each student's share
//     present. Arrow keys move between cells. Event: xz:attendance { student, date, value }.
import { $, $$, ready } from '../shared.js';

const MARKS = { '': 'Not marked', P: 'Present', A: 'Absent', L: 'Late' };
const ORDER = ['', 'P', 'A', 'L'];

export function initLearning(root, H) {
  for (const box of $$('[data-xz-lesson]', root)) {
    if (ready(box, 'Lesson')) continue;
    box.classList.add('xz-lesson');
    const links = $$('.xz-lesson__list a', box);
    const media = $('video, audio', box);
    const title = $('.xz-lesson__title', box);
    const done = $('[data-xz-lesson-done]', box);
    const count = $('.xz-lesson__count', box);
    const key = `xz-lesson:${box.getAttribute('data-xz-lesson') || location.pathname}`;
    let marked = new Set();
    try {
      marked = new Set(JSON.parse(localStorage.getItem(key) || '[]'));
    } catch {}
    let at = Math.max(0, links.findIndex((a) => a.hasAttribute('aria-current')));
    const name = (a) => a.querySelector('.xz-lesson__name')?.textContent.trim() || a.textContent.trim();
    const draw = () => {
      links.forEach((a, i) => {
        a.classList.toggle('is-done', marked.has(i));
        if (i === at) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
        a.setAttribute('aria-label', `${name(a)}${marked.has(i) ? ', done' : ''}`);
      });
      if (count) count.textContent = `${marked.size} of ${links.length} done`;
      if (done) {
        done.setAttribute('aria-pressed', String(marked.has(at)));
        done.lastChild.textContent = marked.has(at) ? 'Done' : 'Mark as done';
      }
      try {
        localStorage.setItem(key, JSON.stringify([...marked]));
      } catch {}
    };
    const open = (i, play) => {
      at = i;
      const a = links[i];
      if (title) title.textContent = name(a);
      if (media && a.dataset.src && media.getAttribute('src') !== a.dataset.src) {
        media.querySelectorAll('source').forEach((s) => s.remove());
        media.src = a.dataset.src;
        media.load();
        if (play) media.play().catch(() => {});
      }
      draw();
      H.fire(box, 'xz:lesson', { index: i, done: marked.has(i) });
    };
    box.addEventListener('click', (e) => {
      const a = e.target.closest('.xz-lesson__list a');
      if (a && a.dataset.src) {
        e.preventDefault();
        open(links.indexOf(a), true);
        return;
      }
      if (e.target.closest('[data-xz-lesson-done]')) {
        marked.has(at) ? marked.delete(at) : marked.add(at);
        draw();
        H.fire(box, 'xz:lesson', { index: at, done: marked.has(at) });
      }
    });
    // A lesson watched to the end counts as done, and the next one is ready.
    media?.addEventListener('ended', () => {
      marked.add(at);
      if (at < links.length - 1) open(at + 1, false);
      else draw();
    });
    draw();
  }

  for (const table of $$('[data-xz-attendance]', root)) {
    if (ready(table, 'Attendance')) continue;
    table.classList.add('xz-attendance');
    const rows = $$('tbody tr', table);
    const cells = () => rows.map((tr) => $$('td[data-date]', tr).map((td) => td.querySelector('.xz-attendance__mark')));
    const total = (tr) => {
      const vals = $$('td[data-date]', tr).map((td) => td.dataset.value || '');
      const marked = vals.filter(Boolean);
      const present = vals.filter((v) => v === 'P' || v === 'L').length;
      const out = tr.querySelector('.xz-attendance__total');
      if (out) out.textContent = marked.length ? `${Math.round((present / marked.length) * 100)}%` : '–';
    };
    for (const tr of rows) {
      const who = tr.querySelector('th')?.textContent.trim() || '';
      for (const td of $$('td[data-date]', tr)) {
        const value = (td.dataset.value || td.textContent.trim()).toUpperCase();
        td.dataset.value = MARKS[value] ? value : '';
        const date = td.dataset.date;
        const label = table.querySelector(`thead th[data-date="${date}"]`)?.textContent.trim() || date;
        const name = td.dataset.name || (tr.dataset.student ? `attendance[${tr.dataset.student}][${date}]` : '');
        td.innerHTML = `<button type="button" class="xz-attendance__mark" tabindex="-1"></button>${name ? `<input type="hidden" name="${H.esc(name)}">` : ''}`;
        const btn = td.firstChild;
        btn.dataset.who = who;
        btn.dataset.day = label;
      }
      total(tr);
    }
    const set = (btn, value, announce) => {
      const td = btn.parentElement;
      td.dataset.value = value;
      btn.dataset.value = value;
      btn.textContent = value || '·';
      btn.setAttribute('aria-label', `${btn.dataset.who}, ${btn.dataset.day}: ${MARKS[value]}`);
      const field = td.querySelector('input[type="hidden"]');
      if (field) field.value = value;
      if (announce) {
        total(td.closest('tr'));
        H.fire(table, 'xz:attendance', { student: td.closest('tr').dataset.student || btn.dataset.who, date: td.dataset.date, value });
      }
    };
    const grid = cells();
    grid.flat().forEach((b) => set(b, b.parentElement.dataset.value, false));
    if (grid[0]?.[0]) grid[0][0].tabIndex = 0;
    let fr = 0;
    let fc = 0;
    const focus = (r, c) => {
      r = Math.max(0, Math.min(grid.length - 1, r));
      c = Math.max(0, Math.min(grid[r].length - 1, c));
      grid[fr][fc].tabIndex = -1;
      fr = r;
      fc = c;
      grid[r][c].tabIndex = 0;
      grid[r][c].focus();
    };
    table.addEventListener('click', (e) => {
      const btn = e.target.closest('.xz-attendance__mark');
      if (!btn) return;
      const r = grid.findIndex((row) => row.includes(btn));
      focus(r, grid[r].indexOf(btn));
      set(btn, ORDER[(ORDER.indexOf(btn.dataset.value) + 1) % ORDER.length], true);
    });
    table.addEventListener('keydown', (e) => {
      if (!e.target.closest('.xz-attendance__mark')) return;
      const d = H.dirKey(e, table);
      const letter = e.key.length === 1 ? e.key.toUpperCase() : '';
      if (d) focus(fr, fc + (d === 'next' ? 1 : -1));
      else if (e.key === 'ArrowDown') focus(fr + 1, fc);
      else if (e.key === 'ArrowUp') focus(fr - 1, fc);
      else if (e.key === 'Home') focus(fr, 0);
      else if (e.key === 'End') focus(fr, grid[fr].length - 1);
      else if (letter && 'PAL'.includes(letter)) set(grid[fr][fc], letter, true);
      else if (e.key === 'Delete' || e.key === 'Backspace') set(grid[fr][fc], '', true);
      else return;
      e.preventDefault();
    });
  }
}
