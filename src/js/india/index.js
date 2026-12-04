// Optional India pack: ID fields (PAN, GSTIN, Aadhaar, IFSC, PIN), an address that fills in from the PIN code, UPI
// payment with its QR code, and a GST invoice that works out its taxes and the amount in words.
// CSS: dist/xsenze-india.css. Browser: load dist/xsenze-india.min.js after dist/xsenze.min.js.
// Bundlers: import Xsenze from 'xsenze-ui'; import india from 'xsenze-ui/india'; Xsenze.use(india);
// Helpers for your own code: Xsenze.india.check(kind, value), .states, .upiLink({...}), .qr(text), .qrSvg(text),
// .words(1234567) and .rupees(9000.5).
import { initIds, check, STATES } from './ids.js';
import { initAddresses } from './address.js';
import { initUpi, upiLink } from './upi.js';
import { initInvoices, inWords, rupeesInWords } from './invoice.js';
import { qr, qrSvg } from './qr.js';

const plugin = {
  name: 'india',
  init(root, helpers) {
    initIds(root, helpers);
    initAddresses(root, helpers);
    initUpi(root, helpers);
    initInvoices(root, helpers);
  },
  api: { check, states: STATES.map(([code, name]) => ({ code, name })), upiLink, qr, qrSvg, words: inWords, rupees: rupeesInWords },
};

export default plugin;
export { plugin as india };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}
