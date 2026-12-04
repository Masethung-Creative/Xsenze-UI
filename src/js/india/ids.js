// Indian ID fields: <input data-xz-id="pan | gstin | aadhaar | ifsc | pin">.
// As people type, the field takes the right case and spacing, and when it is complete the script checks it (GSTIN
// and Aadhaar have a check digit) and says what it read: "Karnataka · PAN AAACS1234Z". The browser's own check
// (setCustomValidity) carries the message, so forms with data-xz-validate show it like any other error.
// An Aadhaar number shows in groups of four but posts as 12 digits; data-xz-mask hides all but the last four
// while the field is not in use.
import { $$, ready, fire, nextId } from '../shared.js';

// States and union territories with their GST state codes.
export const STATES = [
  ['01', 'Jammu and Kashmir'], ['02', 'Himachal Pradesh'], ['03', 'Punjab'], ['04', 'Chandigarh'], ['05', 'Uttarakhand'], ['06', 'Haryana'], ['07', 'Delhi'], ['08', 'Rajasthan'], ['09', 'Uttar Pradesh'], ['10', 'Bihar'],
  ['11', 'Sikkim'], ['12', 'Arunachal Pradesh'], ['13', 'Nagaland'], ['14', 'Manipur'], ['15', 'Mizoram'], ['16', 'Tripura'], ['17', 'Meghalaya'], ['18', 'Assam'], ['19', 'West Bengal'], ['20', 'Jharkhand'],
  ['21', 'Odisha'], ['22', 'Chhattisgarh'], ['23', 'Madhya Pradesh'], ['24', 'Gujarat'], ['26', 'Dadra and Nagar Haveli and Daman and Diu'], ['27', 'Maharashtra'], ['29', 'Karnataka'], ['30', 'Goa'], ['31', 'Lakshadweep'], ['32', 'Kerala'],
  ['33', 'Tamil Nadu'], ['34', 'Puducherry'], ['35', 'Andaman and Nicobar Islands'], ['36', 'Telangana'], ['37', 'Andhra Pradesh'], ['38', 'Ladakh'],
];
export const stateName = (code) => (STATES.find(([c]) => c === code) || [, code === '97' ? 'Other territory' : code === '99' ? 'Centre' : ''])[1];
const sorted = () => [...STATES].sort((a, b) => a[1].localeCompare(b[1]));

const HOLDER = { P: 'Person', C: 'Company', H: 'Hindu undivided family', F: 'Firm', A: 'Association of persons', T: 'Trust', B: 'Body of individuals', L: 'Local authority', J: 'Artificial juridical person', G: 'Government' };
const ZONE = ['', 'Delhi, Haryana, Punjab, Himachal Pradesh, Jammu and Kashmir', 'Uttar Pradesh, Uttarakhand', 'Rajasthan, Gujarat', 'Maharashtra, Goa, Madhya Pradesh, Chhattisgarh', 'Andhra Pradesh, Telangana, Karnataka', 'Tamil Nadu, Kerala, Puducherry', 'West Bengal, Odisha, the North East', 'Bihar, Jharkhand', 'Army post'];

const CH = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function gstCheck(s) {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const p = CH.indexOf(s[i]) * (i % 2 ? 2 : 1);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return CH[(36 - (sum % 36)) % 36];
}
// Verhoeff, the check digit on Aadhaar numbers.
const VD = [[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]];
const VP = [[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]];
const verhoeff = (n) => [...n].reverse().reduce((c, d, i) => VD[c][VP[i % 8][+d]], 0) === 0;

// Each kind: what it keeps of what is typed, its length, and how to read a complete value.
const KINDS = {
  pan: { keep: /[^A-Z0-9]/g, len: 10, mode: 'text', example: 'ABCDE1234F', read: (v) => (/^[A-Z]{5}\d{4}[A-Z]$/.test(v) ? { ok: true, info: HOLDER[v[3]] ? `Holder: ${HOLDER[v[3]]}` : '' } : { ok: false, msg: 'A PAN is 5 letters, 4 digits and a letter, such as ABCDE1234F' }) },
  gstin: {
    keep: /[^A-Z0-9]/g, len: 15, mode: 'text', example: '29AAACX1234F1Z5',
    read: (v) => {
      if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v)) return { ok: false, msg: 'A GSTIN is 15 letters and digits: the state code, the PAN, then 3 more' };
      if (!stateName(v.slice(0, 2))) return { ok: false, msg: `${v.slice(0, 2)} is not a state code` };
      if (gstCheck(v) !== v[14]) return { ok: false, msg: 'This GSTIN has a wrong letter or digit: check it against the certificate' };
      return { ok: true, info: `${stateName(v.slice(0, 2))} · PAN ${v.slice(2, 12)}`, state: v.slice(0, 2), pan: v.slice(2, 12) };
    },
  },
  aadhaar: {
    keep: /\D/g, len: 12, mode: 'numeric', example: '2345 6789 0123',
    read: (v) => (!/^[2-9]\d{11}$/.test(v) ? { ok: false, msg: 'An Aadhaar number is 12 digits and does not start with 0 or 1' } : verhoeff(v) ? { ok: true, info: 'Check digit is right' } : { ok: false, msg: 'This Aadhaar number has a wrong digit' }),
    show: (v) => v.replace(/(\d{4})(?=\d)/g, '$1 '),
  },
  ifsc: { keep: /[^A-Z0-9]/g, len: 11, mode: 'text', example: 'SBIN0001234', read: (v) => (/^[A-Z]{4}0[A-Z0-9]{6}$/.test(v) ? { ok: true, info: `Bank ${v.slice(0, 4)} · branch ${v.slice(5)}` } : { ok: false, msg: 'An IFSC is 4 letters, a zero and 6 letters or digits, such as SBIN0001234' }) },
  pin: { keep: /\D/g, len: 6, mode: 'numeric', example: '560034', read: (v) => (/^[1-9]\d{5}$/.test(v) ? { ok: true, info: ZONE[v[0]] || '' } : { ok: false, msg: 'A PIN code is 6 digits and does not start with 0' }) },
};

/** Check a value: Xsenze.india.check('gstin', '29AAACX1234F1Z5') -> { ok, info, msg }. */
export function check(kind, value) {
  const k = KINDS[kind];
  if (!k) return { ok: false, msg: `Unknown kind: ${kind}` };
  const v = String(value || '').toUpperCase().replace(k.keep, '');
  if (!v) return { ok: false, msg: 'Empty', value: v };
  return { ...k.read(v), value: v };
}

export function initIds(root) {
  for (const select of $$('select[data-xz-states]', root)) {
    if (ready(select, 'States') || select.querySelector('option[value]:not([value=""])')) continue;
    for (const [code, name] of sorted()) select.add(Object.assign(new Option(name, name), { title: `GST state code ${code}` }));
    if (select.dataset.value) select.value = select.dataset.value;
  }
  for (const input of $$('input[data-xz-id]', root)) if (!ready(input, 'Id')) field(input);
}

function field(input) {
  const kind = input.dataset.xzId;
  const k = KINDS[kind];
  if (!k) return;
  const show = k.show || ((v) => v);
  input.classList.add('xz-id');
  input.autocapitalize = 'characters';
  input.spellcheck = false;
  input.inputMode ||= k.mode;
  input.maxLength = show('9'.repeat(k.len)).length;
  if (!input.placeholder) input.placeholder = k.example;
  // A line under the field says what was read, or what is wrong once the person leaves the field.
  let info = input.parentElement.querySelector('.xz-id__info');
  if (!info) {
    info = Object.assign(document.createElement('p'), { className: 'xz-help xz-id__info', id: input.id ? `${input.id}-read` : nextId('id') });
    info.setAttribute('aria-live', 'polite');
    input.after(info);
    input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), info.id].filter(Boolean).join(' '));
  }
  const ownErrors = !input.form?.hasAttribute('data-xz-validate');
  let raw = '';
  let last = null;
  const masked = () => (raw.length === k.len ? `XXXX XXXX ${raw.slice(8)}` : show(raw));
  const update = (leaving) => {
    const at = input.selectionStart ?? input.value.length;
    const before = input.value.slice(0, at).toUpperCase().replace(k.keep, '').length;
    raw = input.value.toUpperCase().replace(k.keep, '').slice(0, k.len);
    const text = show(raw);
    if (input.value !== text) {
      input.value = text;
      // Keep the caret after the same character.
      let pos = 0;
      for (let n = 0; pos < text.length && n < before; pos++) if (!/\s/.test(text[pos])) n++;
      if (document.activeElement === input) input.setSelectionRange(pos, pos);
    }
    const r = raw ? (raw.length === k.len || leaving ? k.read(raw) : { ok: false, partial: true }) : { ok: true, empty: true };
    input.setCustomValidity(r.ok || r.partial ? '' : r.msg);
    const bad = !r.ok && !r.partial;
    info.textContent = r.ok && !r.empty ? r.info || '' : bad && ownErrors ? r.msg : '';
    info.classList.toggle('xz-id__info--error', bad && ownErrors);
    if (ownErrors) {
      if (bad) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    const key = `${raw}|${r.ok}`;
    if (key !== last && (raw.length === k.len || r.empty)) {
      last = key;
      fire(input, 'xz:id', { kind, value: raw, valid: Boolean(r.ok && !r.empty), info: r.info || '', state: r.state, pan: r.pan });
    }
  };
  input.addEventListener('input', () => update(false));
  input.addEventListener('blur', () => {
    update(true);
    if (input.hasAttribute('data-xz-mask') && kind === 'aadhaar' && raw) input.value = masked();
  });
  input.addEventListener('focus', () => {
    if (input.hasAttribute('data-xz-mask') && raw) input.value = show(raw);
  });
  // The form posts the value without spaces.
  input.form?.addEventListener('formdata', (e) => input.name && e.formData.set(input.name, raw));
  input.xzId = { get value() { return raw; }, check: () => check(kind, raw) };
  if (input.value) update(true);
}
