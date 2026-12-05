// Approval chain: <ol class="xz-chain" data-xz-chain>, the people who must agree, in order.
// Each step (li) has data-state: approved, current (waiting on them now), waiting (later), returned (sent back)
// or skipped; inside, an avatar, .xz-chain__who (name and role), .xz-chain__when and an optional .xz-chain__note.
// The CSS draws the line and states from that alone. With the script, a form (.xz-chain__act) for the current
// person lets them approve or send back: buttons with data-xz-chain-do="approve" or "return", and a
// textarea for the note, which a return needs. The step changes state, the next one becomes current, and
// .xz-chain__status (anywhere near the list, or named by data-xz-chain-status="#id") says where things stand.
// Event `xz:approval` with { action, step, note, by }, cancellable, so your server can refuse.
// API: el.xzChain.approve(note), .back(note), .status().
import { $, $$, ready, fire, esc } from '../shared.js';

const LABEL = { approved: 'Approved', current: 'Needs to decide', waiting: 'Waiting', returned: 'Sent back', skipped: 'Skipped' };

export function initChains(root) {
  for (const list of $$('[data-xz-chain]', root)) {
    if (ready(list, 'Chain')) continue;
    list.classList.add('xz-chain');
    const steps = () => $$(':scope > li', list);
    const who = (li) => ($('.xz-chain__name', li) || $('.xz-chain__who', li))?.textContent.trim().replace(/\s+/g, ' ') || 'Someone';
    const statusSel = list.getAttribute('data-xz-chain-status');
    const statusEl = statusSel ? document.querySelector(statusSel) : $('.xz-chain__status', list.closest('section, .xz-card, form, aside') || list.parentElement);
    const act = $('.xz-chain__act', list);
    const live = document.createElement('p');
    live.className = 'xz-sr-only';
    live.setAttribute('aria-live', 'polite');
    list.after(live);

    // The state in words for screen readers and in the badge.
    const badge = (li) => {
      const s = li.getAttribute('data-state') || 'waiting';
      let b = $('.xz-chain__state', li);
      if (!b) {
        b = document.createElement('span');
        b.className = 'xz-chain__state';
        const when = $('.xz-chain__when', li);
        if (when) when.before(b);
        else ($('.xz-chain__head', li) || $('.xz-chain__who', li) || li).append(b);
      }
      b.textContent = LABEL[s] || s;
      if (s === 'current') li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    };

    const status = () => {
      const all = steps();
      const back = all.find((li) => li.getAttribute('data-state') === 'returned');
      const cur = all.find((li) => li.getAttribute('data-state') === 'current');
      const done = all.filter((li) => ['approved', 'skipped'].includes(li.getAttribute('data-state'))).length;
      let text, tone;
      if (back) (text = `Sent back by ${who(back)}`), (tone = 'danger');
      else if (cur) (text = `Waiting for ${who(cur)} · ${done} of ${all.length} done`), (tone = 'warning');
      else if (done === all.length) (text = 'Approved by everyone'), (tone = 'success');
      else (text = `${done} of ${all.length} done`), (tone = 'info');
      if (statusEl) {
        statusEl.textContent = text;
        statusEl.setAttribute('data-tone', tone);
      }
      list.setAttribute('data-tone', tone);
      return { text, tone, done, total: all.length };
    };

    const placeAct = () => {
      if (!act) return;
      const cur = steps().find((li) => li.getAttribute('data-state') === 'current');
      if (cur) {
        ($('.xz-chain__body', cur) || cur).append(act);
        act.hidden = false;
      } else act.hidden = true;
    };

    const stamp = (li, note) => {
      const when = $('.xz-chain__when', li);
      if (when) when.textContent = 'Just now';
      if (note) {
        let n = $('.xz-chain__note', li);
        if (!n) {
          n = document.createElement('blockquote');
          n.className = 'xz-chain__note';
          ($('.xz-chain__body', li) || li).append(n);
        }
        n.innerHTML = `<p>${esc(note)}</p>`;
      }
    };

    const decide = (action, note = '') => {
      const all = steps();
      const i = all.findIndex((li) => li.getAttribute('data-state') === 'current');
      if (i < 0) return false;
      const li = all[i];
      if (!fire(list, 'xz:approval', { action, step: i, note, by: who(li) }, true)) return false;
      li.setAttribute('data-state', action === 'approve' ? 'approved' : 'returned');
      stamp(li, note);
      if (action === 'approve') {
        const next = all.slice(i + 1).find((x) => (x.getAttribute('data-state') || 'waiting') === 'waiting');
        if (next) next.setAttribute('data-state', 'current');
      }
      all.forEach(badge);
      placeAct();
      const s = status();
      live.textContent = `${who(li)}: ${action === 'approve' ? 'approved' : 'sent back'}. ${s.text}.`;
      return true;
    };

    if (act) {
      act.addEventListener('click', (e) => {
        const b = e.target.closest('[data-xz-chain-do]');
        if (!b) return;
        e.preventDefault();
        const action = b.getAttribute('data-xz-chain-do');
        const note = $('textarea', act);
        if (action === 'return' && note && !note.value.trim()) {
          note.setAttribute('aria-invalid', 'true');
          note.focus();
          live.textContent = 'Say why you are sending it back.';
          return;
        }
        note?.removeAttribute('aria-invalid');
        if (decide(action === 'return' ? 'return' : 'approve', note ? note.value.trim() : '') && note) note.value = '';
      });
      act.addEventListener('submit', (e) => e.preventDefault());
    }

    steps().forEach(badge);
    placeAct();
    status();
    list.xzChain = { approve: (n) => decide('approve', n), back: (n) => decide('return', n), status };
  }
}
