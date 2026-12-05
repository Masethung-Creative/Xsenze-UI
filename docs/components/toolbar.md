# Toolbar

Components › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/components/toolbar.html

The controls over a canvas, a board or a gallery, in groups split by thin lines: how to arrange, how close, what to show, and what to do with a selection. A live count says how many items the filters leave, and an empty state offers to clear them. It wraps on narrow screens.

```html
<div class="xz-stack xz-gap-3" style="width: 100%">
  <div class="xz-toolbar" role="toolbar" aria-label="Product photos">
    <div class="xz-toolbar__group">
      <label class="xz-toolbar__label" for="tb-arrange">Arrange</label>
      <select class="xz-select xz-select--sm" id="tb-arrange"><option>Natural</option><option>Spread out</option><option>Newest first</option><option>By category</option></select>
    </div>
    <div class="xz-toolbar__group">
      <label class="xz-toolbar__label" for="tb-space">Spacing</label>
      <input type="range" class="xz-slider" id="tb-space" min="50" max="150" value="100" step="10">
      <output class="xz-toolbar__count" for="tb-space">100%</output>
    </div>
    <div class="xz-toolbar__group">
      <button class="xz-btn xz-btn--sm xz-btn--ghost" type="button"><i data-xz-icon="rotate-ccw" data-size="sm"></i>Reset</button>
    </div>
    <span class="xz-toolbar__spacer"></span>
    <div class="xz-toolbar__group">
      <span class="xz-toolbar__count" aria-live="polite"><b>18</b> of 40 photos</span>
    </div>
    <div class="xz-toolbar__group">
      <button class="xz-btn xz-btn--sm" type="button" aria-pressed="false">Select</button>
      <button class="xz-btn xz-btn--sm" type="button" aria-pressed="true">Compare</button>
      <button class="xz-btn xz-btn--sm xz-btn--ghost xz-btn--icon" type="button" aria-label="Details" data-xz-tooltip="Details"><i data-xz-icon="info" data-size="sm"></i></button>
    </div>
  </div>
  <div class="xz-empty" style="border: 1px dashed var(--xz-border); border-radius: var(--xz-radius-surface)">
    <div class="xz-empty__icon"><i data-xz-icon="search" data-size="lg"></i></div>
    <h3 class="xz-empty__title">No photos match</h3>
    <p class="xz-empty__text">Try another word or category, or go back to every photo.</p>
    <div class="xz-empty__actions"><button class="xz-btn xz-btn--sm" type="button">Clear filters</button></div>
  </div>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-toolbar` | The bar. Give it `role="toolbar"` and an `aria-label`. |
| `xz-toolbar__group` | A group of related controls; a thin line separates it from the one before. |
| `xz-toolbar__label` | A short label for the control beside it. Use a real `label` with `for`. |
| `xz-toolbar__count` | A result count or value in small mono figures. Put `aria-live="polite"` on a count that changes. |
| `xz-toolbar__spacer` | Pushes the groups after it to the end. |

- **Buttons that stay on** use `aria-pressed`, as Compare does here. Each control keeps its own keys: arrows move the slider, so Tab moves between controls.
