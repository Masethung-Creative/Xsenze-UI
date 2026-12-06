// dist/catalog.json: what the xsenze command (bin/xsenze.mjs) needs, so it works from the npm package alone.
//   parts      every section and app screen: its markup (cut from its template), name, family, one line, and the
//              optional files it needs. Addresses of pictures point at the docs site; the kit's files at the CDN.
//   pages      every whole template, the same way.
//   classes    the class names each stylesheet defines, for the checker; and the icon names: `icons` built into
//              the main script, `iconsAll` every name the optional icons file draws (old names included).
// And dist/registry/: one JSON file per component, section, screen and page (its markup, the files it needs and, for
// components, its whole Markdown page), with index.json listing them all. AI tools read it from the CDN, and the
// xsenze mcp server reads it from the package.
// Written by scripts/docs/build.mjs, so it always matches the templates.
import fs from 'node:fs';
import path from 'node:path';

const LINK = /\s(src|href|poster|action)="([^"]*)"/g;

export function buildCatalog(root, splits, urls, version, icons, sources = {}) {
  const r = (...p) => path.join(root, ...p);
  const read = (p) => fs.readFileSync(r(p), 'utf8').replace(/\r\n/g, '\n');
  const classesOf = (file) => [...new Set([...read(file).matchAll(/\.(xz-[a-z0-9_-]+)/g)].map((m) => m[1]))].sort();
  const classes = { core: classesOf('dist/xsenze.css'), fx: classesOf('dist/xsenze-fx.css'), tools: classesOf('dist/xsenze-tools.css'), apps: classesOf('dist/xsenze-apps.css'), india: classesOf('dist/xsenze-india.css'), data: classesOf('dist/xsenze-data.css'), work: classesOf('dist/xsenze-work.css') };
  // Classes the kit's scripts look for or add without a rule of their own. (Not the docs or templates: a typo there
  // must still be caught.)
  const hooks = new Set();
  const scan = (dir, test, re) => {
    for (const e of fs.readdirSync(r(dir), { withFileTypes: true })) {
      if (e.isDirectory()) scan(path.join(dir, e.name), test, re);
      else if (test.test(e.name)) for (const m of read(path.join(dir, e.name)).matchAll(re)) hooks.add(m[1]);
    }
  };
  scan('src/js', /\.js$/, /['".\s](xz-[a-z0-9_-]+)/g);
  scan('src/blocks', /\.js$/, /['".\s](xz-[a-z0-9_-]+)/g);
  classes.hooks = [...hooks].filter((c) => !classes.core.includes(c) && !classes.fx.includes(c) && !classes.tools.includes(c) && !classes.apps.includes(c) && !classes.india.includes(c) && !classes.data.includes(c) && !classes.work.includes(c) && !/-$/.test(c)).sort();
  const core = new Set(classes.core);
  const fx = new Set(classes.fx.filter((c) => !core.has(c)));
  const tools = new Set(classes.tools.filter((c) => !core.has(c)));
  const apps = new Set(classes.apps.filter((c) => !core.has(c)));
  const india = new Set(classes.india.filter((c) => !core.has(c)));
  const dataSet = new Set(classes.data.filter((c) => !core.has(c)));
  const workSet = new Set(classes.work.filter((c) => !core.has(c)));
  const builtIn = new Set(icons);
  const lucide = r('node_modules/lucide-static/icons');
  const iconsAll = fs.existsSync(lucide) ? fs.readdirSync(lucide).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort() : [...icons];
  const site = urls.site.endsWith('/') ? urls.site : `${urls.site}/`;
  // An address written for a file in templates/… becomes a whole address: the kit's files from the CDN, the rest from the site.
  const absolute = (html, folder) =>
    html.replace(LINK, (m, name, v) => {
      if (!v || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(v)) return m;
      const at = new URL(v, `https://x.invalid/${folder}/`).pathname.slice(1);
      return ` ${name}="${at.startsWith('dist/') ? `${urls.cdn}/${at.slice(5)}` : site + at}"`;
    });
  const needs = (html) => {
    const used = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
    const attrs = (re) => re.test(html);
    const out = [];
    if ([...used].some((c) => fx.has(c)) || attrs(/data-xz-(?:words|letters|tilt|magnet|spotlight|cursor|deck|orbit|trail|story|hscroll|sound|dock|globe|statemap|ringline|hold|hints|voice|weight|countup|canvasbg|glitch|ripple|scene|beads|voxels|lanyard|dottrail|pagecover|hud|paycard|scramble|odometer)\b/)) out.push('fx');
    if ([...used].some((c) => tools.has(c))) out.push('tools');
    if (attrs(/data-xz-chart\b/)) out.push('charts');
    if ([...html.matchAll(/data-xz-icon="([^"]+)"/g)].some((m) => !builtIn.has(m[1]))) out.push('icons');
    if ([...used].some((c) => apps.has(c)) || attrs(/data-xz-(?:chat|prompt|quiz|calendar|tree|editor|lesson|attendance|swipe|pull|approval)\b/)) out.push('apps');
    if ([...used].some((c) => india.has(c)) || attrs(/data-xz-(?:id|address|states|upi|invoice)\b/)) out.push('india');
    if ([...used].some((c) => dataSet.has(c)) || attrs(/data-xz-(?:datagrid|sortable|gantt|org|path|radial)\b/)) out.push('data');
    if ([...used].some((c) => workSet.has(c)) || attrs(/data-xz-(?:task|sum|okr|timesheet|tracker|permissions|chain|mention|activity|vote|presence|import|widgets|rules|process|log|diff|pipeline|sla)\b/)) out.push('work');
    return out;
  };
  const cut = (tpl, sec) => {
    const text = read(`templates/${tpl}.html`);
    const m = new RegExp(`<!-- section:${sec} -->\\n([\\s\\S]*?)\\n<!-- /section:${sec} -->`).exec(text);
    return m ? m[1] : '';
  };
  const parts = {};
  for (const area of ['sections', 'screens']) {
    const s = splits[area];
    for (const [family, , list] of s.families) {
      for (const [id, title] of list) {
        const v = s.views?.[id];
        if (!v) continue;
        const html = absolute(cut(v[0], v[1]), path.posix.dirname(`templates/${v[0]}`));
        if (!html) continue;
        parts[id] = { kind: area === 'sections' ? 'section' : 'screen', title, family, about: v[2] || '', needs: needs(html), docs: `${urls.docs}${area}/${id}.html`, html };
      }
    }
  }
  const pages = {};
  for (const f of fs.readdirSync(r('templates')).filter((x) => x.endsWith('.html'))) {
    const html = absolute(read(`templates/${f}`), 'templates');
    const title = (/<title>([^<]*)<\/title>/.exec(html) || [, f])[1];
    pages[f.replace(/\.html$/, '')] = { title, needs: needs(html), html };
  }
  const catalog = { version, site: urls.site, docs: urls.docs, cdn: urls.cdn, files: { core: ['xsenze.min.css', 'xsenze.min.js'], fx: ['xsenze-fx.min.css', 'xsenze-fx.min.js'], tools: ['xsenze-tools.min.css', 'xsenze-tools.min.js'], charts: ['xsenze-charts.min.js'], apps: ['xsenze-apps.min.css', 'xsenze-apps.min.js'], india: ['xsenze-india.min.css', 'xsenze-india.min.js'], data: ['xsenze-data.min.css', 'xsenze-data.min.js'], work: ['xsenze-work.min.css', 'xsenze-work.min.js'], icons: ['xsenze-icons.min.js'] }, icons, iconsAll, classes, parts, pages };
  fs.writeFileSync(r('dist/catalog.json'), JSON.stringify(catalog));
  const registry = buildRegistry({ r, read, urls, version, site, catalog, needs, absolute, sources });
  return { parts: Object.keys(parts).length, pages: Object.keys(pages).length, registry };
}

// The registry. Components, form fields, tools and effects come from their Markdown copies (docs/<page>/<id>.md, written
// just before this), so an entry has the same examples and settings as the part's page.
const AREAS = { components: 'component', forms: 'component', tools: 'component', effects: 'component' };
const PACK = { tools: 'tools', effects: 'fx' };

function buildRegistry({ r, read, urls, version, site, catalog, needs, absolute, sources }) {
  const dir = r('dist/registry');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const order = ['core', 'charts', 'icons', 'apps', 'india', 'data', 'work', 'tools', 'fx'];
  const load = (list) => {
    const packs = ['core', ...order.filter((k) => k !== 'core' && list.includes(k))];
    const files = packs.flatMap((k) => catalog.files[k] || []);
    return { css: files.filter((f) => f.endsWith('.css')).map((f) => `${urls.cdn}/${f}`), js: files.filter((f) => f.endsWith('.js')).map((f) => `${urls.cdn}/${f}`) };
  };
  const items = [];
  const taken = new Set();
  const put = (entry) => {
    let name = entry.name;
    if (taken.has(name)) name = `${entry.area}-${name}`;
    if (taken.has(name)) throw new Error(`registry: two entries are called ${name}`);
    taken.add(name);
    const { area, ...rest } = entry;
    const full = { ...rest, name, version, files: load(rest.needs) };
    fs.writeFileSync(path.join(dir, `${name}.json`), `${JSON.stringify(full, null, 1)}\n`);
    items.push({ name, type: full.type, title: full.title, family: full.family, description: full.description, needs: full.needs, url: `${urls.cdn}/registry/${name}.json` });
  };
  const mdUrl = (area, id) => (fs.existsSync(r(`docs/${area}/${id}.md`)) ? `${urls.docs}${area}/${id}.md` : undefined);

  for (const area of Object.keys(AREAS)) {
    const src = sources[area];
    if (!src) continue;
    for (const fam of src.families) {
      if (fam.id === 'family-start-here') continue;
      for (const p of fam.parts) {
        const file = `docs/${area}/${p.id}.md`;
        if (!fs.existsSync(r(file))) continue;
        const md = read(file);
        // Each ```html block, with the heading above it as its title.
        const examples = [];
        let heading = p.title;
        for (const m of md.matchAll(/^(#{2,4}) (.+)$|^```html\n([\s\S]*?)\n```$/gm)) {
          if (m[2]) heading = m[2].trim();
          else examples.push({ title: heading, html: absolute(m[3], `docs/${area}`) });
        }
        const list = new Set(needs(examples.map((e) => e.html).join('\n')));
        if (p.file) list.add(p.file);
        if (PACK[area]) list.add(PACK[area]);
        put({ area, name: p.id, type: AREAS[area], title: p.title, family: `${src.key === 'components' ? '' : `${area[0].toUpperCase()}${area.slice(1)} › `}${fam.label}`, description: p.blurb, needs: [...list], docs: `${urls.docs}${area}/${p.id}.html`, markdown: mdUrl(area, p.id), examples, guide: md });
      }
    }
  }
  for (const [id, p] of Object.entries(catalog.parts)) {
    const area = p.kind === 'section' ? 'sections' : 'screens';
    put({ area, name: id, type: p.kind, title: p.title, family: p.family, description: p.about, needs: p.needs, docs: p.docs, markdown: mdUrl(area, id), html: p.html });
  }
  for (const [id, p] of Object.entries(catalog.pages)) put({ area: 'page', name: id, type: 'page', title: p.title, family: 'Templates', description: `A whole page to start from: ${p.title}.`, needs: p.needs, docs: `${site}templates/${id}.html`, html: p.html });

  const guideFile = r('docs/ai/xsenze-skill.md');
  const index = {
    name: 'xsenze-ui',
    version,
    about: 'Every component, section, app screen and page of the Xsenze UI Kit. Each entry links to its own JSON file: its markup, the files it needs, and for components the whole Markdown page with settings.',
    docs: urls.docs,
    cdn: urls.cdn,
    llms: `${urls.docs}llms.txt`,
    files: catalog.files,
    tokens: { css: `${urls.cdn}/tokens/tokens.css`, json: `${urls.cdn}/tokens/tokens.json`, dtcg: `${urls.cdn}/tokens/tokens.dtcg.json` },
    setup: load([]),
    guide: fs.existsSync(guideFile) ? read('docs/ai/xsenze-skill.md') : '',
    items,
  };
  fs.writeFileSync(path.join(dir, 'index.json'), `${JSON.stringify(index, null, 1)}\n`);
  return items.length;
}
