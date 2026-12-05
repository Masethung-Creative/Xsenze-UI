// Xsenze UI Kit behaviours. No dependencies.
// Everything is wired through data attributes and starts by itself on page load.
// Call Xsenze.init(element) after you add markup to the page later.
import icons from './icons.generated.js';
import * as format from './format.js';
import { initAdvancedForms, sanitize } from './forms-advanced.js';
import { initComponents } from './components.js';
import { initTables } from './table.js';
import { initCommands, command } from './command.js';
import { initSparklines } from './sparkline.js';
import { initHovercards } from './hovercard.js';
import { initWelcomes, welcome } from './welcome.js';
import { initLayout, confirm, actions, consent } from './layout.js';
import { place, placeAt } from './place.js';
import { fire, esc, nextId, store, watch, perFrame, motionOn, onMotion, isRtl, dirKey, ready } from './shared.js';
import { initBlocks, motion, copy } from '../blocks/index.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
let uid = 0;
const id = (prefix) => `xz-${prefix}-${++uid}`;

// ---------- icons ----------
// Icons that point along the line of text; in right-to-left pages CSS mirrors them (xz-icon--dir).
const ALONG = /^(arrow-(?:[a-z-]+-)?(left|right)|arrow-(up|down)-(left|right)|chevrons?-(left|right)|chevron-(first|last)|undo(-2|-dot)?|redo(-2|-dot)?|log-(in|out)|external-link|send(-horizontal)?|panel-(left|right)[a-z-]*|move-(left|right)|corner-[a-z]+-(left|right)|reply(-all)?|forward)$/;
// With the optional icons file (xsenze-icons.min.js) every Lucide icon is in globalThis.XsenzeIcons as well.
const more = (name) => globalThis.XsenzeIcons?.[name];
function icon(name, { size, label } = {}) {
  const body = icons[name] || more(name);
  if (!body) return '';
  const cls = 'xz-icon' + (size ? ` xz-icon--${size}` : '') + (ALONG.test(name) ? ' xz-icon--dir' : '');
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="${cls}" viewBox="0 0 24 24" ${a11y} focusable="false">${body}</svg>`;
}

// An unknown name is reported once the page has loaded, so the icons file can still arrive after the kit.
const unknownIcons = new Set();
function warnIcon(name) {
  if (unknownIcons.has(name)) return;
  unknownIcons.add(name);
  const tell = () => !icons[name] && !more(name) && console.warn(`[Xsenze] Unknown icon "${name}". The main script has the common icons; xsenze-icons.min.js has every one.`);
  if (document.readyState === 'complete') tell();
  else addEventListener('load', tell, { once: true });
}

function initIcons(root) {
  for (const el of $$('[data-xz-icon]', root)) {
    const name = el.getAttribute('data-xz-icon');
    const html = icon(name, { size: el.getAttribute('data-size'), label: el.getAttribute('aria-label') });
    if (!html) {
      warnIcon(name);
      continue;
    }
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const svg = tpl.content.firstChild;
    for (const c of el.classList) svg.classList.add(c);
    el.replaceWith(svg);
  }
}

// ---------- theme ----------
const theme = {
  get: () => document.documentElement.getAttribute('data-theme') || 'light',
  set(name, { persist = true } = {}) {
    document.documentElement.setAttribute('data-theme', name);
    if (persist) {
      try {
        localStorage.setItem('xz-theme', name);
      } catch {}
    }
    theme.sync();
    document.dispatchEvent(new CustomEvent('xz:theme', { detail: { theme: name } }));
  },
  /** Toggle buttons show a sun in the dark theme and a moon in the light theme. */
  sync() {
    const dark = theme.get() === 'dark';
    for (const btn of $$('[data-xz-theme-toggle]')) {
      btn.setAttribute('aria-pressed', String(dark));
      const old = $('svg.xz-icon, [data-xz-icon]', btn);
      if (old) old.outerHTML = icon(dark ? 'sun' : 'moon');
    }
  },
  toggle() {
    theme.set(theme.get() === 'dark' ? 'light' : 'dark');
  },
  /** Use the saved theme, else the one in the markup, else the system setting when `data-theme="auto"`. */
  restore() {
    let saved = null;
    try {
      saved = localStorage.getItem('xz-theme');
    } catch {}
    const attr = document.documentElement.getAttribute('data-theme');
    if (saved) theme.set(saved, { persist: false });
    else if (attr === 'auto') theme.set(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', { persist: false });
  },
};

// ---------- modal and drawer ----------
function openDialog(target) {
  const el = typeof target === 'string' ? $(target) : target;
  if (el && !el.open) el.showModal();
  return el;
}
function closeDialog(target, value) {
  const el = typeof target === 'string' ? $(target) : target;
  if (el && el.open) el.close(value);
}

// ---------- toast ----------
function toast(options) {
  const o = typeof options === 'string' ? { message: options } : options;
  const { title, message, variant, duration = 5000, action } = o;
  let region = $('.xz-toast-region');
  if (!region) {
    region = document.createElement('div');
    region.className = 'xz-toast-region';
    region.setAttribute('role', 'region');
    region.setAttribute('aria-label', 'Notifications');
    document.body.append(region);
  }
  const el = document.createElement('div');
  el.className = 'xz-toast' + (variant ? ` xz-toast--${variant}` : '');
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
  const body = document.createElement('div');
  body.className = 'xz-toast__body';
  if (title) body.append(Object.assign(document.createElement('div'), { className: 'xz-toast__title', textContent: title }));
  if (message) body.append(Object.assign(document.createElement('div'), { className: 'xz-toast__text', textContent: message }));
  el.append(body);
  const dismiss = () => {
    if (!el.isConnected) return;
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 200);
  };
  if (action) {
    const btn = Object.assign(document.createElement('button'), { className: 'xz-toast__action', type: 'button', textContent: action.label });
    btn.addEventListener('click', () => {
      action.onClick?.();
      dismiss();
    });
    el.append(btn);
  }
  const close = Object.assign(document.createElement('button'), { className: 'xz-toast__close', type: 'button', textContent: '✕' });
  close.setAttribute('aria-label', 'Dismiss');
  close.addEventListener('click', dismiss);
  el.append(close);
  region.append(el);
  // Keep the toast while the pointer or focus is on it.
  let timer = duration > 0 ? setTimeout(dismiss, duration) : null;
  const hold = () => clearTimeout(timer);
  const resume = () => duration > 0 && (timer = setTimeout(dismiss, duration));
  el.addEventListener('mouseenter', hold);
  el.addEventListener('focusin', hold);
  el.addEventListener('mouseleave', resume);
  el.addEventListener('focusout', resume);
  return { el, dismiss };
}

// ---------- tabs ----------
function initTabs(root) {
  for (const tabs of $$('[data-xz-tabs]', root)) {
    if (tabs.xzReady) continue;
    tabs.xzReady = true;
    const list = $('.xz-tabs__list', tabs);
    const tabEls = $$('.xz-tabs__tab', list);
    const panels = $$(':scope > .xz-tabs__panel', tabs);
    list.setAttribute('role', 'tablist');
    const select = (tab, focus) => {
      tabEls.forEach((t, i) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) tab.focus();
      tabs.dispatchEvent(new CustomEvent('xz:tab', { bubbles: true, detail: { index: tabEls.indexOf(tab) } }));
    };
    tabEls.forEach((t, i) => {
      t.setAttribute('role', 'tab');
      t.type = 'button';
      t.id ||= id('tab');
      if (panels[i]) {
        panels[i].id ||= id('panel');
        panels[i].setAttribute('role', 'tabpanel');
        panels[i].setAttribute('aria-labelledby', t.id);
        panels[i].tabIndex = 0;
        t.setAttribute('aria-controls', panels[i].id);
      }
      t.addEventListener('click', () => select(t));
    });
    list.addEventListener('keydown', (e) => {
      const enabled = tabEls.filter((t) => !t.disabled);
      const i = enabled.indexOf(document.activeElement);
      const d = dirKey(e, list);
      const next = d ? i + (d === 'next' ? 1 : -1) : { Home: 0, End: enabled.length - 1 }[e.key];
      if (next === undefined || i < 0) return;
      e.preventDefault();
      select(enabled[(next + enabled.length) % enabled.length], true);
    });
    select(tabEls.find((t) => t.getAttribute('aria-selected') === 'true') || tabEls[0]);
  }
}

// ---------- dropdown menu ----------
function closeMenus(except) {
  for (const m of $$('[data-xz-menu].is-open')) {
    if (m === except) continue;
    m.classList.remove('is-open');
    $('.xz-menu__list', m).hidden = true;
    m.xzTrigger.setAttribute('aria-expanded', 'false');
  }
}
function initMenus(root) {
  for (const menu of $$('[data-xz-menu]', root)) {
    if (menu.xzReady) continue;
    menu.xzReady = true;
    const list = $('.xz-menu__list', menu);
    const trigger = $(':scope > button, :scope > [data-xz-menu-trigger]', menu);
    menu.xzTrigger = trigger;
    list.hidden = true;
    list.id ||= id('menu');
    list.setAttribute('role', 'menu');
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', list.id);
    const items = () => $$('.xz-menu__item:not(:disabled)', list);
    items().forEach((i) => {
      i.setAttribute('role', 'menuitem');
      if (i.parentElement.tagName === 'LI') i.parentElement.setAttribute('role', 'none');
      i.tabIndex = -1;
    });
    const open = (focusLast) => {
      closeMenus(menu);
      menu.classList.add('is-open');
      list.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      // Pin to the viewport: align to the trigger, flip up when there is no room below.
      list.classList.add('is-fixed');
      place(list, trigger, { align: menu.classList.contains('xz-menu--end') ? 'end' : 'start' });
      const all = items();
      (focusLast ? all[all.length - 1] : all[0])?.focus();
    };
    const close = (refocus) => {
      closeMenus();
      if (refocus) trigger.focus();
    };
    trigger.addEventListener('click', () => (menu.classList.contains('is-open') ? close() : open()));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        open(e.key === 'ArrowUp');
      }
    });
    list.addEventListener('keydown', (e) => {
      const all = items();
      const i = all.indexOf(document.activeElement);
      if (e.key === 'Escape') return close(true);
      if (e.key === 'Tab') return close();
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      all[(next + all.length) % all.length].focus();
    });
    list.addEventListener('click', (e) => {
      if (e.target.closest('.xz-menu__item')) close(true);
    });
  }
}

// ---------- tooltip ----------
let tip;
function showTip(el) {
  const text = el.getAttribute('data-xz-tooltip');
  if (!text) return;
  hideTip();
  tip = document.createElement('div');
  tip.className = 'xz-tooltip';
  tip.id = 'xz-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.textContent = text;
  document.body.append(tip);
  el.setAttribute('aria-describedby', tip.id);
  tip.xzFor = el;
  const r = el.getBoundingClientRect();
  const t = tip.getBoundingClientRect();
  const place = el.getAttribute('data-xz-tooltip-place') || 'top';
  let top = place === 'bottom' ? r.bottom + 8 : r.top - t.height - 8;
  if (top < 4) top = r.bottom + 8;
  if (top + t.height > innerHeight - 4) top = r.top - t.height - 8;
  let left = Math.min(Math.max(4, r.left + r.width / 2 - t.width / 2), innerWidth - t.width - 4);
  // "end": beside the element, on the side text runs towards, as for the icons of a collapsed sidebar.
  if (place === 'end') {
    top = r.top + r.height / 2 - t.height / 2;
    left = isRtl(el) ? r.left - t.width - 8 : r.right + 8;
  }
  tip.style.top = `${top}px`;
  tip.style.left = `${left}px`;
  requestAnimationFrame(() => tip?.classList.add('is-open'));
}
function hideTip() {
  if (!tip) return;
  tip.xzFor.removeAttribute('aria-describedby');
  tip.remove();
  tip = null;
}

// ---------- searchable select (combobox) ----------
// A <select multiple> inside makes a multi-select: the choices show as chips in the box, the list stays open while
// people pick, Backspace in the empty box removes the last chip, and the select posts every choice.
function initComboboxes(root) {
  for (const box of $$('[data-xz-combobox]', root)) {
    if (box.xzReady) continue;
    const select = $('select', box);
    if (!select) continue;
    box.xzReady = true;
    box.classList.add('xz-combobox');
    const multi = select.multiple;
    const options = $$('option', select).filter((o) => o.value !== '').map((o) => ({ value: o.value, label: o.textContent.trim(), opt: o, meta: o.getAttribute('data-meta') || '', pic: o.getAttribute('data-avatar') || '' }));
    // People: data-xz-combobox="people" shows each option with an avatar (data-avatar, or initials) and data-meta.
    const people = box.getAttribute('data-xz-combobox') === 'people';
    if (people) box.classList.add('xz-combobox--people');
    const face = (o, size) => `<span class="xz-avatar xz-avatar--${size} xz-avatar--round" aria-hidden="true">${o.pic ? `<img src="${esc(o.pic)}" alt="">` : esc(o.label.split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase())}</span>`;
    const picked = (o) => (multi ? o.opt.selected : o.value === select.value);
    const placeholder = $('option[value=""]', select)?.textContent.trim() || box.getAttribute('data-placeholder') || 'Search';
    const input = document.createElement('input');
    const list = document.createElement('ul');
    list.className = 'xz-combobox__list';
    list.id = id('listbox');
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    input.className = select.className.replace('xz-select', 'xz-input xz-select');
    input.type = 'text';
    input.placeholder = placeholder;
    input.autocomplete = 'off';
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', list.id);
    if (select.id) {
      input.id = select.id;
      select.removeAttribute('id');
    }
    for (const a of ['aria-describedby', 'aria-invalid', 'aria-label']) if (select.hasAttribute(a)) input.setAttribute(a, select.getAttribute(a));
    input.disabled = select.disabled;
    input.value = !multi && select.selectedOptions[0]?.value ? select.selectedOptions[0].textContent.trim() : '';
    select.hidden = true;
    select.tabIndex = -1;
    let chips = null;
    let said = null;
    if (multi) {
      // The chips and the search box sit together in one bordered box.
      const control = Object.assign(document.createElement('div'), { className: `${input.className.replace(' xz-select', '')} xz-combobox__control` });
      chips = Object.assign(document.createElement('ul'), { className: 'xz-combobox__chips' });
      chips.setAttribute('aria-label', 'Chosen');
      said = Object.assign(document.createElement('span'), { className: 'xz-sr-only' });
      said.setAttribute('aria-live', 'polite');
      input.className = 'xz-combobox__search';
      list.setAttribute('aria-multiselectable', 'true');
      control.append(chips, input);
      box.classList.add('xz-combobox--multiple');
      box.append(control, list, said);
      control.addEventListener('click', (e) => e.target === control && input.focus());
      chips.addEventListener('click', (e) => {
        const b = e.target.closest('[data-value]');
        const o = b && options.find((x) => x.value === b.dataset.value);
        if (o) choose(o);
        input.focus();
      });
    } else box.append(input, list);
    const drawChips = () => {
      if (!multi) return;
      const on = options.filter(picked);
      chips.innerHTML = on.map((o) => `<li><span class="xz-chip">${people ? face(o, 'xs') : ''}${esc(o.label)}<button type="button" class="xz-chip__remove" data-value="${esc(o.value)}" aria-label="Remove ${esc(o.label)}">${icon('x', { size: 'xs' })}</button></span></li>`).join('');
      input.placeholder = on.length ? '' : placeholder;
    };
    drawChips();

    let active = -1;
    let shown = [];
    const render = (query) => {
      const q = query.trim().toLowerCase();
      shown = q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options;
      list.innerHTML = '';
      if (!shown.length) {
        const empty = Object.assign(document.createElement('li'), { className: 'xz-combobox__empty', textContent: box.getAttribute('data-empty') || 'No matches. Try a different search.' });
        empty.setAttribute('role', 'presentation');
        list.append(empty);
      }
      shown.forEach((o, i) => {
        const li = Object.assign(document.createElement('li'), { className: 'xz-combobox__option', textContent: o.label, id: `${list.id}-${i}` });
        if (people) li.innerHTML = `<span class="xz-combobox__person">${face(o, 'sm')}<span><span>${esc(o.label)}</span>${o.meta ? `<small>${esc(o.meta)}</small>` : ''}</span></span>`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(picked(o)));
        li.addEventListener('mousedown', (e) => {
          e.preventDefault();
          choose(o);
        });
        list.append(li);
      });
      setActive(shown.length ? Math.max(0, multi ? Math.min(active, shown.length - 1) : shown.findIndex(picked)) : -1);
    };
    const setActive = (i) => {
      active = i;
      $$('.xz-combobox__option', list).forEach((li, n) => li.classList.toggle('is-active', n === i));
      if (i >= 0) {
        input.setAttribute('aria-activedescendant', `${list.id}-${i}`);
        list.children[i]?.scrollIntoView({ block: 'nearest' });
      } else input.removeAttribute('aria-activedescendant');
    };
    const open = (query = '') => {
      render(query);
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    };
    const choose = (o) => {
      if (multi) {
        o.opt.selected = !o.opt.selected;
        said.textContent = `${o.label} ${o.opt.selected ? 'added' : 'removed'}`;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        drawChips();
        if (!list.hidden) {
          const i = active;
          input.value = '';
          render('');
          setActive(Math.min(i, shown.length - 1));
        }
        return;
      }
      select.value = o.value;
      input.value = o.label;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      close();
    };
    input.addEventListener('focus', () => !multi && input.select());
    input.addEventListener('click', () => (list.hidden ? open() : close()));
    input.addEventListener('input', () => open(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (list.hidden) return open();
        if (shown.length) setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length);
      } else if (e.key === 'Enter' && !list.hidden) {
        e.preventDefault();
        if (shown[active]) choose(shown[active]);
      } else if (e.key === 'Escape' && !list.hidden) {
        e.preventDefault();
        close();
      } else if (multi && e.key === 'Backspace' && !input.value) {
        const last = options.filter(picked).pop();
        if (last) choose(last);
      }
    });
    input.addEventListener('blur', () => {
      close();
      if (multi) return void (input.value = '');
      // Typed text that is not an option falls back to the current selection.
      const current = options.find((o) => o.value === select.value);
      if (!input.value.trim()) {
        select.value = '';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      } else input.value = current ? current.label : '';
    });
  }
}

// ---------- form validation ----------
const messages = {
  valueMissing: (f) => `Enter ${fieldName(f)}`,
  typeMismatch: (f) => (f.type === 'email' ? 'Enter an email address like name@example.com' : f.type === 'url' ? 'Enter a full web address starting with https://' : 'Check the format'),
  tooShort: (f) => `Use at least ${f.minLength} characters`,
  tooLong: (f) => `Use ${f.maxLength} characters or fewer`,
  patternMismatch: (f) => f.title || 'Check the format',
  rangeUnderflow: (f) => `Enter ${f.min} or more`,
  rangeOverflow: (f) => `Enter ${f.max} or less`,
  stepMismatch: () => 'Enter a valid number',
  badInput: () => 'Enter a valid value',
};
function fieldName(f) {
  const label = f.labels?.[0]?.textContent.replace(/[*]|\(optional\)/gi, '').trim();
  // "your email" for details about the person, "the course name" for everything else.
  const personal = ['email', 'password', 'tel'].includes(f.type) || (f.autocomplete && f.autocomplete !== 'off');
  return label ? `${personal ? 'your' : 'the'} ${label.toLowerCase()}` : 'a value';
}
function fieldMessage(f) {
  const v = f.validity;
  if (v.valid) return '';
  for (const key of Object.keys(messages)) {
    if (!v[key]) continue;
    const custom = f.getAttribute(`data-xz-msg-${key.toLowerCase()}`) || f.getAttribute('data-xz-msg');
    if (custom) return custom;
    if (key === 'valueMissing' && f.type === 'checkbox') return 'Tick this box to continue';
    if (key === 'valueMissing' && f.tagName === 'SELECT') return `Select ${fieldName(f).replace(/^(your|the) /, 'a ')}`;
    return messages[key](f);
  }
  return f.validationMessage;
}
function validateField(f) {
  const msg = fieldMessage(f);
  const field = f.closest('.xz-field') || f.closest('label')?.parentElement || f.parentElement;
  let err = field.querySelector('.xz-error');
  // A combobox shows its state on the visible input.
  const shown = f.hidden ? field.querySelector('[role="combobox"]') || f : f;
  if (msg) {
    if (!err) {
      err = document.createElement('p');
      err.className = 'xz-error';
      err.id = id('error');
      field.append(err);
    }
    err.id ||= id('error');
    err.textContent = msg;
    err.hidden = false;
    shown.setAttribute('aria-invalid', 'true');
    const described = (shown.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (!described.includes(err.id)) shown.setAttribute('aria-describedby', [...described, err.id].join(' '));
  } else {
    shown.removeAttribute('aria-invalid');
    if (err) err.hidden = true;
  }
  return !msg;
}
function validate(form) {
  const fields = Array.from(form.elements).filter((f) => f.willValidate);
  const invalid = fields.filter((f) => !validateField(f));
  if (invalid[0]) {
    const first = invalid[0];
    (first.hidden ? (first.closest('.xz-field') || form).querySelector('[role="combobox"]') : first)?.focus();
  }
  return invalid.length === 0;
}
function initForms(root) {
  for (const form of $$('form[data-xz-validate]', root)) {
    if (form.xzReady) continue;
    form.xzReady = true;
    form.noValidate = true;
    form.addEventListener('submit', (e) => {
      if (!validate(form)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    });
    // After the first error, re-check as the person types.
    form.addEventListener('input', (e) => {
      const f = e.target;
      if (f.willValidate && (f.getAttribute('aria-invalid') === 'true' || f.closest('.xz-field')?.querySelector('[aria-invalid="true"]'))) validateField(f);
    });
    form.addEventListener('change', (e) => {
      if (e.target.willValidate && e.target.closest('.xz-field')?.querySelector('[aria-invalid="true"]')) validateField(e.target);
    });
  }
}

// ---------- formatted values ----------
function initFormats(root) {
  for (const el of $$('[data-xz-format]', root)) {
    const kind = el.getAttribute('data-xz-format');
    const fn = { inr: format.inr, 'inr-compact': format.inrCompact, number: format.number, compact: format.compact, date: format.date, 'date-short': format.dateShort, 'date-time': format.dateTime, relative: format.relative, percent: format.percent }[kind];
    if (!fn) continue;
    // Keep the raw value, so running Xsenze.init again formats the same number, not the formatted text.
    if (!el.hasAttribute('data-value')) el.setAttribute('data-value', el.textContent.trim());
    const value = el.getAttribute('data-value');
    el.textContent = fn(kind.startsWith('date') || kind === 'relative' ? value : Number(value));
  }
}

// ---------- delegated events (attached once) ----------
function listen() {
  document.addEventListener('click', (e) => {
    const t = e.target;
    const opener = t.closest('[data-xz-open]');
    if (opener) {
      e.preventDefault();
      openDialog(opener.getAttribute('data-xz-open'));
    }
    const closer = t.closest('[data-xz-close]');
    if (closer) closeDialog(closer.closest('dialog'), closer.getAttribute('data-xz-close') || undefined);
    // Click on the backdrop closes, unless the dialog is marked data-xz-static.
    if (t.matches?.('dialog.xz-modal, dialog.xz-drawer, dialog.xz-sheet, dialog.xz-command-palette') && !t.hasAttribute('data-xz-static')) {
      const r = t.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close();
    }
    const dismiss = t.closest('[data-xz-dismiss]');
    if (dismiss) dismiss.closest('.xz-alert, .xz-banner, .xz-chip, .xz-toast')?.remove();
    if (t.closest('[data-xz-theme-toggle]')) theme.toggle();
    const pw = t.closest('[data-xz-password-toggle]');
    if (pw) {
      const input = pw.closest('.xz-input-group')?.querySelector('input');
      if (input) {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        pw.setAttribute('aria-pressed', String(show));
        pw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        pw.innerHTML = icon(show ? 'eye-off' : 'eye', { size: 'sm' });
      }
    }
    const toaster = t.closest('[data-xz-toast]');
    if (toaster) toast({ message: toaster.getAttribute('data-xz-toast'), title: toaster.getAttribute('data-xz-toast-title') || undefined, variant: toaster.getAttribute('data-xz-toast-variant') || undefined });
    const pressed = t.closest('button.xz-chip[aria-pressed], button.xz-btn[data-xz-toggle][aria-pressed], .xz-btn-group[data-xz-toggle] > .xz-btn');
    if (pressed && !pressed.disabled) {
      if (pressed.matches('.xz-chip, [data-xz-toggle]')) pressed.setAttribute('aria-pressed', String(pressed.getAttribute('aria-pressed') !== 'true'));
      else for (const b of pressed.parentElement.children) b.setAttribute('aria-pressed', String(b === pressed));
      fire(pressed, 'xz:press', { pressed: pressed.getAttribute('aria-pressed') === 'true' });
    }
    if (!t.closest('[data-xz-menu]')) closeMenus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTip();
  });
  // An open menu is pinned to the viewport, so close it when the page moves.
  addEventListener('resize', () => closeMenus());
  // A menu the browser anchors moves with its button, so scrolling leaves it open.
  document.addEventListener('scroll', (e) => !e.target.closest?.('.xz-menu__list') && closeMenus($$('[data-xz-menu].is-open').find((m) => $('.xz-menu__list[data-xz-anchored]', m))), true);
  const tipTarget = (e) => e.target.closest?.('[data-xz-tooltip]');
  document.addEventListener('mouseover', (e) => tipTarget(e) && tip?.xzFor !== tipTarget(e) && showTip(tipTarget(e)));
  document.addEventListener('mouseout', (e) => tipTarget(e) && !tipTarget(e).contains(e.relatedTarget) && hideTip());
  document.addEventListener('focusin', (e) => tipTarget(e) && e.target.matches(':focus-visible') && showTip(tipTarget(e)));
  document.addEventListener('focusout', (e) => tipTarget(e) && hideTip());
  document.addEventListener('scroll', hideTip, true);
}

// ---------- plugins ----------
// Optional parts, such as charts, add themselves with Xsenze.use({ name, init(root, helpers), api }).
// `api` becomes Xsenze[name]; `init` runs now and on every later Xsenze.init(root).
const plugins = [];
let started = false;
// init lets an optional part wire up the markup it builds (icons, copy buttons, sliders) with the kit's behaviours.
const helpers = { icon, format, place, placeAt, fire, esc, nextId, store, watch, perFrame, motionOn, onMotion, isRtl, dirKey, ready, sanitize, copy, toast, openDialog, closeDialog, init };
function use(plugin) {
  if (!plugin || plugins.includes(plugin)) return Xsenze;
  plugins.push(plugin);
  if (plugin.name && plugin.api) Xsenze[plugin.name] = plugin.api;
  if (started && typeof document !== 'undefined') plugin.init?.(document, helpers);
  return Xsenze;
}

let listening = false;
function init(root = document) {
  if (!listening) {
    listening = true;
    theme.restore();
    listen();
  }
  initIcons(root);
  initTabs(root);
  initMenus(root);
  initComboboxes(root);
  initTables(root, { icon, init });
  initForms(root);
  initFormats(root);
  initSparklines(root);
  initAdvancedForms(root, { icon });
  initComponents(root, { icon, validateField });
  initCommands(root, { icon, openDialog, closeDialog });
  initHovercards(root);
  initLayout(root, { icon });
  initBlocks(root, { icon });
  initWelcomes(root);
  for (const p of plugins) p.init?.(root, helpers);
  started = true;
  theme.sync();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
}

const Xsenze = {
  version: __VERSION__,
  init,
  icon,
  icons: Object.keys(icons),
  theme,
  modal: { open: openDialog, close: closeDialog },
  drawer: { open: openDialog, close: closeDialog },
  sheet: { open: openDialog, close: closeDialog },
  confirm,
  actions,
  consent,
  toast,
  validate,
  format,
  sanitize,
  motion,
  copy,
  welcome,
  command,
  use,
};

// Optional parts that loaded before the kit wait in window.XsenzePlugins.
if (typeof window !== 'undefined') {
  const waiting = window.XsenzePlugins;
  if (Array.isArray(waiting)) waiting.splice(0).forEach(use);
}

export default Xsenze;
