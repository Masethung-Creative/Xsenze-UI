// Widget dashboard: <section class="xz-widgets" data-xz-widgets="ops-home">, cards a person arranges for themselves.
// The cards are li.xz-widget in ul.xz-widgets__grid, each with data-id and data-size ("s", "m" or "l": a third, half
// or the full width; on narrow screens they stack). A button with data-xz-widgets-edit turns on editing: each card
// gets a handle to drag it (or, from the keyboard, Space to pick up and the arrow keys to move), a size switch and a
// hide button, and hidden cards wait in a tray to be added back. data-xz-widgets-reset puts the first layout back.
// The layout is kept on this device under the section's name; set data-xz-widgets-save="off" to keep it yourself
// from the `xz:widgets` event, which carries { layout: { order, size, hidden } } after each change.
// Moving cards needs the data pack (its lists in order); without it the other controls still work.
// API: el.xzWidgets.layout(), .set(layout), .reset(), .edit(on).
import { $, $$, ready, fire, esc, store } from '../shared.js';

const SIZES = { s: 'Small', m: 'Medium', l: 'Large' };

export function initWidgets(root, helpers) {
  for (const box of $$('[data-xz-widgets]', root)) {
    if (ready(box, 'Widgets')) continue;
    setup(box, helpers);
  }
}

function setup(box, helpers) {
  box.classList.add('xz-widgets');
  const grid = $('.xz-widgets__grid', box);
  if (!grid) return;
  const name = box.getAttribute('data-xz-widgets') || 'dashboard';
  const key = `xz-widgets:${name}`;
  const save = box.getAttribute('data-xz-widgets-save') !== 'off';
  const editBtn = $('[data-xz-widgets-edit]', box);
  const resetBtn = $('[data-xz-widgets-reset]', box);
  const icon = (n) => window.Xsenze?.icon?.(n, { size: 'sm' }) || '';
  const cards = () => $$(':scope > .xz-widget', grid);
  const titleOf = (w) => w.getAttribute('aria-label') || $('h2, h3, h4', w)?.textContent.trim() || w.dataset.id;
  const live = Object.assign(document.createElement('div'), { className: 'xz-sr-only' });
  live.setAttribute('aria-live', 'polite');
  box.append(live);
  const say = (t) => {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = t));
  };

  cards().forEach((w, i) => {
    w.dataset.id ||= `w${i + 1}`;
    if (!SIZES[w.dataset.size]) w.dataset.size = 'm';
  });
  const layout = () => ({ order: cards().map((w) => w.dataset.id), size: Object.fromEntries(cards().map((w) => [w.dataset.id, w.dataset.size])), hidden: cards().filter((w) => w.hidden).map((w) => w.dataset.id) });
  const first = layout();

  // ---- the controls each card gets while editing ----
  for (const w of cards()) {
    const title = titleOf(w);
    const tools = document.createElement('div');
    tools.className = 'xz-widget__tools';
    tools.innerHTML = `<button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-widget__handle" type="button" data-xz-handle aria-label="Move ${esc(title)}">${icon('grip-vertical')}</button><div class="xz-widget__sizes" role="group" aria-label="Size of ${esc(title)}">${Object.keys(SIZES)
      .map((s) => `<button type="button" data-size="${s}" aria-pressed="${w.dataset.size === s}" aria-label="${SIZES[s]}" title="${SIZES[s]}">${s.toUpperCase()}</button>`)
      .join('')}</div><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-widget__hide" type="button" aria-label="Hide ${esc(title)}" title="Hide">${icon('eye-off')}</button>`;
    tools.hidden = true;
    const head = $('.xz-widget__head', w);
    if (head) head.append(tools);
    else w.prepend(tools);
  }
  // the tray of hidden cards, shown while editing
  const tray = document.createElement('div');
  tray.className = 'xz-widgets__tray';
  tray.hidden = true;
  tray.innerHTML = `<p class="xz-widgets__tray-label" id="${name}-tray">Hidden</p><ul class="xz-widgets__shelf" aria-labelledby="${name}-tray"></ul>`;
  grid.before(tray);
  const shelf = $('.xz-widgets__shelf', tray);

  let editing = false;
  const paint = () => {
    const hidden = cards().filter((w) => w.hidden);
    shelf.innerHTML = hidden.length ? hidden.map((w) => `<li><button class="xz-chip" type="button" data-show="${esc(w.dataset.id)}">${icon('plus')}${esc(titleOf(w))}</button></li>`).join('') : '<li class="xz-widgets__none">Nothing hidden. Hide a card to keep it here.</li>';
    tray.hidden = !editing;
    for (const w of cards()) {
      $('.xz-widget__tools', w).hidden = !editing;
      for (const b of $$('.xz-widget__sizes button', w)) b.setAttribute('aria-pressed', String(b.dataset.size === w.dataset.size));
    }
    box.classList.toggle('is-editing', editing);
    if (editBtn) {
      editBtn.setAttribute('aria-pressed', String(editing));
      const label = $('.xz-widgets__edit-label', editBtn) || editBtn;
      if (!label.dataset.was) label.dataset.was = label.textContent.trim();
      label.textContent = editing ? 'Done' : label.dataset.was;
    }
    if (resetBtn) resetBtn.hidden = !editing;
  };
  const changed = (why) => {
    const l = layout();
    if (save) store.set(key, l);
    fire(box, 'xz:widgets', { layout: l, change: why });
  };

  const set = (l = {}) => {
    const byId = new Map(cards().map((w) => [w.dataset.id, w]));
    for (const id of l.order || []) if (byId.has(id)) grid.append(byId.get(id));
    for (const w of cards()) {
      if (l.size && SIZES[l.size[w.dataset.id]]) w.dataset.size = l.size[w.dataset.id];
      if (l.hidden) w.hidden = l.hidden.includes(w.dataset.id);
    }
    paint();
  };
  const edit = (on = !editing) => {
    editing = Boolean(on);
    paint();
    say(editing ? 'Editing the layout. Drag the handles or use Space and the arrow keys to move cards.' : 'Layout saved.');
  };

  editBtn?.addEventListener('click', () => edit());
  const reset = () => {
    set(first);
    if (save) store.remove(key);
    fire(box, 'xz:widgets', { layout: layout(), change: 'reset' });
    say('The first layout is back.');
  };
  resetBtn?.addEventListener('click', reset);
  box.addEventListener('click', (e) => {
    const size = e.target.closest('.xz-widget__sizes button');
    const hide = e.target.closest('.xz-widget__hide');
    const show = e.target.closest('[data-show]');
    if (size) {
      const w = size.closest('.xz-widget');
      w.dataset.size = size.dataset.size;
      paint();
      changed('size');
      say(`${titleOf(w)} is ${SIZES[size.dataset.size].toLowerCase()}.`);
    } else if (hide) {
      const w = hide.closest('.xz-widget');
      const next = cards().find((c, i, all) => i > all.indexOf(w) && !c.hidden) || cards().filter((c) => !c.hidden && c !== w).pop();
      w.hidden = true;
      paint();
      changed('hide');
      say(`${titleOf(w)} hidden. It waits in the tray above the cards.`);
      ($('.xz-widget__hide', next || {}) || $(`[data-show="${CSS.escape(w.dataset.id)}"]`, shelf))?.focus();
    } else if (show) {
      const w = cards().find((c) => c.dataset.id === show.dataset.show);
      if (!w) return;
      w.hidden = false;
      paint();
      changed('show');
      say(`${titleOf(w)} is back.`);
      $('.xz-widget__handle', w)?.focus();
    }
  });
  grid.addEventListener('xz:sort', () => setTimeout(() => changed('move'), 0));
  grid.setAttribute('data-xz-sortable', `widgets-${name}`);
  grid.setAttribute('aria-label', grid.getAttribute('aria-label') || box.getAttribute('aria-label') || 'Dashboard cards');

  const kept = save ? store.get(key) : null;
  if (kept) set(kept);
  else paint();
  box.xzWidgets = { layout, set: (l) => (set(l), changed('set')), reset, edit };
  // The data pack's lists in order bring the dragging; wire the grid up now that its handles exist.
  helpers?.init?.(grid.parentElement || grid);
}
