/*! Xsenze UI Kit India v0.15.0 | MIT */
var XsenzeIndia = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/js/india/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default,
    india: () => plugin
  });

  // src/js/shared.js
  var $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  var ready = (el, key) => {
    const k = `xz${key}Ready`;
    if (el.dataset[k]) return true;
    el.dataset[k] = "1";
    return false;
  };
  var fire = (el, type, detail, cancelable = false) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable, detail }));
  var uid = 0;
  var nextId = (p) => `xz-${p}-s${++uid}`;
  var query = (q) => typeof matchMedia === "function" ? matchMedia(q) : { matches: false, addEventListener() {
  } };
  var reducedQuery = query("(prefers-reduced-motion: reduce)");
  var fineQuery = query("(pointer: fine)");
  var motionOn = () => !reducedQuery.matches && document.documentElement.getAttribute("data-xz-motion") !== "off";
  var motionListeners = /* @__PURE__ */ new Set();
  var notifyMotion = () => {
    const on = motionOn();
    motionListeners.forEach((cb) => cb(on));
  };
  reducedQuery.addEventListener("change", notifyMotion);

  // src/js/india/ids.js
  var STATES = [
    ["01", "Jammu and Kashmir"],
    ["02", "Himachal Pradesh"],
    ["03", "Punjab"],
    ["04", "Chandigarh"],
    ["05", "Uttarakhand"],
    ["06", "Haryana"],
    ["07", "Delhi"],
    ["08", "Rajasthan"],
    ["09", "Uttar Pradesh"],
    ["10", "Bihar"],
    ["11", "Sikkim"],
    ["12", "Arunachal Pradesh"],
    ["13", "Nagaland"],
    ["14", "Manipur"],
    ["15", "Mizoram"],
    ["16", "Tripura"],
    ["17", "Meghalaya"],
    ["18", "Assam"],
    ["19", "West Bengal"],
    ["20", "Jharkhand"],
    ["21", "Odisha"],
    ["22", "Chhattisgarh"],
    ["23", "Madhya Pradesh"],
    ["24", "Gujarat"],
    ["26", "Dadra and Nagar Haveli and Daman and Diu"],
    ["27", "Maharashtra"],
    ["29", "Karnataka"],
    ["30", "Goa"],
    ["31", "Lakshadweep"],
    ["32", "Kerala"],
    ["33", "Tamil Nadu"],
    ["34", "Puducherry"],
    ["35", "Andaman and Nicobar Islands"],
    ["36", "Telangana"],
    ["37", "Andhra Pradesh"],
    ["38", "Ladakh"]
  ];
  var stateName = (code) => (STATES.find(([c]) => c === code) || [, code === "97" ? "Other territory" : code === "99" ? "Centre" : ""])[1];
  var sorted = () => [...STATES].sort((a, b) => a[1].localeCompare(b[1]));
  var HOLDER = { P: "Person", C: "Company", H: "Hindu undivided family", F: "Firm", A: "Association of persons", T: "Trust", B: "Body of individuals", L: "Local authority", J: "Artificial juridical person", G: "Government" };
  var ZONE = ["", "Delhi, Haryana, Punjab, Himachal Pradesh, Jammu and Kashmir", "Uttar Pradesh, Uttarakhand", "Rajasthan, Gujarat", "Maharashtra, Goa, Madhya Pradesh, Chhattisgarh", "Andhra Pradesh, Telangana, Karnataka", "Tamil Nadu, Kerala, Puducherry", "West Bengal, Odisha, the North East", "Bihar, Jharkhand", "Army post"];
  var CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function gstCheck(s) {
    let sum = 0;
    for (let i = 0; i < 14; i++) {
      const p = CH.indexOf(s[i]) * (i % 2 ? 2 : 1);
      sum += Math.floor(p / 36) + p % 36;
    }
    return CH[(36 - sum % 36) % 36];
  }
  var VD = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6], [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1], [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4], [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]];
  var VP = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2], [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1], [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]];
  var verhoeff = (n) => [...n].reverse().reduce((c, d, i) => VD[c][VP[i % 8][+d]], 0) === 0;
  var KINDS = {
    pan: { keep: /[^A-Z0-9]/g, len: 10, mode: "text", example: "ABCDE1234F", read: (v) => /^[A-Z]{5}\d{4}[A-Z]$/.test(v) ? { ok: true, info: HOLDER[v[3]] ? `Holder: ${HOLDER[v[3]]}` : "" } : { ok: false, msg: "A PAN is 5 letters, 4 digits and a letter, such as ABCDE1234F" } },
    gstin: {
      keep: /[^A-Z0-9]/g,
      len: 15,
      mode: "text",
      example: "29AAACX1234F1Z5",
      read: (v) => {
        if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v)) return { ok: false, msg: "A GSTIN is 15 letters and digits: the state code, the PAN, then 3 more" };
        if (!stateName(v.slice(0, 2))) return { ok: false, msg: `${v.slice(0, 2)} is not a state code` };
        if (gstCheck(v) !== v[14]) return { ok: false, msg: "This GSTIN has a wrong letter or digit: check it against the certificate" };
        return { ok: true, info: `${stateName(v.slice(0, 2))} \xB7 PAN ${v.slice(2, 12)}`, state: v.slice(0, 2), pan: v.slice(2, 12) };
      }
    },
    aadhaar: {
      keep: /\D/g,
      len: 12,
      mode: "numeric",
      example: "2345 6789 0123",
      read: (v) => !/^[2-9]\d{11}$/.test(v) ? { ok: false, msg: "An Aadhaar number is 12 digits and does not start with 0 or 1" } : verhoeff(v) ? { ok: true, info: "Check digit is right" } : { ok: false, msg: "This Aadhaar number has a wrong digit" },
      show: (v) => v.replace(/(\d{4})(?=\d)/g, "$1 ")
    },
    ifsc: { keep: /[^A-Z0-9]/g, len: 11, mode: "text", example: "SBIN0001234", read: (v) => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v) ? { ok: true, info: `Bank ${v.slice(0, 4)} \xB7 branch ${v.slice(5)}` } : { ok: false, msg: "An IFSC is 4 letters, a zero and 6 letters or digits, such as SBIN0001234" } },
    pin: { keep: /\D/g, len: 6, mode: "numeric", example: "560034", read: (v) => /^[1-9]\d{5}$/.test(v) ? { ok: true, info: ZONE[v[0]] || "" } : { ok: false, msg: "A PIN code is 6 digits and does not start with 0" } }
  };
  function check(kind, value) {
    const k = KINDS[kind];
    if (!k) return { ok: false, msg: `Unknown kind: ${kind}` };
    const v = String(value || "").toUpperCase().replace(k.keep, "");
    if (!v) return { ok: false, msg: "Empty", value: v };
    return { ...k.read(v), value: v };
  }
  function initIds(root) {
    for (const select of $$("select[data-xz-states]", root)) {
      if (ready(select, "States") || select.querySelector('option[value]:not([value=""])')) continue;
      for (const [code, name] of sorted()) select.add(Object.assign(new Option(name, name), { title: `GST state code ${code}` }));
      if (select.dataset.value) select.value = select.dataset.value;
    }
    for (const input of $$("input[data-xz-id]", root)) if (!ready(input, "Id")) field(input);
  }
  function field(input) {
    var _a, _b;
    const kind = input.dataset.xzId;
    const k = KINDS[kind];
    if (!k) return;
    const show = k.show || ((v) => v);
    input.classList.add("xz-id");
    input.autocapitalize = "characters";
    input.spellcheck = false;
    input.inputMode || (input.inputMode = k.mode);
    input.maxLength = show("9".repeat(k.len)).length;
    if (!input.placeholder) input.placeholder = k.example;
    let info = input.parentElement.querySelector(".xz-id__info");
    if (!info) {
      info = Object.assign(document.createElement("p"), { className: "xz-help xz-id__info", id: input.id ? `${input.id}-read` : nextId("id") });
      info.setAttribute("aria-live", "polite");
      input.after(info);
      input.setAttribute("aria-describedby", [input.getAttribute("aria-describedby"), info.id].filter(Boolean).join(" "));
    }
    const ownErrors = !((_a = input.form) == null ? void 0 : _a.hasAttribute("data-xz-validate"));
    let raw = "";
    let last = null;
    const masked = () => raw.length === k.len ? `XXXX XXXX ${raw.slice(8)}` : show(raw);
    const update = (leaving) => {
      var _a2;
      const at = (_a2 = input.selectionStart) != null ? _a2 : input.value.length;
      const before = input.value.slice(0, at).toUpperCase().replace(k.keep, "").length;
      raw = input.value.toUpperCase().replace(k.keep, "").slice(0, k.len);
      const text = show(raw);
      if (input.value !== text) {
        input.value = text;
        let pos = 0;
        for (let n = 0; pos < text.length && n < before; pos++) if (!/\s/.test(text[pos])) n++;
        if (document.activeElement === input) input.setSelectionRange(pos, pos);
      }
      const r = raw ? raw.length === k.len || leaving ? k.read(raw) : { ok: false, partial: true } : { ok: true, empty: true };
      input.setCustomValidity(r.ok || r.partial ? "" : r.msg);
      const bad = !r.ok && !r.partial;
      info.textContent = r.ok && !r.empty ? r.info || "" : bad && ownErrors ? r.msg : "";
      info.classList.toggle("xz-id__info--error", bad && ownErrors);
      if (ownErrors) {
        if (bad) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
      const key = `${raw}|${r.ok}`;
      if (key !== last && (raw.length === k.len || r.empty)) {
        last = key;
        fire(input, "xz:id", { kind, value: raw, valid: Boolean(r.ok && !r.empty), info: r.info || "", state: r.state, pan: r.pan });
      }
    };
    input.addEventListener("input", () => update(false));
    input.addEventListener("blur", () => {
      update(true);
      if (input.hasAttribute("data-xz-mask") && kind === "aadhaar" && raw) input.value = masked();
    });
    input.addEventListener("focus", () => {
      if (input.hasAttribute("data-xz-mask") && raw) input.value = show(raw);
    });
    (_b = input.form) == null ? void 0 : _b.addEventListener("formdata", (e) => input.name && e.formData.set(input.name, raw));
    input.xzId = { get value() {
      return raw;
    }, check: () => check(kind, raw) };
    if (input.value) update(true);
  }

  // src/js/india/address.js
  function read(json) {
    var _a;
    const po = Array.isArray(json) ? (_a = json[0]) == null ? void 0 : _a.PostOffice : null;
    if (po) return { places: po.map((p) => p.Name), city: po[0].Block && po[0].Block !== "NA" ? po[0].Block : po[0].District, district: po[0].District, state: po[0].State };
    if (json && (json.state || json.places)) return { places: json.places || [], city: json.city || "", district: json.district || "", state: json.state || "" };
    return null;
  }
  function initAddresses(root) {
    for (const box of $$("[data-xz-address]", root)) if (!ready(box, "Address")) address(box);
  }
  function address(box) {
    const field2 = (name) => box.querySelector(`[data-xz-address-field="${name}"]`);
    const pin = field2("pin");
    const url = box.dataset.xzPinUrl;
    if (!pin || !url) return;
    let status = box.querySelector(".xz-address__status");
    if (!status) {
      status = Object.assign(document.createElement("p"), { className: "xz-help xz-address__status" });
      (pin.closest(".xz-field") || pin.parentElement).append(status);
    }
    status.setAttribute("aria-live", "polite");
    const locality = field2("locality");
    let list = null;
    if (locality) {
      list = document.createElement("datalist");
      list.id = nextId("places");
      locality.setAttribute("list", list.id);
      locality.after(list);
    }
    const fill = (name, value) => {
      const el = field2(name);
      if (!el || !value || el.value && !el.dataset.xzAuto) return;
      if (el.tagName === "SELECT") {
        const opt = [...el.options].find((o) => o.value.toLowerCase() === value.toLowerCase() || o.text.toLowerCase() === value.toLowerCase());
        if (!opt) return;
        el.value = opt.value;
      } else el.value = value;
      el.dataset.xzAuto = "1";
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };
    for (const el of box.querySelectorAll("[data-xz-address-field]")) el.addEventListener("input", () => delete el.dataset.xzAuto);
    let asked = "";
    let ctrl = null;
    const look = async () => {
      const v = pin.value.replace(/\D/g, "");
      if (!/^[1-9]\d{5}$/.test(v) || v === asked) return;
      asked = v;
      ctrl == null ? void 0 : ctrl.abort();
      ctrl = new AbortController();
      box.setAttribute("aria-busy", "true");
      status.textContent = "Looking up the PIN code\u2026";
      let found = null;
      try {
        const res = await fetch(url.replace("{pin}", v), { signal: ctrl.signal });
        if (res.ok) found = read(await res.json());
      } catch (e) {
        if (e.name === "AbortError") return;
      }
      box.removeAttribute("aria-busy");
      if (!found) {
        status.textContent = "We could not find this PIN code. Type the town and state.";
        return fire(box, "xz:address", { pin: v, found: false });
      }
      fill("city", found.city);
      fill("district", found.district);
      fill("state", found.state);
      if (list) list.replaceChildren(...found.places.map((p) => new Option(p)));
      if (locality && found.places.length === 1) fill("locality", found.places[0]);
      status.textContent = [found.city || found.district, found.state].filter(Boolean).join(", ");
      fire(box, "xz:address", { pin: v, found: true, ...found });
    };
    pin.addEventListener("input", look);
    pin.addEventListener("change", look);
    if (pin.value) look();
  }

  // src/js/india/qr.js
  var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  var EXP = new Uint8Array(512);
  var LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 285;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  var mul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
  function rsRemainder(data, n) {
    let gen = [1];
    for (let i = 0; i < n; i++) {
      const next = new Array(gen.length + 1).fill(0);
      gen.forEach((g, j) => {
        next[j] ^= g;
        next[j + 1] ^= mul(g, EXP[i]);
      });
      gen = next;
    }
    const rem = new Array(n).fill(0);
    for (const b of data) {
      const f = b ^ rem.shift();
      rem.push(0);
      for (let j = 0; j < n; j++) rem[j] ^= mul(gen[j + 1], f);
    }
    return rem;
  }
  var rawModules = (v) => {
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) {
      const a = Math.floor(v / 7) + 2;
      r -= (25 * a - 10) * a - 55;
      if (v >= 7) r -= 36;
    }
    return r;
  };
  var alignAt = (v) => {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2;
    const size = v * 4 + 17;
    const step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
    const out = [6];
    for (let p = size - 7; out.length < n; p -= step) out.splice(1, 0, p);
    return out;
  };
  function qr(text) {
    const bytes = [...new TextEncoder().encode(String(text))];
    let v = 1;
    let capacity = 0;
    for (; v <= 10; v++) {
      capacity = Math.floor(rawModules(v) / 8) - ECC[v] * BLOCKS[v];
      if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= capacity * 8) break;
    }
    if (v > 10) throw new Error("Text too long for the QR code");
    const bits = [];
    const put = (val, len) => {
      for (let i2 = len - 1; i2 >= 0; i2--) bits.push(val >>> i2 & 1);
    };
    put(4, 4);
    put(bytes.length, v < 10 ? 8 : 16);
    bytes.forEach((b) => put(b, 8));
    put(0, Math.min(4, capacity * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i2 = 0; i2 < bits.length; i2 += 8) data.push(bits.slice(i2, i2 + 8).reduce((a, b) => a << 1 | b, 0));
    for (let pad = 236; data.length < capacity; pad ^= 236 ^ 17) data.push(pad);
    const raw = Math.floor(rawModules(v) / 8);
    const nb = BLOCKS[v];
    const ecLen = ECC[v];
    const short = nb - raw % nb;
    const shortLen = Math.floor(raw / nb);
    const blocks = [];
    for (let i2 = 0, k = 0; i2 < nb; i2++) {
      const len = shortLen - ecLen + (i2 < short ? 0 : 1);
      const d = data.slice(k, k += len);
      blocks.push([d, rsRemainder(d, ecLen)]);
    }
    const out = [];
    for (let i2 = 0; i2 <= shortLen - ecLen; i2++) for (const [d] of blocks) if (i2 < d.length) out.push(d[i2]);
    for (let i2 = 0; i2 < ecLen; i2++) for (const [, e] of blocks) out.push(e[i2]);
    const size = v * 4 + 17;
    const grid = Array.from({ length: size }, () => new Array(size).fill(false));
    const fixed = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, dark) => {
      grid[y][x] = dark;
      fixed[y][x] = true;
    };
    for (let i2 = 0; i2 < size; i2++) {
      set(6, i2, i2 % 2 === 0);
      set(i2, 6, i2 % 2 === 0);
    }
    const finder = (cx, cy) => {
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) {
          const d = Math.max(Math.abs(dx), Math.abs(dy));
          const x = cx + dx;
          const y = cy + dy;
          if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
        }
    };
    finder(3, 3);
    finder(size - 4, 3);
    finder(3, size - 4);
    const al = alignAt(v);
    for (let i2 = 0; i2 < al.length; i2++)
      for (let j = 0; j < al.length; j++) {
        if (i2 === 0 && j === 0 || i2 === 0 && j === al.length - 1 || i2 === al.length - 1 && j === 0) continue;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(al[i2] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }
    const format = (mask) => {
      const d = mask;
      let rem = d;
      for (let i2 = 0; i2 < 10; i2++) rem = rem << 1 ^ (rem >>> 9) * 1335;
      const b = (d << 10 | rem) ^ 21522;
      const bit = (i2) => (b >>> i2 & 1) === 1;
      for (let i2 = 0; i2 <= 5; i2++) set(8, i2, bit(i2));
      set(8, 7, bit(6));
      set(8, 8, bit(7));
      set(7, 8, bit(8));
      for (let i2 = 9; i2 < 15; i2++) set(14 - i2, 8, bit(i2));
      for (let i2 = 0; i2 < 8; i2++) set(size - 1 - i2, 8, bit(i2));
      for (let i2 = 8; i2 < 15; i2++) set(8, size - 15 + i2, bit(i2));
      set(8, size - 8, true);
    };
    format(0);
    if (v >= 7) {
      let rem = v;
      for (let i2 = 0; i2 < 12; i2++) rem = rem << 1 ^ (rem >>> 11) * 7973;
      const b = v << 12 | rem;
      for (let i2 = 0; i2 < 18; i2++) {
        const dark = (b >>> i2 & 1) === 1;
        const a = size - 11 + i2 % 3;
        const c = Math.floor(i2 / 3);
        set(a, c, dark);
        set(c, a, dark);
      }
    }
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++)
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const y = (right + 1 & 2) === 0 ? size - 1 - vert : vert;
          if (!fixed[y][x] && i < out.length * 8) {
            grid[y][x] = (out[i >>> 3] >>> 7 - (i & 7) & 1) === 1;
            i++;
          }
        }
    }
    const MASKS = [
      (x, y) => (x + y) % 2 === 0,
      (x, y) => y % 2 === 0,
      (x) => x % 3 === 0,
      (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
      (x, y) => x * y % 2 + x * y % 3 === 0,
      (x, y) => (x * y % 2 + x * y % 3) % 2 === 0,
      (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0
    ];
    const apply = (m) => {
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASKS[m](x, y)) grid[y][x] = !grid[y][x];
    };
    let best = 0;
    let low = Infinity;
    for (let m = 0; m < 8; m++) {
      apply(m);
      format(m);
      const p = penalty(grid);
      if (p < low) {
        low = p;
        best = m;
      }
      apply(m);
    }
    apply(best);
    format(best);
    return grid;
  }
  function penalty(g) {
    const n = g.length;
    let p = 0;
    let dark = 0;
    const lines = [];
    for (let y = 0; y < n; y++) {
      lines.push(g[y].map((d) => d ? 1 : 0).join(""));
      lines.push(g.map((row) => row[y] ? 1 : 0).join(""));
    }
    for (const line of lines) {
      for (const run of line.match(/0{5,}|1{5,}/g) || []) p += run.length - 2;
      p += 40 * (line.match(/(?=1011101(0000))|(?=(0000)1011101)/g) || []).length;
    }
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        if (g[y][x]) dark++;
        if (x < n - 1 && y < n - 1 && g[y][x] === g[y][x + 1] && g[y][x] === g[y + 1][x] && g[y][x] === g[y + 1][x + 1]) p += 3;
      }
    return p + 10 * Math.floor(Math.abs(dark * 20 / (n * n) - 10));
  }
  function qrSvg(text, label = "") {
    const g = qr(text);
    const n = g.length + 8;
    let d = "";
    g.forEach((row, y) => row.forEach((on, x) => on && (d += `M${x + 4} ${y + 4}h1v1h-1z`)));
    return `<svg viewBox="0 0 ${n} ${n}" ${label ? `role="img" aria-label="${label.replace(/"/g, "&quot;")}"` : 'aria-hidden="true"'} shape-rendering="crispEdges"><path fill="currentColor" d="${d}"/></svg>`;
  }

  // src/js/india/upi.js
  function upiLink({ id, name = "", amount, note = "", ref = "" }) {
    const q = [["pa", id], ["pn", name], ["am", amount != null && amount !== "" ? Number(amount).toFixed(2) : ""], ["cu", "INR"], ["tn", note], ["tr", ref]];
    return `upi://pay?${q.filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&")}`;
  }
  var WORDS = { waiting: "Waiting for payment", paid: "Paid", failed: "Payment failed", expired: "This code has expired" };
  var H = {};
  function initUpi(root, helpers) {
    H = helpers || H;
    for (const box of $$("[data-xz-upi]", root)) if (!ready(box, "Upi")) upi(box);
  }
  function upi(box) {
    box.classList.add("xz-upi");
    const d = box.dataset;
    const qrBox = box.querySelector(".xz-upi__qr");
    const app = box.querySelector(".xz-upi__app");
    const amountEl = box.querySelector(".xz-upi__amount");
    let status = box.querySelector(".xz-upi__status");
    if (!status) box.append(status = Object.assign(document.createElement("p"), { className: "xz-upi__status" }));
    status.setAttribute("role", "status");
    let timer = 0;
    let link = "";
    const draw = () => {
      var _a;
      link = upiLink({ id: d.upiId, name: d.upiName, amount: d.upiAmount, note: d.upiNote, ref: d.upiRef });
      const money = d.upiAmount ? ((_a = H.format) == null ? void 0 : _a.inr) ? H.format.inr(Number(d.upiAmount)) : `\u20B9${d.upiAmount}` : "";
      if (amountEl && money) amountEl.textContent = money;
      if (qrBox) qrBox.innerHTML = qrSvg(link, `UPI QR code: pay ${money || "any amount"} to ${d.upiName || d.upiId}`);
      if (app) app.href = link;
    };
    const set = (state, text) => {
      clearInterval(timer);
      box.dataset.state = state;
      status.textContent = text || WORDS[state] || "";
      if (state !== "waiting") fire(box, "xz:upi", { state });
    };
    const start = () => {
      set("waiting");
      const minutes = parseFloat(d.upiExpires);
      if (!minutes) return;
      const end = Date.now() + minutes * 6e4;
      const tick = () => {
        const left = Math.round((end - Date.now()) / 1e3);
        if (left <= 0) return set("expired");
        status.textContent = `${WORDS.waiting} \xB7 ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} left`;
      };
      tick();
      timer = setInterval(tick, 1e3);
    };
    draw();
    start();
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-xz-upi-renew]")) {
        fire(box, "xz:upi", { state: "renew" });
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
      }
    };
    if (!box.getAttribute("aria-label") && !box.getAttribute("aria-labelledby")) box.setAttribute("aria-label", `Pay ${d.upiName || "by UPI"}`);
  }

  // src/js/india/invoice.js
  var ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  var TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  var upTo99 = (n) => n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ""}`;
  var upTo999 = (n) => [n >= 100 ? `${ONES[Math.floor(n / 100)]} Hundred` : "", upTo99(n % 100)].filter(Boolean).join(" ");
  function inWords(n) {
    n = Math.floor(Math.abs(n));
    if (!n) return "Zero";
    const parts = [];
    const crore = Math.floor(n / 1e7);
    if (crore) parts.push(`${crore >= 100 ? inWords(crore) : upTo99(crore)} Crore`);
    const lakh = Math.floor(n % 1e7 / 1e5);
    if (lakh) parts.push(`${upTo99(lakh)} Lakh`);
    const thousand = Math.floor(n % 1e5 / 1e3);
    if (thousand) parts.push(`${upTo99(thousand)} Thousand`);
    const rest = n % 1e3;
    if (rest) parts.push(upTo999(rest));
    return parts.join(" ");
  }
  function rupeesInWords(amount) {
    const paise = Math.round(Math.abs(amount) * 100) % 100;
    const rupees = Math.floor(Math.round(Math.abs(amount) * 100) / 100);
    return `Rupees ${inWords(rupees)}${paise ? ` and ${upTo99(paise)} Paise` : ""} Only`;
  }
  var H2 = {};
  function initInvoices(root, helpers) {
    H2 = helpers || H2;
    for (const inv of $$("[data-xz-invoice]", root)) if (!ready(inv, "Invoice")) invoice(inv);
  }
  function invoice(inv) {
    const money = (v) => {
      var _a;
      return ((_a = H2.format) == null ? void 0 : _a.number) ? H2.format.number(v, { decimals: 2 }) : v.toFixed(2);
    };
    const out = (scope, name, v) => {
      for (const el of scope.querySelectorAll(`[data-out="${name}"]`)) el.textContent = typeof v === "number" ? money(v) : v;
    };
    const r2 = (v) => Math.round(v * 100) / 100;
    const update = () => {
      const d = inv.dataset;
      const intra = !d.buyerState || d.sellerState === d.buyerState;
      inv.dataset.supply = intra ? "intra" : "inter";
      for (const el of inv.querySelectorAll("[data-tax]")) el.hidden = el.dataset.tax !== (intra ? "intra" : "inter");
      let taxable = 0;
      let tax = 0;
      const rates = {};
      for (const row of inv.querySelectorAll("tr[data-rate]")) {
        const qty = parseFloat(row.dataset.qty || "1");
        const value = r2(qty * parseFloat(row.dataset.rate) - parseFloat(row.dataset.discount || "0"));
        const gst = parseFloat(row.dataset.gst || "0");
        const t = r2(value * gst / 100);
        taxable += value;
        tax += t;
        rates[gst] = (rates[gst] || 0) + t;
        out(row, "taxable", value);
        out(row, "tax", t);
        out(row, "amount", r2(value + t));
      }
      taxable = r2(taxable);
      tax = r2(tax);
      const half = r2(tax / 2);
      const exact = r2(taxable + tax);
      const total = Math.round(exact);
      out(inv, "total-taxable", taxable);
      out(inv, "cgst", intra ? half : 0);
      out(inv, "sgst", intra ? r2(tax - half) : 0);
      out(inv, "igst", intra ? 0 : tax);
      out(inv, "total-tax", tax);
      out(inv, "round", r2(total - exact));
      out(inv, "total", total);
      out(inv, "words", rupeesInWords(total));
      const totals = { taxable, tax, cgst: intra ? half : 0, sgst: intra ? r2(tax - half) : 0, igst: intra ? 0 : tax, round: r2(total - exact), total, intra, rates };
      fire(inv, "xz:invoice", totals);
      return totals;
    };
    inv.xzInvoice = { update };
    update();
  }

  // src/js/india/index.js
  var plugin = {
    name: "india",
    init(root, helpers) {
      initIds(root, helpers);
      initAddresses(root, helpers);
      initUpi(root, helpers);
      initInvoices(root, helpers);
    },
    api: { check, states: STATES.map(([code, name]) => ({ code, name })), upiLink, qr, qrSvg, words: inWords, rupees: rupeesInWords }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
