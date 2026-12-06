// Log viewer: <div class="xz-log" data-xz-log aria-label="…"> holding the lines, either as
// <ol class="xz-log__lines"> with <li data-level="error"><time>…</time><span class="xz-log__level">ERROR</span>
// <span class="xz-log__msg">…</span></li>, or as plain text in a <pre> ("09:14:02 WARN Slow reply" a line; indented
// lines such as a stack trace stay with the line above). Without the script it is that list or that text.
// With it: a bar with a button for each level (with its count) to show or hide those lines, a search that marks
// every match and steps through them (Enter, Shift+Enter), "Only matches", Wrap, and Follow, which keeps the newest
// line in view until the person scrolls up (a button then says how many new lines wait below). Lines the browser
// cannot see are not drawn, so thousands of lines stay quick; data-max (5000) is the most kept, oldest dropped first.
// New errors are said aloud, at most every few seconds. Event `xz:log` with { change, levels, query, matches, count }.
// API: el.xzLog.add(lines) (a string, { level, time, text } or a list of either), .clear(), .search(q),
// .levels(['error', 'warn']), .follow(on), .lines().
import { $, $$, ready, fire, esc, nextId } from '../shared.js';
import { number } from '../format.js';

const LEVELS = ['error', 'warn', 'info', 'debug'];
const NAMES = { error: 'Error', warn: 'Warning', info: 'Info', debug: 'Debug' };
const SHORT = { error: 'ERROR', warn: 'WARN', info: 'INFO', debug: 'DEBUG' };
const norm = (l) => {
  l = String(l || '').toLowerCase();
  if (/^(err|error|fatal|crit|critical|alert|emerg|severe)$/.test(l)) return 'error';
  if (/^(warn|warning)$/.test(l)) return 'warn';
  if (/^(debug|trace|verbose)$/.test(l)) return 'debug';
  return 'info';
};
// "2026-12-06 09:14:02.120 WARN message", "09:14:02 [error] message", "ERROR message"
const LINE = /^\s*(\d{4}-\d{2}-\d{2}[ T]\d{1,2}:\d{2}(?::\d{2}(?:[.,]\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?|\d{1,2}:\d{2}:\d{2}(?:[.,]\d+)?)?\s*\[?(fatal|critical|crit|error|err|warning|warn|info|notice|debug|trace)\]?:?\s*(.*)$/i;

export function initLogs(root) {
  for (const box of $$('[data-xz-log]', root)) if (!ready(box, 'Log')) setup(box);
}

function setup(box) {
  box.classList.add('xz-log', 'is-ready');
  const uid = nextId('log');
  const max = Number(box.dataset.max) || 5000;
  const icon = (n) => window.Xsenze?.icon?.(n, { size: 'sm' }) || '';
  const name = box.getAttribute('aria-label') || 'Log';

  // ---- the lines, from the list or the text ----
  let list = $('ol.xz-log__lines', box);
  const pre = !list && $(':scope > pre', box);
  if (!list) {
    list = document.createElement('ol');
    list.className = 'xz-log__lines';
  }
  let made = 0;
  const shape = (li) => {
    li.dataset.n = String(++made);
    li.dataset.level = norm(li.dataset.level);
    if (!$('.xz-log__level', li)) {
      const lv = Object.assign(document.createElement('span'), { className: 'xz-log__level', textContent: SHORT[li.dataset.level] });
      const t = li.querySelector(':scope > time');
      if (t) t.after(lv);
      else li.prepend(lv);
    }
    if (!$('.xz-log__msg', li)) {
      const msg = Object.assign(document.createElement('span'), { className: 'xz-log__msg' });
      for (const n of [...li.childNodes]) if (!(n.nodeType === 1 && (n.tagName === 'TIME' || n.classList.contains('xz-log__level')))) msg.append(n);
      msg.textContent = msg.textContent.trim();
      li.append(msg);
    }
    const msg = $('.xz-log__msg', li);
    msg.dataset.text = msg.textContent;
    return li;
  };
  const make = (e) => {
    const li = document.createElement('li');
    li.dataset.level = norm(e.level);
    li.innerHTML = `${e.time ? `<time>${esc(e.time)}</time>` : ''}<span class="xz-log__level">${SHORT[norm(e.level)]}</span><span class="xz-log__msg">${esc(e.text ?? '')}</span>`;
    return shape(li);
  };
  // text to entries: a line with no level and no time, starting with a space (a stack trace), joins the one above
  const parse = (text) => {
    const out = [];
    for (const raw of String(text).replace(/\r/g, '').split('\n')) {
      if (!raw.trim()) continue;
      const m = raw.match(LINE);
      if (!m && /^\s/.test(raw) && out.length) {
        out[out.length - 1].text += `\n${raw}`;
        continue;
      }
      out.push(m ? { time: m[1] || '', level: m[2], text: m[3] } : { time: '', level: 'info', text: raw });
    }
    return out;
  };
  const toEntries = (x) => (Array.isArray(x) ? x.flatMap(toEntries) : typeof x === 'string' ? parse(x) : x ? [x] : []);

  if (pre) {
    list.append(...parse(pre.textContent).map(make));
    pre.replaceWith(list);
  } else for (const li of $$(':scope > li', list)) shape(li);

  // ---- the frame ----
  const bar = document.createElement('div');
  bar.className = 'xz-log__bar';
  bar.innerHTML =
    `<div class="xz-log__levels" role="group" aria-label="Show lines by level">${LEVELS.map((l) => `<button type="button" class="xz-log__lv" data-level="${l}" aria-pressed="true"><span class="xz-log__dot" aria-hidden="true"></span>${NAMES[l]}<span class="xz-log__num">0</span></button>`).join('')}</div>` +
    `<div class="xz-log__find"><label class="xz-sr-only" for="${uid}-q">Search ${esc(name)}</label><span class="xz-log__find-icon" aria-hidden="true">${icon('search')}</span><input class="xz-log__q" id="${uid}-q" type="search" placeholder="Search" autocomplete="off" spellcheck="false" aria-describedby="${uid}-hits"><span class="xz-log__hits" id="${uid}-hits"></span>` +
    `<button type="button" class="xz-log__step" data-step="-1" aria-label="Previous match" disabled>${icon('chevron-up')}</button><button type="button" class="xz-log__step" data-step="1" aria-label="Next match" disabled>${icon('chevron-down')}</button></div>` +
    `<div class="xz-log__opts"><button type="button" class="xz-log__opt" data-opt="only" aria-pressed="false">Only matches</button><button type="button" class="xz-log__opt" data-opt="wrap" aria-pressed="${box.hasAttribute('data-wrap') ? box.dataset.wrap !== 'false' : box.clientWidth < 480}">Wrap</button><button type="button" class="xz-log__opt" data-opt="follow" aria-pressed="${box.dataset.follow !== 'false'}">Follow</button></div>`;
  const view = document.createElement('div');
  view.className = 'xz-log__view';
  view.tabIndex = 0;
  view.setAttribute('role', 'region');
  view.setAttribute('aria-label', `${name}, lines`);
  const newest = Object.assign(document.createElement('button'), { type: 'button', className: 'xz-log__newest', hidden: true });
  const empty = Object.assign(document.createElement('p'), { className: 'xz-log__empty', hidden: true, textContent: 'No lines match.' });
  const live = Object.assign(document.createElement('p'), { className: 'xz-sr-only' });
  live.setAttribute('aria-live', 'polite');
  box.prepend(bar);
  bar.after(view);
  view.append(list, empty);
  view.after(newest, live);

  const q = $('.xz-log__q', bar);
  const hits = $('.xz-log__hits', bar);
  const [prevBtn, nextBtn] = $$('.xz-log__step', bar);
  const opt = (k) => $(`[data-opt="${k}"]`, bar);
  const pressed = (b) => b.getAttribute('aria-pressed') === 'true';
  const shown = new Set(LEVELS);
  let query = '';
  let marks = [];
  let at = -1;
  let waiting = 0;
  let follow = pressed(opt('follow'));
  box.classList.toggle('is-wrap', pressed(opt('wrap')));

  const rows = () => $$(':scope > li', list);
  const atEnd = () => view.scrollHeight - view.scrollTop - view.clientHeight < 6;
  // lines not drawn yet only guess their height, so go to the end again once they are drawn
  const toEnd = () => {
    view.scrollTop = view.scrollHeight;
    requestAnimationFrame(() => follow && (view.scrollTop = view.scrollHeight));
  };
  const say = (t) => {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = t));
  };
  const count = () => {
    const c = { error: 0, warn: 0, info: 0, debug: 0 };
    for (const li of rows()) c[li.dataset.level]++;
    for (const b of $$('.xz-log__lv', bar)) {
      const n = c[b.dataset.level];
      $('.xz-log__num', b).textContent = number(n);
      b.hidden = !n && b.dataset.level !== 'error' && b.dataset.level !== 'info';
      b.setAttribute('aria-label', `${NAMES[b.dataset.level]}, ${number(n)} ${n === 1 ? 'line' : 'lines'}`);
    }
  };
  const report = (change) => fire(box, 'xz:log', { change, levels: [...shown], query, matches: marks.length, count: rows().length });

  // the marks of the search in one line's message
  const paintLine = (li, needle) => {
    const msg = $('.xz-log__msg', li);
    const text = msg.dataset.text;
    if (!needle) {
      if (msg.firstElementChild) msg.textContent = text;
      return false;
    }
    const low = text.toLowerCase();
    let i = low.indexOf(needle);
    if (i < 0) {
      if (msg.firstElementChild) msg.textContent = text;
      return false;
    }
    let html = '';
    let from = 0;
    while (i >= 0) {
      html += `${esc(text.slice(from, i))}<mark class="xz-log__hit">${esc(text.slice(i, i + needle.length))}</mark>`;
      from = i + needle.length;
      i = low.indexOf(needle, from);
    }
    msg.innerHTML = html + esc(text.slice(from));
    return true;
  };
  const showHits = () => {
    const n = marks.length;
    hits.textContent = query ? (n ? `${number(at + 1)} of ${number(n)}` : 'No matches') : '';
    prevBtn.disabled = nextBtn.disabled = !n;
  };
  const go = (i, speak = true) => {
    if (!marks.length) return showHits();
    marks[at]?.classList.remove('is-current');
    at = (i + marks.length) % marks.length;
    const m = marks[at];
    m.classList.add('is-current');
    const li = m.closest('li');
    // scroll the view only, so the page does not jump
    const top = li.offsetTop - view.clientHeight / 2 + li.offsetHeight / 2;
    view.scrollTop = Math.max(0, top);
    const left = m.offsetLeft - view.clientWidth / 2;
    if (!box.classList.contains('is-wrap')) view.scrollLeft = Math.max(0, left);
    setFollow(false, true);
    showHits();
    if (speak) say(`Match ${number(at + 1)} of ${number(marks.length)}, line ${li.dataset.n}: ${$('.xz-log__msg', li).dataset.text.slice(0, 120)}`);
  };
  // hide or show each line by level and the search, and mark the matches
  const apply = (lines = rows()) => {
    const needle = query.toLowerCase();
    const only = pressed(opt('only')) && needle;
    for (const li of lines) {
      const hit = paintLine(li, needle);
      li.hidden = !shown.has(li.dataset.level) || (only && !hit);
    }
    marks = $$('li:not([hidden]) .xz-log__hit', list);
    at = marks.length ? Math.min(Math.max(at, 0), marks.length - 1) : -1;
    marks[at]?.classList.add('is-current');
    empty.hidden = rows().some((li) => !li.hidden);
    showHits();
  };

  const setFollow = (on, quiet) => {
    follow = on;
    opt('follow').setAttribute('aria-pressed', String(on));
    if (on) {
      waiting = 0;
      newest.hidden = true;
      toEnd();
    }
    if (!quiet) report('follow');
  };

  // ---- the bar ----
  bar.addEventListener('click', (e) => {
    const lv = e.target.closest('.xz-log__lv');
    const step = e.target.closest('.xz-log__step');
    const o = e.target.closest('.xz-log__opt');
    if (lv) {
      const on = !pressed(lv);
      lv.setAttribute('aria-pressed', String(on));
      shown[on ? 'add' : 'delete'](lv.dataset.level);
      apply();
      if (follow) toEnd();
      report('filter');
    } else if (step) go(at + Number(step.dataset.step));
    else if (o) {
      const on = !pressed(o);
      if (o.dataset.opt === 'follow') return setFollow(on);
      o.setAttribute('aria-pressed', String(on));
      if (o.dataset.opt === 'wrap') box.classList.toggle('is-wrap', on);
      if (o.dataset.opt === 'only') apply();
      report(o.dataset.opt);
    }
  });
  let timer = 0;
  q.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = q.value.trim();
      at = 0;
      apply();
      if (marks.length) go(0, false);
      say(query ? (marks.length ? `${number(marks.length)} ${marks.length === 1 ? 'match' : 'matches'}` : 'No matches') : 'Search cleared');
      report('search');
    }, 140);
  });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      go(at + (e.shiftKey ? -1 : 1));
    } else if (e.key === 'Escape' && q.value) {
      e.preventDefault();
      q.value = '';
      q.dispatchEvent(new Event('input'));
    }
  });
  newest.addEventListener('click', () => {
    setFollow(true);
    view.focus({ preventScroll: true });
  });
  // scrolling up stops following; back at the end starts it again
  let lastTop = 0;
  view.addEventListener('scroll', () => {
    const up = view.scrollTop < lastTop;
    lastTop = view.scrollTop;
    if (follow && up && !atEnd()) setFollow(false);
    else if (!follow && atEnd() && waiting) setFollow(true);
  }, { passive: true });

  // ---- adding lines ----
  let queue = [];
  let frame = 0;
  let spoke = 0;
  const flush = () => {
    frame = 0;
    const items = queue;
    queue = [];
    const stick = follow;
    const frag = document.createDocumentFragment();
    const added = items.map(make);
    frag.append(...added);
    list.append(frag);
    const over = rows().length - max;
    if (over > 0) for (const li of rows().slice(0, over)) li.remove();
    apply(added);
    count();
    box.style.setProperty('--_digits', String(String(made).length));
    if (stick) toEnd();
    else {
      waiting += added.filter((li) => !li.hidden).length;
      if (waiting) {
        newest.hidden = false;
        newest.innerHTML = `${icon('arrow-down')}Jump to newest · ${number(waiting)} new`;
      }
    }
    const errors = added.filter((li) => li.dataset.level === 'error');
    if (errors.length && Date.now() - spoke > 4000) {
      spoke = Date.now();
      say(errors.length === 1 ? `New error: ${$('.xz-log__msg', errors[0]).dataset.text.split('\n')[0].slice(0, 140)}` : `${number(errors.length)} new errors`);
    }
    report('add');
  };
  const add = (x) => {
    queue.push(...toEntries(x));
    if (!frame) frame = requestAnimationFrame(flush);
  };

  count();
  box.style.setProperty('--_digits', String(String(made).length));
  apply();
  requestAnimationFrame(() => follow && toEnd());
  // lines drawn for the first time change their height; stay at the end while following
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => follow && (view.scrollTop = view.scrollHeight)).observe(list);

  box.xzLog = {
    add,
    clear: () => {
      list.replaceChildren();
      made = 0;
      waiting = 0;
      newest.hidden = true;
      apply();
      count();
      report('clear');
    },
    search: (s = '') => {
      q.value = s;
      q.dispatchEvent(new Event('input'));
    },
    levels: (want = LEVELS) => {
      shown.clear();
      for (const l of want) shown.add(norm(l));
      for (const b of $$('.xz-log__lv', bar)) b.setAttribute('aria-pressed', String(shown.has(b.dataset.level)));
      apply();
      report('filter');
    },
    follow: (on = true) => setFollow(Boolean(on)),
    lines: () => rows().map((li) => ({ n: Number(li.dataset.n), level: li.dataset.level, time: $('time', li)?.textContent || '', text: $('.xz-log__msg', li).dataset.text })),
  };
}
