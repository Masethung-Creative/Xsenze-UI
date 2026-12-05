// One page per part. A long docs page is written once, as docs/<page>.src.html, and this script turns it into
//   docs/<page>.html           an overview: the page's families, each part as a tile with a small live preview
//   docs/<page>/<part>.html    one page per part: its family, the part itself with every example, and links to
//                              the other parts in its family and the parts before and after it
// Run by scripts/docs/build.mjs (so by `npm run build` and `npm run docs`). The pages it writes are committed,
// because the website is published from the repository without a build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const r = (...p) => path.join(root, ...p);

const FILES = { tools: 'Tools file', fx: 'Effects file', charts: 'Charts file', apps: 'Apps file', india: 'India file', data: 'Data file', work: 'Work file' };
const strip = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&rarr;/g, '→')
    .replace(/\s+/g, ' ')
    .trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// Code samples are text: links in them are left as written.
const samples = /<textarea[^>]*class="doc-snippet"[\s\S]*?<\/textarea>|<pre[^>]*class="doc-snippet"[\s\S]*?<\/pre>/g;
const outside = (html, fn) => {
  const kept = [];
  const out = fn(html.replace(samples, (m) => `\u0000${kept.push(m) - 1}\u0000`));
  return out.replace(/\u0000(\d+)\u0000/g, (m, i) => kept[i]);
};
// The element that starts at `at`, to its matching close tag.
const element = (html, at, tag = 'div') => {
  const re = new RegExp(`<${tag}[\\s>]|</${tag}>`, 'g');
  re.lastIndex = at;
  let depth = 0;
  for (let m; (m = re.exec(html)); ) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (!depth) return html.slice(at, m.index + m[0].length);
  }
  throw new Error(`Unclosed <${tag}> at ${at}`);
};

export { element, strip, FILES };

/** Reads a source page: its head, hero, families and parts. */
export function readSource({ key, source }) {
  const html = fs.readFileSync(r('docs', source), 'utf8').replace(/\r\n/g, '\n');
  const head = html.slice(html.indexOf('<head>') + 6, html.indexOf('</head>'));
  const hero = /<header class="doc-hero">[\s\S]*?<\/header>/.exec(html)[0];
  const main = html.slice(html.indexOf('</header>', html.indexOf('<main')) + 9, html.indexOf('</main>'));
  const families = [];
  const parts = [];
  const re = /<p class="doc-family-label" id="([^"]+)">([^<]+)<\/p>|<section class="doc-section" id="([^"]+)"([^>]*)>/g;
  for (let m; (m = re.exec(main)); ) {
    if (m[1]) {
      families.push({ id: m[1], label: m[2].trim(), parts: [] });
      continue;
    }
    if (!families.length) throw new Error(`${source}: section ${m[3]} comes before the first family`);
    const end = main.indexOf('\n</section>', m.index);
    const block = main.slice(m.index, end + '\n</section>'.length);
    const file = (/data-doc-file="([^"]+)"/.exec(m[4]) || [])[1] || '';
    const title = strip(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(block)[1]);
    // The first paragraph under the heading says what the part is for; its first sentence goes on the tile.
    const para = /<\/h2>\n(?:\s*<p class="doc-family-note">[\s\S]*?<\/p>\n)?\s*<p>([\s\S]*?)<\/p>/.exec(block.replace(/\n\s*<template[\s\S]*?<\/template>/g, ''));
    const text = para ? strip(para[1]) : '';
    const blurb = (/^.+?[.!?](?=\s|$)/.exec(text) || [text])[0];
    const ids = [...block.replace(samples, '').matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]);
    const subs = [...block.matchAll(/<h3 id="([^"]+)"[^>]*>([\s\S]*?)<\/h3>/g)].map((x) => ({ id: x[1], title: strip(x[2]) }));
    const part = { id: m[3], title, file, text, blurb, block, ids, subs, family: families.at(-1) };
    families.at(-1).parts.push(part);
    parts.push(part);
    re.lastIndex = end;
  }
  const owner = new Map();
  for (const p of parts) for (const id of p.ids) if (!owner.has(id)) owner.set(id, p.id);
  return { key, source, head, hero, families, parts, owner };
}

/** Where an id on the long page lives now: its part's page, from the docs folder. */
export const partHref = (src, folder, id) => {
  const part = src.owner.get(id);
  if (part) return `${folder}/${part}.html${id === part ? '' : `#${id}`}`;
  if (src.families.some((f) => f.id === id)) return `${src.key}.html#${id}`;
  return null;
};

// Links in a part page, which sits one folder down: other parts by their page, everything else one level up.
const relink = (html, src, folder, here) =>
  outside(html, (s) =>
    s.replace(/(\s(?:href|src|action|data-src|data-template|data-xz-pin-url|poster))="([^"]*)"/g, (m, name, value) => {
      if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|__XZ_|\$\{|\{)/i.test(value)) return m;
      const local = value.startsWith('#') ? value.slice(1) : value.startsWith(`${src.key}.html#`) ? value.slice(src.key.length + 6) : null;
      if (local != null) {
        const id = decodeURIComponent(local);
        if (src.owner.get(id) === here) return `${name}="#${local}"`;
        const to = partHref(src, folder, id);
        if (!to) return value.startsWith('#') ? m : `${name}="../${value}"`;
        return `${name}="${to.startsWith(`${folder}/`) ? to.slice(folder.length + 1) : `../${to}`}"`;
      }
      return `${name}="../${value}"`;
    }),
  );

const banner = (source) => `<!-- Generated by scripts/docs/parts.mjs from docs/${source}. Edit that file, then run npm run docs. -->`;
const headFor = (src, title, description, up) => {
  let head = src.head.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>${description ? `\n<meta name="description" content="${attr(description)}">` : ''}`);
  if (up) head = head.replace(/(\s(?:href|src))="(?![a-z]+:|\/|#)([^"]*)"/g, '$1="../$2"');
  return head.trim();
};

function partPage(src, opts, part, i) {
  const { folder, label, fresh } = opts;
  const prev = src.parts[i - 1];
  const next = src.parts[i + 1];
  const fam = part.family;
  let block = relink(part.block, src, folder, part.id);
  // The part's name is the page's main heading, under its family.
  block = block.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/, '<h1$1>$2</h1>');
  const siblings = fam.parts.filter((p) => p !== part);
  const pager = (p, rel, word) =>
    p
      ? `<a class="doc-pager__link doc-pager__link--${rel}" rel="${rel}" href="${p.id}.html"><span class="doc-pager__word">${word}</span><span class="doc-pager__name">${p.title}</span><span class="doc-pager__family">${p.family.label}</span></a>`
      : '<span></span>';
  return `<!doctype html>
${banner(src.source)}
<html lang="en" data-theme="dark">
<head>
${headFor(src, `${part.title} · ${label} · Xsenze UI Kit`, part.text.length > 160 ? part.text.slice(0, 157).replace(/\s\S*$/, '') + '…' : part.text, true)}
</head>
<body class="doc doc--part" data-page="${src.key}" data-part="${part.id}" data-base="../">
<a class="xz-skip-link" href="#main">Skip to content</a>
<header data-doc-header></header>
<div class="doc-layout">
<aside class="doc-toc" data-doc-toc></aside>
<main id="main" class="doc-main">

<div class="doc-part-top">
<nav class="doc-crumbs" aria-label="Breadcrumb">
  <ol class="xz-breadcrumbs">
    <li><a href="../browse.html">Browse</a></li>
    <li><a href="../${src.key}.html">${label}</a></li>
    <li><a href="../${src.key}.html#${fam.id}">${fam.label}</a></li>
    <li><span aria-current="page">${part.title}</span></li>
  </ol>
</nav>
<div class="doc-part-bar">
${fresh.has(`${src.key}/${part.id}`) ? '  <span class="xz-badge xz-badge--accent">New</span>\n' : ''}  <button class="xz-btn xz-btn--sm xz-btn--ghost" type="button" data-doc-save aria-pressed="false"><i data-xz-icon="star" data-size="sm"></i><span>Save</span></button>
  <button class="xz-btn xz-btn--sm" type="button" data-doc-ai="${part.id}.md"><i data-xz-icon="bot" data-size="sm"></i>Copy for AI</button>
  <a class="xz-btn xz-btn--sm xz-btn--ghost" href="${part.id}.md"><i data-xz-icon="file-text" data-size="sm"></i>Markdown</a>
</div>
</div>

${block}
${siblings.length ? `
<aside class="doc-more" aria-labelledby="doc-more-title">
  <h2 class="doc-more__title" id="doc-more-title">More in ${fam.label}</h2>
  <ul class="doc-more__list">
${siblings.map((p) => `    <li><a class="doc-more__link" href="${p.id}.html"><span class="doc-more__name">${p.title}</span>${p.file ? `<span class="doc-file">${FILES[p.file]}</span>` : ''}<span class="doc-more__text">${p.blurb}</span></a></li>`).join('\n')}
  </ul>
</aside>
` : ''}
<nav class="doc-pager" aria-label="Previous and next part">
  ${pager(prev, 'prev', 'Previous')}
  ${pager(next, 'next', 'Next')}
</nav>

</main>
</div>
<footer data-doc-footer></footer>
</body>
</html>
`;
}

// The tile's small preview: a <template data-doc-tile> made for it (for a part whose page is drawn by script),
// else the example marked data-doc-tile, else the first one that shows the part itself (examples without code
// are overviews of a whole family), else the first.
function tileBits(part) {
  // A part shown by a live template preview (docs/viewer.js): the tile draws the same section, small (docs/section-frame.html).
  const view = /<div class="doc-viewer" data-doc-viewer="(fragment|page)"([^>]*)>/.exec(part.block);
  if (view) {
    const a = (n) => (new RegExp(`${n}="([^"]+)"`).exec(view[2]) || [])[1];
    const file = (a('data-template') || a('data-src') || '').replace(/^(?:\.\.\/)?templates\/|\.html$/g, '');
    const q = `t=${file}${view[1] === 'fragment' ? `&amp;s=${a('data-section')}` : ''}`;
    return { stage: `<div class="doc-tile__stage doc-tile__stage--frame"><iframe class="doc-tile__frame" src="section-frame.html?${q}" loading="lazy" tabindex="-1" title=""></iframe></div>`, code: '' };
  }
  const own = /<template data-doc-tile(?: data-layout="([^"]+)")?>([\s\S]*?)<\/template>/.exec(part.block);
  if (own) return { stage: `<div class="doc-tile__stage doc-tile__stage--${own[1] || 'row'}">${own[2].trim()}</div>`, code: '' };
  // Any other element marked data-doc-tile, such as a summary at the top of the part, is shown whole.
  const mark = /<([a-z]+)(?![^>]*class="doc-example")[^>]*\sdata-doc-tile[\s>=]/.exec(part.block);
  if (mark) {
    const el = element(part.block, mark.index, mark[1]).replace(/\sdata-doc-tile(?:="")?/, '');
    return { stage: `<div class="doc-tile__stage doc-tile__stage--block">${el}</div>`, code: '' };
  }
  const find = (re) => part.block.search(re);
  // A playground (data-doc-play: one example with Customize settings) is passed over for the part's own examples.
  const pick = [/<div class="doc-example"[^>]*\sdata-doc-tile[\s>=]/, /<div class="doc-example"(?![^>]*data-code="off")(?![^>]*data-doc-play)[^>]*>/, /<div class="doc-example"/].map(find).find((i) => i >= 0);
  const at = pick ?? -1;
  if (at < 0) return null;
  const ex = element(part.block, at);
  const inner = ex.slice(ex.indexOf('>') + 1, -'</div>'.length);
  const layout = (/data-layout="([^"]+)"/.exec(ex.slice(0, ex.indexOf('>'))) || [])[1] || 'row';
  // Each example shows once on the long page, so its ids stay unique on the overview too.
  // The copy cannot be pressed, so its in-page links go nowhere.
  const copy = inner.replace(/\n {4}/g, '\n').replace(/(\s(?:href|action))="#[^"]+"/g, '$1="#"');
  const stage = `<div class="doc-tile__stage doc-tile__stage--${layout}">${copy.trim()}</div>`;
  // The example's markup as written, for the tile's code button (docs.js). Written as text, so it is never parsed.
  if (/data-code="off"/.test(ex.slice(0, ex.indexOf('>')))) return { stage, code: '' };
  return { stage, code: `<textarea class="doc-tile__code" hidden>${inner.replace(/^\s*\n|\s+$/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</textarea>` };
}

// The tile's small preview: a <template data-doc-tile> made for it (for a part whose page is drawn by script),
// else the example marked data-doc-tile, else the first one that shows the part itself (examples without code
// are overviews of a whole family), else the first. `later` keeps the preview in a <template>, for the Browse
// page to draw when the tile scrolls near; `prefix` makes its ids unique on a page that shows several areas.
function tilePreview(part, { later = false, prefix = '' } = {}) {
  const bits = tileBits(part);
  if (!bits) return '';
  const stage = prefix ? prefixIds(bits.stage, prefix) : bits.stage;
  return `<div class="doc-tile__preview" aria-hidden="true" inert>${later ? `<template>${stage}</template>` : stage}</div>${bits.code ? `\n    ${bits.code}` : ''}`;
}

// Ids in a copy of an example, and every attribute that names one, get a prefix.
function prefixIds(html, prefix) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  if (!ids.size) return html;
  return html.replace(/(\s(?:id|for|list|form|aria-[a-z]+|data-[a-z-]+))="([^"]*)"/g, (m, name, value) => {
    const out = value.split(' ').map((v) => {
      const hash = v.startsWith('#');
      const id = hash ? v.slice(1) : v;
      return ids.has(id) ? `${hash ? '#' : ''}${prefix}${id}` : v;
    });
    return `${name}="${out.join(' ')}"`;
  });
}

function overviewPage(src, opts) {
  const { folder, label, lead } = opts;
  const hero = lead ? src.hero.replace(/<p class="xz-lead">[\s\S]*?<\/p>/, `<p class="xz-lead">${lead}</p>`) : src.hero;
  const families = src.families
    .map(
      (f) => `<!-- ================= FAMILY: ${f.label.toUpperCase()} ================= -->
<section class="doc-tiles-family" aria-labelledby="${f.id}">
<h2 class="doc-family-label" id="${f.id}">${f.label}</h2>
<ul class="doc-tiles">
${f.parts
  .map(
    (p) => `  <li class="doc-tile">
    ${tilePreview(p)}
    <a class="doc-tile__link" href="${folder}/${p.id}.html"><span class="doc-tile__name">${p.title}</span>${p.file ? `<span class="doc-file">${FILES[p.file]}</span>` : ''}</a>
    <p class="doc-tile__text">${p.blurb}</p>
  </li>`,
  )
  .join('\n')}
</ul>
</section>`,
    )
    .join('\n\n');
  return `<!doctype html>
${banner(src.source)}
<html lang="en" data-theme="dark">
<head>
${headFor(src, `${label} · Xsenze UI Kit`, '', false)}
</head>
<body class="doc doc--overview" data-page="${src.key}">
<a class="xz-skip-link" href="#main">Skip to content</a>
<header data-doc-header></header>
<div class="doc-layout">
<aside class="doc-toc" data-doc-toc></aside>
<main id="main" class="doc-main">

${hero}

${families}

</main>
</div>
<footer data-doc-footer></footer>
</body>
</html>
`;
}

// docs/browse.html: every part of the split pages in one grid, with search, area and family filters and a sort
// (docs/browse.js). Each tile's preview waits in a <template> until the tile scrolls near, so the page opens fast.
function browsePage(sources, config, fresh) {
  const areas = (config.browse || Object.keys(sources)).filter((k) => sources[k]);
  const label = (k) => config.pages.find((p) => p.file === `${k}.html`).label;
  // "Start here" families hold set-up notes, not parts.
  const families = (k) => sources[k].families.filter((f) => f.id !== 'family-start-here' && f.parts.length);
  const all = areas.flatMap((k) => families(k).flatMap((f) => f.parts.map((p) => ({ k, f, p }))));
  const isNew = ({ k, p }) => fresh.has(`${k}/${p.id}`);
  const n = (x) => `<span class="doc-browse__n">${x}</span>`;
  const chip = (text, count, data, pressed = false) => `<button class="xz-chip" type="button" ${data} aria-pressed="${pressed}">${text}${n(count)}</button>`;
  const tiles = all
    .map(({ k, f, p }) => {
      const fresh = isNew({ k, p });
      const words = attr(`${p.title} ${f.label} ${label(k)} ${p.text}`.toLowerCase());
      return `  <li class="doc-tile" data-area="${k}" data-family="${k}:${f.id}" data-name="${attr(p.title)}" data-words="${words}"${fresh ? ' data-new' : ''}>
    ${tilePreview(p, { later: true, prefix: `${k}-` })}
    <a class="doc-tile__link" href="${k}/${p.id}.html?from=browse"><span class="doc-tile__name">${p.title}</span>${fresh ? '<span class="xz-badge xz-badge--accent">New</span>' : ''}${p.file ? `<span class="doc-file">${FILES[p.file]}</span>` : ''}</a>
    <p class="doc-tile__where">${label(k)} · ${f.label}</p>
    <p class="doc-tile__text">${p.blurb}</p>
  </li>`;
    })
    .join('\n');
  const src = sources[areas[0]];
  const head = headFor(src, 'Browse · Xsenze UI Kit', `Every part of the Xsenze UI Kit in one place: ${all.length} parts with live previews, to search and filter by area and family.`, false).replace(/(<script src="[^"]*xsenze[^"]*\.js" defer><\/script>)(?![\s\S]*xsenze[^"]*\.js" defer)/, '$1\n<script src="families.js" defer></script>\n<script src="browse.js" defer></script>');
  return `<!doctype html>
<!-- Generated by scripts/docs/parts.mjs from the docs/*.src.html pages. Edit those, then run npm run docs. -->
<html lang="en" data-theme="dark">
<head>
${head}
</head>
<body class="doc doc--browse" data-page="browse">
<a class="xz-skip-link" href="#main">Skip to content</a>
<header data-doc-header></header>
<div class="doc-layout">
<aside class="doc-toc" data-doc-toc></aside>
<main id="main" class="doc-main">

<header class="doc-hero">
  <p class="xz-overline">Browse</p>
  <h1 class="xz-h1">Every part in one place</h1>
  <p class="xz-lead">All ${all.length} parts of the kit, each with a small live preview. Search by name or use, pick an area and a family, or show only what is new. Open a part for its full page, then come back to the same results.</p>
</header>

<div class="doc-browse" data-doc-browse>
  <div class="doc-browse__bar">
    <div class="xz-input-group doc-browse__search">
      <i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i>
      <input class="xz-input" id="browse-q" type="search" placeholder="Search ${all.length} parts" aria-label="Search parts" autocomplete="off">
    </div>
    <label class="doc-browse__sort"><span>Sort</span>
      <select class="xz-select" id="browse-sort">
        <option value="kind">By kind</option>
        <option value="az">A to Z</option>
        <option value="new">New first</option>
      </select>
    </label>
  </div>
  <div class="doc-browse__chips" role="group" aria-label="Area">
    ${chip('All', all.length, 'data-area=""', true)}
${areas.map((k) => `    ${chip(label(k), all.filter((x) => x.k === k).length, `data-area="${k}"`)}`).join('\n')}
    ${chip('<i data-xz-icon="star" data-size="sm"></i>New', all.filter(isNew).length, 'data-new')}
  </div>
${areas
  .map(
    (k) => `  <div class="doc-browse__chips doc-browse__families" role="group" aria-label="Families in ${label(k)}" data-for="${k}" hidden>
    ${chip(`All ${label(k).toLowerCase()}`, all.filter((x) => x.k === k).length, 'data-family=""', true)}
${families(k).map((f) => `    ${chip(f.label, f.parts.length, `data-family="${k}:${f.id}"`)}`).join('\n')}
  </div>`,
  )
  .join('\n')}
  <p class="doc-browse__count" id="browse-count" role="status">${all.length} parts</p>
  <ul class="doc-tiles doc-browse__grid">
${tiles}
  </ul>
  <div class="xz-empty doc-browse__empty" hidden>
    <div class="xz-empty__icon"><i data-xz-icon="search" data-size="lg"></i></div>
    <h2 class="xz-empty__title">No parts match</h2>
    <p class="xz-empty__text">Try another word, or show every area and family again.</p>
    <div class="xz-empty__actions"><button class="xz-btn" type="button" data-browse-reset>Show every part</button></div>
  </div>
</div>

</main>
</div>
<footer data-doc-footer></footer>
</body>
</html>
`;
}

/** Writes the overview and part pages for every split page in the config; returns what docs.js needs. */
export function buildParts(config) {
  const fresh = new Set(config.fresh || []);
  const data = {};
  const written = [];
  const sources = {};
  for (const page of config.pages.filter((p) => p.split)) {
    const key = page.file.replace(/\.html$/, '');
    const opts = { folder: key, label: page.label, lead: page.split.lead, fresh };
    const src = readSource({ key, source: `${key}.src.html` });
    sources[key] = src;
    const dir = r('docs', key);
    fs.mkdirSync(dir, { recursive: true });
    const keep = new Set();
    src.parts.forEach((part, i) => {
      const file = `${part.id}.html`;
      keep.add(file);
      fs.writeFileSync(path.join(dir, file), partPage(src, opts, part, i));
      written.push(`docs/${key}/${file}`);
    });
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.html') && !keep.has(f)) fs.rmSync(path.join(dir, f));
    fs.writeFileSync(r('docs', page.file), overviewPage(src, opts));
    written.push(`docs/${page.file}`);
    // For the side menu and old addresses: families with their parts, and the sub-headings whose id
    // does not start with their part's id.
    const alias = {};
    for (const p of src.parts) for (const s of p.subs) if (!s.id.startsWith(`${p.id}--`)) alias[s.id] = p.id;
    // A part is [id, title], or [id, title, 1] when it is new since the last release.
    data[key] = { folder: key, label: page.label, families: src.families.map((f) => [f.label, f.id, f.parts.map((p) => (fresh.has(`${key}/${p.id}`) ? [p.id, p.title, 1] : [p.id, p.title]))]), alias };
    // Parts shown live from a template section, for the page builder: id → [template path under templates/, section].
    const views = {};
    for (const p of src.parts) {
      const v = /<div class="doc-viewer" data-doc-viewer="fragment"[^>]*data-template="\.\.\/templates\/([^"]+)\.html" data-section="([^"]+)"/.exec(p.block);
      if (v) views[p.id] = [v[1], v[2], p.blurb];
    }
    if (Object.keys(views).length) data[key].views = views;
  }
  if (config.pages.some((p) => p.file === 'browse.html')) {
    fs.writeFileSync(r('docs/browse.html'), browsePage(sources, config, fresh));
    written.push('docs/browse.html');
  }
  return { data, written, sources };
}
