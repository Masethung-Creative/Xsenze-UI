// Pipeline: <div class="xz-pipeline" data-xz-pipeline aria-label="…"> with <ol class="xz-pipeline__stages">, a stage
// per <li data-id data-state> holding .xz-pipeline__stage (its .xz-pipeline__name and .xz-pipeline__time) and an
// optional <ul class="xz-pipeline__jobs"> of jobs, each <li data-id data-state> with a name and a time. States: done,
// running, failed, waiting, skipped and manual (waits for someone to start it). The look is CSS; the script adds the
// state in words for screen readers, counts up the time of whatever is running (from data-started, a date and time,
// or data-seconds, the seconds so far when the page was made), and changes states when told, saying so aloud.
// Event `xz:pipeline` with { id, state, seconds }. API: el.xzPipeline.set(id, state, { seconds }), .state(id).
//
// SLA timer: <span class="xz-sla" data-xz-sla data-minutes="80"> (minutes left when the page was made, so the
// person's clock does not matter) or datetime="2026-12-06T14:00+05:30" on a <time>. It says "1 h 20 m left", turns
// amber inside data-warn minutes (30) and red once over ("Over by 25 m"); data-paused stops it. Event `xz:sla` with
// { state } when it turns amber or red.
import { $, $$, ready, fire } from '../shared.js';

const WORDS = { done: 'Passed', running: 'Running', failed: 'Failed', waiting: 'Waiting', skipped: 'Skipped', manual: 'Waiting for someone to start it', cancelled: 'Cancelled' };
export const span = (s) => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h ? `${h} h ${String(m).padStart(2, '0')} m` : m ? `${m} m ${String(sec).padStart(2, '0')} s` : `${sec} s`;
};
const mins = (m) => {
  m = Math.max(0, Math.round(m));
  const h = Math.floor(m / 60);
  return h ? (m % 60 ? `${h} h ${m % 60} m` : `${h} h`) : `${m} m`;
};

// one ticking clock for every timer on the page, paused while the tab is hidden
const ticks = new Set();
let clock = 0;
const tick = () => ticks.forEach((f) => f());
const run = () => {
  if (!clock && ticks.size) clock = setInterval(() => document.hidden || tick(), 1000);
};

export function initPipelines(root) {
  for (const box of $$('[data-xz-pipeline]', root)) if (!ready(box, 'Pipeline')) setup(box);
  for (const el of $$('[data-xz-sla]', root)) if (!ready(el, 'Sla')) sla(el);
  run();
}

function setup(box) {
  box.classList.add('xz-pipeline');
  const live = Object.assign(document.createElement('p'), { className: 'xz-sr-only' });
  live.setAttribute('aria-live', 'polite');
  box.append(live);
  const items = () => $$('.xz-pipeline__stages > li, .xz-pipeline__jobs > li', box);
  const nameOf = (li) => ($('.xz-pipeline__name', li) || li.querySelector(':scope > a, :scope > span:not(.xz-pipeline__state):not(.xz-pipeline__time)'))?.textContent.trim() || li.dataset.id || 'Step';
  const timeOf = (li) => li.querySelector(':scope > .xz-pipeline__time, :scope > .xz-pipeline__stage > .xz-pipeline__time');
  const started = new Map();
  const said = [];

  const word = (li) => {
    const host = li.querySelector(':scope > .xz-pipeline__stage') || li;
    let w = host.querySelector(':scope > .xz-pipeline__state');
    if (!w) {
      w = Object.assign(document.createElement('span'), { className: 'xz-pipeline__state xz-sr-only' });
      host.prepend(w);
    }
    w.textContent = `${WORDS[li.dataset.state] || li.dataset.state || 'Waiting'}: `;
  };
  const show = (li) => {
    const t = timeOf(li);
    if (t && started.has(li)) t.textContent = span((Date.now() - started.get(li)) / 1000);
  };
  const follow = (li) => {
    if (li.dataset.state !== 'running') return started.delete(li);
    if (started.has(li)) return;
    const at = li.dataset.started ? Date.parse(li.dataset.started) : Date.now() - (Number(li.dataset.seconds) || 0) * 1000;
    started.set(li, Number.isFinite(at) ? at : Date.now());
    show(li);
  };
  for (const li of items()) {
    word(li);
    follow(li);
  }
  ticks.add(() => started.forEach((_, li) => (li.isConnected ? show(li) : started.delete(li))));

  box.xzPipeline = {
    state: (id) => box.querySelector(`[data-id="${CSS.escape(id)}"]`)?.dataset.state,
    set(id, state, { seconds } = {}) {
      const li = box.querySelector(`[data-id="${CSS.escape(id)}"]`);
      if (!li) return;
      const was = started.get(li);
      li.dataset.state = state;
      if (state === 'running') {
        li.removeAttribute('data-started');
        li.dataset.seconds = String(seconds || 0);
      }
      started.delete(li);
      follow(li);
      word(li);
      const took = seconds ?? (was ? (Date.now() - was) / 1000 : null);
      const t = timeOf(li);
      if (t && state !== 'running') t.textContent = took != null && state !== 'waiting' && state !== 'skipped' && state !== 'manual' ? span(took) : '';
      // changes made together are said together
      if (!said.length) {
        live.textContent = '';
        requestAnimationFrame(() => (live.textContent = said.splice(0).join(' ')));
      }
      said.push(`${nameOf(li)}: ${(WORDS[state] || state).toLowerCase()}${took != null && (state === 'done' || state === 'failed') ? ` after ${span(took)}` : ''}.`);
      fire(box, 'xz:pipeline', { id, state, seconds: took });
      run();
    },
  };
}

function sla(el) {
  el.classList.add('xz-sla');
  const warn = Number(el.dataset.warn ?? 30);
  let due = el.dataset.minutes != null ? Date.now() + Number(el.dataset.minutes) * 60000 : Date.parse(el.getAttribute('datetime'));
  if (!Number.isFinite(due)) return;
  let state = '';
  let frozen = null;
  const paint = () => {
    const paused = el.hasAttribute('data-paused');
    // a paused clock keeps the time it had left, and starts from there again
    if (paused && frozen == null) frozen = (due - Date.now()) / 60000;
    if (!paused && frozen != null) (due = Date.now() + frozen * 60000), (frozen = null);
    const left = paused ? frozen : (due - Date.now()) / 60000;
    const next = paused ? 'paused' : left < 0 ? 'over' : left <= warn ? 'warn' : 'ok';
    el.textContent = paused ? `Paused · ${mins(left)} left` : left < 0 ? `Over by ${mins(-left)}` : left < 1 ? 'Due now' : `${mins(left)} left`;
    if (next !== state) {
      el.classList.remove(`is-${state}`);
      el.classList.add(`is-${next}`);
      if (state && (next === 'warn' || next === 'over')) fire(el, 'xz:sla', { state: next });
      state = next;
    }
  };
  paint();
  new MutationObserver(paint).observe(el, { attributes: true, attributeFilter: ['data-paused'] });
  let last = 0;
  ticks.add(() => {
    if (!el.isConnected || Date.now() - last < 15000) return;
    last = Date.now();
    paint();
  });
}
