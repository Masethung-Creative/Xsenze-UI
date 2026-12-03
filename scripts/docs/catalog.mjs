// dist/catalog.json: what the xsenze command (bin/xsenze.mjs) needs, so it works from the npm package alone.
//   parts      every section and app screen: its markup (cut from its template), name, family, one line, and the
//              optional files it needs. Addresses of pictures point at the docs site; the kit's files at the CDN.
//   pages      every whole template, the same way.
//   classes    the class names each stylesheet defines, for the checker; and the icon names: `icons` built into
//              the main script, `iconsAll` every name the optional icons file draws (old names included).
// Written by scripts/docs/build.mjs, so it always matches the templates.
import fs from 'node:fs';
import path from 'node:path';

const LINK = /\s(src|href|poster|action)="([^"]*)"/g;

export function buildCatalog(root, splits, urls, version, icons) {
  const r = (...p) => path.join(root, ...p);
  const read = (p) => fs.readFileSync(r(p), 'utf8').replace(/\r\n/g, '\n');
  const classesOf = (file) => [...new Set([...read(file).matchAll(/\.(xz-[a-z0-9_-]+)/g)].map((m) => m[1]))].sort();
  const classes = { core: classesOf('dist/xsenze.css'), fx: classesOf('dist/xsenze-fx.css'), tools: classesOf('dist/xsenze-tools.css') };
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
  classes.hooks = [...hooks].filter((c) => !classes.core.includes(c) && !classes.fx.includes(c) && !classes.tools.includes(c) && !/-$/.test(c)).sort();
  const core = new Set(classes.core);
  const fx = new Set(classes.fx.filter((c) => !core.has(c)));
  const tools = new Set(classes.tools.filter((c) => !core.has(c)));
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
    if (attrs(/data-xz-(?:chat|prompt|quiz|calendar|tree|editor|lesson|attendance|swipe|pull)\b/)) out.push('apps');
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
  const catalog = { version, site: urls.site, docs: urls.docs, cdn: urls.cdn, files: { core: ['xsenze.min.css', 'xsenze.min.js'], fx: ['xsenze-fx.min.css', 'xsenze-fx.min.js'], tools: ['xsenze-tools.min.css', 'xsenze-tools.min.js'], charts: ['xsenze-charts.min.js'], apps: ['xsenze-apps.min.js'], icons: ['xsenze-icons.min.js'] }, icons, iconsAll, classes, parts, pages };
  fs.writeFileSync(r('dist/catalog.json'), JSON.stringify(catalog));
  return { parts: Object.keys(parts).length, pages: Object.keys(pages).length };
}
