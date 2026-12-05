// Votes: <button class="xz-vote" data-xz-vote="idea-42" aria-pressed="false"><i data-xz-icon="arrow-up"></i>
// <span class="xz-vote__count">18</span></button>. A press adds one vote and a second takes it back; the button says
// "Vote for <title>, 18 votes" where the title comes from data-label or the nearest heading. The choice is kept on
// this device under the name given. The event `xz:vote` with { id, voted, count } can be cancelled.
// Sorting: a select or radio group with data-xz-vote-sort="#list" orders that list's items by "top" (most votes, read
// from the .xz-vote__count inside each), "new" (data-date on the item, newest first) or "old"; items glide to their
// new places unless motion is off. API: button.xzVote.set(voted), list.xzVoteSort(by).
import { $, $$, ready, fire, store, motionOn } from '../shared.js';
import { number } from '../format.js';

const KEY = 'xz-votes';

export function initVotes(root) {
  const saved = store.get(KEY, {});
  for (const btn of $$('[data-xz-vote]', root)) {
    if (ready(btn, 'Vote')) continue;
    btn.classList.add('xz-vote');
    const id = btn.getAttribute('data-xz-vote');
    const countEl = $('.xz-vote__count', btn);
    const item = btn.closest('li, article, tr, .xz-card');
    const label = btn.getAttribute('data-label') || $('h2, h3, h4, .xz-card__title', item || btn.parentElement)?.textContent.trim() || 'this';
    let count = Number(countEl?.textContent.replace(/[^\d]/g, '')) || 0;
    let voted = btn.getAttribute('aria-pressed') === 'true';
    if (id && id in saved && saved[id] !== voted) {
      count += saved[id] ? 1 : -1;
      voted = saved[id];
    }
    const paint = (bump) => {
      btn.setAttribute('aria-pressed', String(voted));
      btn.setAttribute('aria-label', `Vote for ${label}, ${number(count)} ${count === 1 ? 'vote' : 'votes'}`);
      if (countEl) {
        countEl.textContent = number(count);
        countEl.setAttribute('data-count', String(count));
      }
      if (item) item.setAttribute('data-votes', String(count));
      if (bump && motionOn()) {
        btn.classList.remove('is-bumped', 'is-dropped');
        void btn.offsetWidth;
        btn.classList.add(voted ? 'is-bumped' : 'is-dropped');
      }
    };
    const set = (on) => {
      if (on === voted) return;
      if (!fire(btn, 'xz:vote', { id, voted: on, count: count + (on ? 1 : -1) }, true)) return;
      voted = on;
      count += on ? 1 : -1;
      if (id) {
        const all = store.get(KEY, {});
        all[id] = on;
        store.set(KEY, all);
      }
      paint(true);
    };
    btn.addEventListener('click', () => set(!voted));
    btn.addEventListener('animationend', () => btn.classList.remove('is-bumped', 'is-dropped'));
    btn.xzVote = { set, get count() { return count; }, get voted() { return voted; } };
    paint(false);
  }

  for (const ctl of $$('[data-xz-vote-sort]', root)) {
    if (ready(ctl, 'VoteSort')) continue;
    const list = document.querySelector(ctl.getAttribute('data-xz-vote-sort'));
    if (!list) continue;
    const votes = (li) => Number(li.getAttribute('data-votes') ?? $('.xz-vote__count', li)?.textContent.replace(/[^\d]/g, '')) || 0;
    const date = (li) => new Date(li.getAttribute('data-date') || 0).getTime() || 0;
    const sort = (by) => {
      const kids = [...list.children];
      const first = new Map(kids.map((k) => [k, k.getBoundingClientRect()]));
      kids.sort((a, b) => (by === 'new' ? date(b) - date(a) : by === 'old' ? date(a) - date(b) : votes(b) - votes(a) || date(b) - date(a)));
      list.append(...kids);
      if (!motionOn()) return;
      for (const k of kids) {
        const a = first.get(k);
        const b = k.getBoundingClientRect();
        const dx = a.left - b.left;
        const dy = a.top - b.top;
        if (dx || dy) k.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    };
    const read = () => (ctl.tagName === 'SELECT' ? ctl.value : $('input:checked', ctl)?.value || 'top');
    ctl.addEventListener('change', () => sort(read()));
    list.xzVoteSort = sort;
    sort(read());
  }
}
