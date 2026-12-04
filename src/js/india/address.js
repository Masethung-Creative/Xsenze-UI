// An Indian address: <fieldset class="xz-address" data-xz-address data-xz-pin-url="/api/pin/{pin}">.
// Fields are marked data-xz-address-field="pin | locality | city | district | state". When a full PIN code is typed,
// the script asks your address (the URL with {pin} filled in) and fills the town, district and state that are still
// empty or were filled by it before, and offers the post offices of that PIN for the locality. It reads the India
// Post answer ([{ PostOffice: [{ Name, Block, District, State }] }]) or a plain one ({ places, city, district, state }).
// Without a URL, or the script, the fields are typed like any others. Event `xz:address` with what was found.
import { $$, ready, fire, nextId } from '../shared.js';

function read(json) {
  const po = Array.isArray(json) ? json[0]?.PostOffice : null;
  if (po) return { places: po.map((p) => p.Name), city: po[0].Block && po[0].Block !== 'NA' ? po[0].Block : po[0].District, district: po[0].District, state: po[0].State };
  if (json && (json.state || json.places)) return { places: json.places || [], city: json.city || '', district: json.district || '', state: json.state || '' };
  return null;
}

export function initAddresses(root) {
  for (const box of $$('[data-xz-address]', root)) if (!ready(box, 'Address')) address(box);
}

function address(box) {
  const field = (name) => box.querySelector(`[data-xz-address-field="${name}"]`);
  const pin = field('pin');
  const url = box.dataset.xzPinUrl;
  if (!pin || !url) return;
  let status = box.querySelector('.xz-address__status');
  if (!status) {
    status = Object.assign(document.createElement('p'), { className: 'xz-help xz-address__status' });
    (pin.closest('.xz-field') || pin.parentElement).append(status);
  }
  status.setAttribute('aria-live', 'polite');
  const locality = field('locality');
  let list = null;
  if (locality) {
    list = document.createElement('datalist');
    list.id = nextId('places');
    locality.setAttribute('list', list.id);
    locality.after(list);
  }
  // A field the script filled may be filled again; one the person typed in is left alone.
  const fill = (name, value) => {
    const el = field(name);
    if (!el || !value || (el.value && !el.dataset.xzAuto)) return;
    if (el.tagName === 'SELECT') {
      const opt = [...el.options].find((o) => o.value.toLowerCase() === value.toLowerCase() || o.text.toLowerCase() === value.toLowerCase());
      if (!opt) return;
      el.value = opt.value;
    } else el.value = value;
    el.dataset.xzAuto = '1';
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  for (const el of box.querySelectorAll('[data-xz-address-field]')) el.addEventListener('input', () => delete el.dataset.xzAuto);
  let asked = '';
  let ctrl = null;
  const look = async () => {
    const v = pin.value.replace(/\D/g, '');
    if (!/^[1-9]\d{5}$/.test(v) || v === asked) return;
    asked = v;
    ctrl?.abort();
    ctrl = new AbortController();
    box.setAttribute('aria-busy', 'true');
    status.textContent = 'Looking up the PIN code…';
    let found = null;
    try {
      const res = await fetch(url.replace('{pin}', v), { signal: ctrl.signal });
      if (res.ok) found = read(await res.json());
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
    box.removeAttribute('aria-busy');
    if (!found) {
      status.textContent = 'We could not find this PIN code. Type the town and state.';
      return fire(box, 'xz:address', { pin: v, found: false });
    }
    fill('city', found.city);
    fill('district', found.district);
    fill('state', found.state);
    if (list) list.replaceChildren(...found.places.map((p) => new Option(p)));
    if (locality && found.places.length === 1) fill('locality', found.places[0]);
    status.textContent = [found.city || found.district, found.state].filter(Boolean).join(', ');
    fire(box, 'xz:address', { pin: v, found: true, ...found });
  };
  pin.addEventListener('input', look);
  pin.addEventListener('change', look);
  if (pin.value) look();
}
