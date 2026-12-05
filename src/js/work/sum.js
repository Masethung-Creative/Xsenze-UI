// Totals that keep up with a list: <div class="xz-capacity" data-xz-sum="#sprint" data-xz-sum-max="30">.
// Adds up a number on every item of the list (or lists) the selector finds: data-points by default, or another
// attribute named by data-xz-sum-key ("hours" reads data-hours). It counts again whenever items are added, removed
// or moved between lists, and when a number in an item changes. With data-xz-sum-max it is a capacity: the bar
// fills, and past the limit the part turns to a warning and says so. data-xz-sum-unit names the unit ("points").
// data-xz-sum-format="inr" writes rupees (₹18,460) in place of a number and unit.
// Inside: .xz-capacity__value for the words and .xz-capacity__bar for the bar; a plain element gets the words alone.
// Without the script, the words written in the page stay. Event `xz:sum` with { total, max, over }.
import { $$, ready, fire } from '../shared.js';
import { number, inr } from '../format.js';

export function initSums(root) {
  for (const el of $$('[data-xz-sum]', root)) {
    if (ready(el, 'Sum')) continue;
    const sel = el.getAttribute('data-xz-sum');
    const key = el.getAttribute('data-xz-sum-key') || 'points';
    const max = Number(el.getAttribute('data-xz-sum-max')) || 0;
    const unit = el.getAttribute('data-xz-sum-unit') || key;
    const money = el.getAttribute('data-xz-sum-format') === 'inr';
    const show = (v) => (money ? inr(v) : number(v));
    const tail = money ? '' : ` ${unit}`;
    const value = el.querySelector('.xz-capacity__value') || (el.children.length ? null : el);
    const bar = el.querySelector('.xz-capacity__bar');
    if (bar && max) {
      bar.setAttribute('role', 'meter');
      bar.setAttribute('aria-valuemin', '0');
      bar.setAttribute('aria-valuemax', String(max));
      if (!bar.hasAttribute('aria-label') && !bar.hasAttribute('aria-labelledby')) bar.setAttribute('aria-label', el.querySelector('.xz-capacity__label')?.textContent.trim() || 'Load');
    }
    const lists = () => $$(sel);
    const read = (item) => {
      const v = item.getAttribute(`data-${key}`) ?? item.querySelector(`[data-${key}]`)?.getAttribute(`data-${key}`);
      const input = item.querySelector(`input[name$="${key}"], input[name$="${key}]"], input[name$="${key}[]"], input[data-xz-sum-input]`);
      return Number((input ? input.value : v) || 0) || 0;
    };
    let last = null;
    const count = () => {
      const items = lists().flatMap((l) => [...l.children].filter((c) => !c.classList.contains('xz-sortable__ghost')));
      const total = items.reduce((s, it) => s + read(it), 0);
      if (total === last) return;
      last = total;
      const over = max > 0 && total > max;
      el.classList.toggle('is-over', over);
      el.style.setProperty('--xz-fill', `${max ? Math.min(100, (total / max) * 100) : 0}%`);
      if (bar && max) {
        bar.setAttribute('aria-valuenow', String(total));
        bar.setAttribute('aria-valuetext', `${show(total)} of ${show(max)}${tail}${over ? ', over the limit' : ''}`);
      }
      if (value) value.textContent = max ? `${show(total)} of ${show(max)}${tail}${over ? ` · ${show(total - max)} over` : ''}` : `${show(total)}${tail}`;
      fire(el, 'xz:sum', { total, max, over });
    };
    const mo = new MutationObserver(count);
    const watchLists = () => lists().forEach((l) => mo.observe(l, { childList: true, subtree: true, attributes: true, attributeFilter: [`data-${key}`] }));
    watchLists();
    document.addEventListener('input', (e) => lists().some((l) => l.contains(e.target)) && count());
    count();
    el.xzSum = { count: () => ((last = null), count()) };
  }
}
