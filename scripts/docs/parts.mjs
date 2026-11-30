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

const FILES = { tools: 'Tools file', fx: 'Effects file', charts: 'Charts file', apps: 'Apps file' };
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
    s.replace(/(\s(?:href|src|action|data-src|data-template|poster))="([^"]*)"/g, (m, name, value) => {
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
  const { folder, label } = opts;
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

<nav class="doc-crumbs" aria-label="Breadcrumb">
  <ol class="xz-breadcrumbs">
    <li><a href="../${src.key}.html">${label}</a></li>
    <li><a href="../${src.key}.html#${fam.id}">${fam.label}</a></li>
    <li><span aria-current="page">${part.title}</span></li>
  </ol>
</nav>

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
function tilePreview(part) {
  const own = /<template data-doc-tile(?: data-layout="([^"]+)")?>([\s\S]*?)<\/template>/.exec(part.block);
  if (own) return `<div class="doc-tile__preview" aria-hidden="true" inert><div class="doc-tile__stage doc-tile__stage--${own[1] || 'row'}">${own[2].trim()}</div></div>`;
  // Any other element marked data-doc-tile, such as a summary at the top of the part, is shown whole.
  const mark = /<([a-z]+)(?![^>]*class="doc-example")[^>]*\sdata-doc-tile[\s>=]/.exec(part.block);
  if (mark) {
    const el = element(part.block, mark.index, mark[1]).replace(/\sdata-doc-tile(?:="")?/, '');
    return `<div class="doc-tile__preview" aria-hidden="true" inert><div class="doc-tile__stage doc-tile__stage--block">${el}</div></div>`;
  }
  const find = (re) => part.block.search(re);
  const pick = [/<div class="doc-example"[^>]*\sdata-doc-tile[\s>=]/, /<div class="doc-example"(?![^>]*data-code="off")[^>]*>/, /<div class="doc-example"/].map(find).find((i) => i >= 0);
  const at = pick ?? -1;
  if (at < 0) return '';
  const ex = element(part.block, at);
  const inner = ex.slice(ex.indexOf('>') + 1, -'</div>'.length);
  const layout = (/data-layout="([^"]+)"/.exec(ex.slice(0, ex.indexOf('>'))) || [])[1] || 'row';
  // Each example shows once on the long page, so its ids stay unique on the overview too.
  // The copy cannot be pressed, so its in-page links go nowhere.
  const copy = inner.replace(/\n {4}/g, '\n').replace(/(\s(?:href|action))="#[^"]+"/g, '$1="#"');
  const preview = `<div class="doc-tile__preview" aria-hidden="true" inert><div class="doc-tile__stage doc-tile__stage--${layout}">${copy.trim()}</div></div>`;
  // The example's markup as written, for the tile's code button (docs.js). Written as text, so it is never parsed.
  if (/data-code="off"/.test(ex.slice(0, ex.indexOf('>')))) return preview;
  return `${preview}\n    <textarea class="doc-tile__code" hidden>${inner.replace(/^\s*\n|\s+$/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</textarea>`;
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

/** Writes the overview and part pages for every split page in the config; returns what docs.js needs. */
export function buildParts(config) {
  const data = {};
  const written = [];
  const sources = {};
  for (const page of config.pages.filter((p) => p.split)) {
    const key = page.file.replace(/\.html$/, '');
    const opts = { folder: key, label: page.label, lead: page.split.lead };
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
    data[key] = { folder: key, families: src.families.map((f) => [f.label, f.id, f.parts.map((p) => [p.id, p.title])]), alias };
  }
  return { data, written, sources };
}
