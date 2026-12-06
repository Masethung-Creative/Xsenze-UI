# Get started: Install the kit

Two files give you everything: one stylesheet and one script. Link them from the CDN, install them with npm, or copy them into your project. There is no build step for HTML and PHP projects.

Page: https://xsenze-ui.vercel.app/docs/getting-started.html

## Quick start

Add two tags to your page. They load the kit from a free CDN, so there is nothing to install or build.

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My page</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
  <script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.js" defer></script>
</head>
<body>
  <main class="xz-container">
    <h1 class="xz-h1">Namaste</h1>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-toast="It works.">
      <i data-xz-icon="check"></i> Try it
    </button>
  </main>
</body>
</html>
```

That is the whole setup. Components start by themselves when the page loads. This is the page it makes; press the button to see it work.

## Ways to install

Pick one. All three give you the same files.

### CDN

The files are served from the kit's GitHub repository by jsDelivr, a free public CDN. It sends the headers that fonts need, so nothing else is required.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.js" defer></script>

<!-- Only on pages with charts -->
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-charts.min.js" defer></script>

<!-- Only on pages with app parts: chat, quiz, lesson player, attendance grid, calendar month view, tree view, rich text editor, swipe actions, pull to refresh -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-apps.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-apps.min.js" defer></script>

<!-- Only on pages with Indian ID fields, the address, UPI payment or the GST invoice -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-india.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-india.min.js" defer></script>

<!-- Only on pages with the data grid, a board, lists to put in order, a Gantt chart or an org chart -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-data.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-data.min.js" defer></script>

<!-- Only on pages with work parts: the task panel, backlog and sprint totals, roadmap and goals -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-work.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-work.min.js" defer></script>

<!-- Only on pages that use icons beyond the common ones built into the main script -->
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-icons.min.js" defer></script>

<!-- Only on pages with tools: panels, split views, colour and maths -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-tools.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-tools.min.js" defer></script>
```

The fonts come with the stylesheet: Space Grotesk for headings and text, and JetBrains Mono for code. Nothing else to add.

### npm

Install the kit straight from its GitHub release. Your imports use the package name `xsenze-ui`.

```text
npm install github:Masethung-Creative/Xsenze-UI#v0.15.0
```

```text
import 'xsenze-ui/css';
import Xsenze from 'xsenze-ui';

// Charts, only where you need them:
import charts from 'xsenze-ui/charts';
Xsenze.use(charts);

// Chat and quiz, only where you need them:
import apps from 'xsenze-ui/apps';
Xsenze.use(apps);

// Tools (panels, split views, colour and maths), only where you need them:
import 'xsenze-ui/tools.css';
import tools from 'xsenze-ui/tools';
Xsenze.use(tools);

// After you add markup to the page later (a route change, an AJAX response):
Xsenze.init(document.querySelector('#new-content'));
```

### Download

To host the files yourself, build the kit once and copy the `dist` folder into your project, as in the steps below.

## Host the files yourself

### 1. Build

```text
git clone https://github.com/Masethung-Creative/Xsenze-UI.git xsenze-ui-kit
cd xsenze-ui-kit
npm install
npm run build
```

### 2. Copy

Copy `dist/` to your project, for example to `assets/xsenze/`. Keep the folder together: the stylesheet loads its fonts from `fonts/` next to it.

### 3. Link

```html
<link rel="stylesheet" href="/assets/xsenze/xsenze.min.css">
<script src="/assets/xsenze/xsenze.min.js" defer></script>
```

### 4. The heading font

Headings, buttons and numbers use **Space Grotesk**, like the body text, and it comes with the kit. If you have your own copy of **Satoshi** and want it for headings instead, add `<link rel="stylesheet" href="/assets/xsenze/xsenze-satoshi.css">` after the main stylesheet and put `Satoshi-Variable.woff2` in the `fonts/` folder. Satoshi's licence does not allow passing the file on, so the kit cannot include it.

Without `xsenze-satoshi.css`, headings use Space Grotesk. Nothing breaks.

## Platforms

The kit is plain HTML, CSS and JavaScript, so it works in any stack. These are the usual places to put the two tags, and how to start components in markup that arrives after the page has loaded.

### Plain HTML

Put the tags in the `head` of each page, as in the quick start. When a script adds markup later, call `Xsenze.init(element)` on it.

### PHP

Put the tags in your shared header file. The version is in the CDN address, so browsers fetch the new files after you update.

```html
<!-- partials/head.php -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.js" defer></script>
```

Format money and dates on the server the same way the kit does in the browser:

```text
<?php
// ₹12,34,567 with lakh and crore grouping. Needs the intl extension.
$fmt = new NumberFormatter('en_IN', NumberFormatter::DECIMAL);
echo '₹' . $fmt->format(1234567);

// 15 Nov 2026
echo date('j M Y', strtotime('2026-11-15'));
```

### Laravel

Add the tags to your main Blade layout. With Livewire, start components again after each page update.

```html
<!-- resources/views/layouts/app.blade.php -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.js" defer></script>

<!-- With Livewire: -->
<script>
  document.addEventListener('livewire:navigated', () => Xsenze.init());
</script>
```

### WordPress

Load the files from your theme's `functions.php`.

```text
add_action('wp_enqueue_scripts', function () {
  $cdn = 'https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist';
  wp_enqueue_style('xsenze', "$cdn/xsenze.min.css", [], null);
  wp_enqueue_script('xsenze', "$cdn/xsenze.min.js", [], null, ['strategy' => 'defer']);
});
```

### With a bundler

Install with npm and import the stylesheet and the script once, in your entry file. Importing is safe during server rendering: the kit only touches the page in the browser. Calling `Xsenze.init()` again is safe too, because each component starts only once.

### React and Next.js

```text
// app/xsenze-kit.jsx, used once in the root layout
'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import 'xsenze-ui/css';

export default function XsenzeKit() {
  const pathname = usePathname();
  useEffect(() => {
    import('xsenze-ui').then(({ default: Xsenze }) => Xsenze.init());
  }, [pathname]);
  return null;
}
```

### Vue

```text
// main.js
import { createApp, nextTick } from 'vue';
import 'xsenze-ui/css';
import Xsenze from 'xsenze-ui';
import App from './App.vue';
import router from './router';

createApp(App).use(router).mount('#app');
router.afterEach(() => nextTick(() => Xsenze.init()));
```

## The xsenze command

Installed with npm, the kit brings a small command that puts its sections, screens and whole pages into your project, and checks a page for common mistakes. It works offline and needs nothing else.

```text
npx xsenze list sections pricing
npx xsenze page school --out admissions.html
npx xsenze add hero-3 faq-1 --into admissions.html
npx xsenze check admissions.html
```

| Command | What it does |
| --- | --- |
| `xsenze list [sections\|screens\|pages] [words]` | Lists everything, or searches it, with a line about each and the optional files it needs. |
| `xsenze add <name>… [--into page.html]` | Prints the markup of one or more sections or screens. With `--into`, puts them before the page's `</main>` (or `</body>`) and adds any of the kit's files the page does not load yet. |
| `xsenze page <name> [--out file.html] [--force]` | Writes a whole template as a new page. It never replaces a file unless you add `--force`. |
| `xsenze mcp` | Runs an MCP server, so an AI coding tool can search the parts, read their markup and settings, find icons and tokens, and check its page. [For AI tools](https://xsenze-ui.vercel.app/docs/ai.html#mcp) shows how to connect one. |
| `xsenze check <page.html>…` | Finds class names the kit does not have (and suggests the right one), unknown icons, pictures without alt text, fields without labels, buttons and links without words, ids used twice or missing, inline colours below AA contrast, and kit files the page uses but does not load. It ends with an error code when it finds errors, so it can run in CI. |

The markup comes from the same templates as these docs, with pictures linked from this site and the kit's files from the CDN. Change the words and pictures to your own before you publish.

## What is in dist

| File | Use it for |
| --- | --- |
| `xsenze.min.css` | Everything: body and code fonts, tokens, base styles and all components. Use this in production. |
| `xsenze-satoshi.css` | Optional: switches headings to Satoshi, for projects with their own copy of the font. Load it after the main stylesheet. |
| `xsenze.css` | The same, readable. Use it while debugging. |
| `xsenze.min.js` | Behaviours and icons for pages loaded with a script tag. Adds the global `Xsenze`. |
| `xsenze.esm.js` | The same as an ES module, for bundlers. |
| `xsenze-charts.min.js` | Charts. Optional: load it after the main script, only on pages with charts. `xsenze-charts.esm.js` is the module version. |
| `xsenze-apps.min.css`, `xsenze-apps.min.js` | Chat, quiz, lesson player, attendance grid, swipe actions, pull to refresh, calendar month view, tree view and rich text editor. Optional: load the stylesheet after the main one and the script after the main script, only on pages that use them. `xsenze-apps.css` and `xsenze-apps.esm.js` are the full and module versions. |
| `xsenze-india.min.css`, `xsenze-india.min.js` | PAN, GSTIN, Aadhaar, IFSC and PIN fields, the states list, the address with PIN lookup, UPI payment with its QR code, and the GST invoice. Optional: load the stylesheet after the main one and the script after the main script. `xsenze-india.css` and `xsenze-india.esm.js` are the full and module versions. |
| `xsenze-data.min.css`, `xsenze-data.min.js` | The data grid, the board and lists to put in order, the Gantt chart and the org chart. Optional: load the stylesheet after the main one and the script after the main script. `xsenze-data.css` and `xsenze-data.esm.js` are the full and module versions. |
| `xsenze-work.min.css`, `xsenze-work.min.js` | Parts of work software: the task panel, totals for backlogs and sprints, roadmaps and goals, timesheets, a time tracker, permissions, an approval chain, shifts and load, mentions, an activity log, votes and presence, an import mapper, a dashboard people arrange, a rule builder for automations, a process editor, a log viewer, a diff view, a pipeline and SLA timers. Optional: load the stylesheet after the main one and the script after the main script. `xsenze-work.css` and `xsenze-work.esm.js` are the full and module versions. |
| `xsenze-icons.min.js` | Every icon (over two thousand) by name, beyond the common ones in the main script. Optional and large (about 94 KB gzipped): load it only where you need it, before or after the main script. `xsenze-icons.esm.js` is the module version. |
| `icons/` | Every icon as its own SVG file, with `tags.json` (the words each is known by) and the icons' licence. |
| `xsenze-tools.min.css`, `xsenze-tools.min.js` | The [tools](https://xsenze-ui.vercel.app/docs/tools.html): panels, split view, menu bar, dual list, readouts, colour and maths. Optional: load both after the main files, only on pages that use them. `xsenze-tools.css` and `xsenze-tools.esm.js` are the readable and module versions. |
| `tokens/tokens.css` | CSS variables only, with no component styles. For projects that only want the tokens. |
| `tokens/tokens.json` | Flat values for each theme. For scripts, emails and native apps. |
| `tokens/tokens.dtcg.json` | Tokens in the Design Tokens format. Import this into Figma variables. |
| `icons/` | Each icon as an SVG file, plus `sprite.svg`. |
| `fonts/` | Space Grotesk and JetBrains Mono, self-hosted, so no request leaves your server. |
| `brand/` | Logo and mark. |

## Tokens only

To keep your own components but share the kit's values, load only the variables.

```html
<link rel="stylesheet" href="/assets/xsenze/tokens/tokens.css">
<style>
  .my-card {
    padding: var(--xz-space-5);
    background: var(--xz-surface);
    border: 1px solid var(--xz-border);
    color: var(--xz-text);
  }
</style>
```

The card below is drawn with those tokens alone. Switch the preview to dark: the same names give the dark values.

To change a value, edit `tokens/tokens.json` and run `npm run build`. Then run `npm run check` to confirm the colours still meet AA contrast.

## Figma library

The Figma library uses the same token names as the code. To create or refresh its variables:

1. Open the Xsenze UI Kit library file in Figma.
2. Run a variables import plugin that reads the Design Tokens format.
3. Choose `dist/tokens/tokens.dtcg.json`. The **core** group becomes the primitives collection. The **theme** group becomes one collection with a Light mode and a Dark mode.
4. Publish the library so other files receive the update.

Name component properties in Figma after the class modifiers, for example a Button with **variant** (primary, default, solid, soft, ghost, link, danger) and **size** (sm, md, lg). Then a design reads the same as its markup.

## Themes

> See also: for a cream page beside a dark one, use the [paper colours](https://xsenze-ui.vercel.app/docs/effects/paper.html); to make your own theme, use [Create](https://xsenze-ui.vercel.app/docs/create.html). Everything about themes, brand colours, corners and fonts is on [Theming](https://xsenze-ui.vercel.app/docs/theming.html).

Light is the default. Set `data-theme` on the `html` element to choose a theme, or on any element to theme just that part of the page.

```html
<div data-theme="light" style="padding: 1rem; background: var(--xz-bg); color: var(--xz-text)">
  <button class="xz-btn xz-btn--primary" type="button">Light</button>
</div>
<div data-theme="dark" style="padding: 1rem; background: var(--xz-bg); color: var(--xz-text)">
  <button class="xz-btn xz-btn--primary" type="button">Dark</button>
</div>
```

| Markup or call | Result |
| --- | --- |
| `data-theme="light"` | Light theme. |
| `data-theme="dark"` | Dark theme. |
| `data-theme="auto"` | Follows the device setting when the page loads. |
| `data-xz-theme-toggle` | Put this on a button. A click switches the theme and remembers the choice in the browser. |
| `Xsenze.theme.set('dark')` | Sets and remembers a theme. Also `get()` and `toggle()`. |

### Round the corners

Corners are 4px. Two tokens control the corner radius of every component, so a product that needs a square or a softer look can change it in one place.

```text
:root {
  --xz-radius-control: var(--xz-radius-lg);  /* buttons, inputs, badges */
  --xz-radius-surface: 12px;  /* cards, modals */
}
```

## Script reference

Most behaviour needs only a data attribute. The script API covers the rest.

| Call | What it does |
| --- | --- |
| `Xsenze.init(root)` | Starts components inside `root`. Call it after adding markup to the page. |
| `Xsenze.toast(options)` | Shows a toast. Options: `title`, `message`, `variant`, `duration`, `action`. |
| `Xsenze.modal.open(target)` | Opens a modal or drawer. `target` is a selector or an element. Also `close(target)`. |
| `Xsenze.validate(form)` | Checks a form, shows messages and returns `true` when it is valid. |
| `Xsenze.icon(name, options)` | Returns the SVG markup for an icon. Options: `size`, `label`. |
| `Xsenze.format.inr(value)` | Formats money and dates. See [Indian formats](https://xsenze-ui.vercel.app/docs/patterns.html#formats). |
| `Xsenze.theme.set(name)` | Switches the theme. |

### Events

| Event | Fires on | Detail |
| --- | --- | --- |
| `xz:tab` | The tabs element, when a tab is chosen | `index` |
| `xz:table` | The table, after a sort, search or page change | `total`, `page`, `pages` |
| `xz:theme` | The document, when the theme changes | `theme` |

## Browser support

The kit supports the last two versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. It uses the native `dialog` element and the `:has()` selector, which need Chrome 105, Firefox 121 or Safari 15.4 and later.
