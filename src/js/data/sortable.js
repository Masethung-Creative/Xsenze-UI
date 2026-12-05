// Lists to put in order, and boards of cards to move between columns: <ul data-xz-sortable="tasks">.
// Lists with the same name trade items. Drag with the mouse, a finger or a pen; or, from the keyboard, focus an item
// (or its handle, data-xz-handle), press Space to pick it up, the arrow keys to move it (Left and Right go to the
// next list), Space to put it down and Escape to put it back. Each move is said aloud.
// The page's own order is the result, so hidden inputs in the items post in the new order. Event `xz:sort`, which can
// be cancelled to put the item back; the column's .xz-board__count shows how many cards it holds.
import { $$, ready, fire } from '../shared.js';

let live = null;
// The item picked up from the keyboard. Shared, as it travels from list to list.
let held = null;
const say = (text) => {
  if (!live) {
    live = Object.assign(document.createElement('div'), { className: 'xz-sr-only' });
    live.setAttribute('aria-live', 'assertive');
    document.body.append(live);
  }
  live.textContent = '';
  requestAnimationFrame(() => (live.textContent = text));
};

export function initSortables(root) {
  for (const list of $$('[data-xz-sortable]', root)) if (!ready(list, 'Sortable')) setup(list);
}

const items = (list) => [...list.children].filter((li) => li.matches('li, [data-xz-item]'));
const nameOf = (item) => item.getAttribute('aria-label') || item.querySelector('[data-xz-title], .xz-board__title, h3, h4, strong')?.textContent.trim() || item.textContent.trim().split('\n')[0].slice(0, 60);
const listName = (list) => list.getAttribute('aria-label') || document.getElementById(list.getAttribute('aria-labelledby') || '')?.textContent.trim().replace(/\s*\d+$/, '') || 'the list';
const lists = (list) => $$(`[data-xz-sortable="${CSS.escape(list.dataset.xzSortable)}"]`);
const where = (item) => {
  const list = item.parentElement;
  const shown = items(list).filter((i) => !i.hidden);
  return `position ${shown.indexOf(item) + 1} of ${shown.length} in ${listName(list)}`;
};
// The next item along that is shown, so hidden items are stepped over.
const sibling = (item, dir) => {
  let s = item;
  do s = dir < 0 ? s.previousElementSibling : s.nextElementSibling;
  while (s && s.hidden);
  return s;
};
const count = (list) => {
  const n = list.closest('.xz-board__column')?.querySelector('.xz-board__count');
  if (n) n.textContent = String(items(list).length);
};

function setup(list) {
  list.classList.add('xz-sortable');
  if (!list.hasAttribute('data-empty')) list.setAttribute('data-empty', 'Drop here');
  const prep = (item) => {
    if (item.dataset.xzSortItem) return;
    item.dataset.xzSortItem = '1';
    const grip = item.querySelector('[data-xz-handle]') || item;
    if (grip === item && !item.hasAttribute('tabindex')) item.tabIndex = 0;
    grip.setAttribute('aria-roledescription', 'sortable item');
    if (grip !== item && !grip.getAttribute('aria-label')) grip.setAttribute('aria-label', `Move ${nameOf(item)}`);
    grip.setAttribute('aria-describedby', hint().id);
  };
  items(list).forEach(prep);
  new MutationObserver(() => {
    items(list).forEach(prep);
    count(list);
  }).observe(list, { childList: true });
  count(list);

  // ---- keyboard ----
  list.addEventListener('keydown', (e) => {
    const item = e.target.closest('[data-xz-sort-item]');
    if (!item || item.parentElement !== list) return;
    const grip = item.querySelector('[data-xz-handle]') || item;
    if (e.target !== grip) return;
    if (!held && (e.key === ' ' || (e.key === 'Enter' && grip === item))) {
      e.preventDefault();
      held = { item, list, next: item.nextElementSibling, at: items(list).indexOf(item) };
      item.classList.add('is-grabbed');
      grip.setAttribute('aria-pressed', 'true');
      return say(`Picked up ${nameOf(item)}, ${where(item)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
    }
    if (!held || held.item !== item) return;
    const here = item.parentElement;
    const group = lists(here);
    const rtl = getComputedStyle(here).direction === 'rtl';
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    const side = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key];
    if (step) {
      e.preventDefault();
      const sib = sibling(item, step);
      if (!sib) return say(`${nameOf(item)} is already ${step < 0 ? 'first' : 'last'} in ${listName(here)}`);
      sib.insertAdjacentElement(step < 0 ? 'beforebegin' : 'afterend', item);
    } else if (side) {
      e.preventDefault();
      const to = group[group.indexOf(here) + side];
      // A list on its own, such as a grid of cards, moves along with Left and Right too.
      if (!to && group.length === 1) {
        const sib = sibling(item, side);
        if (!sib) return say(`${nameOf(item)} is already ${side < 0 ? 'first' : 'last'} in ${listName(here)}`);
        sib.insertAdjacentElement(side < 0 ? 'beforebegin' : 'afterend', item);
        grip.focus();
        return say(`${nameOf(item)}, ${where(item)}`);
      }
      if (!to) return say(`There is no list ${side < 0 ? 'before' : 'after'} ${listName(here)}`);
      const at = Math.min(items(here).indexOf(item), items(to).length);
      to.insertBefore(item, items(to)[at] || null);
      count(here);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      return drop(held, true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      return drop(held, false);
    } else return;
    grip.focus();
    say(`${nameOf(item)}, ${where(item)}`);
  });
  list.addEventListener('focusout', (e) => {
    if (held && e.target.closest('[data-xz-sort-item]') === held.item) setTimeout(() => held && !held.item.contains(document.activeElement) && drop(held, true), 0);
  });
  const drop = (h, keep) => {
    held = null;
    const { item } = h;
    item.classList.remove('is-grabbed');
    const grip = item.querySelector('[data-xz-handle]') || item;
    grip.removeAttribute('aria-pressed');
    finish(item, h, keep);
    if (document.activeElement !== grip && list.contains(document.activeElement) === false && item.isConnected) grip.focus();
  };

  // ---- pointer ----
  list.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const item = e.target.closest('[data-xz-sort-item]');
    if (!item || item.parentElement !== list) return;
    const handle = item.querySelector('[data-xz-handle]');
    if (handle ? !handle.contains(e.target) : e.target.closest('a, button, input, select, textarea, label, [contenteditable]')) return;
    const x0 = e.clientX;
    const y0 = e.clientY;
    const from = { item, list, next: item.nextElementSibling, at: items(list).indexOf(item) };
    let ghost = null;
    let box = null;
    // A finger on a card without a handle has to rest a moment first, so a quick swipe still scrolls the page.
    let armed = handle || e.pointerType !== 'touch';
    const timer = armed ? 0 : setTimeout(() => ((armed = true), item.classList.add('is-armed'), navigator.vibrate?.(10)), 350);
    const hold = (t) => armed && t.cancelable && t.preventDefault();
    document.addEventListener('touchmove', hold, { passive: false });
    const move = (ev) => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
        if (!armed) return up();
        box = item.getBoundingClientRect();
        ghost = item.cloneNode(true);
        ghost.removeAttribute('id');
        ghost.className += ' xz-sortable__ghost';
        ghost.setAttribute('aria-hidden', 'true');
        Object.assign(ghost.style, { width: `${box.width}px`, height: `${box.height}px` });
        document.body.append(ghost);
        item.classList.add('is-dragging');
        document.documentElement.classList.add('xz-is-sorting');
      }
      ghost.style.transform = `translate(${ev.clientX - x0 + box.left}px, ${ev.clientY - y0 + box.top}px)`;
      // The list under the pointer, and the item it is over.
      const under = document.elementFromPoint(ev.clientX, ev.clientY);
      const to = under?.closest(`[data-xz-sortable="${CSS.escape(list.dataset.xzSortable)}"]`);
      if (to) {
        const over = under.closest('[data-xz-sort-item]');
        if (over && over !== item && over.parentElement === to) {
          const r = over.getBoundingClientRect();
          const horizontal = getComputedStyle(to).flexDirection.startsWith('row');
          const after = horizontal ? ev.clientX > r.left + r.width / 2 : ev.clientY > r.top + r.height / 2;
          over.insertAdjacentElement(after ? 'afterend' : 'beforebegin', item);
        } else if (!over && item.parentElement !== to) to.append(item);
        lists(list).forEach(count);
      }
      edgeScroll(ev, to);
    };
    const up = () => {
      clearTimeout(timer);
      item.classList.remove('is-armed');
      document.removeEventListener('touchmove', hold);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', up);
      if (!ghost) return;
      ghost.remove();
      item.classList.remove('is-dragging');
      document.documentElement.classList.remove('xz-is-sorting');
      // A drag ends a click: stop the click that follows from opening the card.
      const block = (c) => (c.preventDefault(), c.stopPropagation());
      item.addEventListener('click', block, { capture: true, once: true });
      setTimeout(() => item.removeEventListener('click', block, true), 0);
      finish(item, from, true);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', up);
  });
}

// Moving near the edge of a scrolling list or the window scrolls it.
function edgeScroll(e, list) {
  const pad = 40;
  if (list && list.scrollHeight > list.clientHeight) {
    const r = list.getBoundingClientRect();
    if (e.clientY < r.top + pad) list.scrollTop -= 12;
    else if (e.clientY > r.bottom - pad) list.scrollTop += 12;
  }
  const board = list?.closest('.xz-board');
  if (board && board.scrollWidth > board.clientWidth) {
    const r = board.getBoundingClientRect();
    if (e.clientX < r.left + pad) board.scrollLeft -= 12;
    else if (e.clientX > r.right - pad) board.scrollLeft += 12;
  }
  if (e.clientY < pad) scrollBy(0, -12);
  else if (e.clientY > innerHeight - pad) scrollBy(0, 12);
}

function finish(item, from, keep) {
  const to = item.parentElement;
  const index = items(to).indexOf(item);
  const moved = to !== from.list || item.nextElementSibling !== from.next;
  const back = () => {
    from.list.insertBefore(item, from.next && from.next.parentElement === from.list ? from.next : null);
    lists(from.list).forEach(count);
  };
  if (!keep) {
    back();
    return say(`${nameOf(item)} put back, ${where(item)}`);
  }
  if (!moved) return say(`${nameOf(item)} put down, ${where(item)}`);
  const ok = fire(to, 'xz:sort', { item, id: item.dataset.id || item.id || '', from: from.list, to, index, oldIndex: from.at }, true);
  if (!ok) {
    back();
    return say(`${nameOf(item)} could not move there, so it went back`);
  }
  lists(to).forEach(count);
  say(`${nameOf(item)} moved, ${where(item)}`);
}

let hintEl = null;
function hint() {
  if (!hintEl) {
    hintEl = Object.assign(document.createElement('p'), { className: 'xz-sr-only', id: 'xz-sort-hint', textContent: 'Press Space to pick up, the arrow keys to move, Space to put down.' });
    document.body.append(hintEl);
  }
  return hintEl;
}
