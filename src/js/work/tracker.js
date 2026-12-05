// Time tracker: <section class="xz-tracker" data-xz-tracker="name">, start and stop a timer for a piece of work.
// Inside: a task field (.xz-tracker__task), an optional project select (.xz-tracker__project, each option may carry
// data-color with a theme colour name such as "info" or "accent-2"), the clock (.xz-tracker__clock), the button
// (.xz-tracker__toggle) and today's list (ol.xz-tracker__entries). Entries already in the list give their length in
// data-seconds. Stopping adds the entry on top with its times and length; each entry's .xz-tracker__again button
// starts the same work again. The day's total goes in .xz-tracker__total.
// A running timer is kept on this device under its name, so it survives a reload. Enter in the task field starts.
// Event `xz:tracker` with { state: 'start' | 'stop', task, project, start, end, seconds }; on stop it can be cancelled
// (preventDefault) to keep the entry out of the list, for example while your server saves it.
// API: el.xzTracker.start(task?, project?), .stop(), .running.
import { $, $$, ready, fire, store, esc, composing } from '../shared.js';
import { time } from '../format.js';

const pad = (n) => String(n).padStart(2, '0');
const hms = (s) => `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
/** Seconds -> "1 h 15 min", for the list and for screen readers. */
const words = (s) => {
  const h = Math.floor(s / 3600);
  const m = Math.round((s % 3600) / 60);
  if (!h && !m) return `${s} s`;
  return [h ? `${h} h` : '', m ? `${m} min` : ''].filter(Boolean).join(' ');
};

export function initTrackers(root) {
  for (const box of $$('[data-xz-tracker]', root)) {
    if (ready(box, 'Tracker')) continue;
    box.classList.add('xz-tracker');
    const key = `xz-tracker:${box.getAttribute('data-xz-tracker') || box.id || 'main'}`;
    const task = $('.xz-tracker__task', box);
    const project = $('.xz-tracker__project', box);
    const clockEl = $('.xz-tracker__clock', box);
    const toggle = $('.xz-tracker__toggle', box);
    const list = $('.xz-tracker__entries', box);
    const totalEl = $('.xz-tracker__total', box);
    if (clockEl) {
      clockEl.setAttribute('role', 'timer');
      clockEl.setAttribute('aria-live', 'off');
    }
    const live = document.createElement('p');
    live.className = 'xz-sr-only';
    live.setAttribute('aria-live', 'polite');
    box.append(live);

    let run = store.get(key); // { start, task, project }
    let tick = 0;

    const projectInfo = (value) => {
      const opt = project && [...project.options].find((o) => o.value === value);
      return { label: opt ? opt.textContent.trim() : value || '', color: opt?.getAttribute('data-color') || '' };
    };
    const listed = () => (list ? $$(':scope > li', list).reduce((s, li) => s + (Number(li.getAttribute('data-seconds')) || 0), 0) : 0);
    const paint = () => {
      const now = Date.now();
      const secs = run ? Math.max(0, Math.floor((now - run.start) / 1000)) : 0;
      if (clockEl) clockEl.textContent = hms(secs);
      if (totalEl) totalEl.textContent = words(listed() + secs);
    };
    const setUi = () => {
      const on = Boolean(run);
      box.classList.toggle('is-running', on);
      if (toggle) {
        toggle.setAttribute('aria-pressed', String(on));
        const label = $('.xz-tracker__label', toggle) || toggle;
        if (!$('.xz-tracker__label', toggle)) toggle.setAttribute('aria-label', on ? 'Stop timer' : 'Start timer');
        else label.textContent = on ? 'Stop' : 'Start';
        const icon = $('[data-xz-icon], .xz-icon', toggle);
        if (icon && window.Xsenze?.icon) icon.outerHTML = window.Xsenze.icon(on ? 'square' : 'play', { size: 'sm' });
      }
      if (task && on) task.value = run.task || '';
      if (project && on && run.project) project.value = run.project;
      clearInterval(tick);
      if (on) tick = setInterval(paint, 1000);
      paint();
    };

    const start = (t = task?.value.trim(), p = project?.value) => {
      if (run) stop();
      run = { start: Date.now(), task: t || 'No description', project: p || '' };
      store.set(key, run);
      setUi();
      live.textContent = `Timer started for ${run.task}.`;
      fire(box, 'xz:tracker', { state: 'start', task: run.task, project: run.project, start: new Date(run.start) });
    };

    const stop = () => {
      if (!run) return null;
      const end = Date.now();
      const seconds = Math.max(1, Math.round((end - run.start) / 1000));
      const detail = { state: 'stop', task: run.task, project: run.project, start: new Date(run.start), end: new Date(end), seconds };
      const was = run;
      run = null;
      store.remove(key);
      if (fire(box, 'xz:tracker', detail, true) && list) {
        const p = projectInfo(was.project);
        const li = document.createElement('li');
        li.setAttribute('data-seconds', String(seconds));
        li.className = 'is-new';
        li.innerHTML = `<span class="xz-tracker__what"><span class="xz-tracker__name">${esc(was.task)}</span>${p.label ? `<span class="xz-tracker__tag"${p.color ? ` style="--_c: var(--xz-${esc(p.color)})"` : ''}>${esc(p.label)}</span>` : ''}</span><span class="xz-tracker__when">${esc(time(was.start))} to ${esc(time(end))}</span><span class="xz-tracker__length">${esc(words(seconds))}</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start ${esc(was.task)} again"><i data-xz-icon="play" data-size="sm"></i></button>`;
        li.setAttribute('data-task', was.task);
        li.setAttribute('data-project', was.project);
        list.prepend(li);
        window.Xsenze?.init?.(li);
      }
      if (task) task.value = '';
      setUi();
      live.textContent = `Timer stopped: ${words(seconds)} on ${was.task}.`;
      return detail;
    };

    toggle?.addEventListener('click', () => (run ? stop() : start()));
    task?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !composing(e)) {
        e.preventDefault();
        if (!run) start();
        else {
          run.task = task.value.trim() || run.task;
          store.set(key, run);
        }
      }
    });
    project?.addEventListener('change', () => {
      if (run) {
        run.project = project.value;
        store.set(key, run);
      }
    });
    list?.addEventListener('click', (e) => {
      const b = e.target.closest('.xz-tracker__again');
      if (!b) return;
      const li = b.closest('li');
      start(li.getAttribute('data-task') || $('.xz-tracker__name', li)?.textContent.trim(), li.getAttribute('data-project') || '');
      toggle?.focus();
    });

    box.xzTracker = {
      start,
      stop,
      get running() {
        return Boolean(run);
      },
    };
    setUi();
  }
}
