// AI pieces (styles in src/css/apps/80-ai.css). All of them read well without the script.
//   <details class="xz-reasoning"> what the assistant thought, folded under "Thought for 6 seconds"
//   <ol class="xz-tool-steps"> <li class="xz-tool-step" data-state="done"> what it did, each step with its state
//   <a class="xz-cite" href="#source-id">1</a> a citation: it lights up its source while pointed at or focused
//   <form class="xz-approval" data-xz-approval method="post"> it asks before acting. Approve and Deny are submit
//     buttons, so without the script the choice posts. With it, `xz:approval` fires first ({ approved, remember,
//     data }); call preventDefault() to handle it on the page, and the card shows the result. el.xzApproval.set().
// In a chat, a streamed reply also takes reason(text) and step({ id, title, state, meta, detail }); see chat.js.
import { $$, ready, fire, esc } from '../shared.js';

const WORDS = { pending: 'Not started', running: 'Running', done: 'Done', failed: 'Failed', waiting: 'Waiting for you' };

/** Add a step to a list of tool steps, or change one by its id. state: pending, running, done, failed or waiting. */
export function toolStep(list, o, H = {}) {
  let li = o.id != null ? [...list.children].find((x) => x.dataset.step === String(o.id)) : null;
  if (!li) {
    li = document.createElement('li');
    li.className = 'xz-tool-step';
    if (o.id != null) li.dataset.step = o.id;
    li.innerHTML = '<div><span class="xz-tool-step__title"></span> <span class="xz-tool-step__meta"></span></div>';
    list.append(li);
  }
  const state = o.state || li.dataset.state || 'running';
  li.dataset.state = state;
  if (o.meta != null) li.dataset.meta = o.meta;
  let head = li.querySelector('summary') || li.firstElementChild;
  if (o.detail != null && head.tagName !== 'SUMMARY') {
    const box = document.createElement('details');
    const sum = document.createElement('summary');
    sum.append(...head.childNodes);
    box.append(sum);
    head.replaceWith(box);
    head = sum;
  }
  if (o.title != null) li.querySelector('.xz-tool-step__title').textContent = o.title;
  li.querySelector('.xz-tool-step__meta').textContent = [WORDS[state] || state, li.dataset.meta].filter(Boolean).join(' · ');
  if (o.detail != null) {
    let d = li.querySelector('.xz-tool-step__detail');
    if (!d) head.parentNode.append((d = Object.assign(document.createElement('div'), { className: 'xz-tool-step__detail' })));
    d.innerHTML = o.trusted ? o.detail : H.sanitize ? H.sanitize(o.detail) : esc(o.detail);
  }
  return li;
}

/** Reasoning that arrives bit by bit: "Thinking…" while it comes, then "Thought for 4 seconds". */
export function reasoning(before) {
  const box = document.createElement('details');
  box.className = 'xz-reasoning';
  box.innerHTML = '<summary><span class="xz-reasoning__label xz-shimmer">Thinking…</span></summary><div class="xz-reasoning__body"><p style="white-space: pre-wrap"></p></div>';
  before.before(box);
  const label = box.querySelector('.xz-reasoning__label');
  const text = box.querySelector('p');
  const start = Date.now();
  let open = true;
  return {
    el: box,
    add(chunk) {
      text.textContent += chunk;
    },
    end() {
      if (!open) return;
      open = false;
      const s = Math.max(1, Math.round((Date.now() - start) / 1000));
      label.classList.remove('xz-shimmer');
      label.textContent = `Thought for ${s} second${s === 1 ? '' : 's'}`;
    },
  };
}

let cites = false;
export function initAi(root, H = {}) {
  for (const form of $$('form[data-xz-approval]', root)) if (!ready(form, 'Approval')) approval(form);
  if (cites || typeof document === 'undefined') return;
  cites = true;
  // A citation and its source light up together.
  const mark = (e, on) => {
    const cite = e.target.closest?.('.xz-cite');
    const id = cite && decodeURIComponent((cite.getAttribute('href') || '').slice(1));
    const src = id && document.getElementById(id);
    if (!src) return;
    cite.classList.toggle('is-cited', on);
    (src.matches('a') ? src : src.querySelector('a') || src).classList.toggle('is-cited', on);
  };
  for (const [type, on] of [['pointerover', true], ['pointerout', false], ['focusin', true], ['focusout', false]]) document.addEventListener(type, (e) => mark(e, on));
}

function approval(form) {
  let result = form.querySelector('.xz-approval__result');
  if (!result) form.append((result = Object.assign(document.createElement('p'), { className: 'xz-approval__result' })));
  result.setAttribute('role', 'status');
  const set = (state, text) => {
    if (!state) {
      form.removeAttribute('data-state');
      result.textContent = '';
      return;
    }
    form.dataset.state = state;
    result.textContent = text || (state === 'approved' ? form.dataset.xzApprovedText || 'Approved' : form.dataset.xzDeniedText || 'Not done');
    result.tabIndex = -1;
    if (form.contains(document.activeElement) || document.activeElement === document.body) result.focus({ preventScroll: true });
  };
  form.xzApproval = { set };
  form.addEventListener('submit', (e) => {
    const btn = e.submitter;
    const approved = !(btn && (btn.hasAttribute('data-xz-deny') || btn.value === 'deny'));
    let data = null;
    try {
      data = new FormData(form, btn || undefined);
    } catch {
      data = new FormData(form);
    }
    const remember = form.querySelector('.xz-approval__remember input, input[name="remember"]');
    // The page took it: show the choice here instead of posting.
    if (!fire(form, 'xz:approval', { approved, remember: Boolean(remember?.checked), data }, true)) {
      e.preventDefault();
      set(approved ? 'approved' : 'denied');
    }
  });
}
