// Builds the data the docs site reads, from scripts/docs/site.config.mjs and the pages themselves:
//   docs/site.generated.js     version, public addresses and the page list (every page loads it)
//   docs/search.generated.js   everything the Ctrl+K search can find (loaded when search opens)
//   dist/catalog.json          sections, screens and pages for the xsenze command (scripts/docs/catalog.mjs)
// Run by `npm run build`, or on its own with `npm run docs`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildParts, partHref } from './parts.mjs';
import { buildChangelog, buildMarkdown } from './extras.mjs';
import { buildCatalog } from './catalog.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const r = (...p) => path.join(root, ...p);
const read = (p) => fs.readFileSync(r(p), 'utf8');

const strip = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rarr;/g, '→')
    .replace(/\s+/g, ' ')
    .trim();

/** Public addresses, all from package.json, so no page types the owner, repository or version by hand. */
export function siteUrls(pkg) {
  const repo = String(pkg.repository?.url || pkg.repository || '')
    .replace(/^git\+/, '')
    .replace(/\.git$/, '');
  const slug = repo.replace(/^https:\/\/github\.com\//, '');
  const site = pkg.homepage || '';
  return {
    site,
    docs: site ? new URL('docs/', site).href : '',
    repo,
    cdn: slug ? `https://cdn.jsdelivr.net/gh/${slug}@v${pkg.version}/dist` : '',
    npm: slug ? `github:${slug}#v${pkg.version}` : '',
  };
}

export async function buildDocs() {
  const pkg = JSON.parse(read('package.json'));
  const config = (await import(pathToFileURL(r('scripts/docs/site.config.mjs')).href + `?t=${Date.now()}`)).default;
  const urls = siteUrls(pkg);
  const items = [];
  const add = (item) => items.push(Object.fromEntries(Object.entries(item).filter(([, v]) => v !== '' && v != null && v !== false)));
  // How many sections (h2) and parts (h3) each page has, for the counts on the home page.
  const counts = {};

  // Split pages first: an overview and one page per part, from docs/<page>.src.html.
  const { data: splits, sources } = buildParts(config);
  // The changelog page, from CHANGELOG.md; then Markdown copies of the pages and the llms.txt index.
  buildChangelog();
  buildMarkdown(config, sources, urls, pkg.version);
  // An address on a split page (page.html#id) points at the part that holds the id.
  const resolve = (href) => {
    const [file, id] = href.split('#');
    const key = file.replace(/\.html$/, '');
    return (id && sources[key] && partHref(sources[key], key, id)) || href;
  };

  for (const page of config.pages) {
    const key = page.file.replace(/\.html$/, '');
    const split = splits[key];
    // A split page is searched in its source, and each hit opens the part's own page.
    const html = read(split ? `docs/${key}.src.html` : `docs/${page.file}`);
    const at = (section, id = section) => (split ? `${key}/${section}.html${id === section ? '' : `#${id}`}` : `${page.file}#${id}`);
    const lead = strip((/<p class="(?:xz-lead|xz-hero__lead)"[^>]*>([\s\S]*?)<\/p>/.exec(html) || [, ''])[1]);
    add({ label: page.label, group: 'Pages', href: page.file, meta: lead.length > 70 ? lead.slice(0, 68).replace(/\s\S*$/, '') + '…' : lead, icon: 'file-text', pin: true });
    // Sections (h2) and their sub-headings (h3 with an id).
    const sections = [];
    for (const m of html.matchAll(/<section class="doc-section" id="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>([\s\S]*?)<\/h2>/g)) sections.push({ id: m[1], title: strip(m[2]), at: m.index });
    const group = page.kind === 'components' ? 'Components' : 'Sections';
    for (const s of sections) add({ label: s.title, group, href: at(s.id), meta: page.label, icon: page.kind === 'components' ? 'component' : 'list' });
    let parts = 0;
    for (const m of html.matchAll(/<h3 id="([^"]+)"[^>]*>([\s\S]*?)<\/h3>/g)) {
      const parent = sections.filter((s) => s.at < m.index).pop();
      if (!parent) continue;
      parts++;
      add({ label: strip(m[2]), group: 'Sections', href: at(parent.id, m[1]), meta: `${page.label} › ${parent.title}`, keywords: parent.title });
    }
    counts[page.file] = { sections: sections.length, parts };
  }

  // Tokens, with their values.
  const flat = JSON.parse(read('dist/tokens/tokens.json'));
  const where = (name) => resolve((config.tokens.find(([re]) => re.test(name)) || [, 'foundations.html'])[1]);
  for (const [name, value] of Object.entries(flat.core)) add({ label: `--xz-${name}`, group: 'Tokens', href: where(name), meta: String(value) });
  for (const [name, value] of Object.entries(flat.light)) add({ label: `--xz-${name}`, group: 'Tokens', href: where(name), meta: value === flat.dark[name] ? String(value) : `${value} · dark ${flat.dark[name]}`, keywords: 'theme light dark' });

  // Icons, with the words they are known by.
  const icons = (await import(pathToFileURL(r('scripts/icons.list.mjs')).href)).default;
  const tagsFile = r('node_modules/lucide-static/tags.json');
  const tags = fs.existsSync(tagsFile) ? JSON.parse(fs.readFileSync(tagsFile, 'utf8')) : {};
  for (const name of icons) add({ label: name, group: 'Icons', href: resolve('foundations.html#icons'), icon: name, meta: 'Icon', keywords: (tags[name] || []).join(' ') });

  // The catalog for the xsenze command, from the same templates.
  if (fs.existsSync(r('dist/xsenze.css'))) buildCatalog(root, splits, urls, pkg.version, icons, sources);

  const banner = '// Generated by scripts/docs/build.mjs from scripts/docs/site.config.mjs and the pages. Do not edit.\n';
  const templates = fs.readdirSync(r('templates')).filter((f) => f.endsWith('.html')).length;
  // Each block is one file (or a CSS and JS pair) under src/blocks.
  const blocks = new Set();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(dir, e.name));
      else if (/\.(css|js)$/.test(e.name) && !/^(index|shared)\.js$/.test(e.name)) blocks.add(e.name.replace(/\.(css|js)$/, ''));
    }
  };
  walk(r('src/blocks'));
  const site = { version: pkg.version, urls, templates, blocks: blocks.size, browse: config.browse, pages: config.pages.map(({ file, label }) => ({ file, label, ...counts[file] })), parts: splits };
  fs.writeFileSync(r('docs/site.generated.js'), `${banner}window.XZ_SITE = ${JSON.stringify(site)};\n`);
  fs.writeFileSync(r('docs/search.generated.js'), `${banner}window.XZ_SEARCH = ${JSON.stringify(items)};\n`);
  return { pages: config.pages.length, items: items.length };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { pages, items } = await buildDocs();
  console.log(`Docs data: ${pages} pages, ${items} search entries`);
}
