// Page cover: when a link inside a data-xz-pagecover element (often <body>) is followed, a thin line runs along the
// bottom and a cover wipes up over the page; the next page starts covered and the cover lifts off it.
// data-xz-pagecover="count" also covers the first page of a visit with a count from 0 to 100 while it loads.
// A button with data-xz-pagecover-play shows the cover in and out without leaving the page. Links to another site,
// to a new tab, to a download, to a place on the same page, or with data-xz-pagecover="off" are left alone.
// With less motion nothing is covered. To stop the new page showing for a moment before the script runs, add to <head>:
//   <script>try { if (sessionStorage.getItem('xz-pagecover') === 'go') document.documentElement.classList.add('xz-pagecover-in'); } catch {}</script>
import { $$, ready } from '../shared.js';

const KEY = 'xz-pagecover';
const session = {
  get: () => {
    try {
      return sessionStorage.getItem(KEY);
    } catch {
      return null;
    }
  },
  set: (v) => {
    try {
      sessionStorage.setItem(KEY, v);
    } catch {}
  },
};
let cover = null;
let line = null;
let count = null;

const build = () => {
  if (cover) return;
  cover = Object.assign(document.createElement('div'), { className: 'xz-pagecover' });
  count = Object.assign(document.createElement('span'), { className: 'xz-pagecover__count' });
  line = Object.assign(document.createElement('div'), { className: 'xz-pagecover__line' });
  cover.append(count);
  for (const el of [cover, line]) {
    el.setAttribute('aria-hidden', 'true');
    document.body.append(el);
  }
};
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
const state = (name) => {
  cover.classList.remove('is-in', 'is-shut', 'is-out');
  if (name) cover.classList.add(name);
};

async function shut() {
  build();
  count.textContent = '';
  line.className = 'xz-pagecover__line';
  state('');
  await frame();
  line.classList.add('is-running');
  state('is-in');
  await wait(560);
}
async function lift() {
  build();
  state('is-shut');
  document.documentElement.classList.remove('xz-pagecover-in');
  await frame();
  line.className = 'xz-pagecover__line is-done';
  state('is-out');
  await wait(620);
  state('');
  count.textContent = '';
}
async function countUp() {
  build();
  state('is-shut');
  document.documentElement.classList.remove('xz-pagecover-in');
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((done) => addEventListener('load', done, { once: true }));
  let done = false;
  loaded.then(() => (done = true));
  const start = performance.now();
  let n = 0;
  while (n < 100) {
    await new Promise((go) => requestAnimationFrame(go));
    const time = (performance.now() - start) / 1400;
    // On a clock that takes 1.4 seconds, holding at 90 until the page has loaded, and never more than 4 seconds in all.
    const clock = 100 * (1 - Math.pow(1 - Math.min(1, time), 3));
    const goal = time > 2.8 ? 100 : done ? clock : Math.min(90, clock);
    n = Math.min(100, Math.max(n, Math.round(n + (goal - n) * 0.18 + (goal > n ? 0.5 : 0))));
    count.textContent = String(n).padStart(3, '0');
  }
  await wait(180);
  await lift();
}

export function initPageCovers(root, H) {
  const scopes = [...(root.matches?.('[data-xz-pagecover]') ? [root] : []), ...$$('[data-xz-pagecover]', root)].filter((el) => el.tagName !== 'A' && el.getAttribute('data-xz-pagecover') !== 'off');
  const plays = $$('[data-xz-pagecover-play]', root);
  if (!scopes.length && !plays.length) return;

  if (!ready(document.documentElement, 'Pagecover')) {
    const arrived = session.get();
    const counted = scopes.some((el) => el.getAttribute('data-xz-pagecover') === 'count');
    if (!H.motionOn()) document.documentElement.classList.remove('xz-pagecover-in');
    else if (arrived === 'go') lift();
    else if (counted && arrived !== 'seen') countUp();
    if (scopes.length || arrived === 'go') session.set('seen');
    // Coming back with the Back button: the old page may return still covered.
    addEventListener('pageshow', (e) => {
      if (!e.persisted || !cover) return;
      state('');
      line.className = 'xz-pagecover__line';
    });
  }

  for (const scope of scopes) {
    if (ready(scope, 'Pagecover')) continue;
    scope.addEventListener('click', (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || !scope.contains(a) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download') || a.closest('[data-xz-pagecover="off"]') || !H.motionOn()) return;
      const to = new URL(a.href, location.href);
      if (to.origin !== location.origin || !/^https?:$/.test(to.protocol)) return;
      if (to.pathname === location.pathname && to.search === location.search && to.hash) return;
      e.preventDefault();
      session.set('go');
      shut().then(() => {
        location.href = to.href;
        // If the browser stays (a download, a slow or failed page), lift the cover again.
        setTimeout(() => {
          if (document.visibilityState === 'visible') {
            session.set('seen');
            lift();
          }
        }, 4000);
      });
    });
  }
  for (const btn of plays) {
    if (ready(btn, 'Pagecover')) continue;
    btn.addEventListener('click', async () => {
      if (!H.motionOn() || btn.getAttribute('aria-busy') === 'true') return;
      btn.setAttribute('aria-busy', 'true');
      if (btn.getAttribute('data-xz-pagecover-play') === 'count') await countUp();
      else {
        await shut();
        await wait(250);
        await lift();
      }
      btn.removeAttribute('aria-busy');
    });
  }
}
