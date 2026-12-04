// GST invoice: <article class="xz-invoice" data-xz-invoice data-seller-state="29" data-buyer-state="27">.
// Item rows carry data-qty, data-rate and data-gst (the rate in per cent). The script works out each row's taxable
// value and tax, CGST and SGST when seller and buyer are in the same state or IGST when they are not, the round-off,
// the total and the amount in words, into the cells marked data-out. Without the script the numbers as written stay.
// el.xzInvoice.update() works it out again after rows change; `xz:invoice` fires with the totals.
import { $$, ready, fire } from '../shared.js';

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const upTo99 = (n) => (n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`);
const upTo999 = (n) => [n >= 100 ? `${ONES[Math.floor(n / 100)]} Hundred` : '', upTo99(n % 100)].filter(Boolean).join(' ');

/** A whole number in words, the Indian way: 1234567 -> "Twelve Lakh Thirty-Four Thousand Five Hundred Sixty-Seven". */
export function inWords(n) {
  n = Math.floor(Math.abs(n));
  if (!n) return 'Zero';
  const parts = [];
  const crore = Math.floor(n / 1e7);
  if (crore) parts.push(`${crore >= 100 ? inWords(crore) : upTo99(crore)} Crore`);
  const lakh = Math.floor((n % 1e7) / 1e5);
  if (lakh) parts.push(`${upTo99(lakh)} Lakh`);
  const thousand = Math.floor((n % 1e5) / 1000);
  if (thousand) parts.push(`${upTo99(thousand)} Thousand`);
  const rest = n % 1000;
  if (rest) parts.push(upTo999(rest));
  return parts.join(' ');
}

/** An amount of money in words: 9000.5 -> "Rupees Nine Thousand and Fifty Paise Only". */
export function rupeesInWords(amount) {
  const paise = Math.round(Math.abs(amount) * 100) % 100;
  const rupees = Math.floor(Math.round(Math.abs(amount) * 100) / 100);
  return `Rupees ${inWords(rupees)}${paise ? ` and ${upTo99(paise)} Paise` : ''} Only`;
}

let H = {};
export function initInvoices(root, helpers) {
  H = helpers || H;
  for (const inv of $$('[data-xz-invoice]', root)) if (!ready(inv, 'Invoice')) invoice(inv);
}

function invoice(inv) {
  const money = (v) => (H.format?.number ? H.format.number(v, { decimals: 2 }) : v.toFixed(2));
  const out = (scope, name, v) => {
    for (const el of scope.querySelectorAll(`[data-out="${name}"]`)) el.textContent = typeof v === 'number' ? money(v) : v;
  };
  const r2 = (v) => Math.round(v * 100) / 100;
  const update = () => {
    const d = inv.dataset;
    const intra = !d.buyerState || d.sellerState === d.buyerState;
    inv.dataset.supply = intra ? 'intra' : 'inter';
    for (const el of inv.querySelectorAll('[data-tax]')) el.hidden = el.dataset.tax !== (intra ? 'intra' : 'inter');
    let taxable = 0;
    let tax = 0;
    const rates = {};
    for (const row of inv.querySelectorAll('tr[data-rate]')) {
      const qty = parseFloat(row.dataset.qty || '1');
      const value = r2(qty * parseFloat(row.dataset.rate) - parseFloat(row.dataset.discount || '0'));
      const gst = parseFloat(row.dataset.gst || '0');
      const t = r2((value * gst) / 100);
      taxable += value;
      tax += t;
      rates[gst] = (rates[gst] || 0) + t;
      out(row, 'taxable', value);
      out(row, 'tax', t);
      out(row, 'amount', r2(value + t));
    }
    taxable = r2(taxable);
    tax = r2(tax);
    const half = r2(tax / 2);
    const exact = r2(taxable + tax);
    const total = Math.round(exact);
    out(inv, 'total-taxable', taxable);
    out(inv, 'cgst', intra ? half : 0);
    out(inv, 'sgst', intra ? r2(tax - half) : 0);
    out(inv, 'igst', intra ? 0 : tax);
    out(inv, 'total-tax', tax);
    out(inv, 'round', r2(total - exact));
    out(inv, 'total', total);
    out(inv, 'words', rupeesInWords(total));
    const totals = { taxable, tax, cgst: intra ? half : 0, sgst: intra ? r2(tax - half) : 0, igst: intra ? 0 : tax, round: r2(total - exact), total, intra, rates };
    fire(inv, 'xz:invoice', totals);
    return totals;
  };
  inv.xzInvoice = { update };
  update();
}
