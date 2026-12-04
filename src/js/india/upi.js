// UPI payment: <section class="xz-upi" data-xz-upi data-upi-id="office@bank" data-upi-name="Payee" data-upi-amount="9000">.
// The script makes the upi://pay link, draws its QR code, puts the link on the "Pay with a UPI app" button (shown on
// phones), and counts down data-upi-expires minutes. The page says when the money arrives: el.xzUpi.set('paid').
// Without the script, write the link on the button and a QR picture of your own; the UPI ID can still be copied.
import { $$, ready, fire } from '../shared.js';
import { qrSvg } from './qr.js';

/** The upi://pay link for an ID, name, amount (rupees), note and reference. */
export function upiLink({ id, name = '', amount, note = '', ref = '' }) {
  const q = [['pa', id], ['pn', name], ['am', amount != null && amount !== '' ? Number(amount).toFixed(2) : ''], ['cu', 'INR'], ['tn', note], ['tr', ref]];
  return `upi://pay?${q.filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')}`;
}

const WORDS = { waiting: 'Waiting for payment', paid: 'Paid', failed: 'Payment failed', expired: 'This code has expired' };

let H = {};
export function initUpi(root, helpers) {
  H = helpers || H;
  for (const box of $$('[data-xz-upi]', root)) if (!ready(box, 'Upi')) upi(box);
}

function upi(box) {
  box.classList.add('xz-upi');
  const d = box.dataset;
  const qrBox = box.querySelector('.xz-upi__qr');
  const app = box.querySelector('.xz-upi__app');
  const amountEl = box.querySelector('.xz-upi__amount');
  let status = box.querySelector('.xz-upi__status');
  if (!status) box.append((status = Object.assign(document.createElement('p'), { className: 'xz-upi__status' })));
  status.setAttribute('role', 'status');
  let timer = 0;
  let link = '';
  const draw = () => {
    link = upiLink({ id: d.upiId, name: d.upiName, amount: d.upiAmount, note: d.upiNote, ref: d.upiRef });
    const money = d.upiAmount ? (H.format?.inr ? H.format.inr(Number(d.upiAmount)) : `₹${d.upiAmount}`) : '';
    if (amountEl && money) amountEl.textContent = money;
    if (qrBox) qrBox.innerHTML = qrSvg(link, `UPI QR code: pay ${money || 'any amount'} to ${d.upiName || d.upiId}`);
    if (app) app.href = link;
  };
  const set = (state, text) => {
    clearInterval(timer);
    box.dataset.state = state;
    status.textContent = text || WORDS[state] || '';
    if (state !== 'waiting') fire(box, 'xz:upi', { state });
  };
  const start = () => {
    set('waiting');
    const minutes = parseFloat(d.upiExpires);
    if (!minutes) return;
    const end = Date.now() + minutes * 60000;
    const tick = () => {
      const left = Math.round((end - Date.now()) / 1000);
      if (left <= 0) return set('expired');
      status.textContent = `${WORDS.waiting} · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} left`;
    };
    tick();
    timer = setInterval(tick, 1000);
  };
  draw();
  start();
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-xz-upi-renew]')) {
      fire(box, 'xz:upi', { state: 'renew' });
      start();
    }
  });
  box.xzUpi = {
    get link() {
      return link;
    },
    set,
    /** Change the amount (or the note or reference) and draw the code again. */
    update(o = {}) {
      for (const [k, v] of Object.entries(o)) d[`upi${k[0].toUpperCase()}${k.slice(1)}`] = v;
      draw();
      start();
    },
  };
  if (!box.getAttribute('aria-label') && !box.getAttribute('aria-labelledby')) box.setAttribute('aria-label', `Pay ${d.upiName || 'by UPI'}`);
}
