# Theming: Make the kit look like your product

Every colour, corner and font in the kit comes from a CSS variable. Choose light or dark, theme one part of a page, or set your own brand colours, and every component follows.

Page: https://xsenze-ui.vercel.app/docs/theming.html

## How themes work

Components never use a colour directly. They use **theme tokens**, names that describe a job, such as `--xz-surface` for a card or `--xz-accent` for the main action. Each theme token has a value for the light theme and one for the dark theme, and `data-theme` picks which set applies.

```html
<div data-theme="light" style="flex: 1 1 14rem; padding: var(--xz-space-5); background: var(--xz-bg); color: var(--xz-text)">
  <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3"><strong>Batch B-14</strong><span class="xz-text-muted">32 learners, starts 5 Dec</span><button class="xz-btn xz-btn--primary" type="button">Open batch</button></div></div>
</div>
<div data-theme="dark" style="flex: 1 1 14rem; padding: var(--xz-space-5); background: var(--xz-bg); color: var(--xz-text)">
  <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3"><strong>Batch B-14</strong><span class="xz-text-muted">32 learners, starts 5 Dec</span><button class="xz-btn xz-btn--primary" type="button">Open batch</button></div></div>
</div>
```

The raw palette (`--xz-neutral-900`, `--xz-brand-500` and the rest) stays the same in both themes. Use it only for things that should not change with the theme, such as a chart that is printed. The full list of values is in [Foundations: Colour](https://xsenze-ui.vercel.app/docs/foundations/colour.html).

## Choose and switch the theme

Set `data-theme` on the `html` element. Light is the default.

| Markup or call | Result |
| --- | --- |
| `data-theme="light"` | Light theme. |
| `data-theme="dark"` | Dark theme. |
| `data-theme="auto"` | Follows the device setting when the page loads. |
| `data-xz-theme-toggle` | Put this on a button. A click switches between light and dark and remembers the choice in the browser. The button's icon shows a sun in the dark theme and a moon in the light theme. |
| `Xsenze.theme.set('dark')` | Sets and remembers a theme. Pass `{ persist: false }` as a second argument to set it without remembering. |
| `Xsenze.theme.get()`, `Xsenze.theme.toggle()` | Reads the current theme, or switches it. |
| `xz:theme` | Event on `document` after every change. `event.detail.theme` is the new theme. |

```html
<button class="xz-btn xz-btn--icon" type="button" data-xz-theme-toggle aria-label="Switch between light and dark theme"><i data-xz-icon="moon"></i></button>
```

### Show the saved theme from the first frame

The kit's script restores a remembered theme when it starts. Its script loads with `defer`, so on a slow connection a page set to light can show light for a moment before turning dark. To avoid that, put this line in the `head`, before the stylesheets.

```html
<script>try { const t = localStorage.getItem('xz-theme'); if (t) document.documentElement.dataset.theme = t; } catch {}</script>
```

## Theme one part of a page

`data-theme` works on any element, not only `html`: everything inside it uses that theme. Use it for a dark band on a light landing page, or a light card inside a dark tool. Give the element a background from the tokens, such as `var(--xz-bg)` or `var(--xz-surface)`, so the area changes colour as well as its text.

```html
<div style="padding: var(--xz-space-5); background: var(--xz-bg); color: var(--xz-text); border: 1px solid var(--xz-border)">
  <p style="margin: 0 0 var(--xz-space-3)">A light page with a dark band inside it.</p>
  <div data-theme="dark" style="padding: var(--xz-space-5); background: var(--xz-bg); color: var(--xz-text)">
    <div class="xz-row xz-gap-3" style="align-items: center; justify-content: space-between"><strong>Admissions close on 20 Dec</strong><button class="xz-btn xz-btn--primary" type="button">Apply now</button></div>
  </div>
</div>
```

## Your brand colours

The kit's main actions are black in the light theme and white in the dark theme, with orange as a second accent for small highlights. To use your own colours, give the accent tokens new values for both themes in a stylesheet that loads after the kit's.

```css
/* brand.css, after xsenze.css */
:root,
[data-theme="light"] {
  --xz-accent: #0f766e;         /* main buttons, selected items */
  --xz-accent-hover: #115e59;
  --xz-accent-active: #134e4a;
  --xz-on-accent: #ffffff;      /* text and icons on the accent */
  --xz-accent-text: #0f766e;    /* links */
  --xz-accent-soft: #f0fdfa;    /* selected rows, soft badges */
  --xz-accent-border: #99f6e4;
  --xz-focus: #0f766e;          /* focus rings */
}
[data-theme="dark"] {
  --xz-accent: #5eead4;
  --xz-accent-hover: #99f6e4;
  --xz-accent-active: #ccfbf1;
  --xz-on-accent: #042f2e;
  --xz-accent-text: #5eead4;
  --xz-accent-soft: #042f2e;
  --xz-accent-border: #115e59;
  --xz-focus: #5eead4;
}
```

Here are the same values set on two boxes, one in each theme:

```html
<div data-theme="light" style="flex: 1 1 14rem; padding: var(--xz-space-5); background: var(--xz-bg); color: var(--xz-text); --xz-accent: #0f766e; --xz-accent-hover: #115e59; --xz-accent-active: #134e4a; --xz-on-accent: #ffffff; --xz-accent-text: #0f766e; --xz-accent-soft: #f0fdfa; --xz-accent-border: #99f6e4; --xz-focus: #0f766e">
  <div class="xz-row xz-gap-3"><button class="xz-btn xz-btn--primary" type="button">Save</button><a class="xz-link" href="#brand">Fee rules</a><span class="xz-badge xz-badge--accent">New</span></div>
</div>
<div data-theme="dark" style="flex: 1 1 14rem; padding: var(--xz-space-5); background: var(--xz-bg); color: var(--xz-text); --xz-accent: #5eead4; --xz-accent-hover: #99f6e4; --xz-accent-active: #ccfbf1; --xz-on-accent: #042f2e; --xz-accent-text: #5eead4; --xz-accent-soft: #042f2e; --xz-accent-border: #115e59; --xz-focus: #5eead4">
  <div class="xz-row xz-gap-3"><button class="xz-btn xz-btn--primary" type="button">Save</button><a class="xz-link" href="#brand">Fee rules</a><span class="xz-badge xz-badge--accent">New</span></div>
</div>
```

Keep every pair readable: text on the accent needs 4.5:1, and the accent against the page needs 3:1 for focus rings and control edges. The [Create](https://xsenze-ui.vercel.app/docs/create.html) page builds a whole theme from a few choices, checks every pair in both themes as you pick, and gives you the file as CSS or JSON.

**Do**

- Set the light and the dark value of each token you change.
- Change the second accent (`--xz-accent-2` and its `-text`, `-soft` and `-border`) for highlights in your brand's second colour.
- Keep the status colours for success, warning, error and information.

**Do not**

- Edit the kit's files. Your stylesheet is kept when you update the kit.
- Use a status colour as the brand colour, so that a normal button never looks like an error.

## Corners and fonts

Two tokens set the corners of every component, and three set the fonts.

```css
:root {
  --xz-radius-control: var(--xz-radius-lg);  /* buttons, inputs, badges */
  --xz-radius-surface: 12px;                 /* cards, modals */
  --xz-font-display: "Your Heading Font", system-ui, sans-serif;
  --xz-font-sans: "Your Body Font", system-ui, sans-serif;
  --xz-font-mono: "Your Code Font", ui-monospace, monospace;
}
```

```html
<div class="xz-row xz-gap-3" style="--xz-radius-control: 999px; --xz-radius-surface: 16px">
  <button class="xz-btn xz-btn--primary" type="button">Enrol</button>
  <button class="xz-btn" type="button">Later</button>
  <span class="xz-badge">Round corners</span>
</div>
```

Keep a fallback in each font stack, and keep Noto Sans in the body stack if your text includes Indian languages. To use Satoshi for headings, see [Typography](https://xsenze-ui.vercel.app/docs/foundations/typography.html).

## Paper colours

For a page or section in cream paper and dark brown ink, such as an about page beside a dark portfolio, set `data-xz-palette="paper"`. The kit's colour tokens follow, so components inside take the paper look. It is part of the effects pack: see [Paper colours](https://xsenze-ui.vercel.app/docs/effects/paper.html).

## Theme tokens

Every theme token with its light and dark value, read from the built tokens. Swatches of each one are in [Foundations: Colour](https://xsenze-ui.vercel.app/docs/foundations/colour.html#colour--theme-tokens).
