# Motion

Foundations › Shape and motion. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/motion.html

Motion shows where something came from and that an action worked. Keep it short. Everything stops when a person has asked their device to reduce motion.

| Token | Value | Use |
| --- | --- | --- |
| `--xz-duration-fast` | 120ms | Hover, press and focus changes |
| `--xz-duration-base` | 200ms | Menus, tooltips, toggles |
| `--xz-duration-slow` | 320ms | Modals, toasts, progress bars |
| `--xz-duration-slower` | 480ms | Drawers and full-page changes |
| `--xz-duration-reveal` | 640ms | Text and sections rising into place as the page loads or scrolls |
| `--xz-ease-out` | Fast start, soft stop | Things entering the screen. The default. |
| `--xz-ease-in` | Soft start, fast end | Things leaving the screen |
| `--xz-ease-in-out` | Soft at both ends | Things that move from one place to another |

## Entrance classes

Add one of these classes when you show an element. Select a box to play it again.

```html
<button type="button" class="doc-box xz-fade-in" data-motion="xz-fade-in">fade-in</button>
<button type="button" class="doc-box xz-slide-up" data-motion="xz-slide-up">slide-up</button>
<button type="button" class="doc-box xz-scale-in" data-motion="xz-scale-in">scale-in</button>
```

## Reveal on scroll

`data-xz-reveal="scroll"` fades an element up into place as it scrolls into view. Where the browser can time an animation by the scroll, CSS does it all, with no script, and scrolling back plays it in reverse. Elsewhere the script plays it once as the element arrives. Put `data-xz-stagger` on the parent so a row of cards arrives one after another. Content is never hidden without the script, and nothing moves for people who ask for less motion. Scroll inside the box below; the [other reveals](https://xsenze-ui.vercel.app/docs/blocks.html#reveal) play on load or once in view.

```html
<div class="xz-scroll" tabindex="0" role="region" aria-label="Scroll to see the cards arrive" style="--xz-scroll-height: 20rem; width: 100%">
  <p class="xz-caption" style="padding-block: 16rem 1rem; text-align: center">Keep scrolling</p>
  <div class="xz-grid xz-grid--auto" data-xz-stagger style="--xz-grid-min: 10rem; padding: 0 var(--xz-space-2) var(--xz-space-6)">
    <article class="xz-card" data-xz-reveal="scroll"><div class="xz-card__body"><p class="xz-card__eyebrow">Week 1</p><h4 class="xz-card__title">Spreadsheets</h4><p class="xz-caption">Formulas, tables and charts</p></div></article>
    <article class="xz-card" data-xz-reveal="scroll"><div class="xz-card__body"><p class="xz-card__eyebrow">Week 2</p><h4 class="xz-card__title">Data cleaning</h4><p class="xz-caption">Text, dates and duplicates</p></div></article>
    <article class="xz-card" data-xz-reveal="scroll"><div class="xz-card__body"><p class="xz-card__eyebrow">Week 3</p><h4 class="xz-card__title">Pivot tables</h4><p class="xz-caption">Summaries in a few clicks</p></div></article>
    <article class="xz-card" data-xz-reveal="scroll"><div class="xz-card__body"><p class="xz-card__eyebrow">Week 4</p><h4 class="xz-card__title">SQL basics</h4><p class="xz-caption">Select, filter and join</p></div></article>
    <article class="xz-card" data-xz-reveal="scroll"><div class="xz-card__body"><p class="xz-card__eyebrow">Week 5</p><h4 class="xz-card__title">Dashboards</h4><p class="xz-caption">Power BI from the first page</p></div></article>
    <article class="xz-card" data-xz-reveal="scroll"><div class="xz-card__body"><p class="xz-card__eyebrow">Week 6</p><h4 class="xz-card__title">Project</h4><p class="xz-caption">A report for a real shop</p></div></article>
  </div>
  <div data-xz-reveal="scroll" style="padding: 0 var(--xz-space-2) var(--xz-space-8)"><div class="doc-box" style="width: 100%; height: 6rem">data-xz-reveal="scroll"</div></div>
</div>
```

| Attribute | What it does |
| --- | --- |
| `data-xz-reveal="scroll"` | The element rises and fades in as it scrolls into view, timed by the scroll. |
| `data-xz-stagger` | On a parent: each reveal inside starts a little further into the scroll, up to the fifth. |
