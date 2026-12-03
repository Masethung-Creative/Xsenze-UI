// Business charts, drawn into the same figure, tooltip and keyboard as the others:
//   funnel     stages in order, each as a share of the first and of the one before
//   waterfall  changes that add up, from a start to an end; rows marked data-xz-total show the running total
//   treemap    parts of a whole as tiles sized by value
//   heatmap    rows by columns, each cell shaded by its value (a cohort retention table is a heatmap of shares)
//   calendar   one square per day, weeks across, shaded by the day's value
//   gauge      one value against its range, on a half circle; several rows make several gauges
//   scatter    each row a point at (first column, second column); a third column sizes it as a bubble
//   sankey     flows between stages: rows of from, to and amount
// Each drawing returns its SVG and a list of parts; a part is one thing to point at, read out and move between.
import { scaleOf } from './scale.js';

const r = (n) => Math.round(n * 10) / 10;
export const MORE = ['funnel', 'waterfall', 'treemap', 'heatmap', 'calendar', 'gauge', 'scatter', 'sankey'];

// A shade of one colour on the surface: 0 is faint, 1 is strong. Text sits on it with a halo, so it reads in both themes.
const shade = (t, color = 'var(--xz-viz-1)') => `color-mix(in oklab, ${color} ${Math.round(12 + 68 * Math.max(0, Math.min(1, t)))}%, var(--xz-surface))`;
const rect = (x, y, w, h) => `x="${r(x)}" y="${r(y)}" width="${r(Math.max(0, w))}" height="${r(Math.max(0, h))}"`;
// Shorten a name to fit a width, with an ellipsis; the tooltip keeps the whole name.
const fit = (k, text, w) => {
  let t = String(text);
  while (t.length > 1 && k.textWidth(`${t}…`, k.font) > w) t = t.slice(0, -1);
  return t === String(text) || k.textWidth(text, k.font) <= w ? text : `${t.trimEnd()}…`;
};
const outline = (x, y, w, h) => `<rect class="xz-chart__outline" ${rect(x - 1.5, y - 1.5, w + 3, h + 3)}/>`;

export function drawMore(type, W, H, k) {
  return { funnel, waterfall, treemap, heatmap, calendar, gauge, scatter, sankey }[type](W, H, k);
}

function axisY(k, lo, hi, x0, x1, y0, y1, fmt = k.axisFmt) {
  const sc = scaleOf(lo, hi, { count: Math.max(3, Math.min(6, Math.floor((y1 - y0) / 48))), zero: false });
  const val = (v) => y1 - ((v - sc.lo) / (sc.hi - sc.lo || 1)) * (y1 - y0);
  let out = '<g class="xz-chart__grid" aria-hidden="true">';
  for (const t of sc.ticks) out += `<line x1="${x0}" x2="${x1}" y1="${r(val(t))}" y2="${r(val(t))}"${t === 0 ? ' class="is-zero"' : ''}/><text x="${x0 - 8}" y="${r(val(t))}" text-anchor="end" dominant-baseline="middle">${k.esc(fmt(t))}</text>`;
  return { sc, val, out: `${out}</g>` };
}
const tickWidth = (k, lo, hi, fmt = k.axisFmt) => Math.ceil(Math.max(...scaleOf(lo, hi, { zero: false }).ticks.map((t) => k.textWidth(fmt(t), k.font)))) + 12;

// ---------- funnel ----------
function funnel(W, H, k) {
  const { labels, series } = k.data;
  const vals = labels.map((_, i) => Math.max(0, series[0]?.values[i] ?? 0));
  const first = vals[0] || Math.max(...vals) || 1;
  const n = labels.length;
  const x0 = Math.min(W * 0.35, Math.max(...labels.map((l) => k.textWidth(l, k.font))) + 12);
  const valW = Math.max(...vals.map((v, i) => k.textWidth(`${k.axisFmt(v)} · ${k.pct(v / first)}`, k.font) * (i ? 1 : 0.6))) + 12;
  const x1 = W - valW;
  const cx = (x0 + x1) / 2;
  const row = (H - 4) / n;
  const bh = row * 0.7;
  let out = '<g class="xz-chart__series" style="--_c:var(--xz-viz-1)">';
  const parts = vals.map((v, i) => {
    const w = Math.max(2, ((x1 - x0) * v) / Math.max(first, ...vals));
    const y = 2 + i * row + (row - bh) / 2;
    if (i) {
      const pw = Math.max(2, ((x1 - x0) * vals[i - 1]) / Math.max(first, ...vals));
      out += `<path class="xz-chart__neck" d="M${r(cx - pw / 2)} ${r(y - (row - bh))}H${r(cx + pw / 2)}L${r(cx + w / 2)} ${r(y)}H${r(cx - w / 2)}Z"/>`;
    }
    out += `<rect class="xz-chart__bar" data-i="${i}" ${rect(cx - w / 2, y, w, bh)} rx="2"/>`;
    out += `<text class="xz-chart__label" x="${r(x0 - 8)}" y="${r(y + bh / 2)}" text-anchor="end" dominant-baseline="middle">${k.esc(labels[i])}</text>`;
    out += `<text class="xz-chart__value" x="${W - 2}" y="${r(y + bh / 2)}" text-anchor="end" dominant-baseline="middle">${k.esc(i ? `${k.axisFmt(v)} · ${k.pct(v / first)}` : k.axisFmt(v))}</text>`;
    return { label: labels[i], value: v, color: 'var(--xz-viz-1)', meta: i ? `${k.pct(v / first)} of ${labels[0]} · ${k.pct(vals[i - 1] ? v / vals[i - 1] : 0)} of ${labels[i - 1]}` : 'Where the funnel starts', x: cx, y, focus: outline(cx - w / 2, y, w, bh) };
  });
  return { out: `${out}</g>`, parts, what: `${n} stages, ${k.pct(vals[n - 1] / first)} reach the last` };
}

// ---------- waterfall ----------
function waterfall(W, H, k) {
  const { labels, series, totals = [] } = k.data;
  let run = 0;
  const steps = labels.map((label, i) => {
    const v = series[0]?.values[i];
    const total = !!totals[i];
    const from = total ? 0 : run;
    const to = total ? (v ?? run) : run + (v ?? 0);
    run = to;
    return { label, from, to, v: total ? to : v ?? 0, total };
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
  steps.forEach((s, i) => (out += `<text x="${r(x0 + band * (i + 0.5))}" y="${H - 6}" text-anchor="middle">${k.esc(s.label)}</text>`));
  out += '</g><g>';
  const parts = steps.map((s, i) => {
    const x = x0 + band * i + (band - bw) / 2;
    const a = ax.val(s.from);
    const b = ax.val(s.to);
    const kind = s.total ? 'total' : s.v >= 0 ? 'up' : 'down';
    const color = s.total ? 'var(--xz-viz-1)' : s.v >= 0 ? 'var(--xz-success)' : 'var(--xz-danger)';
    if (i) out += `<line class="xz-chart__guide" x1="${r(x - (band - bw))}" x2="${r(x)}" y1="${r(ax.val(s.total ? s.to : s.from))}" y2="${r(ax.val(s.total ? s.to : s.from))}"/>`;
    out += `<rect class="xz-chart__bar${s.v < 0 && !s.total ? ' is-negative' : ''}" data-i="${i}" ${rect(x, Math.min(a, b), bw, Math.max(1, Math.abs(b - a)))} style="--_c:${color}"/>`;
    const text = s.total ? k.axisFmt(s.to) : `${s.v >= 0 ? '+' : '−'}${k.axisFmt(Math.abs(s.v))}`;
    out += `<text class="xz-chart__value" x="${r(x + bw / 2)}" y="${r(Math.min(a, b) - 6)}" text-anchor="middle">${k.esc(text)}</text>`;
    return { label: s.label, value: s.total ? s.to : s.v, color, meta: s.total ? 'Running total' : `${kind === 'up' ? 'Adds' : 'Takes away'} · running total ${k.fmt(s.to)}`, x: x + bw / 2, y: Math.min(a, b), focus: outline(x, Math.min(a, b), bw, Math.abs(b - a)) };
  });
  return { out: `${out}</g>`, parts, what: `${steps.length} steps, ending at ${k.fmt(run)}` };
}

// ---------- treemap (squarified) ----------
function treemap(W, H, k) {
  const { labels, series } = k.data;
  const items = labels.map((label, i) => ({ label, value: Math.max(0, series[0]?.values[i] ?? 0), i })).filter((d) => d.value > 0).sort((a, b) => b.value - a.value);
  const total = items.reduce((t, d) => t + d.value, 0) || 1;
  const boxes = [];
  let box = { x: 0, y: 0, w: W, h: H };
  let rest = items.slice();
  const worst = (rowItems, side) => {
    const s = rowItems.reduce((t, d) => t + d.area, 0);
    return Math.max(...rowItems.map((d) => Math.max((side * side * d.area) / (s * s), (s * s) / (side * side * d.area))));
  };
  rest.forEach((d) => (d.area = (d.value / total) * W * H));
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
  let out = '<g>';
  const parts = boxes.map((b, n) => {
    const color = k.colorOf(null, n);
    out += `<rect class="xz-chart__tile" data-i="${n}" ${rect(b.x + 1, b.y + 1, b.w - 2, b.h - 2)} style="--_c:${color};fill:${shade(0.45, color)}"/>`;
    if (b.w > 48 && b.h > 34) out += `<text class="xz-chart__cell-text" x="${r(b.x + 8)}" y="${r(b.y + 18)}"><tspan font-weight="600">${k.esc(fit(k, b.label, b.w - 14))}</tspan><tspan x="${r(b.x + 8)}" dy="15">${k.esc(k.axisFmt(b.value))}</tspan></text>`;
    return { label: b.label, value: b.value, color, meta: `${k.pct(b.value / total)} of ${k.fmt(total)}`, x: b.x + b.w / 2, y: b.y + 4, focus: outline(b.x + 1, b.y + 1, b.w - 2, b.h - 2) };
  });
  return { out: `${out}</g>`, parts, what: `${parts.length} parts of ${k.fmt(total)}` };
}

// ---------- heatmap and cohort ----------
function heatmap(W, H, k) {
  const { labels, series } = k.data;
  const cols = series.length;
  const all = series.flatMap((s) => s.values).filter((v) => v != null);
  const lo = k.cfg.min ?? Math.min(...all);
  const hi = k.cfg.max ?? Math.max(...all);
  const x0 = Math.min(W * 0.35, Math.max(...labels.map((l) => k.textWidth(l, k.font))) + 12);
  const y0 = 22;
  const cw = (W - x0) / cols;
  const ch = (H - y0) / labels.length;
  let out = '<g class="xz-chart__axis" aria-hidden="true">';
  series.forEach((s, j) => (out += `<text x="${r(x0 + cw * (j + 0.5))}" y="12" text-anchor="middle">${k.esc(s.name)}</text>`));
  labels.forEach((l, i) => (out += `<text x="${r(x0 - 8)}" y="${r(y0 + ch * (i + 0.5))}" text-anchor="end" dominant-baseline="middle">${k.esc(l)}</text>`));
  out += '</g><g>';
  const parts = [];
  labels.forEach((l, i) =>
    series.forEach((s, j) => {
      const v = s.values[i];
      const x = x0 + cw * j;
      const y = y0 + ch * i;
      const n = parts.length;
      if (v != null) {
        out += `<rect class="xz-chart__cell" data-i="${n}" ${rect(x + 1, y + 1, cw - 2, ch - 2)} style="fill:${shade((v - lo) / (hi - lo || 1))}"/>`;
        const text = k.axisFmt(v);
        if (cw > k.textWidth(text, k.font) + 6 && ch > 16) out += `<text class="xz-chart__cell-text" x="${r(x + cw / 2)}" y="${r(y + ch / 2)}" text-anchor="middle" dominant-baseline="middle">${k.esc(text)}</text>`;
      }
      parts.push({ label: `${l}, ${s.name}`, value: v, color: v == null ? 'transparent' : shade((v - lo) / (hi - lo || 1)), meta: v == null ? 'No value' : '', x: x + cw / 2, y, focus: outline(x + 1, y + 1, cw - 2, ch - 2) });
    }),
  );
  return { out: `${out}</g>`, parts, step: [1, cols], what: `${labels.length} rows by ${cols} columns, from ${k.fmt(lo)} to ${k.fmt(hi)}` };
}

// ---------- calendar heatmap ----------
function calendar(W, H, k) {
  const { labels, series } = k.data;
  const byDay = new Map(labels.map((l, i) => [l.slice(0, 10), series[0]?.values[i]]));
  const days = [...byDay.keys()].filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  if (!days.length) return { out: '', parts: [], what: 'no days' };
  const utc = (s) => new Date(`${s}T00:00:00Z`);
  const start = utc(days[0]);
  start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7));
  const end = utc(days[days.length - 1]);
  const count = Math.round((end - start) / 864e5) + 1;
  const weeks = Math.ceil(count / 7);
  const x0 = 30;
  const y0 = 18;
  const size = Math.max(6, Math.min((W - x0) / weeks, (H - y0) / 7));
  const vals = days.map((d) => byDay.get(d)).filter((v) => v != null);
  const hi = k.cfg.max ?? Math.max(...vals, 1);
  const level = (v) => (v == null || v <= 0 ? 0 : Math.min(4, Math.ceil((v / hi) * 4)));
  const month = new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'UTC' });
  const long = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  let out = '<g class="xz-chart__axis" aria-hidden="true">';
  ['Mon', 'Wed', 'Fri'].forEach((d, i) => (out += `<text x="0" y="${r(y0 + size * (i * 2 + 0.5))}" dominant-baseline="middle">${d}</text>`));
  let lastMonth = -1;
  let lastWeek = -9;
  out += '</g><g class="xz-chart__axis" aria-hidden="true">';
  const parts = [];
  let cells = '';
  for (let n = 0; n < weeks * 7; n++) {
    const day = new Date(start.getTime() + n * 864e5);
    const key = day.toISOString().slice(0, 10);
    const wk = Math.floor(n / 7);
    const wd = n % 7;
    // A month is named over the first week that holds its 1st, and the first week of the range, if there is room.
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
    if (inside) cells += `<rect class="xz-chart__cell" data-i="${parts.length}" ${rect(x + 1, y + 1, size - 2, size - 2)} rx="2" style="fill:${level(v) ? shade(level(v) / 4) : 'var(--xz-surface-2)'}"/>`;
    parts.push({ label: long.format(day), value: inside ? v ?? null : null, color: shade(level(v) / 4), meta: inside ? (v == null ? 'No value' : '') : 'Outside the range', x: x + size / 2, y, focus: inside ? outline(x + 1, y + 1, size - 2, size - 2) : '' });
  }
  // Keys from less to more, so the shades are not the only clue: every day also has its value in the tooltip.
  out += `</g><g>${cells}</g>`;
  return { out, parts, step: [7, 1], first: Math.round((utc(days[0]) - start) / 864e5), what: `${days.length} days, up to ${k.fmt(hi)} a day` };
}

// ---------- gauge ----------
function gauge(W, H, k) {
  const { labels, series } = k.data;
  const n = Math.max(1, labels.length);
  const lo = k.cfg.min ?? 0;
  const vals = labels.map((_, i) => series[0]?.values[i] ?? 0);
  const hi = k.cfg.max ?? scaleOf(lo, Math.max(...vals)).hi;
  const bands = (k.attr('bands') || '').split(',').map(Number).filter((x) => !Number.isNaN(x));
  const cw = W / n;
  const R = Math.max(20, Math.min(cw / 2 - 8, H - 44));
  const t = R * 0.22;
  const A = Math.PI / 2;
  let out = '';
  const parts = vals.map((v, i) => {
    const cx = cw * (i + 0.5);
    const cy = Math.min(H - 34, (H + R) / 2);
    const at = (x) => -A + Math.max(0, Math.min(1, (x - lo) / (hi - lo || 1))) * Math.PI;
    out += `<path class="xz-chart__track" d="${k.arcPath(cx, cy, R - t, R, -A, A)}"/>`;
    // Bands colour the range (for example poor, fair, good) as a thin outer ring.
    if (bands.length) {
      const edges = [lo, ...bands, hi];
      const tones = ['var(--xz-danger)', 'var(--xz-warning)', 'var(--xz-success)', 'var(--xz-viz-1)'];
      edges.slice(1).forEach((e, b) => (out += `<path class="xz-chart__band-ring" d="${k.arcPath(cx, cy, R + 3, R + 7, at(edges[b]), at(e))}" style="fill:${tones[Math.min(b, 3)]}"/>`));
    }
    out += `<path class="xz-chart__slice" data-i="${i}" d="${k.arcPath(cx, cy, R - t, R, -A, Math.max(-A + 0.01, at(v)))}" style="--_c:var(--xz-viz-1)"/>`;
    out += `<g class="xz-chart__total" aria-hidden="true"><text x="${r(cx)}" y="${r(cy - 6)}" text-anchor="middle">${k.esc(k.fmt(v))}</text><text class="xz-chart__total-label" x="${r(cx)}" y="${r(cy + 14)}" text-anchor="middle">${k.esc(labels[i] || '')}</text></g>`;
    out += `<g class="xz-chart__axis" aria-hidden="true"><text x="${r(cx - R + t / 2)}" y="${r(cy + 14)}" text-anchor="middle">${k.esc(k.axisFmt(lo))}</text><text x="${r(cx + R - t / 2)}" y="${r(cy + 14)}" text-anchor="middle">${k.esc(k.axisFmt(hi))}</text></g>`;
    return { label: labels[i] || 'Value', value: v, color: 'var(--xz-viz-1)', meta: `${k.pct((v - lo) / (hi - lo || 1))} of the way from ${k.fmt(lo)} to ${k.fmt(hi)}`, x: cx, y: cy - R, focus: `<path class="xz-chart__ring" d="${k.arcPath(cx, cy, R + 9, R + 11, -A, at(v))}" style="--_c:var(--xz-text)"/>` };
  });
  return { out, parts, what: `${n} ${n > 1 ? 'gauges' : 'gauge'} from ${k.fmt(lo)} to ${k.fmt(hi)}` };
}

// ---------- scatter and bubble ----------
function scatter(W, H, k) {
  const { labels, series } = k.data;
  const [sx, sy, sz] = series;
  const pts = labels.map((label, i) => ({ label, x: sx?.values[i], y: sy?.values[i], z: sz?.values[i], i })).filter((p) => p.x != null && p.y != null);
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const zMax = Math.max(1, ...pts.map((p) => p.z ?? 0));
  const ylo = Math.min(...ys);
  const yhi = Math.max(...ys);
  const x0 = tickWidth(k, ylo, yhi);
  const x1 = W - 12;
  const y0 = 12;
  const y1 = H - 40;
  const ax = axisY(k, ylo, yhi, x0, x1, y0, y1);
  const xsc = scaleOf(Math.min(...xs), Math.max(...xs), { count: Math.max(3, Math.min(6, Math.floor((x1 - x0) / 72))), zero: false });
  const px = (v) => x0 + ((v - xsc.lo) / (xsc.hi - xsc.lo || 1)) * (x1 - x0);
  let out = `${ax.out}<g class="xz-chart__grid" aria-hidden="true">`;
  for (const t of xsc.ticks) out += `<line x1="${r(px(t))}" x2="${r(px(t))}" y1="${y0}" y2="${y1}"/><text x="${r(px(t))}" y="${y1 + 16}" text-anchor="middle">${k.esc(k.axisFmt(t))}</text>`;
  out += `</g><g class="xz-chart__axis" aria-hidden="true"><text x="${r((x0 + x1) / 2)}" y="${H - 4}" text-anchor="middle">${k.esc(sx?.name || '')}</text><text x="${x0}" y="${y0 - 2}" text-anchor="start" dy="-2">${k.esc(sy?.name || '')}</text></g><g class="xz-chart__series" style="--_c:var(--xz-viz-1)">`;
  const parts = pts
    .sort((a, b) => a.x - b.x)
    .map((p, n) => {
      const rad = sz ? 4 + 18 * Math.sqrt(Math.max(0, p.z ?? 0) / zMax) : 5;
      const cx = px(p.x);
      const cy = ax.val(p.y);
      out += `<circle class="xz-chart__dot" data-i="${n}" cx="${r(cx)}" cy="${r(cy)}" r="${r(rad)}"/>`;
      return { label: p.label, value: p.y, color: 'var(--xz-viz-1)', meta: `${sx?.name}: ${k.fmt(p.x)} · ${sy?.name}: ${k.fmt(p.y)}${sz ? ` · ${sz.name}: ${k.fmt(p.z ?? 0)}` : ''}`, x: cx, y: cy - rad, focus: `<circle class="xz-chart__outline" cx="${r(cx)}" cy="${r(cy)}" r="${r(rad + 3)}"/>` };
    });
  return { out: `${out}</g>`, parts, what: `${parts.length} points, ${sx?.name} across and ${sy?.name} up${sz ? `, sized by ${sz.name}` : ''}` };
}

// ---------- sankey ----------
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
  // Depth: the longest path from a starting node, so every flow moves one way.
  for (let pass = 0; pass < names.length; pass++) for (const l of links) node.get(l.to).depth = Math.max(node.get(l.to).depth, node.get(l.from).depth + 1);
  const cols = Math.max(...[...node.values()].map((d) => d.depth)) + 1;
  const nw = 10;
  const gap = 10;
  const columns = Array.from({ length: cols }, (_, c) => [...node.values()].filter((d) => d.depth === c));
  const size = (d) => Math.max(d.inn, d.out);
  const scale = Math.min(...columns.map((list) => (H - gap * (list.length - 1)) / (list.reduce((t, d) => t + size(d), 0) || 1)));
  const xAt = (c) => (cols === 1 ? 0 : (c * (W - nw)) / (cols - 1));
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
  names.forEach((n, i) => (node.get(n).color = k.colorOf(null, i)));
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
      parts.push({ label: `${l.from} → ${l.to}`, value: l.value, color: d.color, meta: `${k.pct(l.value / (d.out || 1))} of ${l.from}`, x: mx, y: (a0 + b0) / 2, focus: `<path class="xz-chart__outline" d="${path}"/>` });
    }
  }
  out += '</g><g>';
  for (const d of node.values()) {
    out += `<rect class="xz-chart__node" ${rect(d.x, d.y, nw, d.h)} style="--_c:${d.color}"/>`;
    const end = d.depth === cols - 1;
    out += `<text class="xz-chart__cell-text" x="${r(end ? d.x - 6 : d.x + nw + 6)}" y="${r(d.y + d.h / 2)}" text-anchor="${end ? 'end' : 'start'}" dominant-baseline="middle">${k.esc(d.name)} <tspan class="xz-chart__muted">${k.esc(k.axisFmt(size(d)))}</tspan></text>`;
  }
  return { out: `${out}</g>`, parts, what: `${links.length} flows between ${names.length} stages` };
}
