// Permissions: <table class="xz-permissions" data-xz-permissions>, roles across the top and actions down the side.
// Each cell holds a checkbox; its name is worked out from the row and column headings ("Manager: Approve claims").
// A checkbox in a role's heading (.xz-permissions__all) switches the whole column; one in a group's heading row
// (tr.xz-permissions__group) switches that group for the role; one in an action's heading (.xz-permissions__row)
// switches the row. Each shows "some" (mixed) when only part of what it covers is on.
// Rows can depend on each other: data-key names a row and data-needs="view-claims" says it needs that row, so
// switching it on also switches on what it needs, and switching that off switches off what depends on it.
// A disabled checkbox is fixed (an owner can always do everything). Arrow keys move between the boxes as one
// stop for Tab. .xz-permissions__changes, if present, counts changes since the page loaded.
// Event `xz:permissions` with { role, key, on, changes }. API: el.xzPermissions.value(), .reset(), .changes().
import { $, $$, ready, fire } from '../shared.js';

export function initPermissions(root) {
  for (const table of $$('[data-xz-permissions]', root)) {
    if (ready(table, 'Permissions')) continue;
    table.classList.add('xz-permissions');
    const headCells = $$('thead tr:last-child > *', table);
    // A role's name without its small second line ("Driver", not "Driver 86 people").
    const plain = (el) => {
      const c = el.cloneNode(true);
      c.querySelectorAll('small, input, .xz-sr-only').forEach((x) => x.remove());
      return c.textContent.trim().replace(/\s+/g, ' ');
    };
    const roles = headCells.slice(1).map((th) => plain($('.xz-permissions__role', th) || th));
    const actionRows = () => $$('tbody tr', table).filter((tr) => !tr.classList.contains('xz-permissions__group'));
    const boxesOf = (tr) => $$('td input[type="checkbox"]', tr);
    const nameOf = (tr) => {
      const el = $('.xz-permissions__name', tr) || $('th', tr);
      return el ? plain(el) : '';
    };
    const keyOf = (tr) => tr.getAttribute('data-key') || nameOf(tr);
    const groupOf = (tr) => {
      const out = [];
      for (let n = tr.nextElementSibling; n && !n.classList.contains('xz-permissions__group'); n = n.nextElementSibling) out.push(n);
      return out;
    };

    // Names for every box.
    for (const tr of actionRows()) {
      boxesOf(tr).forEach((b, i) => {
        if (!b.hasAttribute('aria-label') && !b.hasAttribute('aria-labelledby')) b.setAttribute('aria-label', `${roles[i]}: ${nameOf(tr)}`);
      });
      const rowAll = $('.xz-permissions__row', tr);
      if (rowAll && !rowAll.hasAttribute('aria-label')) rowAll.setAttribute('aria-label', `${nameOf(tr)}, every role`);
    }
    $$('thead .xz-permissions__all', table).forEach((b) => {
      const i = headCells.indexOf(b.closest('th, td')) - 1;
      if (!b.hasAttribute('aria-label')) b.setAttribute('aria-label', `Everything for ${roles[i]}`);
    });
    for (const g of $$('.xz-permissions__group', table)) {
      const label = $('th', g)?.textContent.trim().replace(/\s+/g, ' ') || 'Group';
      $$('td', g).forEach((td, i) => {
        const b = $('input[type="checkbox"]', td);
        if (b && !b.hasAttribute('aria-label')) b.setAttribute('aria-label', `${label} for ${roles[i]}`);
      });
    }

    const start = new Map();
    const all = () => actionRows().flatMap(boxesOf);
    all().forEach((b) => start.set(b, b.checked));

    // Switches that cover many boxes.
    const covers = (sw) => {
      const cell = sw.closest('th, td');
      const tr = sw.closest('tr');
      if (sw.classList.contains('xz-permissions__row')) return boxesOf(tr);
      if (tr.closest('thead')) {
        const i = headCells.indexOf(cell) - 1;
        return actionRows().map((r) => boxesOf(r)[i]).filter(Boolean);
      }
      if (tr.classList.contains('xz-permissions__group')) {
        const i = $$('td', tr).indexOf(cell);
        return groupOf(tr).map((r) => boxesOf(r)[i]).filter(Boolean);
      }
      return [];
    };
    const switches = () => $$('.xz-permissions__all, .xz-permissions__row, .xz-permissions__group td input[type="checkbox"]', table);

    const changesEl = $('.xz-permissions__changes', table.closest('form, section, .xz-card') || table.parentElement);
    const changes = () => all().filter((b) => start.get(b) !== b.checked).length;
    const paint = () => {
      for (const sw of switches()) {
        const list = covers(sw).filter((b) => !b.disabled);
        const on = list.filter((b) => b.checked).length;
        sw.checked = list.length > 0 && on === list.length;
        sw.indeterminate = on > 0 && on < list.length;
      }
      for (const b of all()) b.closest('td')?.classList.toggle('is-changed', start.get(b) !== b.checked);
      const n = changes();
      if (changesEl) {
        changesEl.textContent = n ? `${n} ${n === 1 ? 'change' : 'changes'} not saved` : 'No changes';
        changesEl.classList.toggle('is-dirty', n > 0);
      }
      table.classList.toggle('is-dirty', n > 0);
    };

    // What a row needs, and what needs it, in the same column.
    const byKey = () => new Map(actionRows().map((tr) => [keyOf(tr), tr]));
    const follow = (tr, i, on, seen = new Set()) => {
      if (seen.has(tr)) return;
      seen.add(tr);
      const map = byKey();
      if (on) {
        for (const k of (tr.getAttribute('data-needs') || '').split(/[\s,]+/).filter(Boolean)) {
          const need = map.get(k);
          const b = need && boxesOf(need)[i];
          if (b && !b.disabled && !b.checked) {
            b.checked = true;
            follow(need, i, true, seen);
          }
        }
      } else {
        const k = keyOf(tr);
        for (const other of actionRows()) {
          if (!(other.getAttribute('data-needs') || '').split(/[\s,]+/).includes(k)) continue;
          const b = boxesOf(other)[i];
          if (b && !b.disabled && b.checked) {
            b.checked = false;
            follow(other, i, false, seen);
          }
        }
      }
    };

    table.addEventListener('change', (e) => {
      const b = e.target;
      if (!(b instanceof HTMLInputElement) || b.type !== 'checkbox') return;
      if (switches().includes(b)) {
        for (const x of covers(b)) {
          if (x.disabled || x.checked === b.checked) continue;
          x.checked = b.checked;
          const tr = x.closest('tr');
          follow(tr, boxesOf(tr).indexOf(x), x.checked);
        }
        fire(table, 'xz:permissions', { role: null, key: null, on: b.checked, changes: changes() });
      } else {
        const tr = b.closest('tr');
        const i = boxesOf(tr).indexOf(b);
        follow(tr, i, b.checked);
        fire(table, 'xz:permissions', { role: roles[i], key: keyOf(tr), on: b.checked, changes: changes() });
      }
      paint();
    });

    // One Tab stop; arrows move across the grid of boxes.
    const grid = () => $$('tr', table).map((tr) => $$('input[type="checkbox"]', tr)).filter((r) => r.length);
    const focusables = () => grid().flat().filter((b) => !b.disabled);
    let current = focusables().find((b) => b.checked) || focusables()[0];
    const rove = (to) => {
      for (const b of focusables()) b.tabIndex = b === to ? 0 : -1;
      current = to;
    };
    if (current) rove(current);
    table.addEventListener('focusin', (e) => {
      if (e.target instanceof HTMLInputElement && e.target.type === 'checkbox' && !e.target.disabled) rove(e.target);
    });
    table.addEventListener('keydown', (e) => {
      if (!(e.target instanceof HTMLInputElement) || e.target.type !== 'checkbox') return;
      const g = grid();
      let r = g.findIndex((row) => row.includes(e.target));
      let c = g[r].indexOf(e.target);
      const rtl = getComputedStyle(table).direction === 'rtl';
      const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, rtl ? 1 : -1], ArrowRight: [0, rtl ? -1 : 1] }[e.key];
      if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const row = g[r].filter((b) => !b.disabled);
        const to = e.key === 'Home' ? row[0] : row[row.length - 1];
        if (to) (rove(to), to.focus());
        return;
      }
      if (!move) return;
      e.preventDefault();
      // Rows line up on their last box (a row switch at the start makes a row one longer), so up and down keep the role.
      const fromEnd = g[r].length - 1 - c;
      for (let step = 0; step < 200; step++) {
        r += move[0];
        c += move[1];
        if (r < 0 || r >= g.length) return;
        if (move[0]) c = g[r].length - 1 - fromEnd;
        if (c < 0 || c >= g[r].length) {
          if (move[0]) continue;
          return;
        }
        const to = g[r][c];
        if (to && !to.disabled) {
          rove(to);
          to.focus();
          return;
        }
      }
    });

    // A form's reset button puts the boxes back; draw the switches and the count again after it.
    table.closest('form')?.addEventListener('reset', () => setTimeout(paint));

    table.xzPermissions = {
      value: () => Object.fromEntries(roles.map((role, i) => [role, actionRows().filter((tr) => boxesOf(tr)[i]?.checked).map(keyOf)])),
      reset() {
        for (const [b, v] of start) b.checked = v;
        paint();
      },
      save() {
        for (const b of all()) start.set(b, b.checked);
        paint();
      },
      changes,
    };
    paint();
  }
}
