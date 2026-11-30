# Bottom sheet

Components › Overlays. Page with live previews: https://xsenze-ui.vercel.app/docs/components/bottom-sheet.html

A panel that slides up from the bottom of the screen. On phones it is easier to reach than a modal. Drag the handle down, press Escape, or tap outside to close it. On wide screens it sits in the middle at up to 40rem wide.

> See also: Part of the [overlays family](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--family): every overlay side by side.

```html
<button class="xz-btn" type="button" data-xz-open="#sheet-filters"><i data-xz-icon="sliders-horizontal" data-size="sm"></i>Filters</button>
<dialog class="xz-sheet" id="sheet-filters" aria-labelledby="sheet-filters-title">
  <button class="xz-sheet__handle" type="button" aria-label="Close"></button>
  <div class="xz-sheet__header">
    <h3 class="xz-sheet__title" id="sheet-filters-title">Filter courses</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-toast="Filters cleared">Clear all</button>
  </div>
  <div class="xz-sheet__body xz-stack">
    <div class="xz-field">
      <span class="xz-label" id="sheet-mode">Mode</span>
      <div class="xz-segmented xz-segmented--block" role="radiogroup" aria-labelledby="sheet-mode">
        <label><input type="radio" name="sheet-mode" value="any" checked><span>Any</span></label>
        <label><input type="radio" name="sheet-mode" value="online"><span>Online</span></label>
        <label><input type="radio" name="sheet-mode" value="campus"><span>Campus</span></label>
      </div>
    </div>
    <fieldset class="xz-fieldset">
      <legend class="xz-label">Timing</legend>
      <label class="xz-check"><input type="checkbox" checked> Weekday evenings</label>
      <label class="xz-check"><input type="checkbox"> Weekends</label>
    </fieldset>
  </div>
  <div class="xz-sheet__footer">
    <button class="xz-btn" type="button" data-xz-close>Cancel</button>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-close data-xz-toast="Showing 6 courses">Show 6 courses</button>
  </div>
</dialog>
```

| Class or attribute | What it does |
| --- | --- |
| `dialog.xz-sheet` | Opened with `data-xz-open="#id"` or `Xsenze.sheet.open('#id')`. Parts: `__handle`, `__header`, `__title`, `__body`, `__footer`. |
| `button.xz-sheet__handle` | Drag down to close. As a button it also closes the sheet for keyboard and screen reader users. |
| `--xz-sheet-width` | Width on wide screens. Default 40rem. |
