// Task panel: <article class="xz-task" data-xz-task>, in a drawer, a dialog or a page of its own.
// The fields are ordinary form fields with names, so it works as a form without the script. With it:
//   - sub-tasks (.xz-task__subtasks checkboxes) count themselves into .xz-task__count and the bar .xz-task__progress;
//   - a new sub-task typed in .xz-task__add is added to the list with Enter;
//   - each change to a named field is written at the top of the history (.xz-task__history), "Meera changed Status
//     to In review · just now", and fires `xz:task` with { field, label, value, text };
//   - a comment sent from .xz-task__comment is added to .xz-task__comments, unless `xz:comment` is cancelled;
//   - the status select's chosen option can carry data-tone (success, warning, danger, info) for its colour.
// data-xz-task-me names the person using the page ("You" if not set). API: el.xzTask.log(text), .addSubtask(text).
import { $, $$, ready, fire, esc } from '../shared.js';
import { date } from '../format.js';

const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

export function initTasks(root) {
  for (const task of $$('[data-xz-task]', root)) {
    if (ready(task, 'Task')) continue;
    task.classList.add('xz-task');
    const me = task.getAttribute('data-xz-task-me') || 'You';
    const list = $('.xz-task__subtasks', task);
    const countEl = $('.xz-task__count', task);
    const bar = $('.xz-task__progress', task);
    const history = $('.xz-task__history', task);
    if (bar) {
      bar.setAttribute('role', 'progressbar');
      bar.setAttribute('aria-valuemin', '0');
      bar.setAttribute('aria-valuemax', '100');
      if (!bar.hasAttribute('aria-label')) bar.setAttribute('aria-label', 'Sub-tasks done');
    }

    const tally = () => {
      if (!list) return;
      const boxes = $$('input[type="checkbox"]', list);
      const done = boxes.filter((b) => b.checked).length;
      const pct = boxes.length ? Math.round((done / boxes.length) * 100) : 0;
      if (countEl) countEl.textContent = `${done} of ${boxes.length} done`;
      if (bar) {
        bar.style.setProperty('--xz-progress', `${pct}%`);
        bar.setAttribute('aria-valuenow', String(pct));
        bar.classList.toggle('xz-progress--success', boxes.length > 0 && done === boxes.length);
      }
      for (const b of boxes) b.closest('li')?.classList.toggle('is-done', b.checked);
    };

    const log = (html) => {
      if (!history) return;
      const li = document.createElement('li');
      li.innerHTML = `<span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">${esc(initials(me))}</span><span>${html} <time datetime="${new Date().toISOString()}">just now</time></span>`;
      history.prepend(li);
    };

    const tone = () => {
      const sel = $('.xz-task__status select', task);
      const t = sel?.selectedOptions[0]?.getAttribute('data-tone') || '';
      if (sel) sel.closest('.xz-task__status').setAttribute('data-tone', t);
    };
    tone();

    const labelOf = (field) =>
      field.closest('.xz-task__prop, .xz-field')?.querySelector('dt, .xz-label')?.textContent.trim() ||
      field.getAttribute('aria-label') ||
      document.querySelector(`label[for="${CSS.escape(field.id || '')}"]`)?.textContent.trim() ||
      field.name;
    const textOf = (field) => {
      if (field.tagName === 'SELECT') return [...field.selectedOptions].map((o) => o.textContent.trim()).join(', ') || 'nothing';
      if (field.type === 'date' && field.value) return date(field.value);
      return field.value.trim() || 'nothing';
    };

    task.addEventListener('change', (e) => {
      const f = e.target;
      if (list?.contains(f) && f.type === 'checkbox') {
        tally();
        const name = f.closest('label')?.textContent.trim() || 'a sub-task';
        log(`${f.checked ? 'finished' : 'opened again'} <b>${esc(name)}</b>`);
        fire(task, 'xz:task', { field: 'subtask', label: name, value: f.checked, text: name });
        return;
      }
      if (!f.name || f.closest('.xz-task__comment, .xz-task__add')) return;
      if (f.closest('.xz-task__status')) tone();
      const label = labelOf(f);
      const text = textOf(f);
      log(f.classList.contains('xz-task__title') ? `renamed the task to <b>${esc(text)}</b>` : `changed <b>${esc(label)}</b> to <b>${esc(text)}</b>`);
      fire(task, 'xz:task', { field: f.name, label, value: f.multiple ? [...f.selectedOptions].map((o) => o.value) : f.value, text });
    });

    const addSubtask = (text) => {
      if (!list || !text.trim()) return null;
      const li = document.createElement('li');
      const name = list.getAttribute('data-name') || 'subtasks[]';
      li.innerHTML = `<label class="xz-check"><input type="checkbox" name="${esc(name)}" value="${esc(text.trim())}"><span>${esc(text.trim())}</span></label>`;
      list.append(li);
      tally();
      log(`added the sub-task <b>${esc(text.trim())}</b>`);
      fire(task, 'xz:task', { field: 'subtask', label: text.trim(), value: 'added', text: text.trim() });
      return li;
    };
    const add = $('.xz-task__add', task);
    const addInput = add && $('input', add);
    const onAdd = (e) => {
      e.preventDefault();
      if (addSubtask(addInput.value)) addInput.value = '';
    };
    if (add?.tagName === 'FORM') add.addEventListener('submit', onAdd);
    else addInput?.addEventListener('keydown', (e) => e.key === 'Enter' && !e.isComposing && onAdd(e));

    const comment = $('.xz-task__comment', task);
    const thread = $('.xz-task__comments', task);
    comment?.addEventListener('submit', (e) => {
      const box = $('textarea, input[type="text"]', comment);
      const text = box?.value.trim();
      if (!text) return e.preventDefault();
      if (comment.getAttribute('action')) return;
      e.preventDefault();
      if (!fire(task, 'xz:comment', { text }, true) || !thread) return;
      const li = document.createElement('li');
      li.className = 'xz-task__note';
      li.innerHTML = `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(initials(me))}</span><div><p class="xz-task__note-head"><b>${esc(me)}</b> <time datetime="${new Date().toISOString()}">just now</time></p><p>${esc(text).replace(/\n/g, '<br>')}</p></div>`;
      thread.append(li);
      box.value = '';
      box.dispatchEvent(new Event('input', { bubbles: true }));
      log('left a comment');
    });

    tally();
    task.xzTask = { log: (text) => log(esc(text)), addSubtask };
  }
}
