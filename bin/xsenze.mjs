#!/usr/bin/env node
// The xsenze command: put the kit's sections, screens and pages into a project, and check a page for mistakes.
//   xsenze list [sections|screens|pages] [words]   what there is
//   xsenze add <name>… [--into page.html]          a section or screen: printed, or put into a page
//   xsenze page <name> [--out file.html] [--force] a whole template as a new file
//   xsenze check <page.html>…                      classes, icons, labels, ids, files and contrast
//   xsenze mcp                                      an MCP server for AI coding tools (bin/mcp.mjs)
// It reads dist/catalog.json (and, for mcp, dist/registry) from this package, so it works offline and needs nothing else.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogFile = path.join(here, '..', 'dist', 'catalog.json');
const out = (s = '') => process.stdout.write(`${s}\n`);
const note = (s = '') => process.stderr.write(`${s}\n`);
const fail = (s) => {
  note(`xsenze: ${s}`);
  process.exit(2);
};
if (!fs.existsSync(catalogFile)) fail('dist/catalog.json is missing. In the kit\'s own folder, run npm run build first.');
const cat = JSON.parse(fs.readFileSync(catalogFile, 'utf8'));

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return null;
  const v = args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true;
  args.splice(i, v === true ? 1 : 2);
  return v;
};
const force = Boolean(flag('--force'));
const into = flag('--into');
const outFile = flag('--out');
const [cmd, ...rest] = args;

const HELP = `Xsenze UI Kit ${cat.version}

  xsenze list [sections|screens|pages] [words]   list what there is, or search it
  xsenze add <name>… [--into page.html]          print a section or screen, or put it into a page
  xsenze page <name> [--out file.html] [--force] write a whole template to a new file
  xsenze check <page.html>…                      check a page for mistakes
  xsenze mcp                                     run an MCP server for AI coding tools

Examples
  xsenze list sections pricing
  xsenze add hero-3 features-2 --into index.html
  xsenze page school --out admissions.html
  xsenze check index.html

Every part has a page with a live preview: ${cat.docs}browse.html`;

const tags = (needs) => {
  const lines = [`<link rel="stylesheet" href="${cat.cdn}/xsenze.min.css">`];
  for (const n of needs) for (const f of cat.files[n] || []) if (f.endsWith('.css')) lines.push(`<link rel="stylesheet" href="${cat.cdn}/${f}">`);
  lines.push(`<script src="${cat.cdn}/xsenze.min.js" defer></script>`);
  for (const n of needs) for (const f of cat.files[n] || []) if (f.endsWith('.js')) lines.push(`<script src="${cat.cdn}/${f}" defer></script>`);
  return lines;
};
const named = (name) => {
  const p = cat.parts[name];
  if (p) return p;
  const close = Object.keys(cat.parts).filter((k) => k.startsWith(name.replace(/-\d+$/, '')));
  fail(`there is no section or screen called ${name}.${close.length ? ` Did you mean ${close.slice(0, 6).join(', ')}?` : ' Run xsenze list to see them.'}`);
};

if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  out(HELP);
} else if (cmd === '--version' || cmd === '-v') {
  out(cat.version);
} else if (cmd === 'list') {
  const kinds = { sections: 'section', screens: 'screen' };
  const what = ['sections', 'screens', 'pages'].includes(rest[0]) ? rest.shift() : '';
  const words = rest.join(' ').toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (s) => words.every((w) => s.toLowerCase().includes(w));
  if (what !== 'pages') {
    let family = '';
    for (const [id, p] of Object.entries(cat.parts)) {
      if (what && p.kind !== kinds[what]) continue;
      if (!hit(`${id} ${p.title} ${p.family} ${p.about}`)) continue;
      if (p.family !== family) out(`\n${(family = p.family)} (${p.kind}s)`);
      out(`  ${id.padEnd(22)} ${p.about.length > 80 ? `${p.about.slice(0, 78)}…` : p.about}${p.needs.length ? `  [${p.needs.join(', ')}]` : ''}`);
    }
  }
  if (!what || what === 'pages') {
    out('\nWhole pages (xsenze page <name>)');
    for (const [id, p] of Object.entries(cat.pages)) if (hit(`${id} ${p.title}`)) out(`  ${id.padEnd(22)} ${p.title}`);
  }
} else if (cmd === 'add') {
  if (!rest.length) fail('name at least one section or screen, such as xsenze add hero-3.');
  const picked = rest.map((n) => [n, named(n)]);
  const needs = [...new Set(picked.flatMap(([, p]) => p.needs))];
  const markup = picked.map(([n, p]) => `<!-- Xsenze ${p.kind}: ${p.title} (${n}) -->\n${p.html}`).join('\n\n');
  if (!into) {
    out(markup);
    note(`\nNeeds, in <head>:\n  ${tags(needs).join('\n  ')}`);
    for (const [n, p] of picked) note(`${n}: ${p.docs}`);
  } else {
    if (!fs.existsSync(into)) fail(`${into} does not exist. Make it with xsenze page, or create it first.`);
    let page = fs.readFileSync(into, 'utf8');
    const at = page.lastIndexOf('</main>') >= 0 ? page.lastIndexOf('</main>') : page.lastIndexOf('</body>');
    if (at < 0) fail(`${into} has no </main> or </body> to put the markup before.`);
    page = `${page.slice(0, at)}${markup}\n${page.slice(at)}`;
    // Add any of the kit's files the page does not load yet.
    const missing = tags(needs).filter((t) => !page.includes((/(?:href|src)="([^"]+)"/.exec(t) || [])[1].split('/').pop()));
    if (missing.length && page.includes('</head>')) page = page.replace('</head>', `${missing.join('\n')}\n</head>`);
    fs.writeFileSync(into, page);
    note(`Added ${picked.map(([n]) => n).join(', ')} to ${into}${missing.length ? `, with ${missing.length} file link${missing.length > 1 ? 's' : ''} in <head>` : ''}.`);
    note('Change the words and pictures to your own before you publish.');
  }
} else if (cmd === 'page') {
  const name = rest[0];
  const p = cat.pages[name];
  if (!p) fail(`there is no page called ${name || '(none)'}. Pages: ${Object.keys(cat.pages).join(', ')}.`);
  const file = typeof outFile === 'string' ? outFile : `${name}.html`;
  if (fs.existsSync(file) && !force) fail(`${file} already exists. Use --out to name another file, or --force to replace it.`);
  fs.writeFileSync(file, p.html);
  note(`Wrote ${file}: ${p.title}. It loads the kit from the CDN; change the words and pictures to your own before you publish.`);
} else if (cmd === 'check') {
  if (!rest.length) fail('name a page to check, such as xsenze check index.html.');
  let errors = 0;
  for (const file of rest) {
    if (!fs.existsSync(file)) fail(`${file} does not exist.`);
    const found = check(fs.readFileSync(file, 'utf8'));
    errors += found.filter((f) => f.level === 'error').length;
    if (!found.length) out(`${file}: no problems found.`);
    else {
      out(`${file}: ${found.length} to look at`);
      for (const f of found) out(`  ${String(f.line).padStart(4)}  ${f.level === 'error' ? 'error' : 'note '}  ${f.text}`);
    }
  }
  process.exit(errors ? 1 : 0);
} else if (cmd === 'mcp') {
  const { serve } = await import('./mcp.mjs');
  serve({ cat, check, dist: path.join(here, '..', 'dist') });
} else {
  fail(`no command called ${cmd}. Run xsenze help.`);
}

// ---------- the checker ----------
function parse(html) {
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const root = { tag: '#root', attrs: {}, kids: [], text: '' };
  const all = [];
  const stack = [root];
  const lineAt = (() => {
    const starts = [0];
    for (let i = 0; i < html.length; i++) if (html[i] === '\n') starts.push(i + 1);
    return (i) => {
      let lo = 0;
      let hi = starts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (starts[mid] <= i) lo = mid;
        else hi = mid - 1;
      }
      return lo + 1;
    };
  })();
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>|[^<]+|</g;
  for (let m; (m = re.exec(html)); ) {
    if (m[0].startsWith('<!--')) continue;
    if (!m[2]) {
      for (const el of stack) el.text += m[0];
      continue;
    }
    const tag = m[2].toLowerCase();
    if (m[1]) {
      const i = stack.map((e) => e.tag).lastIndexOf(tag);
      if (i > 0) stack.length = i;
      continue;
    }
    const attrs = {};
    for (const a of m[3].matchAll(/([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) attrs[a[1].toLowerCase()] = a[2] ?? a[3] ?? a[4] ?? '';
    const el = { tag, attrs, kids: [], text: '', line: lineAt(m.index), parent: stack[stack.length - 1] };
    el.parent.kids.push(el);
    all.push(el);
    // Their content is text, not markup (a textarea may hold a code sample).
    if (tag === 'script' || tag === 'style' || tag === 'textarea' || tag === 'title') {
      const end = html.indexOf(`</${tag}`, re.lastIndex);
      re.lastIndex = end < 0 ? html.length : end;
      continue;
    }
    if (!VOID.has(tag)) stack.push(el);
  }
  return { root, all };
}

function check(html) {
  const { all } = parse(html);
  const found = [];
  const say = (level, el, text) => found.push({ level, line: el?.line || 1, text });
  const known = new Set([...cat.classes.core, ...cat.classes.fx, ...cat.classes.tools, ...(cat.classes.apps || []), ...(cat.classes.india || []), ...(cat.classes.data || []), ...(cat.classes.hooks || [])]);
  const coreSet = new Set(cat.classes.core);
  const icons = new Set(cat.icons);
  const allIcons = new Set([...(cat.iconsAll || []), ...cat.icons]);
  const ids = new Map();
  for (const el of all) if (el.attrs.id) ids.set(el.attrs.id, (ids.get(el.attrs.id) || 0) + 1);
  const named = (el) => ['aria-label', 'aria-labelledby', 'title'].some((a) => (el.attrs[a] || '').trim());
  const textOf = (el) => el.text.replace(/\s+/g, ' ').trim();
  const imgAlt = (el) => all.some((x) => x.tag === 'img' && (x.attrs.alt || '').trim() && within(x, el));
  const within = (x, el) => {
    for (let p = x.parent; p; p = p.parent) if (p === el) return true;
    return false;
  };
  const distance = (a, b) => {
    const d = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = d[0];
      d[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const t = d[j];
        d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = t;
      }
    }
    return d[b.length];
  };
  let usesFx = false;
  let usesTools = false;
  let usesApps = false;
  let usesIndia = false;
  let usesData = false;
  let usesKit = false;
  const seenBad = new Set();
  // A block name is right when the kit has its parts or kinds (xz-tabs, for xz-tabs__list and xz-tabs--boxed).
  const blocks = new Set([...known].map((k) => k.split(/__|--/)[0]));
  // Hidden and inert markup, such as code samples, is not read by anyone, so its labels are not checked.
  const unseen = (el) => {
    for (let p = el; p; p = p.parent) if (p.attrs && (p.attrs.hidden !== undefined || p.attrs.inert !== undefined)) return true;
    return false;
  };
  for (const el of all) {
    for (const c of (el.attrs.class || '').split(/\s+/).filter((x) => x.startsWith('xz-'))) {
      usesKit = true;
      // A class only the effects (or tools) stylesheet defines means the page needs that file.
      if (!coreSet.has(c) && cat.classes.fx.includes(c) && !cat.classes.tools.includes(c)) usesFx = true;
      if (!coreSet.has(c) && cat.classes.tools.includes(c) && !cat.classes.fx.includes(c)) usesTools = true;
      if (!coreSet.has(c) && (cat.classes.apps || []).includes(c)) usesApps = true;
      if (!coreSet.has(c) && (cat.classes.india || []).includes(c)) usesIndia = true;
      if (!coreSet.has(c) && (cat.classes.data || []).includes(c)) usesData = true;
      if (!known.has(c) && !blocks.has(c) && !seenBad.has(c)) {
        seenBad.add(c);
        const best = [...known].map((k) => [k, distance(c, k)]).sort((a, b) => a[1] - b[1])[0];
        say('error', el, `${c} is not a kit class.${best && best[1] <= 3 ? ` Did you mean ${best[0]}?` : ''}`);
      }
    }
    if (Object.keys(el.attrs).some((a) => /^data-xz-/.test(a))) usesKit = true;
    const iconName = el.attrs['data-xz-icon'];
    if (iconName !== undefined && !icons.has(iconName)) {
      // Not in the main script: fine when it is in the full set and the page loads the icons file.
      if (allIcons.has(iconName)) {
        if (!/xsenze-icons(\.min)?\.js/.test(html)) say('error', el, `The icon ${iconName} is in the full set: load xsenze-icons.min.js on this page (${cat.cdn}/xsenze-icons.min.js).`);
      } else {
        const best = [...allIcons].map((k) => [k, distance(iconName, k)]).sort((a, b) => a[1] - b[1])[0];
        say('error', el, `There is no icon called ${iconName}.${best && best[1] <= 3 ? ` Did you mean ${best[0]}?` : ''} See ${cat.docs}icons.html`);
      }
    }
    if (unseen(el)) continue;
    if (el.tag === 'img' && el.attrs.alt === undefined) say('error', el, 'A picture needs alt text: what it shows, or alt="" when it is only decoration.');
    if (['input', 'select', 'textarea'].includes(el.tag) && !['hidden', 'submit', 'button', 'reset', 'image'].includes((el.attrs.type || '').toLowerCase())) {
      const labelled = named(el) || (el.attrs.id && all.some((x) => x.tag === 'label' && x.attrs.for === el.attrs.id));
      let wrapped = false;
      for (let p = el.parent; p; p = p.parent) if (p.tag === 'label') wrapped = true;
      if (!labelled && !wrapped) say('error', el, `This ${el.tag}${el.attrs.name ? ` (${el.attrs.name})` : ''} has no label. Add a <label for="…">, or aria-label.`);
    }
    if (el.tag === 'button' && !textOf(el) && !named(el) && !imgAlt(el)) say('error', el, 'A button with no words needs aria-label, such as aria-label="Close".');
    if (el.tag === 'a' && el.attrs.href !== undefined && !textOf(el) && !named(el) && !imgAlt(el)) say('error', el, 'A link with no words needs aria-label, so people know where it goes.');
    for (const a of ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls']) {
      if (!el.attrs[a]) continue;
      for (const id of el.attrs[a].split(/\s+/)) if (!ids.has(id)) say('note', el, `${a}="${id}" points at an id that is not on this page.`);
    }
    const style = el.attrs.style || '';
    const fg = /(?:^|;)\s*color\s*:\s*(#[0-9a-f]{6})/i.exec(style);
    const bg = /background(?:-color)?\s*:\s*(#[0-9a-f]{6})/i.exec(style);
    if (fg && bg) {
      const ratio = contrast(fg[1], bg[1]);
      if (ratio < 4.5) say('error', el, `Text ${fg[1]} on ${bg[1]} has a contrast of ${ratio.toFixed(2)}:1; body text needs 4.5:1.`);
    }
  }
  for (const [id, n] of ids) if (n > 1) say('error', all.find((x) => x.attrs.id === id), `The id ${id} is used ${n} times; each id must be used once.`);
  const html0 = all.find((x) => x.tag === 'html');
  if (html0 && !html0.attrs.lang) say('note', html0, 'Add lang to <html>, such as lang="en", so screen readers use the right voice.');
  const loads = (name) => all.some((x) => (x.tag === 'link' && (x.attrs.href || '').includes(name)) || (x.tag === 'script' && (x.attrs.src || '').includes(name)));
  if (html0 && usesKit && !loads('xsenze.min.css') && !loads('xsenze.css')) say('note', html0, 'The page uses kit classes but does not load xsenze.min.css.');
  if (html0 && usesFx && !loads('xsenze-fx')) say('note', html0, 'The page uses effects classes; load xsenze-fx.min.css and xsenze-fx.min.js after the kit\'s files.');
  if (html0 && usesApps && !loads('xsenze-apps.min.css') && !loads('xsenze-apps.css')) say('note', html0, 'The page uses app parts; load xsenze-apps.min.css after the kit\'s stylesheet and xsenze-apps.min.js after its script.');
  if (html0 && usesData && !loads('xsenze-data')) say('note', html0, 'The page uses data parts (grid, board, Gantt or org chart); load xsenze-data.min.css after the kit\'s stylesheet and xsenze-data.min.js after its script.');
  if (html0 && usesIndia && !loads('xsenze-india')) say('note', html0, 'The page uses India parts; load xsenze-india.min.css after the kit\'s stylesheet and xsenze-india.min.js after its script.');
  if (html0 && usesTools && !loads('xsenze-tools')) say('note', html0, 'The page uses tools classes; load xsenze-tools.min.css and xsenze-tools.min.js after the kit\'s files.');
  return found.sort((a, b) => a.line - b.line);
}

function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
