# Popover

Components › Overlays. Page with live previews: https://xsenze-ui.vercel.app/docs/components/popover.html

A small panel that opens from a button and holds a few controls or details. Unlike a tooltip it can hold links and fields; unlike a modal it does not block the page. It closes on Escape, a click outside, or when focus leaves it.

> See also: Part of the [overlays family](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--family): every overlay side by side.

```html
<div class="xz-popover" data-xz-popover>
  <button class="xz-btn" type="button"><i data-xz-icon="filter" data-size="sm"></i>Filter</button>
  <div class="xz-popover__panel">
    <h4 class="xz-popover__title">Filter learners</h4>
    <div class="xz-stack" style="margin-top: var(--xz-space-3)">
      <label class="xz-check"><input type="checkbox" checked> Fees paid</label>
      <label class="xz-check"><input type="checkbox"> Fees pending</label>
      <label class="xz-check"><input type="checkbox"> Fees overdue</label>
    </div>
    <div class="xz-popover__footer">
      <button class="xz-btn xz-btn--sm" type="button" data-xz-popover-close>Cancel</button>
      <button class="xz-btn xz-btn--primary xz-btn--sm" type="button" data-xz-popover-close data-xz-toast="Filter applied">Apply</button>
    </div>
  </div>
</div>
<div class="xz-popover" data-xz-popover="end">
  <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="About GST"><i data-xz-icon="circle-help"></i></button>
  <div class="xz-popover__panel">
    <h4 class="xz-popover__title">GST on course fees</h4>
    <p class="xz-text-muted">Course fees carry 18% GST. The invoice shows CGST and SGST for learners in your state, and IGST for learners outside it.</p>
    <p style="margin-top: var(--xz-space-2)"><a class="xz-link" href="#popover">Read the GST guide</a></p>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-popover` | On the wrapper. The first button opens the panel. Use the value `end` to line the panel up with the button's right edge. |
| `xz-popover__panel` | The panel. Gets `role="dialog"` and is named by `xz-popover__title`. |
| `data-xz-popover-close` | Closes the panel and returns focus to the button. |
| Placement | Where the browser can anchor one element to another, it keeps the panel beside its button as the page scrolls, and moves it above or to the other side when there is no room; the panel stays open while the page scrolls. Elsewhere the script places it and it closes on scroll. The same goes for menus, the date picker, search suggestions and hover cards. `data-xz-no-anchor` on a panel keeps the script's way. |
| `--xz-popover-width` | Maximum width. Default 20rem. |
| `xz:open` `xz:close` | Events on the wrapper. |
