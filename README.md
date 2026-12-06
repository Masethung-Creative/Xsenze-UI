# Xsenze UI Kit

Design tokens, CSS components and small behaviours for Xsenze products. It works in plain HTML, PHP and any framework, and has no run-time dependencies.

- Black and white on pure grey neutrals, with one orange (`#ff6300`) for highlights and the logo; 4px corners, 1px borders
- Space Grotesk for headings, buttons, numbers and body text; JetBrains Mono for code; Noto Sans Arabic and Noto Nastaliq Urdu for Urdu and Arabic letters, fetched only when a page shows them. All are under the SIL Open Font License and ship with the kit
- Right-to-left pages (`dir="rtl"`) for Urdu and Arabic
- Satoshi is optional: its licence (ITF Free Font License) does not allow passing the file on, so it is never in this repository or the npm package. A project with its own copy links `dist/xsenze-satoshi.css` after the main stylesheet and puts `Satoshi-Variable.woff2` in `fonts/`
- Light and dark themes
- WCAG 2.2 AA contrast, tested by a script on every build
- Indian formats: ₹, lakh and crore grouping, day-first dates

Version 0.15.0 covers Phase 1 (foundation and core), the first two parts of Phase 2 (new foundations, advanced form controls, the Create page and 13 components), landing page blocks, the high-priority additions (a command palette, charts, a stronger data table, long-text styles, CDN links and docs search), components for learning platforms (a calendar month view, hover card, timeline, tree view, chat and quiz), a tools pack for settings pages, editors, print set-ups, colour and maths, docs with a live preview for every part, in light and dark, grouped by family, and every part a complete interface kit needs, listed from A to Z on the All parts page, an optional effects pack (78 effects) for portfolio and product pages, a library of 66 website sections and 43 app screens with a page builder, 12 ready themes, an AI kit for coding tools, the `xsenze` command to add sections to a project and check a page, right-to-left pages for Urdu and Arabic, page transitions, learning pieces and screens, phone gestures, every Lucide icon, business charts, sections for product companies, cookie consent, and an MCP server and JSON registry for AI coding tools. See [CHANGELOG.md](CHANGELOG.md) for details and [ROADMAP.md](ROADMAP.md) for what comes next.

Documentation: <https://xsenze-ui.vercel.app/docs/>

## Quick start

Add two tags to any HTML or PHP page. They load the kit from jsDelivr, straight from this repository's release tag:

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
  <script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.js" defer></script>
</head>
<body>
  <main class="xz-container">
    <button class="xz-btn xz-btn--primary" type="button" data-xz-toast="It works.">
      <i data-xz-icon="check"></i> Try it
    </button>
  </main>
</body>
</html>
```

On pages with charts, add `xsenze-charts.min.js` from the same address after the main script. On pages with app parts (chat, quiz, lesson player, attendance grid, calendar month view, tree view, rich text editor, swipe actions, pull to refresh), add `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script. Indian ID fields, the address with PIN lookup, UPI payment and the GST invoice are in `xsenze-india.min.css` and `xsenze-india.min.js`, the data grid, board, Gantt and org chart in `xsenze-data.min.css` and `xsenze-data.min.js`, and the work parts (task panel, backlog and sprint totals, roadmap, goals) in `xsenze-work.min.css` and `xsenze-work.min.js`, loaded the same way. The main script draws the common icons; for any other icon, add `xsenze-icons.min.js` (or use its SVG file from `dist/icons/`). On pages with tools (panels, split views, colour and maths), add `xsenze-tools.min.css` after the main stylesheet and `xsenze-tools.min.js` after the main script. For effects (old-TV screen, index list and menu, prompt links, side notes, corner marks, live dot, small print), add `xsenze-fx.min.css` after the main stylesheet; the moving effects (dot-matrix picture, bead trail, sway, text scramble, glitch, water reflection, pixel preloader, showcase, 2.5D scene) also need `xsenze-fx.min.js` after the main script.

With npm, install the release from GitHub; the import name is `xsenze-ui`:

```bash
npm install github:Masethung-Creative/Xsenze-UI#v0.15.0
```

The optional parts are added with `Xsenze.use()`:

```js
import Xsenze from 'xsenze-ui';
import charts from 'xsenze-ui/charts';
import apps from 'xsenze-ui/apps';
import tools from 'xsenze-ui/tools';
import 'xsenze-ui/tools.css';
import 'xsenze-ui/fx.css'; // optional effects
import fx from 'xsenze-ui/fx';
Xsenze.use(charts);
Xsenze.use(apps);
Xsenze.use(tools);
Xsenze.use(fx);
```

To host the files yourself, run `npm install` and `npm run build`, then copy `dist/` into your project. Keep `dist/` together: the stylesheet loads its fonts from the `fonts/` folder beside it.

## Documentation

```bash
npm run dev
```

Then open <http://localhost:4173/docs/>. The docs cover installation, foundations, every component with copyable markup, guidelines and the page templates. Press Ctrl+K (⌘K on Apple devices) to search them.

## What is included

| Area | Contents |
| --- | --- |
| Foundations | Colour (brand, neutrals, status, surfaces, text, borders, states), typography and long-text styles, spacing, grid, breakpoints, containers, radius, border widths, elevation, layers, opacity, 156 icons built in and all 2,055 Lucide icons in an optional file, logo rules |
| Components | Buttons, inputs, textarea, checkbox, radio, toggle, select, searchable combobox, labels and messages, badges, tags, chips, avatars, links, dividers, tooltips, hover cards, spinners, progress bars and rings, skeletons |
| Composites | Cards, stat cards, tabs, accordion, breadcrumbs, pagination, alerts, banners, lists, empty states, timeline, tree view |
| Navigation and overlays | Navbar, sidebar, footer, app shell, modal, drawer, toast, dropdown menu, command palette |
| Data | Table with sorting, search, filters, pages, row selection and bulk actions, a column menu, detail rows and CSV export; calendar month view; charts (bar, line, area, donut, pie) in an optional file; sparklines |
| Apps (optional file) | Chat and AI pieces: messages, sources, typing dots, replies written as they arrive, a prompt box with Stop and attachments. Quiz and questionnaire: one question at a time, review grid, timer, practice scoring |
| Tools (optional files) | Panels of rows with option cells, faders, number fields, status dots and copyable values; split view; menu bar with ticks and submenus; dual list; readouts, timer, lamps, readings and meters; pixel loaders; measure lines, paper sizes and page strips; before and after; colour field, swatches, shades, contrast check and colour picker; maths shown with MathML, a maths answer box and keypad; code block, text box and letter tiles; rail sidebar |
| Blocks | Hero, band, feature row, window, tiles, checklist, command with copy, marquee, facts, flow diagram, compare, ledger, footer wordmark, overlay navbar, scroll progress, expanding tabs, and motion: reveal, rolling words, typewriter, scripted demos, border beam, dot field, layered stack, depth scroll, opening band, and one button that pauses it all |
| Templates | Login, signup, forgot password, dashboard, 404, 500, landing page, settings, certificate maker |
| Helpers | Form validation with plain-language messages, Indian number, currency and date formats, theme switch |

## Output files

| File | Use |
| --- | --- |
| `dist/xsenze.min.css` | Fonts, tokens and all components, including chart styles |
| `dist/xsenze.min.js` | Behaviours and icons, global `Xsenze` |
| `dist/xsenze.esm.js` | ES module build |
| `dist/xsenze-charts.min.js` | Charts (bar, line, area, bars with a line, donut, pie, radar, radial, funnel, waterfall, gauge, heatmap, calendar, scatter, treemap, sankey), optional. `dist/xsenze-charts.esm.js` for bundlers (`import charts from 'xsenze-ui/charts'`) |
| `dist/xsenze-apps.min.css`, `dist/xsenze-apps.min.js` | Chat, quiz, lesson player, attendance grid, swipe actions, pull to refresh, calendar month view, tree view and rich text editor, optional. `dist/xsenze-apps.esm.js` for bundlers (`import apps from 'xsenze-ui/apps'`) |
| `dist/xsenze-india.min.css`, `dist/xsenze-india.min.js` | PAN, GSTIN, Aadhaar, IFSC and PIN fields, address with PIN lookup, UPI payment and GST invoice, optional. `dist/xsenze-india.esm.js` for bundlers (`xsenze-ui/india.css`, `import india from 'xsenze-ui/india'`) |
| `dist/xsenze-data.min.css`, `dist/xsenze-data.min.js` | Data grid for thousands of rows, board and lists in order, Gantt chart and org chart, optional. `dist/xsenze-data.esm.js` for bundlers (`xsenze-ui/data.css`, `import data from 'xsenze-ui/data'`) |
| `dist/xsenze-work.min.css`, `dist/xsenze-work.min.js` | Parts of work software: task panel, backlog and sprint totals, roadmap and goals, timesheet, time tracker, permissions, approval chain, shifts and load, mentions, activity log, votes and presence, import mapper and widget dashboard, rule builder and process editor, log viewer, diff view, pipeline and SLA timers, optional. `dist/xsenze-work.esm.js` for bundlers (`xsenze-ui/work.css`, `import work from 'xsenze-ui/work'`) |
| `dist/xsenze-icons.min.js` | Every icon (over two thousand) by name, optional and large (about 94 KB gzipped). `dist/xsenze-icons.esm.js` for bundlers (`import 'xsenze-ui/icons'`) |
| `dist/icons/` | Every icon as an SVG file, with `tags.json` and the icons' licence |
| `dist/xsenze-tools.min.css`, `dist/xsenze-tools.min.js` | The tools pack, optional. `dist/xsenze-tools.css` and `dist/xsenze-tools.esm.js` for bundlers (`xsenze-ui/tools.css`, `import tools from 'xsenze-ui/tools'`) |
| `dist/xsenze-fx.min.css`, `dist/xsenze-fx.min.js` | The effects pack, optional. `dist/xsenze-fx.css` and `dist/xsenze-fx.esm.js` for bundlers (`xsenze-ui/fx.css`, `import fx from 'xsenze-ui/fx'`) |
| `dist/xsenze-satoshi.css` | Optional: switches headings to Satoshi, for projects with their own copy of the font |
| `dist/tokens/tokens.css` | CSS variables only |
| `dist/tokens/tokens.json` | Flat values for each theme |
| `dist/tokens/tokens.dtcg.json` | Design Tokens format, for Figma variables and token tools |
| `dist/registry/` | Every component, section, app screen and page as its own JSON file (markup, needed files, settings), with `index.json` listing them, for AI tools |
| `dist/catalog.json` | What the `xsenze` command reads |
| `dist/icons/` | SVG files and `sprite.svg` |
| `dist/fonts/`, `dist/brand/` | Self-hosted fonts, logo and mark |

## Project layout

```
tokens/tokens.json      Source of truth for every value
src/css/                Component styles, one file per group; src/css/tools/ for the tools pack; src/css/fx/ for the effects pack
src/js/                 Behaviours (index.js), formats (format.js), dates, table, calendar, tree, command palette, and the optional files charts/, apps/ (chat, quiz) and tools/
src/blocks/             Blocks for landing pages, one folder per kind (navigation, hero, content, forms, data-display, footer, motion)
src/brand/              Logo files
scripts/build.mjs       Builds dist/ and the docs data
scripts/contrast.mjs    Checks colour pairs against WCAG AA
scripts/docs/           Docs site data (site.config.mjs lists the pages), search index and the docs checker
docs/                   Documentation site
templates/              Page templates
tests/                  Pages for checking behaviour in a browser
```

## For AI coding tools

The kit has an MCP server, so a coding tool can search the parts, read their markup and settings, find icons and tokens, and check a page. For Claude Code:

```sh
claude mcp add xsenze -- npx -y -p github:Masethung-Creative/Xsenze-UI#v0.15.0 xsenze mcp
```

Other tools take the same command (`npx` with those arguments) in their MCP settings; in a project that already has the kit installed, it is `npx xsenze mcp`. The same parts are in `dist/registry/` as JSON, and every docs page has a Markdown copy listed in [llms.txt](https://xsenze-ui.vercel.app/docs/llms.txt). See [For AI tools](https://xsenze-ui.vercel.app/docs/ai.html).

## Commands

| Command | What it does |
| --- | --- |
| `npm run build` | Builds `dist/`, the docs data and the search index. Warns when a file passes its size limit |
| `npm run check` | Tests colour contrast in both themes. Fails if a pair is below AA. |
| `npm run check:docs` | Checks every docs link, id and code sample, and that the docs data is up to date |
| `npm run dev` | Serves the docs and templates on port 4173 |
## Changing tokens

1. Edit `tokens/tokens.json`.
2. Run `npm run build`.
3. Run `npm run check`.

To add an icon, add its name to `scripts/icons.list.mjs` and build.

## Conventions

- Classes start with `xz-` and follow block, `__element`, `--modifier`.
- CSS variables start with `--xz-`.
- Behaviour is set with `data-xz-*` attributes.
- State uses ARIA attributes (`aria-pressed`, `aria-selected`, `aria-current`, `aria-invalid`), not classes.

## Browser support

The last two versions of Chrome, Edge, Firefox and Safari. The kit needs the `dialog` element and the `:has()` selector: Chrome 105, Firefox 121, Safari 15.4 or later.

## Licence

MIT. Fonts are under the SIL Open Font License. Icons are from Lucide, under the ISC licence (`dist/icons/LICENSE.txt`).
