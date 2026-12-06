/*! Xsenze UI Kit charts v0.15.0 | MIT */
var XsenzeCharts = (() => {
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

  // src/js/charts/index.js
  var index_exports = {};
  __export(index_exports, {
    chart: () => chart,
    charts: () => plugin,
    default: () => index_default
  });

  // src/js/format.js
  var LOCALE = "en-IN";
  var trim = (n, digits) => String(Number(n.toFixed(digits)));
  function number(value, { decimals } = {}) {
    return new Intl.NumberFormat(LOCALE, decimals === void 0 ? { maximumFractionDigits: 2 } : { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
  }
  function inr(value, { decimals } = {}) {
    const hasPaise = Math.round(value * 100) % 100 !== 0;
    const d = decimals != null ? decimals : hasPaise ? 2 : 0;
    const sign = value < 0 ? "\u2212" : "";
    return `${sign}\u20B9${number(Math.abs(value), { decimals: d })}`;
  }
  function compact(value, { digits = 2 } = {}) {
    const abs = Math.abs(value);
    const sign = value < 0 ? "\u2212" : "";
    if (abs >= 1e7) return `${sign}${trim(abs / 1e7, digits)} Cr`;
    if (abs >= 1e5) return `${sign}${trim(abs / 1e5, digits)} L`;
    return `${sign}${number(abs, { decimals: 0 })}`;
  }
  function inrCompact(value, options) {
    const sign = value < 0 ? "\u2212" : "";
    return `${sign}\u20B9${compact(Math.abs(value), options)}`;
  }
  function percent(value, { digits = 1 } = {}) {
    return `${trim(value * 100, digits)}%`;
  }
  function parse(value) {
    if (typeof value === "number") return value;
    const s = String(value != null ? value : "").trim();
    const m = s.replace(/,/g, "").match(/([−-]?)\s*[₹$]?\s*(\d+(?:\.\d+)?|\.\d+)\s*(cr|crore|l|lakh|lac|k|%)?/i);
    if (!m) return NaN;
    const scale = { cr: 1e7, crore: 1e7, l: 1e5, lakh: 1e5, lac: 1e5, k: 1e3, "%": 0.01 }[(m[3] || "").toLowerCase()] || 1;
    const sign = m[1] || /^[−-]/.test(s) ? -1 : 1;
    return sign * Number(m[2]) * scale;
  }

  // src/js/charts/scale.js
  function niceStep(range, count = 5) {
    if (!(range > 0)) return 1;
    const raw = range / count;
    const pow = 10 ** Math.floor(Math.log10(raw));
    const n = raw / pow;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * pow;
  }
  function scaleOf(min, max, { count = 5, zero = true } = {}) {
    if (zero) {
      min = Math.min(0, min);
      max = Math.max(0, max);
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) [min, max] = [0, 1];
    if (min === max) max = min + (min === 0 ? 1 : Math.abs(min) * 0.1);
    const step = niceStep(max - min, count);
    const lo = Math.floor(min / step + 1e-9) * step;
    const hi = Math.ceil(max / step - 1e-9) * step;
    const ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.abs(v) < step / 1e6 ? 0 : Number(v.toPrecision(12)));
    return { lo, hi, ticks };
  }
  function formatter(name, { axis = false } = {}) {
    switch (name) {
      case "inr":
        return axis ? (v) => inrCompact(v, { digits: 1 }) : (v) => inr(v);
      case "inr-compact":
        return (v) => inrCompact(v, { digits: axis ? 1 : 2 });
      case "percent":
        return (v) => percent(v, { digits: axis ? 0 : 1 });
      case "compact":
        return (v) => compact(v, { digits: axis ? 1 : 2 });
      case "number":
      default:
        return axis ? (v) => Math.abs(v) >= 1e5 ? compact(v, { digits: 1 }) : number(v) : (v) => number(v);
    }
  }
  var parseValue = (text) => {
    if (text == null || String(text).trim() === "" || /^[–—-]$/.test(String(text).trim())) return null;
    const n = parse(text);
    return Number.isNaN(n) ? null : n;
  };

  // src/js/charts/more.js
  var r = (n) => Math.round(n * 10) / 10;
  var MORE = ["funnel", "waterfall", "treemap", "heatmap", "calendar", "gauge", "scatter", "sankey"];
  var shade = (t, color = "var(--xz-viz-1)") => `color-mix(in oklab, ${color} ${Math.round(12 + 68 * Math.max(0, Math.min(1, t)))}%, var(--xz-surface))`;
  var rect = (x, y, w, h) => `x="${r(x)}" y="${r(y)}" width="${r(Math.max(0, w))}" height="${r(Math.max(0, h))}"`;
  var fit = (k, text, w) => {
    let t = String(text);
    while (t.length > 1 && k.textWidth(`${t}\u2026`, k.font) > w) t = t.slice(0, -1);
    return t === String(text) || k.textWidth(text, k.font) <= w ? text : `${t.trimEnd()}\u2026`;
  };
  var outline = (x, y, w, h) => `<rect class="xz-chart__outline" ${rect(x - 1.5, y - 1.5, w + 3, h + 3)}/>`;
  function drawMore(type, W, H, k) {
    return { funnel, waterfall, treemap, heatmap, calendar, gauge, scatter, sankey }[type](W, H, k);
  }
  function axisY(k, lo, hi, x0, x1, y0, y1, fmt = k.axisFmt) {
    const sc = scaleOf(lo, hi, { count: Math.max(3, Math.min(6, Math.floor((y1 - y0) / 48))), zero: false });
    const val = (v) => y1 - (v - sc.lo) / (sc.hi - sc.lo || 1) * (y1 - y0);
    let out = '<g class="xz-chart__grid" aria-hidden="true">';
    for (const t of sc.ticks) out += `<line x1="${x0}" x2="${x1}" y1="${r(val(t))}" y2="${r(val(t))}"${t === 0 ? ' class="is-zero"' : ""}/><text x="${x0 - 8}" y="${r(val(t))}" text-anchor="end" dominant-baseline="middle">${k.esc(fmt(t))}</text>`;
    return { sc, val, out: `${out}</g>` };
  }
  var tickWidth = (k, lo, hi, fmt = k.axisFmt) => Math.ceil(Math.max(...scaleOf(lo, hi, { zero: false }).ticks.map((t) => k.textWidth(fmt(t), k.font)))) + 12;
  function funnel(W, H, k) {
    const { labels, series } = k.data;
    const vals = labels.map((_, i) => {
      var _a, _b;
      return Math.max(0, (_b = (_a = series[0]) == null ? void 0 : _a.values[i]) != null ? _b : 0);
    });
    const first = vals[0] || Math.max(...vals) || 1;
    const n = labels.length;
    const x0 = Math.min(W * 0.35, Math.max(...labels.map((l) => k.textWidth(l, k.font))) + 12);
    const valW = Math.max(...vals.map((v, i) => k.textWidth(`${k.axisFmt(v)} \xB7 ${k.pct(v / first)}`, k.font) * (i ? 1 : 0.6))) + 12;
    const x1 = W - valW;
    const cx = (x0 + x1) / 2;
    const row = (H - 4) / n;
    const bh = row * 0.7;
    let out = '<g class="xz-chart__series" style="--_c:var(--xz-viz-1)">';
    const parts = vals.map((v, i) => {
      const w = Math.max(2, (x1 - x0) * v / Math.max(first, ...vals));
      const y = 2 + i * row + (row - bh) / 2;
      if (i) {
        const pw = Math.max(2, (x1 - x0) * vals[i - 1] / Math.max(first, ...vals));
        out += `<path class="xz-chart__neck" d="M${r(cx - pw / 2)} ${r(y - (row - bh))}H${r(cx + pw / 2)}L${r(cx + w / 2)} ${r(y)}H${r(cx - w / 2)}Z"/>`;
      }
      out += `<rect class="xz-chart__bar" data-i="${i}" ${rect(cx - w / 2, y, w, bh)} rx="2"/>`;
      out += `<text class="xz-chart__label" x="${r(x0 - 8)}" y="${r(y + bh / 2)}" text-anchor="end" dominant-baseline="middle">${k.esc(labels[i])}</text>`;
      out += `<text class="xz-chart__value" x="${W - 2}" y="${r(y + bh / 2)}" text-anchor="end" dominant-baseline="middle">${k.esc(i ? `${k.axisFmt(v)} \xB7 ${k.pct(v / first)}` : k.axisFmt(v))}</text>`;
      return { label: labels[i], value: v, color: "var(--xz-viz-1)", meta: i ? `${k.pct(v / first)} of ${labels[0]} \xB7 ${k.pct(vals[i - 1] ? v / vals[i - 1] : 0)} of ${labels[i - 1]}` : "Where the funnel starts", x: cx, y, focus: outline(cx - w / 2, y, w, bh) };
    });
    return { out: `${out}</g>`, parts, what: `${n} stages, ${k.pct(vals[n - 1] / first)} reach the last` };
  }
  function waterfall(W, H, k) {
    const { labels, series, totals = [] } = k.data;
    let run = 0;
    const steps = labels.map((label, i) => {
      var _a;
      const v = (_a = series[0]) == null ? void 0 : _a.values[i];
      const total = !!totals[i];
      const from = total ? 0 : run;
      const to = total ? v != null ? v : run : run + (v != null ? v : 0);
      run = to;
      return { label, from, to, v: total ? to : v != null ? v : 0, total };
    });
    const lo = Math.min(0, ...steps.map((s) => Math.min(s.from, s.to)));
    const hi = Math.max(0, ...steps.map((s) => Math.max(s.from, s.to)));
    const x0 = tickWidth(k, lo, hi);
    const x1 = W - 8;
    const y0 = 18;
    const y1 = H - 24;
    const ax = axisY(k, lo, hi, x0, x1, y0, y1);
    const band = (x1 - x0) / steps.length;
    const bw = band * 0.62;
    let out = `${ax.out}<g class="xz-chart__axis" aria-hidden="true">`;
    steps.forEach((s, i) => out += `<text x="${r(x0 + band * (i + 0.5))}" y="${H - 6}" text-anchor="middle">${k.esc(s.label)}</text>`);
    out += "</g><g>";
    const parts = steps.map((s, i) => {
      const x = x0 + band * i + (band - bw) / 2;
      const a = ax.val(s.from);
      const b = ax.val(s.to);
      const kind = s.total ? "total" : s.v >= 0 ? "up" : "down";
      const color = s.total ? "var(--xz-viz-1)" : s.v >= 0 ? "var(--xz-success)" : "var(--xz-danger)";
      if (i) out += `<line class="xz-chart__guide" x1="${r(x - (band - bw))}" x2="${r(x)}" y1="${r(ax.val(s.total ? s.to : s.from))}" y2="${r(ax.val(s.total ? s.to : s.from))}"/>`;
      out += `<rect class="xz-chart__bar${s.v < 0 && !s.total ? " is-negative" : ""}" data-i="${i}" ${rect(x, Math.min(a, b), bw, Math.max(1, Math.abs(b - a)))} style="--_c:${color}"/>`;
      const text = s.total ? k.axisFmt(s.to) : `${s.v >= 0 ? "+" : "\u2212"}${k.axisFmt(Math.abs(s.v))}`;
      out += `<text class="xz-chart__value" x="${r(x + bw / 2)}" y="${r(Math.min(a, b) - 6)}" text-anchor="middle">${k.esc(text)}</text>`;
      return { label: s.label, value: s.total ? s.to : s.v, color, meta: s.total ? "Running total" : `${kind === "up" ? "Adds" : "Takes away"} \xB7 running total ${k.fmt(s.to)}`, x: x + bw / 2, y: Math.min(a, b), focus: outline(x, Math.min(a, b), bw, Math.abs(b - a)) };
    });
    return { out: `${out}</g>`, parts, what: `${steps.length} steps, ending at ${k.fmt(run)}` };
  }
  function treemap(W, H, k) {
    const { labels, series } = k.data;
    const items = labels.map((label, i) => {
      var _a, _b;
      return { label, value: Math.max(0, (_b = (_a = series[0]) == null ? void 0 : _a.values[i]) != null ? _b : 0), i };
    }).filter((d) => d.value > 0).sort((a, b) => b.value - a.value);
    const total = items.reduce((t, d) => t + d.value, 0) || 1;
    const boxes = [];
    let box = { x: 0, y: 0, w: W, h: H };
    let rest = items.slice();
    const worst = (rowItems, side) => {
      const s = rowItems.reduce((t, d) => t + d.area, 0);
      return Math.max(...rowItems.map((d) => Math.max(side * side * d.area / (s * s), s * s / (side * side * d.area))));
    };
    rest.forEach((d) => d.area = d.value / total * W * H);
    while (rest.length) {
      const side = Math.min(box.w, box.h);
      const rowItems = [rest[0]];
      let i = 1;
      while (i < rest.length && worst([...rowItems, rest[i]], side) <= worst(rowItems, side)) rowItems.push(rest[i++]);
      const s = rowItems.reduce((t, d) => t + d.area, 0);
      const thick = s / side;
      let at = 0;
      for (const d of rowItems) {
        const len = d.area / thick;
        boxes.push(box.w >= box.h ? { ...d, x: box.x, y: box.y + at, w: thick, h: len } : { ...d, x: box.x + at, y: box.y, w: len, h: thick });
        at += len;
      }
      box = box.w >= box.h ? { x: box.x + thick, y: box.y, w: box.w - thick, h: box.h } : { x: box.x, y: box.y + thick, w: box.w, h: box.h - thick };
      rest = rest.slice(rowItems.length);
    }
    let out = "<g>";
    const parts = boxes.map((b, n) => {
      const color = k.colorOf(null, n);
      out += `<rect class="xz-chart__tile" data-i="${n}" ${rect(b.x + 1, b.y + 1, b.w - 2, b.h - 2)} style="--_c:${color};fill:${shade(0.45, color)}"/>`;
      if (b.w > 48 && b.h > 34) out += `<text class="xz-chart__cell-text" x="${r(b.x + 8)}" y="${r(b.y + 18)}"><tspan font-weight="600">${k.esc(fit(k, b.label, b.w - 14))}</tspan><tspan x="${r(b.x + 8)}" dy="15">${k.esc(k.axisFmt(b.value))}</tspan></text>`;
      return { label: b.label, value: b.value, color, meta: `${k.pct(b.value / total)} of ${k.fmt(total)}`, x: b.x + b.w / 2, y: b.y + 4, focus: outline(b.x + 1, b.y + 1, b.w - 2, b.h - 2) };
    });
    return { out: `${out}</g>`, parts, what: `${parts.length} parts of ${k.fmt(total)}` };
  }
  function heatmap(W, H, k) {
    var _a, _b;
    const { labels, series } = k.data;
    const cols = series.length;
    const all = series.flatMap((s) => s.values).filter((v) => v != null);
    const lo = (_a = k.cfg.min) != null ? _a : Math.min(...all);
    const hi = (_b = k.cfg.max) != null ? _b : Math.max(...all);
    const x0 = Math.min(W * 0.35, Math.max(...labels.map((l) => k.textWidth(l, k.font))) + 12);
    const y0 = 22;
    const cw = (W - x0) / cols;
    const ch = (H - y0) / labels.length;
    let out = '<g class="xz-chart__axis" aria-hidden="true">';
    series.forEach((s, j) => out += `<text x="${r(x0 + cw * (j + 0.5))}" y="12" text-anchor="middle">${k.esc(s.name)}</text>`);
    labels.forEach((l, i) => out += `<text x="${r(x0 - 8)}" y="${r(y0 + ch * (i + 0.5))}" text-anchor="end" dominant-baseline="middle">${k.esc(l)}</text>`);
    out += "</g><g>";
    const parts = [];
    labels.forEach(
      (l, i) => series.forEach((s, j) => {
        const v = s.values[i];
        const x = x0 + cw * j;
        const y = y0 + ch * i;
        const n = parts.length;
        if (v != null) {
          out += `<rect class="xz-chart__cell" data-i="${n}" ${rect(x + 1, y + 1, cw - 2, ch - 2)} style="fill:${shade((v - lo) / (hi - lo || 1))}"/>`;
          const text = k.axisFmt(v);
          if (cw > k.textWidth(text, k.font) + 6 && ch > 16) out += `<text class="xz-chart__cell-text" x="${r(x + cw / 2)}" y="${r(y + ch / 2)}" text-anchor="middle" dominant-baseline="middle">${k.esc(text)}</text>`;
        }
        parts.push({ label: `${l}, ${s.name}`, value: v, color: v == null ? "transparent" : shade((v - lo) / (hi - lo || 1)), meta: v == null ? "No value" : "", x: x + cw / 2, y, focus: outline(x + 1, y + 1, cw - 2, ch - 2) });
      })
    );
    return { out: `${out}</g>`, parts, step: [1, cols], what: `${labels.length} rows by ${cols} columns, from ${k.fmt(lo)} to ${k.fmt(hi)}` };
  }
  function calendar(W, H, k) {
    var _a;
    const { labels, series } = k.data;
    const byDay = new Map(labels.map((l, i) => {
      var _a2;
      return [l.slice(0, 10), (_a2 = series[0]) == null ? void 0 : _a2.values[i]];
    }));
    const days = [...byDay.keys()].filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
    if (!days.length) return { out: "", parts: [], what: "no days" };
    const utc = (s) => /* @__PURE__ */ new Date(`${s}T00:00:00Z`);
    const start = utc(days[0]);
    start.setUTCDate(start.getUTCDate() - (start.getUTCDay() + 6) % 7);
    const end = utc(days[days.length - 1]);
    const count = Math.round((end - start) / 864e5) + 1;
    const weeks = Math.ceil(count / 7);
    const x0 = 30;
    const y0 = 18;
    const size = Math.max(6, Math.min((W - x0) / weeks, (H - y0) / 7));
    const vals = days.map((d) => byDay.get(d)).filter((v) => v != null);
    const hi = (_a = k.cfg.max) != null ? _a : Math.max(...vals, 1);
    const level = (v) => v == null || v <= 0 ? 0 : Math.min(4, Math.ceil(v / hi * 4));
    const month = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
    const long = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
    let out = '<g class="xz-chart__axis" aria-hidden="true">';
    ["Mon", "Wed", "Fri"].forEach((d, i) => out += `<text x="0" y="${r(y0 + size * (i * 2 + 0.5))}" dominant-baseline="middle">${d}</text>`);
    let lastMonth = -1;
    let lastWeek = -9;
    out += '</g><g class="xz-chart__axis" aria-hidden="true">';
    const parts = [];
    let cells = "";
    for (let n = 0; n < weeks * 7; n++) {
      const day = new Date(start.getTime() + n * 864e5);
      const key = day.toISOString().slice(0, 10);
      const wk = Math.floor(n / 7);
      const wd = n % 7;
      const shown = new Date(Math.max(day.getTime(), utc(days[0]).getTime()));
      if (wd === 0 && shown.getUTCMonth() !== lastMonth && shown <= end && (lastMonth < 0 || shown.getUTCDate() <= 7)) {
        if (lastMonth < 0 || wk - lastWeek >= 3) out += `<text x="${r(x0 + wk * size)}" y="10">${month.format(shown)}</text>`;
        lastMonth = shown.getUTCMonth();
        lastWeek = wk;
      }
      const x = x0 + wk * size;
      const y = y0 + wd * size;
      const v = byDay.get(key);
      const inside = key >= days[0] && key <= days[days.length - 1];
      if (inside) cells += `<rect class="xz-chart__cell" data-i="${parts.length}" ${rect(x + 1, y + 1, size - 2, size - 2)} rx="2" style="fill:${level(v) ? shade(level(v) / 4) : "var(--xz-surface-2)"}"/>`;
      parts.push({ label: long.format(day), value: inside ? v != null ? v : null : null, color: shade(level(v) / 4), meta: inside ? v == null ? "No value" : "" : "Outside the range", x: x + size / 2, y, focus: inside ? outline(x + 1, y + 1, size - 2, size - 2) : "" });
    }
    out += `</g><g>${cells}</g>`;
    return { out, parts, step: [7, 1], first: Math.round((utc(days[0]) - start) / 864e5), what: `${days.length} days, up to ${k.fmt(hi)} a day` };
  }
  function gauge(W, H, k) {
    var _a, _b;
    const { labels, series } = k.data;
    const n = Math.max(1, labels.length);
    const lo = (_a = k.cfg.min) != null ? _a : 0;
    const vals = labels.map((_, i) => {
      var _a2, _b2;
      return (_b2 = (_a2 = series[0]) == null ? void 0 : _a2.values[i]) != null ? _b2 : 0;
    });
    const hi = (_b = k.cfg.max) != null ? _b : scaleOf(lo, Math.max(...vals)).hi;
    const bands = (k.attr("bands") || "").split(",").map(Number).filter((x) => !Number.isNaN(x));
    const cw = W / n;
    const R = Math.max(20, Math.min(cw / 2 - 8, H - 44));
    const t = R * 0.22;
    const A = Math.PI / 2;
    let out = "";
    const parts = vals.map((v, i) => {
      const cx = cw * (i + 0.5);
      const cy = Math.min(H - 34, (H + R) / 2);
      const at = (x) => -A + Math.max(0, Math.min(1, (x - lo) / (hi - lo || 1))) * Math.PI;
      out += `<path class="xz-chart__track" d="${k.arcPath(cx, cy, R - t, R, -A, A)}"/>`;
      if (bands.length) {
        const edges = [lo, ...bands, hi];
        const tones = ["var(--xz-danger)", "var(--xz-warning)", "var(--xz-success)", "var(--xz-viz-1)"];
        edges.slice(1).forEach((e, b) => out += `<path class="xz-chart__band-ring" d="${k.arcPath(cx, cy, R + 3, R + 7, at(edges[b]), at(e))}" style="fill:${tones[Math.min(b, 3)]}"/>`);
      }
      out += `<path class="xz-chart__slice" data-i="${i}" d="${k.arcPath(cx, cy, R - t, R, -A, Math.max(-A + 0.01, at(v)))}" style="--_c:var(--xz-viz-1)"/>`;
      out += `<g class="xz-chart__total" aria-hidden="true"><text x="${r(cx)}" y="${r(cy - 6)}" text-anchor="middle">${k.esc(k.fmt(v))}</text><text class="xz-chart__total-label" x="${r(cx)}" y="${r(cy + 14)}" text-anchor="middle">${k.esc(labels[i] || "")}</text></g>`;
      out += `<g class="xz-chart__axis" aria-hidden="true"><text x="${r(cx - R + t / 2)}" y="${r(cy + 14)}" text-anchor="middle">${k.esc(k.axisFmt(lo))}</text><text x="${r(cx + R - t / 2)}" y="${r(cy + 14)}" text-anchor="middle">${k.esc(k.axisFmt(hi))}</text></g>`;
      return { label: labels[i] || "Value", value: v, color: "var(--xz-viz-1)", meta: `${k.pct((v - lo) / (hi - lo || 1))} of the way from ${k.fmt(lo)} to ${k.fmt(hi)}`, x: cx, y: cy - R, focus: `<path class="xz-chart__ring" d="${k.arcPath(cx, cy, R + 9, R + 11, -A, at(v))}" style="--_c:var(--xz-text)"/>` };
    });
    return { out, parts, what: `${n} ${n > 1 ? "gauges" : "gauge"} from ${k.fmt(lo)} to ${k.fmt(hi)}` };
  }
  function scatter(W, H, k) {
    const { labels, series } = k.data;
    const [sx, sy, sz] = series;
    const pts = labels.map((label, i) => ({ label, x: sx == null ? void 0 : sx.values[i], y: sy == null ? void 0 : sy.values[i], z: sz == null ? void 0 : sz.values[i], i })).filter((p) => p.x != null && p.y != null);
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const zMax = Math.max(1, ...pts.map((p) => {
      var _a;
      return (_a = p.z) != null ? _a : 0;
    }));
    const ylo = Math.min(...ys);
    const yhi = Math.max(...ys);
    const x0 = tickWidth(k, ylo, yhi);
    const x1 = W - 12;
    const y0 = 12;
    const y1 = H - 40;
    const ax = axisY(k, ylo, yhi, x0, x1, y0, y1);
    const xsc = scaleOf(Math.min(...xs), Math.max(...xs), { count: Math.max(3, Math.min(6, Math.floor((x1 - x0) / 72))), zero: false });
    const px = (v) => x0 + (v - xsc.lo) / (xsc.hi - xsc.lo || 1) * (x1 - x0);
    let out = `${ax.out}<g class="xz-chart__grid" aria-hidden="true">`;
    for (const t of xsc.ticks) out += `<line x1="${r(px(t))}" x2="${r(px(t))}" y1="${y0}" y2="${y1}"/><text x="${r(px(t))}" y="${y1 + 16}" text-anchor="middle">${k.esc(k.axisFmt(t))}</text>`;
    out += `</g><g class="xz-chart__axis" aria-hidden="true"><text x="${r((x0 + x1) / 2)}" y="${H - 4}" text-anchor="middle">${k.esc((sx == null ? void 0 : sx.name) || "")}</text><text x="${x0}" y="${y0 - 2}" text-anchor="start" dy="-2">${k.esc((sy == null ? void 0 : sy.name) || "")}</text></g><g class="xz-chart__series" style="--_c:var(--xz-viz-1)">`;
    const parts = pts.sort((a, b) => a.x - b.x).map((p, n) => {
      var _a, _b;
      const rad = sz ? 4 + 18 * Math.sqrt(Math.max(0, (_a = p.z) != null ? _a : 0) / zMax) : 5;
      const cx = px(p.x);
      const cy = ax.val(p.y);
      out += `<circle class="xz-chart__dot" data-i="${n}" cx="${r(cx)}" cy="${r(cy)}" r="${r(rad)}"/>`;
      return { label: p.label, value: p.y, color: "var(--xz-viz-1)", meta: `${sx == null ? void 0 : sx.name}: ${k.fmt(p.x)} \xB7 ${sy == null ? void 0 : sy.name}: ${k.fmt(p.y)}${sz ? ` \xB7 ${sz.name}: ${k.fmt((_b = p.z) != null ? _b : 0)}` : ""}`, x: cx, y: cy - rad, focus: `<circle class="xz-chart__outline" cx="${r(cx)}" cy="${r(cy)}" r="${r(rad + 3)}"/>` };
    });
    return { out: `${out}</g>`, parts, what: `${parts.length} points, ${sx == null ? void 0 : sx.name} across and ${sy == null ? void 0 : sy.name} up${sz ? `, sized by ${sz.name}` : ""}` };
  }
  function sankey(W, H, k) {
    const links = (k.data.links || []).filter((l) => l.value > 0 && l.from !== l.to);
    const names = [...new Set(links.flatMap((l) => [l.from, l.to]))];
    const node = new Map(names.map((name) => [name, { name, inn: 0, out: 0, depth: 0, links: [], ins: [] }]));
    for (const l of links) {
      node.get(l.from).out += l.value;
      node.get(l.to).inn += l.value;
      node.get(l.from).links.push(l);
      node.get(l.to).ins.push(l);
    }
    for (let pass = 0; pass < names.length; pass++) for (const l of links) node.get(l.to).depth = Math.max(node.get(l.to).depth, node.get(l.from).depth + 1);
    const cols = Math.max(...[...node.values()].map((d) => d.depth)) + 1;
    const nw = 10;
    const gap = 10;
    const columns = Array.from({ length: cols }, (_, c) => [...node.values()].filter((d) => d.depth === c));
    const size = (d) => Math.max(d.inn, d.out);
    const scale = Math.min(...columns.map((list) => (H - gap * (list.length - 1)) / (list.reduce((t, d) => t + size(d), 0) || 1)));
    const xAt = (c) => cols === 1 ? 0 : c * (W - nw) / (cols - 1);
    for (const list of columns) {
      let y = (H - (list.reduce((t, d) => t + size(d), 0) * scale + gap * (list.length - 1))) / 2;
      for (const d of list) {
        d.x = xAt(d.depth);
        d.y = y;
        d.h = Math.max(2, size(d) * scale);
        d.sy = y;
        d.ty = y;
        y += d.h + gap;
      }
    }
    names.forEach((n, i) => node.get(n).color = k.colorOf(null, i));
    let out = '<g class="xz-chart__links">';
    const parts = [];
    for (const d of [...node.values()].sort((a, b) => a.depth - b.depth || a.y - b.y)) {
      for (const l of d.links.sort((a, b) => node.get(a.to).y - node.get(b.to).y)) {
        const t = node.get(l.to);
        const h = l.value * scale;
        const x0 = d.x + nw;
        const x1 = t.x;
        const a0 = d.sy;
        const b0 = t.ty;
        d.sy += h;
        t.ty += h;
        const mx = (x0 + x1) / 2;
        const path = `M${r(x0)} ${r(a0)}C${r(mx)} ${r(a0)} ${r(mx)} ${r(b0)} ${r(x1)} ${r(b0)}V${r(b0 + h)}C${r(mx)} ${r(b0 + h)} ${r(mx)} ${r(a0 + h)} ${r(x0)} ${r(a0 + h)}Z`;
        out += `<path class="xz-chart__link" data-i="${parts.length}" d="${path}" style="--_c:${d.color}"/>`;
        parts.push({ label: `${l.from} \u2192 ${l.to}`, value: l.value, color: d.color, meta: `${k.pct(l.value / (d.out || 1))} of ${l.from}`, x: mx, y: (a0 + b0) / 2, focus: `<path class="xz-chart__outline" d="${path}"/>` });
      }
    }
    out += "</g><g>";
    for (const d of node.values()) {
      out += `<rect class="xz-chart__node" ${rect(d.x, d.y, nw, d.h)} style="--_c:${d.color}"/>`;
      const end = d.depth === cols - 1;
      out += `<text class="xz-chart__cell-text" x="${r(end ? d.x - 6 : d.x + nw + 6)}" y="${r(d.y + d.h / 2)}" text-anchor="${end ? "end" : "start"}" dominant-baseline="middle">${k.esc(d.name)} <tspan class="xz-chart__muted">${k.esc(k.axisFmt(size(d)))}</tspan></text>`;
    }
    return { out: `${out}</g>`, parts, what: `${links.length} flows between ${names.length} stages` };
  }

  // src/js/shared.js
  var $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  var fire = (el, type, detail, cancelable = false) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable, detail }));
  var esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var uid = 0;
  var nextId = (p) => `xz-${p}-s${++uid}`;
  var query = (q) => typeof matchMedia === "function" ? matchMedia(q) : { matches: false, addEventListener() {
  } };
  var reducedQuery = query("(prefers-reduced-motion: reduce)");
  var fineQuery = query("(pointer: fine)");
  var motionOn = () => !reducedQuery.matches && document.documentElement.getAttribute("data-xz-motion") !== "off";
  var motionListeners = /* @__PURE__ */ new Set();
  var onMotion = (cb) => motionListeners.add(cb);
  var notifyMotion = () => {
    const on = motionOn();
    motionListeners.forEach((cb) => cb(on));
  };
  reducedQuery.addEventListener("change", notifyMotion);
  function watch(el, cb, options = {}) {
    if (typeof IntersectionObserver !== "function") {
      cb(true);
      return null;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => cb(e.isIntersecting, e)), options);
    io.observe(el);
    return io;
  }
  function perFrame(fn) {
    let frame = 0;
    return () => {
      if (!frame) frame = requestAnimationFrame(() => (frame = 0, fn()));
    };
  }
  var isRtl = (el = document.documentElement) => getComputedStyle(el).direction === "rtl";
  function dirKey(e, el) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return null;
    const forward = e.key === "ArrowRight";
    return forward !== isRtl(el) ? "next" : "prev";
  }

  // src/js/charts/index.js
  var TYPES = ["bar", "line", "area", "combo", "donut", "pie", "radar", "radial", ...MORE];
  var TAU = Math.PI * 2;
  var MAX_SLICES = 8;
  var ctx2d = null;
  var textWidth = (text, font) => {
    ctx2d || (ctx2d = document.createElement("canvas").getContext("2d"));
    ctx2d.font = font;
    return ctx2d.measureText(String(text)).width;
  };
  var colorOf = (c, i) => {
    const name = c || `viz-${i % 8 + 1}`;
    return /^viz-\d+$/.test(name) ? `var(--xz-${name})` : name;
  };
  var round = (n) => Math.round(n * 10) / 10;
  function readTable(table) {
    var _a, _b, _c;
    const head = ((_a = table.tHead) == null ? void 0 : _a.rows[0]) || table.rows[0];
    if (!head) return { labels: [], series: [] };
    const series = Array.from(head.cells).slice(1).map((th, i) => ({ name: th.textContent.trim(), color: th.getAttribute("data-xz-color") || "", as: th.getAttribute("data-xz-type") || "", axis: th.getAttribute("data-xz-axis") || "", format: th.getAttribute("data-xz-chart-format") || "", dashed: th.getAttribute("data-xz-style") === "dashed", values: [], i }));
    const labels = [];
    const totals = [];
    const links = [];
    for (const tr of Array.from(((_b = table.tBodies[0]) == null ? void 0 : _b.rows) || [])) {
      const cells = Array.from(tr.cells);
      if (!cells.length) continue;
      labels.push(cells[0].textContent.trim());
      totals.push(tr.hasAttribute("data-xz-total"));
      if (cells.length > 2) links.push({ from: cells[0].textContent.trim(), to: cells[1].textContent.trim(), value: parseValue((_c = cells[2].getAttribute("data-value")) != null ? _c : cells[2].textContent) });
      series.forEach((s, i) => {
        var _a2;
        const c = cells[i + 1];
        s.values.push(c ? parseValue((_a2 = c.getAttribute("data-value")) != null ? _a2 : c.textContent) : null);
      });
    }
    return { labels, series, totals, links };
  }
  function normalize(data) {
    const labels = (data.labels || []).map(String);
    const series = (data.series || []).map((s, i) => {
      var _a;
      return {
        name: String((_a = s.name) != null ? _a : `Series ${i + 1}`),
        color: colorOf(s.color, i),
        as: s.as || s.type || "",
        axis: s.axis || "",
        format: s.format || "",
        dashed: Boolean(s.dashed) || s.style === "dashed",
        values: labels.map((_, j) => {
          var _a2;
          const v = (_a2 = s.values) == null ? void 0 : _a2[j];
          return v == null || Number.isNaN(Number(v)) ? null : Number(v);
        })
      };
    });
    const links = (data.links || []).map((l) => ({ from: String(l.from), to: String(l.to), value: Number(l.value) || 0 }));
    return { labels, series, totals: data.totals || [], links };
  }
  var tipEl = null;
  function tip() {
    if (tipEl == null ? void 0 : tipEl.isConnected) return tipEl;
    tipEl = document.createElement("div");
    tipEl.className = "xz-chart-tip";
    tipEl.setAttribute("aria-hidden", "true");
    tipEl.hidden = true;
    document.body.append(tipEl);
    return tipEl;
  }
  function placeTip(x, y) {
    const t = tip();
    const vw = document.documentElement.clientWidth;
    const r2 = t.getBoundingClientRect();
    let top = y - r2.height - 12;
    if (top < 8) top = y + 16;
    t.style.left = `${Math.max(8, Math.min(x - r2.width / 2, vw - r2.width - 8))}px`;
    t.style.top = `${top}px`;
  }
  function chart(el, options = {}) {
    var _a;
    if (!el) return null;
    if (el.xzChart && !Object.keys(options).length) return el.xzChart;
    (_a = el.xzChart) == null ? void 0 : _a.destroy();
    el.xzChart = create(el, options);
    return el.xzChart;
  }
  function create(fig, options) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    fig.classList.add("xz-chart");
    const id = nextId("chart");
    const attr = (n) => fig.getAttribute(`data-xz-chart-${n}`);
    const flag = (n) => {
      const v = attr(n);
      return v !== null && v !== "false" && v !== "off";
    };
    const type = TYPES.includes(options.type) ? options.type : TYPES.includes(fig.getAttribute("data-xz-chart")) ? fig.getAttribute("data-xz-chart") : "bar";
    const curve = options.curve || attr("curve");
    const expand = (_a = options.expand) != null ? _a : flag("expand");
    const cfg = {
      type,
      round: type === "donut" || type === "pie" || type === "radial",
      more: MORE.includes(type),
      stacked: expand || ((_b = options.stacked) != null ? _b : flag("stacked")),
      expand,
      gradient: (_c = options.gradient) != null ? _c : flag("gradient"),
      horizontal: type === "bar" && ((_d = options.horizontal) != null ? _d : flag("horizontal")),
      curve: curve === "smooth" || curve === "step" ? curve : "",
      showValues: (_e = options.values) != null ? _e : flag("values"),
      patterns: (_f = options.patterns) != null ? _f : flag("patterns"),
      legend: (_g = options.legend) != null ? _g : attr("legend") !== "off",
      zero: (_h = options.zero) != null ? _h : type === "bar" || type === "area" || attr("zero") !== "false",
      min: (_i = options.min) != null ? _i : attr("min") !== null ? Number(attr("min")) : null,
      max: (_j = options.max) != null ? _j : attr("max") !== null ? Number(attr("max")) : null,
      empty: options.empty || attr("empty") || "No data to show yet.",
      // The last n categories are a forecast: a shaded stretch, dashed lines and paler bars.
      forecast: Math.max(0, Math.floor(Number((_k = options.forecast) != null ? _k : attr("forecast")) || 0)),
      forecastLabel: options.forecastLabel || attr("forecast-label") || "Forecast",
      // A line across the plot at one value, such as a monthly target.
      target: (_l = options.target) != null ? _l : attr("target") !== null && attr("target") !== "" ? parseValue(attr("target")) : null,
      targetLabel: options.targetLabel || attr("target-label") || "Target"
    };
    const fmtName = options.format || attr("format") || "number";
    const fmt = formatter(fmtName);
    const axisFmt = formatter(options.axisFormat || attr("axis-format") || fmtName, { axis: true });
    const pct = formatter("percent");
    const caption = fig.querySelector(":scope > figcaption");
    const table = fig.querySelector(":scope > table, :scope > .xz-table-wrap > table");
    const json = fig.querySelector(":scope > script.xz-chart__data");
    const source = () => {
      if (options.data || options.labels) return options.data || { labels: options.labels, series: options.series };
      if (json) {
        try {
          return JSON.parse(json.textContent);
        } catch {
          console.warn("[Xsenze] The chart data is not valid JSON.");
        }
      }
      return table ? readTable(table) : { labels: [], series: [] };
    };
    let data = normalize(source());
    const made = [];
    const add = (node, before) => {
      fig.insertBefore(node, before || null);
      made.push(node);
      return node;
    };
    const after = caption ? caption.nextSibling : fig.firstChild;
    const legend = add(Object.assign(document.createElement("div"), { className: "xz-chart__legend" }), after);
    const plot = add(Object.assign(document.createElement("div"), { className: "xz-chart__plot" }), legend.nextSibling);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "xz-chart__svg");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-roledescription", "chart");
    svg.setAttribute("tabindex", "0");
    svg.setAttribute("focusable", "true");
    plot.append(svg);
    const live = add(Object.assign(document.createElement("div"), { className: "xz-sr-only" }), plot.nextSibling);
    live.setAttribute("aria-live", "polite");
    let toggle = null;
    if (table) {
      table.id || (table.id = `${id}-table`);
      table.classList.add("xz-chart__table");
      const wrap = table.closest(".xz-table-wrap") || table;
      toggle = add(Object.assign(document.createElement("button"), { type: "button", className: "xz-chart__toggle", textContent: "Show table" }), wrap);
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", table.id);
      toggle.addEventListener("click", () => {
        const on = !fig.classList.contains("is-table-shown");
        fig.classList.toggle("is-table-shown", on);
        toggle.setAttribute("aria-expanded", String(on));
        toggle.textContent = on ? "Hide table" : "Show table";
      });
    }
    fig.classList.add("is-ready");
    const hidden = /* @__PURE__ */ new Set();
    let geom = null;
    let active = null;
    const keys = () => cfg.more ? [] : cfg.round ? sliceList().map((s) => ({ name: s.label, color: s.color, key: s.key })) : data.series.map((s, i) => ({ name: s.name, color: s.color, key: i, ghost: (s.as === "budget" || s.as === "target") && !cfg.round }));
    const drawLegend = () => {
      const list = keys();
      legend.hidden = !cfg.legend || list.length < 2;
      legend.innerHTML = list.map((k, n) => `<button type="button" class="xz-chart__key" data-key="${k.key}" aria-pressed="${!hidden.has(k.key)}"><i class="xz-chart__swatch${k.ghost ? " xz-chart__swatch--ghost" : cfg.patterns ? ` xz-chart__swatch--p${n % 6}` : ""}" style="--_c:${k.color}"></i>${esc(k.name)}</button>`).join("");
    };
    legend.addEventListener("click", (e) => {
      const b = e.target.closest(".xz-chart__key");
      if (!b) return;
      const key = cfg.round ? b.dataset.key : Number(b.dataset.key);
      if (hidden.has(key)) hidden.delete(key);
      else hidden.add(key);
      b.setAttribute("aria-pressed", String(!hidden.has(key)));
      active = null;
      hideTip();
      draw();
      fire(fig, "xz:legend", { series: b.textContent.trim(), visible: !hidden.has(key) });
    });
    function sliceList() {
      const s = data.series[0];
      if (!s) return [];
      let slices = data.labels.map((label, i) => {
        var _a2;
        return { label, value: Math.max(0, (_a2 = s.values[i]) != null ? _a2 : 0), color: colorOf(null, i), key: label, i };
      });
      slices.sort((a, b) => b.value - a.value);
      if (slices.length > MAX_SLICES) {
        const rest = slices.slice(MAX_SLICES - 1);
        slices = slices.slice(0, MAX_SLICES - 1).concat({ label: "Other", value: rest.reduce((t, r2) => t + r2.value, 0), color: "var(--xz-viz-8)", key: "Other", i: -1, parts: rest.length });
      }
      return slices.map((sl, n) => ({ ...sl, color: sl.key === "Other" ? sl.color : colorOf(null, n) }));
    }
    const patternDefs = (list) => !cfg.patterns ? "" : `<defs>${list.map((c, n) => {
      const v = n % 6;
      const mark = ["", '<path d="M0 6 6 0" />', '<circle cx="3" cy="3" r="1.1" />', '<path d="M0 3h6M3 0v6" />', '<path d="M0 1.5h6M0 4.5h6" />', '<path d="M1.5 0v6M4.5 0v6" />'][v];
      return `<pattern id="${id}-p${n}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" style="fill:${c}"/>${mark ? `<g class="xz-chart__pattern-mark">${mark}</g>` : ""}</pattern>`;
    }).join("")}</defs>`;
    const fillOf = (color, n) => cfg.patterns && n % 6 ? `url(#${id}-p${n})` : color;
    function draw() {
      const W = Math.round(plot.clientWidth);
      const H = Math.round(plot.clientHeight);
      if (!W || !H) return;
      const cs = getComputedStyle(fig);
      const font = `12px ${cs.fontFamily}`;
      const radius = parseFloat(cs.getPropertyValue("--xz-chart-radius")) || 0;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("width", W);
      svg.setAttribute("height", H);
      svg.classList.toggle("is-horizontal", cfg.horizontal);
      const visible = data.series.map((s, i) => ({ ...s, i })).filter((s) => !hidden.has(s.i));
      const hasData = cfg.more ? type === "sankey" ? data.links.some((l) => l.value > 0) : data.series.some((s) => s.values.some((v) => v != null)) : cfg.round ? sliceList().some((s) => s.value > 0 && !hidden.has(s.key)) : visible.some((s) => s.values.some((v) => v != null));
      fig.classList.toggle("is-empty", !hasData);
      if (!hasData) {
        geom = null;
        svg.innerHTML = `<text class="xz-chart__empty" x="${W / 2}" y="${H / 2}" text-anchor="middle" dominant-baseline="middle">${esc(cfg.empty)}</text>`;
        svg.setAttribute("aria-label", `${(caption == null ? void 0 : caption.textContent.trim()) || "Chart"}. ${cfg.empty}`);
        return;
      }
      svg.innerHTML = cfg.more ? drawBusiness(W, H, font) : type === "radial" ? drawRadial(W, H) : cfg.round ? drawRound(W, H) : type === "radar" ? drawRadar(W, H, visible, font) : drawCartesian(W, H, visible, font, radius);
      svg.setAttribute("aria-label", summary());
      if (active) showActive(false);
    }
    function drawBusiness(W, H, font) {
      const res = drawMore(type, W, H, { data, cfg, esc, fmt, axisFmt, pct, textWidth, font, colorOf, arcPath, attr });
      geom = { kind: "boxes", parts: res.parts, step: res.step || [1, 0], first: res.first || 0, what: res.what };
      return `${res.out}<g class="xz-chart__focus" aria-hidden="true"></g>`;
    }
    function summary() {
      const name = (caption == null ? void 0 : caption.textContent.trim()) || "Chart";
      if (cfg.more) return `${name}. ${type} chart, ${(geom == null ? void 0 : geom.what) || ""}. Use the arrow keys to read each value.`;
      const kind = cfg.round || type === "radar" ? `${type} chart` : `${cfg.horizontal ? "horizontal " : ""}${cfg.expand ? "100% stacked " : cfg.stacked ? "stacked " : ""}${type} chart`;
      const what = cfg.round ? `${sliceList().length} ${type === "radial" ? "rings" : "parts"}` : `${data.labels.length} points, ${data.series.length} series`;
      const extra = cfg.round ? "" : `${cfg.target != null && !cfg.expand ? ` ${cfg.targetLabel} ${fmt(cfg.target)}.` : ""}${cfg.forecast ? ` The last ${Math.min(cfg.forecast, data.labels.length - 1)} are a ${cfg.forecastLabel.toLowerCase()}.` : ""}`;
      return `${name}. ${kind}, ${what}.${extra} Use the arrow keys to read each value.`;
    }
    function drawCartesian(W, H, visible, font, radius) {
      var _a2;
      const n = data.labels.length;
      if (cfg.expand) {
        const totals = data.labels.map((_, i) => visible.reduce((t, s) => {
          var _a3;
          return t + Math.max(0, (_a3 = s.values[i]) != null ? _a3 : 0);
        }, 0));
        visible = visible.map((s) => ({ ...s, raw: s.values, values: s.values.map((v, i) => v == null || !totals[i] ? null : Math.max(0, v) / totals[i]) }));
      }
      const combo = cfg.type === "combo";
      const ends = combo ? visible.filter((s) => s.as === "line" && s.axis === "end") : [];
      const main = combo ? visible.filter((s) => !ends.includes(s)) : visible;
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = 0; i < n; i++) {
        if (cfg.stacked && cfg.type !== "line") {
          let pos = 0;
          let neg = 0;
          for (const s of main) {
            const v = (_a2 = s.values[i]) != null ? _a2 : 0;
            if (s.as === "budget" || s.as === "target") {
              hi = Math.max(hi, v);
              continue;
            }
            if (v >= 0) pos += v;
            else neg += v;
          }
          lo = Math.min(lo, neg);
          hi = Math.max(hi, pos);
        } else
          for (const s of main) {
            const v = s.values[i];
            if (v == null) continue;
            lo = Math.min(lo, v);
            hi = Math.max(hi, v);
          }
      }
      const endVals = ends.flatMap((s) => s.values).filter((v) => v != null);
      const sc2 = endVals.length ? scaleOf(Math.min(...endVals), Math.max(...endVals), { count: Math.max(3, Math.min(6, Math.floor(H / 56))), zero: true }) : null;
      const fmt2 = sc2 ? formatter(ends[0].format || fmtName, { axis: true }) : null;
      const target = cfg.target != null && Number.isFinite(cfg.target) && !cfg.expand ? cfg.target : null;
      if (target != null) {
        lo = Math.min(lo, target);
        hi = Math.max(hi, target);
      }
      if (cfg.min != null) lo = cfg.min;
      if (cfg.max != null) hi = cfg.max;
      if (cfg.expand) [lo, hi] = [0, 1];
      const sc = scaleOf(lo, hi, { count: Math.max(3, Math.min(6, Math.floor((cfg.horizontal ? W : H) / 56))), zero: cfg.zero });
      const tickText = sc.ticks.map(cfg.expand ? formatter("percent", { axis: true }) : axisFmt);
      const catWidth = Math.max(...data.labels.map((l) => textWidth(l, font)), 0);
      const pad = 8;
      let x0;
      let x1;
      let y0;
      let y1;
      if (cfg.horizontal) {
        x0 = Math.min(Math.ceil(catWidth) + 12, W * 0.4);
        x1 = W - Math.max(pad, textWidth(tickText[tickText.length - 1], font) / 2 + 2);
        y0 = pad;
        y1 = H - 22;
      } else {
        x0 = Math.ceil(Math.max(...tickText.map((t) => textWidth(t, font)))) + 12;
        x1 = W - pad - (sc2 ? Math.ceil(Math.max(...sc2.ticks.map((t) => textWidth(fmt2(t), font)))) + 10 : 0);
        y0 = pad + 4;
        y1 = H - 24;
      }
      const span = sc.hi - sc.lo || 1;
      const val2 = sc2 ? (v) => y1 - (v - sc2.lo) / (sc2.hi - sc2.lo || 1) * (y1 - y0) : null;
      const val = cfg.horizontal ? (v) => x0 + (v - sc.lo) / span * (x1 - x0) : (v) => y1 - (v - sc.lo) / span * (y1 - y0);
      const band = (cfg.horizontal ? y1 - y0 : x1 - x0) / Math.max(1, n);
      const bandStart = (i) => (cfg.horizontal ? y0 : x0) + i * band;
      const center = (i) => bandStart(i) + band / 2;
      let out = patternDefs(visible.map((s) => s.color));
      out += '<g class="xz-chart__grid" aria-hidden="true">';
      sc.ticks.forEach((t, k) => {
        const p = round(val(t));
        if (cfg.horizontal) out += `<line x1="${p}" x2="${p}" y1="${y0}" y2="${y1}"${t === 0 ? ' class="is-zero"' : ""}/><text x="${p}" y="${H - 6}" text-anchor="middle">${esc(tickText[k])}</text>`;
        else out += `<line x1="${x0}" x2="${x1}" y1="${p}" y2="${p}"${t === 0 ? ' class="is-zero"' : ""}/><text x="${x0 - 8}" y="${p}" text-anchor="end" dominant-baseline="middle">${esc(tickText[k])}</text>`;
      });
      if (sc2) sc2.ticks.forEach((t) => out += `<text x="${x1 + 8}" y="${round(val2(t))}" dominant-baseline="middle">${esc(fmt2(t))}</text>`);
      out += "</g>";
      const step = cfg.horizontal ? Math.max(1, Math.ceil(16 / band)) : Math.max(1, Math.ceil((catWidth + 12) / band));
      out += '<g class="xz-chart__axis" aria-hidden="true">';
      const lastKept = (n - 1) % step ? Math.floor((n - 1) / step) * step : -1;
      data.labels.forEach((l, i) => {
        if (i % step && i !== n - 1 || i === lastKept) return;
        if (cfg.horizontal) out += `<text x="${x0 - 8}" y="${round(center(i))}" text-anchor="end" dominant-baseline="middle">${esc(l)}</text>`;
        else out += `<text x="${round(center(i))}" y="${H - 6}" text-anchor="middle">${esc(l)}</text>`;
      });
      out += "</g>";
      const fc = Math.min(cfg.forecast, n - 1);
      const fStart = fc > 0 ? n - fc : n;
      if (fc > 0) {
        const a = bandStart(fStart);
        const label = esc(cfg.forecastLabel);
        out += cfg.horizontal ? `<g class="xz-chart__forecast" aria-hidden="true"><rect x="${x0}" y="${round(a)}" width="${round(x1 - x0)}" height="${round((cfg.horizontal ? y1 : x1) - a)}"/><text x="${round(x1 - 4)}" y="${round(a + 12)}" text-anchor="end">${label}</text></g>` : `<g class="xz-chart__forecast" aria-hidden="true"><rect x="${round(a)}" y="${y0}" width="${round(x1 - a)}" height="${y1 - y0}"/><text x="${round(a + 6)}" y="${y0 + 12}">${label}</text></g>`;
      }
      const cats = data.labels.map((label, i) => ({ label, i, at: center(i), band: [bandStart(i), bandStart(i) + band], items: [], forecast: i >= fStart }));
      if (cfg.type === "bar" || combo) {
        const all = combo ? visible.filter((s) => s.as !== "line") : visible;
        const budgets = all.filter((s) => s.as === "budget" || s.as === "target");
        const bars = all.filter((s) => s.as !== "budget" && s.as !== "target");
        const inner = band * (budgets.length ? 0.8 : 0.72);
        budgets.forEach((s) => {
          out += `<g class="xz-chart__series is-budget" style="--_c:${s.color}">`;
          s.values.forEach((v, i) => {
            if (v == null) return;
            const a = val(0);
            const b = val(v);
            const start = bandStart(i) + (band - inner) / 2;
            const shape = cfg.horizontal ? barPath(Math.min(a, b), start, Math.abs(b - a), inner, 0, "", true) : barPath(start, Math.min(a, b), inner, Math.abs(b - a), 0, "", false);
            out += `<path class="xz-chart__budget" d="${shape}"/>`;
            cats[i].items.push({ s: s.i, name: s.name, color: s.color, value: v, x: cfg.horizontal ? Math.max(a, b) : start + inner / 2, y: cfg.horizontal ? start + inner / 2 : Math.min(a, b), budget: true });
          });
          out += "</g>";
        });
        const plan = budgets[0];
        const groups = cfg.stacked ? 1 : bars.length;
        const gap = groups > 1 ? Math.min(4, inner * 0.08) : 0;
        const fill = budgets.length ? inner * 0.56 : inner;
        const bw = Math.max(1, (fill - gap * (groups - 1)) / groups);
        const pos = new Array(n).fill(0);
        const neg = new Array(n).fill(0);
        bars.forEach((s, k) => {
          out += `<g class="xz-chart__series" style="--_c:${s.color}">`;
          s.values.forEach((v, i) => {
            var _a3;
            if (v == null) return;
            let from = 0;
            if (cfg.stacked) {
              from = v >= 0 ? pos[i] : neg[i];
              if (v >= 0) pos[i] += v;
              else neg[i] += v;
            }
            const a = val(from);
            const b = val(from + v);
            const start = bandStart(i) + (band - fill) / 2 + (cfg.stacked ? 0 : k * (bw + gap));
            const r2 = Math.min(radius, bw / 2, Math.abs(b - a) / 2);
            const shape = cfg.horizontal ? barPath(Math.min(a, b), start, Math.abs(b - a), bw, r2, v >= 0 ? "end" : "start", true) : barPath(start, Math.min(a, b), bw, Math.abs(b - a), r2, v >= 0 ? "top" : "bottom", false);
            const neg_ = v < 0 ? " is-negative" : "";
            const limit = plan == null ? void 0 : plan.values[i];
            const spend = (plan == null ? void 0 : plan.as) === "budget";
            const over = spend && bars.length === 1 && limit != null && v > limit;
            if (plan && bars.length === 1 && limit != null) {
              const what = plan.name.toLowerCase();
              cats[i].note = spend ? v > limit ? `${fmt(v - limit)} over ${what}` : `${fmt(limit - v)} left of ${what}` : v >= limit ? `${fmt(v - limit)} above ${what}` : `${fmt(limit - v)} short of ${what}`;
            }
            out += `<path class="xz-chart__bar${neg_}${over ? " is-over" : ""}${i >= fStart ? " is-forecast" : ""}" d="${shape}" style="fill:${over ? "var(--xz-danger)" : fillOf(s.color, visible.indexOf(s))}"/>`;
            if (cfg.showValues && !cfg.stacked) {
              const label = esc(axisFmt(v));
              out += cfg.horizontal ? `<text class="xz-chart__value" x="${round(Math.max(a, b) + 6)}" y="${round(start + bw / 2)}" dominant-baseline="middle">${label}</text>` : `<text class="xz-chart__value" x="${round(start + bw / 2)}" y="${round(Math.min(a, b) - 6)}" text-anchor="middle">${label}</text>`;
            }
            cats[i].items.push({ s: s.i, name: s.name, color: s.color, value: v, raw: (_a3 = s.raw) == null ? void 0 : _a3[i], x: cfg.horizontal ? Math.max(a, b) : start + bw / 2, y: cfg.horizontal ? start + bw / 2 : Math.min(a, b) });
          });
          out += "</g>";
        });
      }
      if (cfg.type !== "bar") {
        const stackedArea = cfg.type === "area" && cfg.stacked;
        const acc = new Array(n).fill(0);
        const layers = (combo ? visible.filter((s) => s.as === "line") : visible).map((s) => {
          const at = s.axis === "end" && val2 ? val2 : val;
          const pts = s.values.map((v, i) => {
            if (v == null) return null;
            const from = stackedArea ? acc[i] : 0;
            if (stackedArea) acc[i] += v;
            return { x: center(i), y: at(from + v), base: at(from), v, i };
          });
          return { s, pts };
        });
        if (cfg.type === "area") {
          if (cfg.gradient) out += `<defs>${layers.map(({ s }, k) => `<linearGradient id="${id}-g${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${s.color};stop-opacity:var(--xz-chart-fade)"/><stop offset="1" style="stop-color:${s.color};stop-opacity:0"/></linearGradient>`).join("")}</defs>`;
          layers.forEach(({ s, pts }, k) => {
            for (const whole of runs(pts)) {
              const parts = fc > 0 ? [whole.filter((p) => p.i < fStart), whole.filter((p) => p.i >= fStart - 1)] : [whole];
              parts.forEach((run, f) => {
                if (run.length < 2) return;
                const top = pathOf(run.map((p) => [p.x, p.y]), cfg.curve);
                const bottom = pathOf(run.map((p) => [p.x, p.base]).reverse(), cfg.curve).replace(/^M/, "L");
                out += `<path class="xz-chart__area${cfg.gradient ? " is-gradient" : ""}${f ? " is-forecast" : ""}" d="${top}${bottom}Z" style="--_c:${s.color}${cfg.gradient ? `;fill:url(#${id}-g${k})` : ""}"/>`;
              });
            }
          });
        }
        layers.forEach(({ s, pts }, k) => {
          var _a3;
          const dash = s.dashed ? "6 5" : cfg.patterns ? ["", "6 4", "2 3", "10 4 2 4", "1 4", "8 3 2 3 2 3"][k % 6] : "";
          out += `<g class="xz-chart__series${s.dashed ? " is-dashed" : ""}" style="--_c:${s.color}">`;
          for (const run of runs(pts)) {
            const real = fc > 0 && !s.dashed ? run.filter((p) => p.i < fStart) : run;
            const ahead = fc > 0 && !s.dashed ? run.filter((p) => p.i >= fStart - 1) : [];
            if (real.length > 1) out += `<path class="xz-chart__line${dash ? " is-dashed" : ""}"${dash ? "" : ' pathLength="1"'} d="${pathOf(real.map((p) => [p.x, p.y]), cfg.curve)}"${dash ? ` style="stroke-dasharray:${dash}"` : ""}/>`;
            if (ahead.length > 1) out += `<path class="xz-chart__line is-dashed is-forecast" d="${pathOf(ahead.map((p) => [p.x, p.y]), cfg.curve)}" style="stroke-dasharray:6 5"/>`;
          }
          const showPoints = n <= 31;
          for (const p of pts) {
            if (!p) continue;
            if (showPoints && !s.dashed) out += pointShape(p.x, p.y, cfg.patterns ? k % 4 : 0, `xz-chart__point${p.i >= fStart ? " is-forecast" : ""}`);
            cats[p.i].items.push({ s: s.i, name: s.name, color: s.color, value: p.v, raw: (_a3 = s.raw) == null ? void 0 : _a3[p.i], x: p.x, y: p.y, line: true, fmt: s.format ? formatter(s.format) : null });
          }
          out += "</g>";
        });
      }
      if (target != null) {
        const p = round(val(target));
        const label = esc(`${cfg.targetLabel} ${axisFmt(target)}`);
        out += cfg.horizontal ? `<g class="xz-chart__target" aria-hidden="true"><line x1="${p}" x2="${p}" y1="${y0}" y2="${y1}"/><text x="${p + 4}" y="${y0 + 10}">${label}</text></g>` : (
          // near the top, where the forecast is named, the target's name goes under its line
          `<g class="xz-chart__target" aria-hidden="true"><line x1="${x0}" x2="${x1}" y1="${p}" y2="${p}"/><text x="${x1 - 2}" y="${fc > 0 && p - y0 < 30 ? p + 14 : p - 6}" text-anchor="end">${label}</text></g>`
        );
      }
      out += '<g class="xz-chart__focus" aria-hidden="true"></g>';
      geom = { kind: "cartesian", cats, x0, x1, y0, y1, horizontal: cfg.horizontal, total: cfg.stacked };
      return out;
    }
    function drawRound(W, H) {
      const slices = sliceList().filter((s) => !hidden.has(s.key) && s.value > 0);
      const total = slices.reduce((t, s) => t + s.value, 0);
      const cx = W / 2;
      const cy = H / 2;
      const R = Math.max(10, Math.min(W, H) / 2 - 4);
      const thickness = parseFloat(getComputedStyle(fig).getPropertyValue("--xz-chart-donut")) || 0.36;
      const r0 = cfg.type === "donut" ? R * (1 - thickness) : 0;
      let a = 0;
      let out = patternDefs(sliceList().map((s) => s.color));
      const all = sliceList();
      const parts = [];
      out += '<g class="xz-chart__slices">';
      for (const s of slices) {
        const n = all.indexOf(s);
        const a1 = a + s.value / total * Math.PI * 2;
        out += `<path class="xz-chart__slice" d="${arcPath(cx, cy, r0, R, a, a1)}" style="--_c:${s.color};fill:${fillOf(s.color, n)}"/>`;
        parts.push({ ...s, a0: a, a1, share: s.value / total, x: cx + (r0 + R) / 2 * Math.sin((a + a1) / 2), y: cy - (r0 + R) / 2 * Math.cos((a + a1) / 2) });
        a = a1;
      }
      out += "</g>";
      if (cfg.type === "donut") out += `<g class="xz-chart__total" aria-hidden="true"><text x="${cx}" y="${cy - 4}" text-anchor="middle">${esc(axisFmt(total))}</text><text class="xz-chart__total-label" x="${cx}" y="${cy + 14}" text-anchor="middle">Total</text></g>`;
      out += '<g class="xz-chart__focus" aria-hidden="true"></g>';
      geom = { kind: "round", parts, cx, cy, r0, R, total };
      return out;
    }
    function drawRadar(W, H, visible, font) {
      var _a2;
      const n = data.labels.length;
      let hi = 0;
      for (const s of visible) for (const v of s.values) if (v != null) hi = Math.max(hi, v);
      const sc = scaleOf(0, (_a2 = cfg.max) != null ? _a2 : hi, { count: 4 });
      const cx = W / 2;
      const cy = H / 2;
      const labelW = Math.max(0, ...data.labels.map((l) => textWidth(l, font)));
      const R = Math.max(12, Math.min(W / 2 - labelW - 14, H / 2 - 20));
      const at = (i, r2) => [cx + r2 * Math.sin(i / n * TAU), cy - r2 * Math.cos(i / n * TAU)];
      const rOf = (v) => Math.max(0, v) / (sc.hi || 1) * R;
      const xy = (p) => `${round(p[0])},${round(p[1])}`;
      let out = '<g class="xz-chart__grid" aria-hidden="true">';
      for (const t of sc.ticks) {
        if (!t) continue;
        const [tx, ty] = at(0.5, rOf(t) * Math.cos(Math.PI / n));
        out += `<polygon points="${data.labels.map((_, i) => xy(at(i, rOf(t)))).join(" ")}"/><text x="${round(tx)}" y="${round(ty)}" text-anchor="middle" dominant-baseline="middle">${esc(axisFmt(t))}</text>`;
      }
      data.labels.forEach((_, i) => {
        const [x, y] = at(i, R);
        out += `<line x1="${cx}" y1="${cy}" x2="${round(x)}" y2="${round(y)}"/>`;
      });
      out += '</g><g class="xz-chart__axis" aria-hidden="true">';
      const cats = data.labels.map((label, i) => {
        const [x, y] = at(i, R + 10);
        const sin = Math.sin(i / n * TAU);
        const cos = Math.cos(i / n * TAU);
        out += `<text x="${round(x)}" y="${round(y)}" text-anchor="${Math.abs(sin) < 0.2 ? "middle" : sin > 0 ? "start" : "end"}" dominant-baseline="${cos > 0.3 ? "auto" : cos < -0.3 ? "hanging" : "middle"}">${esc(label)}</text>`;
        const [ex, ey] = at(i, R);
        return { label, i, x: ex, y: ey, items: [] };
      });
      out += "</g>";
      visible.forEach((s, k) => {
        const pts = s.values.map((v, i) => at(i, rOf(v != null ? v : 0)));
        const dash = cfg.patterns ? ["", "6 4", "2 3", "10 4 2 4", "1 4", "8 3 2 3 2 3"][k % 6] : "";
        out += `<g class="xz-chart__series" style="--_c:${s.color}"><polygon class="xz-chart__radar" points="${pts.map(xy).join(" ")}"${dash ? ` style="stroke-dasharray:${dash}"` : ""}/>`;
        pts.forEach(([x, y], i) => {
          if (s.values[i] == null) return;
          out += pointShape(x, y, cfg.patterns ? k % 4 : 0, "xz-chart__point");
          cats[i].items.push({ s: s.i, name: s.name, color: s.color, value: s.values[i], x, y });
        });
        out += "</g>";
      });
      out += '<g class="xz-chart__focus" aria-hidden="true"></g>';
      geom = { kind: "radar", cats, cx, cy, R };
      return out;
    }
    function drawRadial(W, H) {
      var _a2;
      const rings = sliceList().filter((s) => !hidden.has(s.key));
      const max = (_a2 = cfg.max) != null ? _a2 : Math.max(0, ...rings.map((s) => s.value)) || 1;
      const all = sliceList();
      const cx = W / 2;
      const cy = H / 2;
      let r2 = Math.max(12, Math.min(W, H) / 2 - 6);
      const gap = 4;
      const size = Math.max(6, Math.min(16, (r2 * 0.62 - gap * (rings.length - 1)) / Math.max(1, rings.length)));
      const parts = [];
      let out = `${patternDefs(all.map((s) => s.color))}<g class="xz-chart__rings">`;
      for (const s of rings) {
        const n = all.indexOf(s);
        const a1 = Math.min(1, s.value / max) * TAU;
        out += `<path class="xz-chart__track" d="${arcPath(cx, cy, r2 - size, r2, 0, TAU)}"/>`;
        if (a1 > 1e-3) out += `<path class="xz-chart__slice" d="${arcPath(cx, cy, r2 - size, r2, 0, a1)}" style="--_c:${s.color};fill:${fillOf(s.color, n)}"/>`;
        parts.push({ ...s, a0: 0, a1, r0: r2 - size, r1: r2, share: s.value / max, x: cx + (r2 - size / 2) * Math.sin(Math.max(a1, 0.3) / 2), y: cy - (r2 - size / 2) * Math.cos(Math.max(a1, 0.3) / 2) });
        r2 -= size + gap;
      }
      out += "</g>";
      if (parts.length === 1) out += `<g class="xz-chart__total" aria-hidden="true"><text x="${cx}" y="${cy - 4}" text-anchor="middle">${esc(pct(parts[0].share))}</text><text class="xz-chart__total-label" x="${cx}" y="${cy + 14}" text-anchor="middle">${esc(parts[0].label)}</text></g>`;
      out += '<g class="xz-chart__focus" aria-hidden="true"></g>';
      geom = { kind: "radial", parts, cx, cy, total: max };
      return out;
    }
    const focusLayer = () => svg.querySelector(".xz-chart__focus");
    function hideTip() {
      if (tipEl && tipEl.xzOwner === fig) tipEl.hidden = true;
      const f = focusLayer();
      if (f) f.innerHTML = "";
    }
    function showActive(announce = true) {
      var _a2, _b2;
      if (!geom || !active) return hideTip();
      const t = tip();
      t.xzOwner = fig;
      const box = svg.getBoundingClientRect();
      const f = focusLayer();
      let html = "";
      let say = "";
      let px;
      let py;
      if (geom.kind === "boxes") {
        const p = geom.parts[active.i];
        if (!p) return hideTip();
        const v = p.value == null ? "no value" : fmt(p.value);
        html = `<div class="xz-chart-tip__row"><i style="--_c:${p.color}"></i><span>${esc(p.label)}</span><b>${esc(p.value == null ? "\u2013" : v)}</b></div>${p.meta ? `<div class="xz-chart-tip__meta">${esc(p.meta)}</div>` : ""}`;
        say = `${p.label}, ${v}${p.meta ? `, ${p.meta}` : ""}`;
        f.innerHTML = p.focus || "";
        px = box.left + p.x;
        py = box.top + p.y;
      } else if (geom.parts) {
        const p = geom.parts[active.i];
        if (!p) return hideTip();
        html = `<div class="xz-chart-tip__row"><i style="--_c:${p.color}"></i><span>${esc(p.label)}</span><b>${esc(fmt(p.value))}</b></div><div class="xz-chart-tip__meta">${Math.round(p.share * 1e3) / 10}% of ${esc(fmt(geom.total))}${p.parts ? ` \xB7 ${p.parts} smaller parts` : ""}</div>`;
        say = `${p.label}, ${fmt(p.value)}, ${Math.round(p.share * 100)}%`;
        f.innerHTML = `<path class="xz-chart__ring" d="${geom.kind === "radial" ? arcPath(geom.cx, geom.cy, p.r1 + 1, p.r1 + 3, 0, Math.max(p.a1, 0.05)) : arcPath(geom.cx, geom.cy, geom.R + 3, geom.R + 6, p.a0, p.a1)}" style="--_c:${p.color}"/>`;
        px = box.left + p.x;
        py = box.top + p.y;
      } else {
        const c = geom.cats[active.i];
        if (!c) return hideTip();
        const items = c.items;
        const pick = active.s != null ? items.find((it) => it.s === active.s) : null;
        const shown = (it) => {
          var _a3;
          return (it.fmt || fmt)((_a3 = it.raw) != null ? _a3 : it.value) + (it.raw != null ? ` \xB7 ${pct(it.value)}` : "");
        };
        html = `<div class="xz-chart-tip__title">${esc(c.label)}${c.forecast ? ` \xB7 ${esc(cfg.forecastLabel.toLowerCase())}` : ""}</div>${items.map((it) => `<div class="xz-chart-tip__row${pick && pick.s !== it.s ? " is-quiet" : ""}"><i style="--_c:${it.color}"></i><span>${esc(it.name)}</span><b>${esc(shown(it))}</b></div>`).join("")}`;
        if (geom.total && items.length > 1) html += `<div class="xz-chart-tip__meta">Total ${esc(fmt(items.filter((it) => !it.budget).reduce((t2, it) => {
          var _a3;
          return t2 + ((_a3 = it.raw) != null ? _a3 : it.value);
        }, 0)))}</div>`;
        if (c.note) html += `<div class="xz-chart-tip__meta">${esc(c.note)}</div>`;
        const read = pick ? [pick] : items;
        say = `${c.label}${c.forecast ? `, ${cfg.forecastLabel.toLowerCase()}` : ""}: ${read.map((it) => `${it.name} ${shown(it)}`).join(", ") || "no value"}${c.note ? `, ${c.note}` : ""}`;
        const far = (it) => Math.hypot(it.x - geom.cx, it.y - geom.cy);
        f.innerHTML = (geom.kind === "radar" ? `<line class="xz-chart__guide" x1="${geom.cx}" y1="${geom.cy}" x2="${round(c.x)}" y2="${round(c.y)}"/>` : geom.horizontal ? `<rect class="xz-chart__band" x="${geom.x0}" y="${c.band[0]}" width="${geom.x1 - geom.x0}" height="${c.band[1] - c.band[0]}"/>` : cfg.type === "bar" || cfg.type === "combo" ? `<rect class="xz-chart__band" x="${c.band[0]}" y="${geom.y0}" width="${c.band[1] - c.band[0]}" height="${geom.y1 - geom.y0}"/>` : `<line class="xz-chart__guide" x1="${c.at}" x2="${c.at}" y1="${geom.y0}" y2="${geom.y1}"/>`) + (cfg.type === "bar" ? "" : items.filter((it) => it.line).map((it) => `<circle class="xz-chart__hit" cx="${it.x}" cy="${it.y}" r="5" style="--_c:${it.color}"/>`).join(""));
        const anchor = pick || items.reduce((m, it) => geom.kind === "radar" ? far(it) > far(m) ? it : m : geom.horizontal ? it.x > m.x ? it : m : it.y < m.y ? it : m, items[0] || { x: (_a2 = c.x) != null ? _a2 : c.at, y: (_b2 = c.y) != null ? _b2 : geom.y0 });
        px = box.left + anchor.x;
        py = box.top + anchor.y;
      }
      t.innerHTML = html;
      t.hidden = false;
      placeTip(px, py);
      if (announce) live.textContent = say;
      fire(fig, "xz:point", { index: active.i, series: active.s, label: say });
    }
    const count = () => geom ? (geom.parts || geom.cats).length : 0;
    const seriesAt = (i) => {
      var _a2;
      return (geom == null ? void 0 : geom.cats) ? (_a2 = geom.cats[i]) == null ? void 0 : _a2.items.map((it) => it.s) : [];
    };
    svg.addEventListener("keydown", (e) => {
      var _a2, _b2;
      const n = count();
      if (!n) return;
      const dir = dirKey(e, fig);
      let { i = -1, s = null } = active || {};
      if (dir || e.key === "Home" || e.key === "End") {
        e.preventDefault();
        const st = ((_a2 = geom.step) == null ? void 0 : _a2[0]) || 1;
        i = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : Math.max(0, Math.min(n - 1, i < 0 ? 0 : i + (dir === "next" ? st : -st)));
      } else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && ((_b2 = geom.step) == null ? void 0 : _b2[1])) {
        e.preventDefault();
        i = Math.max(0, Math.min(n - 1, Math.max(0, i) + (e.key === "ArrowDown" ? 1 : -1) * geom.step[1]));
      } else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && geom.cats) {
        e.preventDefault();
        const list = seriesAt(Math.max(0, i));
        if (!list.length) return;
        const at = s == null ? -1 : list.indexOf(s);
        s = list[(at + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length];
        if (i < 0) i = 0;
      } else if (e.key === "Escape") {
        active = null;
        return hideTip();
      } else return;
      active = { i, s };
      showActive();
    });
    svg.addEventListener("focus", () => {
      if (!active && count()) {
        active = { i: geom.first || 0, s: null };
        showActive();
      }
    });
    svg.addEventListener("blur", () => {
      active = null;
      hideTip();
    });
    const pointAt = (e) => {
      var _a2, _b2;
      if (!geom) return null;
      if (geom.kind === "boxes") {
        const hit = (_b2 = (_a2 = e.target).closest) == null ? void 0 : _b2.call(_a2, "[data-i]");
        return hit ? { i: Number(hit.getAttribute("data-i")), s: null } : null;
      }
      const box = svg.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      if (geom.cx != null) {
        const dx = x - geom.cx;
        const dy = y - geom.cy;
        const d = Math.hypot(dx, dy);
        let ang = Math.atan2(dx, -dy);
        if (ang < 0) ang += TAU;
        let i2 = -1;
        if (geom.kind === "radial") i2 = geom.parts.findIndex((p) => d >= p.r0 - 2 && d <= p.r1 + 2);
        else if (geom.kind === "radar") i2 = d > geom.R + 24 ? -1 : Math.round(ang / (TAU / geom.cats.length)) % geom.cats.length;
        else if (d >= geom.r0 && d <= geom.R + 6) i2 = geom.parts.findIndex((p) => ang >= p.a0 && ang < p.a1);
        return i2 < 0 ? null : { i: i2, s: null };
      }
      const at = geom.horizontal ? y : x;
      const i = geom.cats.findIndex((c) => at >= c.band[0] && at < c.band[1]);
      return i < 0 ? null : { i, s: null };
    };
    const onMove = (e) => {
      if (e.pointerType === "touch" && e.type === "pointermove") return;
      const hit = pointAt(e);
      if (!hit) {
        if (active && document.activeElement !== svg) {
          active = null;
          hideTip();
        }
        return;
      }
      if (active && active.i === hit.i && active.s === hit.s) return;
      active = hit;
      showActive(false);
    };
    plot.addEventListener("pointermove", onMove);
    plot.addEventListener("pointerdown", (e) => e.pointerType === "touch" && onMove(e));
    plot.addEventListener("pointerleave", () => {
      if (document.activeElement === svg) return;
      active = null;
      hideTip();
    });
    plot.addEventListener("click", () => {
      var _a2, _b2;
      return active && fire(fig, "xz:select", { index: active.i, label: (_b2 = (_a2 = (geom == null ? void 0 : geom.parts) || (geom == null ? void 0 : geom.cats)) == null ? void 0 : _a2[active.i]) == null ? void 0 : _b2.label });
    });
    const redraw = perFrame(() => {
      draw();
    });
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(redraw) : null;
    ro == null ? void 0 : ro.observe(plot);
    addEventListener("resize", redraw);
    (_n = (_m = document.fonts) == null ? void 0 : _m.ready) == null ? void 0 : _n.then(redraw);
    const scrollHide = () => active && document.activeElement !== svg && hideTip();
    document.addEventListener("scroll", scrollHide, true);
    let io = null;
    const enter = () => {
      if (!motionOn()) return;
      svg.classList.add("is-entering");
      setTimeout(() => svg.classList.remove("is-entering"), 900);
    };
    io = watch(fig, (visible) => {
      if (!visible) return;
      io == null ? void 0 : io.disconnect();
      enter();
    }, { threshold: 0.3 });
    onMotion((on) => !on && svg.classList.remove("is-entering"));
    drawLegend();
    draw();
    const api = {
      el: fig,
      get data() {
        return data;
      },
      /** Redraw with new data, or with the table again when called without data. */
      update(next) {
        data = normalize(next || source());
        for (const k of [...hidden]) if (!keys().some((x) => x.key === k)) hidden.delete(k);
        drawLegend();
        draw();
        return api;
      },
      destroy() {
        ro == null ? void 0 : ro.disconnect();
        io == null ? void 0 : io.disconnect();
        removeEventListener("resize", redraw);
        document.removeEventListener("scroll", scrollHide, true);
        hideTip();
        made.forEach((m) => m.remove());
        table == null ? void 0 : table.classList.remove("xz-chart__table");
        fig.classList.remove("is-ready", "is-table-shown", "is-empty");
        delete fig.xzChart;
      }
    };
    return api;
  }
  function barPath(x, y, w, h, r2, round2, horizontal) {
    if (r2 <= 0.5) return `M${round_(x)} ${round_(y)}h${round_(w)}v${round_(h)}h${round_(-w)}Z`;
    const [X, Y, Wd, Ht] = [x, y, w, h].map(round_);
    if (!horizontal && round2 === "top") return `M${X} ${Y + Ht}V${Y + r2}Q${X} ${Y} ${X + r2} ${Y}H${X + Wd - r2}Q${X + Wd} ${Y} ${X + Wd} ${Y + r2}V${Y + Ht}Z`;
    if (!horizontal) return `M${X} ${Y}V${Y + Ht - r2}Q${X} ${Y + Ht} ${X + r2} ${Y + Ht}H${X + Wd - r2}Q${X + Wd} ${Y + Ht} ${X + Wd} ${Y + Ht - r2}V${Y}Z`;
    if (round2 === "end") return `M${X} ${Y}H${X + Wd - r2}Q${X + Wd} ${Y} ${X + Wd} ${Y + r2}V${Y + Ht - r2}Q${X + Wd} ${Y + Ht} ${X + Wd - r2} ${Y + Ht}H${X}Z`;
    return `M${X + Wd} ${Y}H${X + r2}Q${X} ${Y} ${X} ${Y + r2}V${Y + Ht - r2}Q${X} ${Y + Ht} ${X + r2} ${Y + Ht}H${X + Wd}Z`;
  }
  var round_ = (n) => Math.round(n * 10) / 10;
  function runs(pts) {
    const out = [];
    let cur = [];
    for (const p of pts) {
      if (p) cur.push(p);
      else if (cur.length) {
        out.push(cur);
        cur = [];
      }
    }
    if (cur.length) out.push(cur);
    return out;
  }
  function pathOf(pts, curve) {
    if (!pts.length) return "";
    const f = (p) => `${round_(p[0])} ${round_(p[1])}`;
    if (curve === "step") return `M${f(pts[0])}${pts.slice(1).map((p, i) => `H${round_((pts[i][0] + p[0]) / 2)}V${round_(p[1])}H${round_(p[0])}`).join("")}`;
    if (curve !== "smooth" || pts.length < 3) return `M${pts.map(f).join("L")}`;
    const n = pts.length;
    const dx = [];
    const m = [];
    for (let i = 0; i < n - 1; i++) {
      dx[i] = pts[i + 1][0] - pts[i][0];
      m[i] = dx[i] ? (pts[i + 1][1] - pts[i][1]) / dx[i] : 0;
    }
    const t = [m[0]];
    for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
    t[n - 1] = m[n - 2];
    for (let i = 0; i < n - 1; i++) {
      if (m[i] === 0) {
        t[i] = 0;
        t[i + 1] = 0;
        continue;
      }
      const a = t[i] / m[i];
      const b = t[i + 1] / m[i];
      const s = a * a + b * b;
      if (s > 9) {
        const k = 3 / Math.sqrt(s);
        t[i] = k * a * m[i];
        t[i + 1] = k * b * m[i];
      }
    }
    let d = `M${f(pts[0])}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i] / 3;
      d += `C${f([pts[i][0] + h, pts[i][1] + t[i] * h])} ${f([pts[i + 1][0] - h, pts[i + 1][1] - t[i + 1] * h])} ${f(pts[i + 1])}`;
    }
    return d;
  }
  function pointShape(x, y, kind, cls) {
    const [X, Y] = [round_(x), round_(y)];
    if (kind === 1) return `<rect class="${cls}" x="${X - 3}" y="${Y - 3}" width="6" height="6"/>`;
    if (kind === 2) return `<path class="${cls}" d="M${X} ${Y - 4}L${X + 4} ${Y + 3}H${X - 4}Z"/>`;
    if (kind === 3) return `<path class="${cls}" d="M${X} ${Y - 4}L${X + 4} ${Y}L${X} ${Y + 4}L${X - 4} ${Y}Z"/>`;
    return `<circle class="${cls}" cx="${X}" cy="${Y}" r="3"/>`;
  }
  function arcPath(cx, cy, r0, r1, a0, a1) {
    if (a1 - a0 >= Math.PI * 2 - 1e-6) return arcPath(cx, cy, r0, r1, a0, a0 + Math.PI) + arcPath(cx, cy, r0, r1, a0 + Math.PI, a1 - 1e-6);
    const p = (a, r2) => `${round_(cx + r2 * Math.sin(a))} ${round_(cy - r2 * Math.cos(a))}`;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    if (r0 <= 0) return `M${cx} ${cy}L${p(a0, r1)}A${r1} ${r1} 0 ${large} 1 ${p(a1, r1)}Z`;
    return `M${p(a0, r1)}A${r1} ${r1} 0 ${large} 1 ${p(a1, r1)}L${p(a1, r0)}A${r0} ${r0} 0 ${large} 0 ${p(a0, r0)}Z`;
  }
  var plugin = {
    name: "chart",
    api: chart,
    init(root) {
      for (const el of $$("[data-xz-chart]", root)) if (!el.xzChart) chart(el);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
