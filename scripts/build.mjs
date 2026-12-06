// Builds dist/ from tokens/ and src/.
//   dist/xsenze.css, xsenze.min.css      tokens + fonts + base + components + blocks (src/blocks)
//   dist/xsenze.js, xsenze.min.js        browser build, global `Xsenze`
//   dist/xsenze.esm.js                   ES module build
//   dist/xsenze-charts.*, xsenze-apps.*  optional files: charts; app parts (chat, quiz, lessons, attendance, calendar,
//                                        tree, editor, swipe and pull), with their own stylesheet from src/css/apps
//   dist/xsenze-icons.*, dist/icons/     optional: every Lucide icon, as one script and as SVG files
//   dist/xsenze-india.*                  optional: ID fields, address from PIN, UPI payment and GST invoice (src/css/india, src/js/india)
//   dist/xsenze-data.*                   optional: data grid, lists and boards in order, Gantt, org chart, path diagram, radial map (src/css/data, src/js/data)
//   dist/xsenze-work.*                   optional: work parts: task panel, backlog totals, sprint, roadmap, goals (src/css/work, src/js/work)
//   dist/xsenze-tools.css, .min.css      optional: the tools pack styles (src/css/tools)
//   dist/xsenze-tools.js, .min.js, .esm  optional: the tools pack behaviours (src/js/tools)
//   dist/xsenze-fx.css, .min.css         optional: the effects pack styles (src/css/fx)
//   dist/xsenze-fx.js, .min.js, .esm     optional: the effects pack behaviours (src/js/fx)
//   dist/tokens/tokens.css               CSS variables only
//   dist/tokens/tokens.json              flat, resolved values per theme
//   dist/tokens/tokens.dtcg.json         source tokens (Design Tokens format, for Figma import)
//   dist/catalog.json, dist/registry/    written by scripts/docs/catalog.mjs: for the xsenze command, its MCP server and AI tools
//   dist/icons/                          sprite + single SVG files
//   dist/xsenze-satoshi.css              optional: Satoshi headings for projects with their own copy of the font
//   dist/fonts/                          self-hosted woff2
import { build, transform } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import iconNames from './icons.list.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => path.join(root, ...p);
const read = (p) => fs.readFileSync(r(p), 'utf8');
const write = (p, s) => {
  fs.mkdirSync(path.dirname(r(p)), { recursive: true });
  fs.writeFileSync(r(p), s);
};
const pkg = JSON.parse(read('package.json'));
const banner = `/*! Xsenze UI Kit v${pkg.version} | MIT */`;

// ---------- tokens ----------
const tokens = JSON.parse(read('tokens/tokens.json'));

/** Walk a token group and yield [pathParts, token]. */
function* walk(node, trail = []) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (value && typeof value === 'object' && '$value' in value) yield [[...trail, key], value];
    else if (value && typeof value === 'object') yield* walk(value, [...trail, key]);
  }
}

// core.color.brand.500 -> --xz-brand-500 ; core.space.4 -> --xz-space-4
const coreName = (parts) => '--xz-' + (parts[0] === 'color' ? parts.slice(1) : parts).join('-');
const core = [...walk(tokens.core)].map(([parts, t]) => [coreName(parts), t.$value]);
const coreByRef = new Map([...walk(tokens.core)].map(([parts, t]) => ['core.' + parts.join('.'), { name: coreName(parts), value: t.$value }]));

function themeVars(theme, resolve) {
  return [...walk(tokens.theme[theme])].map(([parts, t]) => {
    const ref = /^\{(.+)\}$/.exec(t.$value);
    if (!ref) return ['--xz-' + parts.join('-'), t.$value];
    const target = coreByRef.get(ref[1]);
    if (!target) throw new Error(`Unknown token reference ${t.$value} in theme.${theme}.${parts.join('.')}`);
    return ['--xz-' + parts.join('-'), resolve ? target.value : `var(${target.name})`];
  });
}

const block = (selector, vars, extra = '') =>
  `${selector} {\n${extra}${vars.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n`;

const tokensCss =
  `/* Generated from tokens/tokens.json. Do not edit. */\n` +
  block(':root', core) +
  '\n' +
  block(':root,\n[data-theme="light"]', themeVars('light'), '  color-scheme: light;\n') +
  '\n' +
  block('[data-theme="dark"]', themeVars('dark'), '  color-scheme: dark;\n');

const flat = {
  $version: pkg.version,
  core: Object.fromEntries(core.map(([k, v]) => [k.slice(5), v])),
  light: Object.fromEntries(themeVars('light', true).map(([k, v]) => [k.slice(5), v])),
  dark: Object.fromEntries(themeVars('dark', true).map(([k, v]) => [k.slice(5), v])),
};

write('dist/tokens/tokens.css', `${banner}\n${tokensCss}`);
write('dist/tokens/tokens.json', JSON.stringify(flat, null, 2) + '\n');
write('dist/tokens/tokens.dtcg.json', JSON.stringify(tokens, null, 2) + '\n');

// ---------- fonts ----------
// All are under the SIL Open Font License, so they ship in dist/fonts, on the CDN and in the npm package.
// The Arabic-script fonts (Urdu, Arabic, Sindhi, Kashmiri) carry only those letters: a browser downloads one only
// when a page shows such letters, so pages in English or Hindi never fetch them.
const fonts = [
  ['space-grotesk', 'latin', 'Space Grotesk Variable', '300 700'],
  ['space-grotesk', 'latin-ext', 'Space Grotesk Variable', '300 700'],
  ['jetbrains-mono', 'latin', 'JetBrains Mono Variable', '100 800'],
  ['noto-sans-arabic', 'arabic', 'Noto Sans Arabic Variable', '100 900'],
  ['noto-nastaliq-urdu', 'arabic', 'Noto Nastaliq Urdu Variable', '400 700'],
];
const ranges = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  arabic: 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
};
fs.mkdirSync(r('dist/fonts'), { recursive: true });
let fontCss = '';
for (const [pkgName, subset, family, weight] of fonts) {
  const file = `${pkgName}-${subset}-wght-normal.woff2`;
  fs.copyFileSync(r('node_modules/@fontsource-variable', pkgName, 'files', file), r('dist/fonts', file));
  fontCss += `@font-face {\n  font-family: "${family}";\n  font-style: normal;\n  font-display: swap;\n  font-weight: ${weight};\n  src: url("fonts/${file}") format("woff2-variations");\n  unicode-range: ${ranges[subset]};\n}\n`;
}

// Satoshi is optional. Headings use Space Grotesk, which ships with the kit. A project that has its own copy
// of Satoshi (ITF Free Font License, which does not allow passing the file on) links xsenze-satoshi.css after the
// main stylesheet and puts Satoshi-Variable.woff2 in fonts/. The file is never in the repository or the npm package.
const satoshiDir = 'src/fonts/Satoshi_Complete';
if (fs.existsSync(r(satoshiDir, 'Fonts/WEB/fonts/Satoshi-Variable.woff2'))) {
  fs.copyFileSync(r(satoshiDir, 'Fonts/WEB/fonts/Satoshi-Variable.woff2'), r('dist/fonts/Satoshi-Variable.woff2'));
  fs.copyFileSync(r(satoshiDir, 'License/FFL.txt'), r('dist/fonts/Satoshi-FFL.txt'));
}
const satoshiCss = `@font-face {\n  font-family: "Satoshi";\n  font-style: normal;\n  font-display: swap;\n  font-weight: 300 900;\n  src: url("fonts/Satoshi-Variable.woff2") format("woff2-variations");\n}\n:root {\n  --xz-font-display: "Satoshi", "Space Grotesk Variable", "Space Grotesk", "Noto Sans", system-ui, sans-serif;\n}\n`;

// ---------- css ----------
const cssOrder = fs.readdirSync(r('src/css')).filter((f) => f.endsWith('.css')).sort();
const componentsCss = cssOrder.map((f) => `/* ---- ${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/' + f).trim()}\n`).join('\n');
// Blocks, one folder per kind. Motion comes first because the other blocks build on its states.
const blockKinds = ['motion', 'navigation', 'hero', 'content', 'forms', 'data-display', 'footer'];
const blockFiles = blockKinds.flatMap((kind) =>
  fs.existsSync(r('src/blocks', kind)) ? fs.readdirSync(r('src/blocks', kind)).filter((f) => f.endsWith('.css')).sort().map((f) => `${kind}/${f}`) : [],
);
const blocksCss = blockFiles.map((f) => `/* ---- blocks/${f.replace(/\.css$/, '')} ---- */\n${read('src/blocks/' + f).trim()}\n`).join('\n');
const fullCss = `${banner}\n${fontCss}\n${tokensCss}\n${componentsCss}\n${blocksCss}`;
write('dist/xsenze.css', fullCss);
write('dist/xsenze.min.css', banner + '\n' + (await transform(fullCss, { loader: 'css', minify: true })).code);
// The app parts have their own stylesheet, loaded after xsenze.css with xsenze-apps.js: chat, quiz, lesson player,
// attendance grid, calendar month view, tree view, rich text editor, swipe actions and pull to refresh.
const appFiles = fs.readdirSync(r('src/css/apps')).filter((f) => f.endsWith('.css')).sort();
const appsCss = `/*! Xsenze UI Kit apps v${pkg.version} | MIT */\n/* Load after xsenze.css, with xsenze-apps.js, on pages with app parts. */\n${appFiles.map((f) => `/* ---- apps/${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/apps/' + f).trim()}\n`).join('\n')}`;
write('dist/xsenze-apps.css', appsCss);
write('dist/xsenze-apps.min.css', (await transform(appsCss, { loader: 'css', minify: true })).code);
// The India pack: ID fields, the address, UPI payment and the GST invoice, with xsenze-india.js.
const indiaFiles = fs.readdirSync(r('src/css/india')).filter((f) => f.endsWith('.css')).sort();
const indiaCss = `/*! Xsenze UI Kit India v${pkg.version} | MIT */\n/* Load after xsenze.css, with xsenze-india.js. */\n${indiaFiles.map((f) => `/* ---- india/${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/india/' + f).trim()}\n`).join('\n')}`;
write('dist/xsenze-india.css', indiaCss);
write('dist/xsenze-india.min.css', (await transform(indiaCss, { loader: 'css', minify: true })).code);
// The data pack: the data grid, lists and boards in order, the Gantt chart and the org chart, with xsenze-data.js.
const dataFiles = fs.readdirSync(r('src/css/data')).filter((f) => f.endsWith('.css')).sort();
const dataCss = `/*! Xsenze UI Kit Data v${pkg.version} | MIT */\n/* Load after xsenze.css, with xsenze-data.js. */\n${dataFiles.map((f) => `/* ---- data/${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/data/' + f).trim()}\n`).join('\n')}`;
write('dist/xsenze-data.css', dataCss);
write('dist/xsenze-data.min.css', (await transform(dataCss, { loader: 'css', minify: true })).code);
// The work pack: the parts of work software (tasks, backlog, sprints, roadmaps, goals and more), with xsenze-work.js.
const workFiles = fs.readdirSync(r('src/css/work')).filter((f) => f.endsWith('.css')).sort();
const workCss = `/*! Xsenze UI Kit Work v${pkg.version} | MIT */\n/* Load after xsenze.css, with xsenze-work.js. */\n${workFiles.map((f) => `/* ---- work/${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/work/' + f).trim()}\n`).join('\n')}`;
write('dist/xsenze-work.css', workCss);
write('dist/xsenze-work.min.css', (await transform(workCss, { loader: 'css', minify: true })).code);
// The tools pack has its own stylesheet, loaded after xsenze.css on pages that use panels, colour or maths parts.
const toolFiles = fs.readdirSync(r('src/css/tools')).filter((f) => f.endsWith('.css')).sort();
const toolsCss = `/*! Xsenze UI Kit tools v${pkg.version} | MIT */\n/* Load after xsenze.css. */\n${toolFiles.map((f) => `/* ---- tools/${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/tools/' + f).trim()}\n`).join('\n')}`;
write('dist/xsenze-tools.css', toolsCss);
write('dist/xsenze-tools.min.css', (await transform(toolsCss, { loader: 'css', minify: true })).code);
// The effects pack: old-TV screen, index list and menu, prompt links, side notes, corner marks, live dot and small print.
// Load xsenze-fx.css after xsenze.css on pages that use them; the moving parts also need xsenze-fx.js.
const fxFiles = fs.readdirSync(r('src/css/fx')).filter((f) => f.endsWith('.css')).sort();
const fxCss = `/*! Xsenze UI Kit effects v${pkg.version} | MIT */\n/* Load after xsenze.css. */\n${fxFiles.map((f) => `/* ---- fx/${f.replace(/^\d+-|\.css$/g, '')} ---- */\n${read('src/css/fx/' + f).trim()}\n`).join('\n')}`;
write('dist/xsenze-fx.css', fxCss);
write('dist/xsenze-fx.min.css', (await transform(fxCss, { loader: 'css', minify: true })).code);
// Page transitions: an optional stylesheet that pages load to animate the change from one page to the next.
const pagesCss = `/*! Xsenze UI Kit page transitions v${pkg.version} | MIT */
/* Load on every page that should animate, after xsenze.css, and pick the kind with <html data-xz-transition="fade|slide|rise|zoom">. */
${read('src/css/pages/transitions.css').trim()}
`;
write('dist/xsenze-transitions.css', pagesCss);
write('dist/xsenze-transitions.min.css', (await transform(pagesCss, { loader: 'css', minify: true })).code);
write('dist/xsenze-satoshi.css',`${banner}\n/* Optional: switches headings to Satoshi. Load after xsenze.css, and put your own licensed copy of Satoshi-Variable.woff2 in fonts/. Without this file, headings use Space Grotesk. */\n${satoshiCss}`);

// ---------- icons ----------
const icons = {};
let sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n';
fs.mkdirSync(r('dist/icons'), { recursive: true });
for (const name of iconNames) {
  const src = r('node_modules/lucide-static/icons', name + '.svg');
  if (!fs.existsSync(src)) throw new Error(`Icon not found: ${name}`);
  const inner = fs.readFileSync(src, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[\s\S]*?>/, '').replace('</svg>', '').replace(/\s*\n\s*/g, '').replace(/ \/>/g, '/>').trim();
  icons[name] = inner;
  sprite += `<symbol id="${name}" viewBox="0 0 24 24">${inner}</symbol>\n`;
  write(`dist/icons/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${inner}</svg>\n`);
}
write('dist/icons/sprite.svg', sprite + '</svg>\n');
write('src/js/icons.generated.js', `// Generated by scripts/build.mjs. Do not edit.\nexport default ${JSON.stringify(icons)};\n`);

// The full icon set, optional: every Lucide icon as its own SVG file, and dist/xsenze-icons.js, which lets
// data-xz-icon draw any of them. Old names that Lucide renamed still work (alert-circle draws circle-alert).
const lucideDir = r('node_modules/lucide-static/icons');
const innerOf = (file) => fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[\s\S]*?>/, '').replace('</svg>', '').replace(/\s*\n\s*/g, '').replace(/ \/>/g, '/>').trim();
const allNames = Object.keys(JSON.parse(fs.readFileSync(r('node_modules/lucide-static/icon-nodes.json'), 'utf8'))).sort();
const allIcons = {};
for (const name of allNames) {
  allIcons[name] = innerOf(path.join(lucideDir, name + '.svg'));
  write(`dist/icons/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${allIcons[name]}</svg>\n`);
}
const byBody = new Map(allNames.map((n) => [allIcons[n], n]));
const aliases = {};
for (const f of fs.readdirSync(lucideDir).filter((f) => f.endsWith('.svg'))) {
  const name = f.slice(0, -4);
  const to = !allIcons[name] && byBody.get(innerOf(path.join(lucideDir, f)));
  if (to) aliases[name] = to;
}
fs.copyFileSync(r('node_modules/lucide-static/LICENSE'), r('dist/icons/LICENSE.txt'));
const tagsAll = JSON.parse(fs.readFileSync(r('node_modules/lucide-static/tags.json'), 'utf8'));
write('dist/icons/tags.json', JSON.stringify(Object.fromEntries(allNames.map((n) => [n, tagsAll[n] || []]))) + '\n');
const iconsBanner = `/*! Xsenze UI Kit icons v${pkg.version} | MIT. ${allNames.length} icons from Lucide (ISC), see dist/icons/LICENSE.txt */`;
// Load it before or after xsenze.min.js: before, the icons are there when the kit draws; after, it asks the kit to draw again.
const iconsBody = `const d=${JSON.stringify(allIcons)},a=${JSON.stringify(aliases)},g=globalThis.XsenzeIcons||(globalThis.XsenzeIcons={});for(const k in d)g[k]=d[k];for(const k in a)g[k]=d[a[k]];globalThis.XsenzeIconNames=Object.keys(d);`;
const iconsIife = `${iconsBanner}\n(()=>{${iconsBody}typeof document!=='undefined'&&globalThis.Xsenze&&globalThis.Xsenze.init&&globalThis.Xsenze.init();})();\n`;
write('dist/xsenze-icons.js', iconsIife);
write('dist/xsenze-icons.min.js', iconsIife);
write('dist/xsenze-icons.esm.js', `${iconsBanner}\n// Bundlers: import 'xsenze-ui/icons' before or after the kit; every icon name then works with data-xz-icon and Xsenze.icon().\n${iconsBody}\nexport default d;\n`);

// ---------- brand ----------
fs.cpSync(r('src/brand'), r('dist/brand'), { recursive: true });

// ---------- js ----------
const common = { entryPoints: [r('src/js/index.js')], bundle: true, banner: { js: banner }, target: 'es2019', define: { __VERSION__: JSON.stringify(pkg.version) } };
await build({ ...common, format: 'iife', globalName: 'Xsenze', footer: { js: 'Xsenze = Xsenze.default;' }, outfile: r('dist/xsenze.js') });
await build({ ...common, format: 'iife', globalName: 'Xsenze', footer: { js: 'Xsenze=Xsenze.default;' }, minify: true, outfile: r('dist/xsenze.min.js') });
await build({ ...common, format: 'esm', outfile: r('dist/xsenze.esm.js') });
// Charts are an optional file: load it after the kit on pages that show charts. It registers itself with Xsenze.use().
const charts = { ...common, entryPoints: [r('src/js/charts/index.js')], banner: { js: `/*! Xsenze UI Kit charts v${pkg.version} | MIT */` } };
await build({ ...charts, format: 'iife', globalName: 'XsenzeCharts', outfile: r('dist/xsenze-charts.js') });
await build({ ...charts, format: 'iife', globalName: 'XsenzeCharts', minify: true, outfile: r('dist/xsenze-charts.min.js') });
await build({ ...charts, format: 'esm', outfile: r('dist/xsenze-charts.esm.js') });
// App pieces (chat, quiz) are another optional file, for pages that use them.
const apps = { ...common, entryPoints: [r('src/js/apps/index.js')], banner: { js: `/*! Xsenze UI Kit apps v${pkg.version} | MIT */` } };
await build({ ...apps, format: 'iife', globalName: 'XsenzeApps', outfile: r('dist/xsenze-apps.js') });
await build({ ...apps, format: 'iife', globalName: 'XsenzeApps', minify: true, outfile: r('dist/xsenze-apps.min.js') });
await build({ ...apps, format: 'esm', outfile: r('dist/xsenze-apps.esm.js') });
// The India pack: ID fields, the address, UPI payment with its QR code, and the GST invoice.
const india = { ...common, entryPoints: [r('src/js/india/index.js')], banner: { js: `/*! Xsenze UI Kit India v${pkg.version} | MIT */` } };
await build({ ...india, format: 'iife', globalName: 'XsenzeIndia', outfile: r('dist/xsenze-india.js') });
await build({ ...india, format: 'iife', globalName: 'XsenzeIndia', minify: true, outfile: r('dist/xsenze-india.min.js') });
await build({ ...india, format: 'esm', outfile: r('dist/xsenze-india.esm.js') });
// The data pack: data grid, lists and boards in order, Gantt chart and org chart.
const dataPack = { ...common, entryPoints: [r('src/js/data/index.js')], banner: { js: `/*! Xsenze UI Kit Data v${pkg.version} | MIT */` } };
await build({ ...dataPack, format: 'iife', globalName: 'XsenzeData', outfile: r('dist/xsenze-data.js') });
await build({ ...dataPack, format: 'iife', globalName: 'XsenzeData', minify: true, outfile: r('dist/xsenze-data.min.js') });
await build({ ...dataPack, format: 'esm', outfile: r('dist/xsenze-data.esm.js') });
// The work pack: tasks, backlog totals, sprints, roadmaps and goals.
const workPack = { ...common, entryPoints: [r('src/js/work/index.js')], banner: { js: `/*! Xsenze UI Kit Work v${pkg.version} | MIT */` } };
await build({ ...workPack, format: 'iife', globalName: 'XsenzeWork', outfile: r('dist/xsenze-work.js') });
await build({ ...workPack, format: 'iife', globalName: 'XsenzeWork', minify: true, outfile: r('dist/xsenze-work.min.js') });
await build({ ...workPack, format: 'esm', outfile: r('dist/xsenze-work.esm.js') });
// The tools pack (panels, split view, menu bar, dual list, readouts, colour and maths) is the third optional file.
const tools = { ...common, entryPoints: [r('src/js/tools/index.js')], banner: { js: `/*! Xsenze UI Kit tools v${pkg.version} | MIT */` } };
await build({ ...tools, format: 'iife', globalName: 'XsenzeTools', outfile: r('dist/xsenze-tools.js') });
await build({ ...tools, format: 'iife', globalName: 'XsenzeTools', minify: true, outfile: r('dist/xsenze-tools.min.js') });
await build({ ...tools, format: 'esm', outfile: r('dist/xsenze-tools.esm.js') });
// The effects script: dot-matrix picture, glitch band, water reflection and pixel preloader. Goes with xsenze-fx.css.
const fx = { ...common, entryPoints: [r('src/js/fx/index.js')], banner: { js: `/*! Xsenze UI Kit effects v${pkg.version} | MIT */` } };
await build({ ...fx, format: 'iife', globalName: 'XsenzeFx', outfile: r('dist/xsenze-fx.js') });
await build({ ...fx, format: 'iife', globalName: 'XsenzeFx', minify: true, outfile: r('dist/xsenze-fx.min.js') });
await build({ ...fx, format: 'esm', outfile: r('dist/xsenze-fx.esm.js') });

// ---------- data for the docs site ----------
const { gzipSync } = await import('node:zlib');
const size = (p) => ({ raw: fs.statSync(r(p)).size, gzip: gzipSync(fs.readFileSync(r(p))).length });
const cssParts = Object.fromEntries(await Promise.all(cssOrder.map(async (f) => [f.replace(/^\d+-|\.css$/g, ''), gzipSync((await transform(read('src/css/' + f), { loader: 'css', minify: true })).code).length])));
cssParts.sections = gzipSync((await transform(blocksCss, { loader: 'css', minify: true })).code).length;
write('docs/data.generated.js', `// Generated by scripts/build.mjs. Do not edit.
window.XZ_DOCS = ${JSON.stringify({ version: pkg.version, tokens: flat, icons: iconNames, sizes: { css: size('dist/xsenze.min.css'), js: size('dist/xsenze.min.js'), charts: size('dist/xsenze-charts.min.js'), apps: size('dist/xsenze-apps.min.js'), appsCss: size('dist/xsenze-apps.min.css'), india: size('dist/xsenze-india.min.js'), indiaCss: size('dist/xsenze-india.min.css'), data: size('dist/xsenze-data.min.js'), dataCss: size('dist/xsenze-data.min.css'), work: size('dist/xsenze-work.min.js'), workCss: size('dist/xsenze-work.min.css'), toolsCss: size('dist/xsenze-tools.min.css'), tools: size('dist/xsenze-tools.min.js'), fxCss: size('dist/xsenze-fx.min.css'), fx: size('dist/xsenze-fx.min.js'), tokens: size('dist/tokens/tokens.css'), parts: cssParts } })};
`);

// ---------- docs site data: page list and search index ----------
const { buildDocs } = await import('./docs/build.mjs');
const docsInfo = await buildDocs();

// ---------- report and size budget ----------
// Gzipped size limits. The build warns when one is passed; `npm run build -- --strict` (used before publishing) fails.
// 0.6.0: the data table (selection, filters, columns, CSV) and the command palette brought the core file to about 41 KB.
// 0.7.0: calendar, hover card, tree view and 10 icons join the core (about 45.2 KB); chat and quiz go in the optional apps file.
// 0.8.0: 11 icons and one helper for optional parts join the core (limit 47 KB); the tools pack is its own pair of
// files, about 9 KB of CSS and 19 KB of script, most of it the colour maths and the maths reader and keypad.
// 0.10.0: scroll areas, the sidebar that folds to a rail, the confirm dialog, toggle buttons and the inline calendar
// join the core (limit 48 KB); radar and radial charts, step lines, 100% stacks and gradient areas (charts 12 KB);
// chat notes, reactions, folding, earlier messages and jumping to a message (apps 7 KB).
// 0.11.0: the optional effects pack (fx CSS 5 KB; fx script 8 KB, with the bead trail's particle physics).
// 0.12.0: the voxel relief and portrait (WebGL points and their physics) take the fx script limit to 16 KB, with the tape layer and the dust's world-space physics and noise. The ink brush, film frame, odometer and goo reveal take it to 20 KB, and the fx stylesheet to 6 KB. The project strip (WebGL 2 lens, spring and roll-away grid) takes the script to 26 KB; the photo and dots split, voice note and paper colours take the script to 28 KB and the stylesheet to 7 KB; hover previews, the dots' push and roll-away pictures take the script to 30 KB.
// 0.13.0: the hanging pass (spring physics), dot trail, page cover, status strip and payment card take the fx script to 35 KB, and with the paper texture's grain, the pass's drawn clip and the card's faces the fx stylesheet to 10 KB.
// 0.15.0: the app parts' styles move out of the main stylesheet into xsenze-apps.css (8 KB), which takes the main one from 31.9 KB to 28.6 KB.
// 0.15.0: business charts (funnel, waterfall, treemap, heatmap, calendar, gauge, scatter, sankey, bars with lines) take the charts file to 18 KB; every icon goes in its own optional file (100 KB).
// 0.16.0: the India pack is its own pair of files (script 9 KB with its QR code maker, stylesheet 4 KB).
// The data pack is its own pair too (script 12 KB, stylesheet 5 KB). Richer diagram lines take them to 16 KB and 7 KB.
// The work pack (tasks, sprints, timesheets, permissions, imports, rules, logs and more) starts at 24 KB of script and 12 KB of styles.
// The log viewer, the diff view (with its line and word comparison) and the pipeline take the work pack to 35 KB of script and 16 KB of styles.
const budget = { 'dist/xsenze.min.css': 32, 'dist/xsenze.min.js': 48, 'dist/xsenze-charts.min.js': 18, 'dist/xsenze-apps.min.js': 16, 'dist/xsenze-apps.min.css': 8, 'dist/xsenze-india.min.js': 9, 'dist/xsenze-india.min.css': 4, 'dist/xsenze-data.min.js': 16, 'dist/xsenze-data.min.css': 7, 'dist/xsenze-work.min.js': 35, 'dist/xsenze-work.min.css': 16, 'dist/xsenze-tools.min.css': 10, 'dist/xsenze-tools.min.js': 20, 'dist/xsenze-fx.min.css': 18, 'dist/xsenze-fx.min.js': 46, 'dist/xsenze-transitions.min.css': 2, 'dist/xsenze-icons.min.js': 100 };
const kb = (p) => (fs.statSync(r(p)).size / 1024).toFixed(1).padStart(6) + ' KB  ' + p + (budget[p] ? `  (${(size(p).gzip / 1024).toFixed(1)} KB gzipped, limit ${budget[p]} KB)` : '');
console.log(['dist/xsenze.min.css', 'dist/xsenze.min.js', 'dist/xsenze-charts.min.js', 'dist/xsenze-apps.min.js', 'dist/xsenze-apps.min.css', 'dist/xsenze-india.min.js', 'dist/xsenze-india.min.css', 'dist/xsenze-data.min.js', 'dist/xsenze-data.min.css', 'dist/xsenze-work.min.js', 'dist/xsenze-work.min.css', 'dist/xsenze-tools.min.css', 'dist/xsenze-tools.min.js', 'dist/xsenze-fx.min.css', 'dist/xsenze-fx.min.js', 'dist/xsenze-transitions.min.css', 'dist/xsenze-icons.min.js', 'dist/tokens/tokens.css', 'dist/tokens/tokens.json'].map(kb).join('\n'));
console.log(`${core.length} core tokens, ${themeVars('light').length} theme tokens x 2 themes, ${iconNames.length} icons, ${docsInfo.items} docs search entries`);
const over = Object.entries(budget).filter(([p, limit]) => size(p).gzip / 1024 > limit);
for (const [p, limit] of over) console.warn(`Size budget: ${p} is over ${limit} KB gzipped.`);
if (over.length && process.argv.includes('--strict')) process.exit(1);
