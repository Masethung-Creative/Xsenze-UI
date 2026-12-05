// Activity log: <section class="xz-activity" data-xz-activity>, who did what and when, grouped by day.
// Days are li in ol.xz-activity__days, each with a heading (.xz-activity__day) and ol.xz-activity__items. Each item
// carries data-person, data-kind (such as "status", "comment", "file", "access") and a <time datetime>. Old and new
// values go in <del> and <ins> inside .xz-activity__change.
// Filters: selects or radio groups with data-xz-activity-filter="person" or "kind" (or "since", in days) hide what
// does not match and any day left empty; .xz-activity__count says how many show, and .xz-activity__empty shows when
// none do. Times from the past week read as "2 hours ago", with the date and time in a tooltip.
// API: el.xzActivity.add({ who, initials, kind, html, person, time }) puts a new line at the top of today;
// .filter({ person, kind, since }). Event `xz:activity` with { shown, total } after filtering.
import { $, $$, ready, fire, esc } from '../shared.js';
import { relative, dateTime } from '../format.js';

const DAY = 864e5;

export function initActivity(root) {
  for (const box of $$('[data-xz-activity]', root)) {
    if (ready(box, 'Activity')) continue;
    box.classList.add('xz-activity');
    const days = $('.xz-activity__days', box);
    const countEl = $('.xz-activity__count', box);
    const emptyEl = $('.xz-activity__empty', box);
    const controls = $$('[data-xz-activity-filter]', box.closest('section, .xz-card, main') || box);
    const items = () => $$('.xz-activity__items > li', box);
    const want = { person: '', kind: '', since: '' };

    const times = () => {
      const now = Date.now();
      for (const t of $$('time[datetime]', box)) {
        const d = new Date(t.getAttribute('datetime'));
        if (Number.isNaN(+d)) continue;
        if (!t.hasAttribute('title')) t.title = dateTime(d);
        if (now - d >= -6e4 && now - d < 7 * DAY && !t.hasAttribute('data-fixed')) t.textContent = relative(Math.min(+d, now));
      }
    };

    const apply = () => {
      let shown = 0;
      const all = items();
      const now = Date.now();
      for (const li of all) {
        const time = $('time[datetime]', li);
        const when = time ? new Date(time.getAttribute('datetime')) : null;
        const ok = (!want.person || li.getAttribute('data-person') === want.person) && (!want.kind || (li.getAttribute('data-kind') || '').split(/\s+/).includes(want.kind)) && (!want.since || !when || now - when <= Number(want.since) * DAY);
        li.hidden = !ok;
        if (ok) shown++;
      }
      for (const day of $$(':scope > li', days || box)) day.hidden = !$$('.xz-activity__items > li', day).some((li) => !li.hidden);
      if (countEl) countEl.textContent = shown === all.length ? `${all.length} ${all.length === 1 ? 'change' : 'changes'}` : `Showing ${shown} of ${all.length}`;
      if (emptyEl) emptyEl.hidden = shown > 0;
      fire(box, 'xz:activity', { shown, total: all.length });
    };

    const readControl = (c) => {
      const k = c.getAttribute('data-xz-activity-filter');
      if (c.tagName === 'SELECT' || c.tagName === 'INPUT') want[k] = c.value;
      else want[k] = $('input:checked', c)?.value || '';
    };
    for (const c of controls) {
      readControl(c);
      c.addEventListener('change', () => {
        readControl(c);
        apply();
      });
    }

    const add = ({ who = 'Someone', initials, kind = '', html = '', text = '', person = '', time = new Date() } = {}) => {
      if (!days) return null;
      let today = $('.xz-activity__days > li[data-today]', box);
      if (!today) {
        today = document.createElement('li');
        today.setAttribute('data-today', '');
        today.innerHTML = '<h3 class="xz-activity__day">Today</h3><ol class="xz-activity__items"></ol>';
        days.prepend(today);
      }
      const li = document.createElement('li');
      li.className = 'is-new';
      li.setAttribute('data-person', person);
      li.setAttribute('data-kind', kind);
      const ini = initials || who.split(/\s+/).map((w) => [...w][0]).slice(0, 2).join('').toUpperCase();
      li.innerHTML = `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(ini)}</span><p class="xz-activity__text"><b>${esc(who)}</b> ${html || esc(text)}</p><time datetime="${new Date(time).toISOString()}"></time>`;
      $('.xz-activity__items', today).prepend(li);
      times();
      apply();
      return li;
    };

    box.xzActivity = {
      add,
      filter(f = {}) {
        Object.assign(want, f);
        apply();
      },
    };
    times();
    apply();
    setInterval(times, 60000);
  }
}
