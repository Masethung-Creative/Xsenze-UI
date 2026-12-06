// Rule builder: <div class="xz-rules" data-xz-rules>, automations written as When, If and Then.
// Each rule is an article.xz-rule with data-id, a switch (input[data-xz-rule-on]) and three fieldsets:
// .xz-rule__when holds the trigger (a select); .xz-rule__if holds a join (select[data-xz-rule-join] with "all" or
// "any") and an ol.xz-rule__rows of conditions, each li with a field, an operator and a value; .xz-rule__then holds
// an ol.xz-rule__rows of actions, each li with an action and an optional value. Without the script it is a plain form.
// With it: buttons with data-xz-rule-add add a row (from a <template> in the fieldset, or a copy of the first row
// emptied), data-xz-rule-remove takes one away, .xz-rule__summary says the whole rule in one sentence, and a rule
// switched off is dimmed and says so. A rule with only an If is a filter (an audience, a saved search), and its
// sentence reads "Customers where …", from data-subject on the rule. A field option may carry data-type (number, date or text, the value box's
// type) or data-values="A|B|C" (the value becomes a choice); an operator option with data-types="number date" is
// offered only for those fields. A <template class="xz-rules__tpl"> and a [data-xz-rules-add] button add a rule.
// Event `xz:rule` with { id, change, rule } after each change. API: el.xzRules.read(), .summary(id).
import { $, $$, ready, fire } from '../shared.js';

const text = (el) => {
  if (!el) return '';
  if (el.tagName === 'SELECT') return el.selectedOptions[0]?.textContent.trim() || '';
  if (el.type === 'number' && el.value !== '' && Number.isFinite(+el.value)) return (+el.value).toLocaleString('en-IN');
  return el.value.trim();
};
const ctl = (li) => $$('select, input:not([type="hidden"]), textarea', li).filter((c) => !c.closest('.xz-rule__tools'));

export function initRules(root) {
  for (const box of $$('[data-xz-rules]', root)) {
    if (ready(box, 'Rules')) continue;
    box.classList.add('xz-rules');
    const live = Object.assign(document.createElement('p'), { className: 'xz-sr-only' });
    live.setAttribute('aria-live', 'polite');
    box.append(live);
    const say = (t) => {
      live.textContent = '';
      requestAnimationFrame(() => (live.textContent = t));
    };
    const rules = () => $$('.xz-rule', box);
    let made = 0;

    // ---- one rule ----
    const rows = (rule, part) => $$(`.xz-rule__${part} .xz-rule__rows > li`, rule);

    // The value box follows the field chosen: a number, a date, text or a choice of values.
    const fit = (li) => {
      const [field, op] = ctl(li);
      if (!field || field.tagName !== 'SELECT' || !li.closest('.xz-rule__if')) return;
      const opt = field.selectedOptions[0];
      const type = opt?.dataset.type || (opt?.dataset.values ? 'choice' : 'text');
      if (op?.tagName === 'SELECT') {
        for (const o of op.options) {
          const fits = !o.dataset.types || o.dataset.types.split(/\s+/).includes(type);
          o.hidden = o.disabled = !fits;
        }
        if (op.selectedOptions[0]?.disabled) op.value = [...op.options].find((o) => !o.disabled)?.value ?? '';
      }
      let value = $('.xz-rule__value', li) || ctl(li)[2];
      if (!value) return;
      const values = opt?.dataset.values?.split('|').map((v) => v.trim()).filter(Boolean);
      const wantSelect = Boolean(values?.length);
      if (wantSelect !== (value.tagName === 'SELECT')) {
        const next = document.createElement(wantSelect ? 'select' : 'input');
        for (const a of ['name', 'id', 'aria-label', 'aria-labelledby', 'required']) if (value.hasAttribute(a)) next.setAttribute(a, value.getAttribute(a));
        next.className = `${wantSelect ? 'xz-select' : 'xz-input'} xz-rule__value`;
        value.replaceWith(next);
        value = next;
      }
      if (wantSelect) {
        const was = value.value;
        if ([...value.options].map((o) => o.value).join('|') !== values.join('|')) value.innerHTML = values.map((v) => `<option>${v.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}</option>`).join('');
        if (values.includes(was)) value.value = was;
      } else {
        value.type = type === 'number' || type === 'date' ? type : 'text';
        if (type === 'number') value.inputMode = 'decimal';
      }
      value.classList.add('xz-rule__value');
    };

    // Labels for each row's boxes, numbered, so a screen reader knows which condition it is in.
    const label = (rule) => {
      for (const part of ['if', 'then']) {
        const all = rows(rule, part);
        all.forEach((li, i) => {
          const kind = part === 'if' ? 'Condition' : 'Action';
          const names = part === 'if' ? ['field', 'test', 'value'] : ['action', 'detail'];
          ctl(li).forEach((c, k) => {
            if (!c.dataset.xzOwnLabel) c.dataset.xzOwnLabel = c.hasAttribute('aria-label') || c.labels?.length ? '1' : '0';
            if (c.dataset.xzOwnLabel === '0') c.setAttribute('aria-label', `${kind} ${i + 1}, ${names[k] || 'value'}`);
          });
          const rm = $('[data-xz-rule-remove]', li);
          if (rm) {
            rm.setAttribute('aria-label', `Remove ${kind.toLowerCase()} ${i + 1}`);
            rm.disabled = part === 'then' && all.length < 2;
          }
          // "and" or "or" before every condition after the first
          let join = $(':scope > .xz-rule__and', li);
          if (part === 'if' && i > 0) {
            if (!join) {
              join = Object.assign(document.createElement('span'), { className: 'xz-rule__and' });
              join.setAttribute('aria-hidden', 'true');
              li.prepend(join);
            }
            join.textContent = joinOf(rule) === 'any' ? 'or' : 'and';
          } else join?.remove();
        });
      }
    };
    const joinOf = (rule) => $('[data-xz-rule-join]', rule)?.value || 'all';
    const isOn = (rule) => $('[data-xz-rule-on]', rule)?.checked !== false;

    const read = (rule) => ({
      id: rule.dataset.id,
      on: isOn(rule),
      trigger: $('.xz-rule__when select, .xz-rule__when input', rule)?.value || '',
      join: joinOf(rule),
      conditions: rows(rule, 'if').map((li) => {
        const [field, op, value] = ctl(li);
        return { field: field?.value || '', op: op?.value || '', value: value?.value ?? '' };
      }),
      actions: rows(rule, 'then').map((li) => {
        const [action, value] = ctl(li);
        return { action: action?.value || '', value: value?.value ?? '' };
      }),
    });

    // The rule in one sentence, from the words people see in the boxes.
    const sentence = (rule) => {
      const when = text($('.xz-rule__when select, .xz-rule__when input', rule));
      const ifs = rows(rule, 'if')
        .map((li) => ctl(li).map(text).filter(Boolean).join(' '))
        .filter(Boolean);
      const thens = rows(rule, 'then')
        .map((li) => ctl(li).map(text).filter(Boolean).join(' '))
        .filter(Boolean);
      const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
      const list = (a, w) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${w} ${a[a.length - 1]}`);
      // a rule with no When and no Then is a filter, such as an audience: "Customers where …"
      if (!$('.xz-rule__when', rule) && !$('.xz-rule__then', rule)) {
        const who = rule.dataset.subject || 'Everyone';
        return ifs.length ? `${who} where ${list(ifs.map(lower), joinOf(rule) === 'any' ? 'or' : 'and')}.` : `${who}.`;
      }
      let s = when ? `When ${lower(when)}` : 'When something happens';
      if (ifs.length) s += `, if ${list(ifs.map(lower), joinOf(rule) === 'any' ? 'or' : 'and')}`;
      s += thens.length ? `, then ${list(thens.map(lower), 'and')}.` : ', nothing happens yet.';
      return s;
    };

    const paint = (rule) => {
      label(rule);
      const on = isOn(rule);
      rule.classList.toggle('is-off', !on);
      const sum = $('.xz-rule__summary', rule);
      if (sum) sum.textContent = (on ? '' : 'Off. ') + sentence(rule);
      const state = $('.xz-rule__state', rule);
      if (state) state.textContent = on ? 'On' : 'Off';
    };
    const changed = (rule, change) => {
      paint(rule);
      fire(box, 'xz:rule', { id: rule.dataset.id, change, rule: read(rule) });
    };

    const blank = (li) => {
      for (const c of ctl(li)) {
        if (c.tagName === 'SELECT') c.selectedIndex = 0;
        else c.value = '';
        c.removeAttribute('id');
        c.removeAttribute('aria-invalid');
      }
      for (const l of $$('label[for]', li)) l.remove();
      $(':scope > .xz-rule__and', li)?.remove();
      return li;
    };
    const addRow = (rule, part) => {
      const set = $(`.xz-rule__${part}`, rule);
      const list = $('.xz-rule__rows', set);
      if (!list) return;
      const tpl = $(':scope > template', set);
      const first = $(':scope > li', list);
      const li = tpl ? tpl.content.firstElementChild?.cloneNode(true) : first ? blank(first.cloneNode(true)) : null;
      if (!li) return;
      list.append(li);
      fit(li);
      changed(rule, part === 'if' ? 'add-condition' : 'add-action');
      ctl(li)[0]?.focus();
      say(`${part === 'if' ? 'Condition' : 'Action'} ${rows(rule, part).length} added.`);
    };
    const removeRow = (rule, li) => {
      const part = li.closest('.xz-rule__if') ? 'if' : 'then';
      const all = rows(rule, part);
      if (part === 'then' && all.length < 2) return;
      const i = all.indexOf(li);
      const next = all[i + 1] || all[i - 1];
      li.remove();
      changed(rule, part === 'if' ? 'remove-condition' : 'remove-action');
      (next ? ctl(next)[0] : $(`.xz-rule__${part} [data-xz-rule-add]`, rule))?.focus();
      say(`${part === 'if' ? 'Condition' : 'Action'} removed. ${rows(rule, part).length} left.`);
    };

    const setup = (rule) => {
      rule.dataset.id ||= `rule-${++made}`;
      for (const li of rows(rule, 'if')) fit(li);
      paint(rule);
    };

    box.addEventListener('click', (e) => {
      const rule = e.target.closest('.xz-rule');
      const add = e.target.closest('[data-xz-rule-add]');
      const rm = e.target.closest('[data-xz-rule-remove]');
      if (rule && add) {
        e.preventDefault();
        addRow(rule, add.closest('.xz-rule__then') || add.getAttribute('data-xz-rule-add') === 'then' ? 'then' : 'if');
      } else if (rule && rm) {
        e.preventDefault();
        removeRow(rule, rm.closest('li'));
      } else if (e.target.closest('[data-xz-rules-add]')) {
        const tpl = $('template.xz-rules__tpl', box);
        const rule = tpl?.content.firstElementChild?.cloneNode(true);
        if (!rule) return;
        rule.removeAttribute('data-id');
        const last = rules().pop();
        if (last) last.after(rule);
        else (box.querySelector('.xz-rules__list') || box).append(rule);
        setup(rule);
        fire(box, 'xz:rule', { id: rule.dataset.id, change: 'add-rule', rule: read(rule) });
        ($('.xz-rule__title input', rule) || ctl($('.xz-rule__when', rule) || rule)[0])?.focus();
        say('Rule added.');
      }
    });
    const onChange = (e) => {
      const rule = e.target.closest('.xz-rule');
      if (!rule) return;
      const li = e.target.closest('.xz-rule__rows > li');
      if (li && e.target === ctl(li)[0]) fit(li);
      if (e.target.matches('[data-xz-rule-on]')) {
        changed(rule, 'switch');
        say(`${rule.getAttribute('aria-label') || $('.xz-rule__title', rule)?.textContent.trim() || 'Rule'} is ${isOn(rule) ? 'on' : 'off'}.`);
        return;
      }
      changed(rule, e.target.matches('[data-xz-rule-join]') ? 'join' : 'edit');
    };
    box.addEventListener('change', onChange);
    // typing in a value box updates the sentence as it goes, without an event for every key
    box.addEventListener('input', (e) => {
      const rule = e.target.closest('.xz-rule');
      if (rule && e.target.matches('input:not([type="checkbox"]), textarea')) paint(rule);
    });

    rules().forEach(setup);
    box.xzRules = {
      read: () => rules().map(read),
      summary: (id) => {
        const r = rules().find((x) => x.dataset.id === id) || rules()[0];
        return r ? sentence(r) : '';
      },
    };
  }
}
