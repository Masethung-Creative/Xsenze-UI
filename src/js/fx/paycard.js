// Payment card: a bank card that leans towards the pointer with a glare that follows it, and turns over on a click, Enter
// or Space when it has a back. The number shows in groups of four (4-6-5 for a 15-digit card). Buttons inside the box:
// data-xz-paycard-action="hide" hides all but the last four digits, "copy" copies the number, "turn" turns it over.
// data-xz-paycard-for="form-id" fills the card from that form's cc-number, cc-name, cc-exp and cc-csc fields as someone
// types (spacing the number and the date in the fields too), and turns it over while the security code has focus.
// data-xz-paycard-tilt sets how far it leans in degrees (14). Event: xz:turn { turned }. The lean follows a mouse or pen;
// with less motion the card stays flat and turns over at once.
import { $, $$, ready, nextId, clamp, finePointer } from '../shared.js';

const layout = (d) => (/^3[47]/.test(d) ? [4, 6, 5] : d.length > 16 ? [4, 4, 4, 4, 3] : [4, 4, 4, 4]);
const split = (d, sizes) => sizes.map((s, g) => d.slice(sizes.slice(0, g).reduce((a, b) => a + b, 0)).slice(0, s)).filter(Boolean);

// Put new text in a field and keep the caret after the same number of digits.
const refill = (el, text, before) => {
  el.value = text;
  let p = 0;
  for (let n = 0; p < text.length && n < before; p++) if (/\d/.test(text[p])) n++;
  if (document.activeElement === el) el.setSelectionRange(p, p);
};

export function initPayCards(root, H) {
  for (const box of $$('[data-xz-paycard]', root)) {
    if (ready(box, 'Paycard')) continue;
    const card = box.querySelector('.xz-paycard__card');
    if (!card) continue;
    box.classList.add('xz-paycard');
    const front = $('.xz-paycard__face--front', card);
    const back = $('.xz-paycard__face--back', card);
    const field = (k) => $(`[data-xz-paycard-field="${k}"]`, card);
    const num = field('number');
    const tilt = box.hasAttribute('data-xz-paycard-tilt') ? parseFloat(box.getAttribute('data-xz-paycard-tilt')) || 0 : 14;
    const set = (k, v) => card.style.setProperty(k, v);
    const say = Object.assign(document.createElement('span'), { className: 'xz-sr-only' });
    say.setAttribute('role', 'status');
    box.append(say);
    const tell = (text) => {
      say.textContent = '';
      setTimeout(() => (say.textContent = text), 50);
    };
    if (back) {
      if (!card.hasAttribute('tabindex')) card.tabIndex = 0;
      if (!card.getAttribute('role')) card.setAttribute('role', 'group');
      if (!card.hasAttribute('aria-label') && !card.hasAttribute('aria-labelledby')) card.setAttribute('aria-label', 'Payment card');
      const hint = Object.assign(document.createElement('span'), { className: 'xz-sr-only', id: nextId('paycard'), textContent: 'Enter turns it over.' });
      box.append(hint);
      card.setAttribute('aria-describedby', [card.getAttribute('aria-describedby'), hint.id].filter(Boolean).join(' '));
      back.setAttribute('aria-hidden', 'true');
    }

    let digits = '';
    let hidden = box.hasAttribute('data-xz-paycard-hidden');
    let drawn = false;
    const read = Object.assign(document.createElement('span'), { className: 'xz-sr-only' });
    const draw = () => {
      if (!num) return;
      const sizes = layout(digits);
      const total = sizes.reduce((a, b) => a + b, 0);
      digits = digits.slice(0, total);
      if (num.dataset.layout !== sizes.join()) {
        num.dataset.layout = sizes.join();
        num.replaceChildren(read, ...sizes.map((s) => {
          const g = Object.assign(document.createElement('span'), { className: 'xz-paycard__group' });
          g.setAttribute('aria-hidden', 'true');
          g.append(...Array.from({ length: s }, () => Object.assign(document.createElement('span'), { className: 'xz-paycard__digit' })));
          return g;
        }));
      }
      let k = 0;
      for (const [i, s] of $$('.xz-paycard__digit', num).entries()) {
        const c = i < digits.length && !(hidden && i < digits.length - 4) ? digits[i] : '•';
        if (s.textContent === c) continue;
        s.textContent = c;
        if (!drawn || !H.motionOn()) continue;
        s.classList.remove('is-new');
        void s.offsetWidth;
        s.style.setProperty('--i', k++);
        s.classList.add('is-new');
      }
      drawn = true;
      read.textContent = !digits ? 'Card number' : hidden ? `Card number ending ${digits.slice(-4)}` : split(digits, sizes).join(' ');
    };
    digits = (num?.textContent || '').replace(/\D/g, '');
    draw();

    let turned = false;
    const turn = (to = !turned) => {
      if (!back || to === turned) return;
      turned = to;
      box.classList.toggle('is-turned', turned);
      set('--_f', turned ? '180deg' : '0deg');
      front?.setAttribute('aria-hidden', String(turned));
      back.setAttribute('aria-hidden', String(!turned));
      for (const b of $$('[data-xz-paycard-action="turn"]', box)) b.setAttribute('aria-pressed', String(turned));
      H.fire(box, 'xz:turn', { turned });
    };
    const hide = (to = !hidden) => {
      hidden = to;
      for (const b of $$('[data-xz-paycard-action="hide"]', box)) b.setAttribute('aria-pressed', String(hidden));
      draw();
    };

    // The lean: the side under the pointer dips away, the print floats a little towards the raised side, and a glare
    // sits under the pointer. Measured from the card's flat box, so the lean itself does not move the target.
    const rest = () => {
      box.classList.remove('is-over');
      set('--_x', '0deg');
      set('--_y', '0deg');
      set('--_z', '1');
      set('--_l', '0');
      set('--_px', '0px');
      set('--_py', '0px');
    };
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      const b = box.getBoundingClientRect();
      const nx = clamp(((e.clientX - b.left - card.offsetLeft) / card.offsetWidth) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - b.top - card.offsetTop) / card.offsetHeight) * 2 - 1, -1, 1);
      box.classList.add('is-over');
      set('--_x', `${(-ny * tilt * 0.8).toFixed(2)}deg`);
      set('--_y', `${(nx * tilt).toFixed(2)}deg`);
      set('--_z', '1.04');
      set('--_l', '1');
      set('--_gx', `${((nx + 1) * 50).toFixed(1)}%`);
      set('--_gy', `${((ny + 1) * 50).toFixed(1)}%`);
      set('--_px', `${(-nx * 5).toFixed(1)}px`);
      set('--_py', `${(-ny * 4).toFixed(1)}px`);
    });
    card.addEventListener('pointerleave', rest);
    card.addEventListener('click', () => turn());
    card.addEventListener('keydown', (e) => {
      if (e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      turn();
    });
    H.onMotion((on) => on || rest());

    for (const btn of $$('[data-xz-paycard-action]', box)) {
      const act = btn.getAttribute('data-xz-paycard-action');
      if (act === 'turn' && !back) btn.hidden = true;
      if (act !== 'copy') btn.setAttribute('aria-pressed', String(act === 'hide' ? hidden : turned));
      btn.addEventListener('click', async () => {
        if (act === 'turn') return turn();
        if (act === 'hide') return hide();
        if (act !== 'copy' || !digits) return;
        const label = [...btn.children].find((c) => c.tagName === 'SPAN');
        try {
          await navigator.clipboard.writeText(digits);
          tell('Card number copied');
          if (label) {
            label.dataset.was ??= label.textContent;
            label.textContent = btn.getAttribute('data-done') || 'Copied';
            clearTimeout(btn._t);
            btn._t = setTimeout(() => (label.textContent = label.dataset.was), 1600);
          }
        } catch {
          tell('The number could not be copied');
        }
      });
    }

    // Filled from a form as someone types.
    const put = (k, v, empty) => {
      const el = field(k);
      if (el) el.textContent = v || el.getAttribute('data-empty') || empty;
    };
    const form = document.getElementById(box.getAttribute('data-xz-paycard-for') || '');
    if (form) {
      const input = (t) => $(`[autocomplete~="${t}"]`, form);
      const inNum = input('cc-number'), inName = input('cc-name'), inExp = input('cc-exp'), inCvc = input('cc-csc');
      const onNum = (e) => {
        const at = inNum.selectionStart ?? inNum.value.length;
        let before = inNum.value.slice(0, at).replace(/\D/g, '').length;
        let d = inNum.value.replace(/\D/g, '');
        // Deleting a space deletes the digit beside it.
        if (e?.inputType === 'deleteContentBackward' && d === digits && before > 0) {
          d = d.slice(0, before - 1) + d.slice(before);
          before--;
        }
        digits = d.slice(0, 19);
        draw();
        refill(inNum, split(digits, layout(digits)).join(' '), before);
      };
      const onExp = () => {
        let d = inExp.value.replace(/\D/g, '').slice(0, 4);
        if (/^[2-9]/.test(d)) d = '0' + d;
        const text = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
        refill(inExp, text, 4);
        put('expiry', text, 'MM/YY');
      };
      const onName = () => put('name', inName.value.trim(), 'Your name');
      const onCvc = () => put('cvv', inCvc.value.replace(/\D/g, ''), '•••');
      inNum?.addEventListener('input', onNum);
      inExp?.addEventListener('input', onExp);
      inName?.addEventListener('input', onName);
      inCvc?.addEventListener('input', onCvc);
      inCvc?.addEventListener('focus', () => turn(true));
      inCvc?.addEventListener('blur', () => turn(false));
      inNum && onNum();
      inExp && onExp();
      inName && onName();
      inCvc && onCvc();
    }

    box.xzPayCard = {
      turn,
      hide,
      set(o = {}) {
        if (o.number != null) {
          digits = String(o.number).replace(/\D/g, '');
          draw();
        }
        for (const k of ['name', 'expiry', 'cvv']) if (o[k] != null) put(k, String(o[k]), '');
      },
    };
  }
}
