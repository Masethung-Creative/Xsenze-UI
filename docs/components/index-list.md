# Index list

Components › Lists. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/index-list.html

> See also: the everyday [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html) are in Components, and the [dual list](https://xsenze-ui.vercel.app/docs/forms/dual-list.html) is in Tools.

Rows numbered [01], [02] and on, counted by the stylesheet, so you never type the numbers. The current row gets a dot and full-strength words. Use links with `aria-current` to move between pages, or buttons with `aria-pressed` when the list switches what the page shows.

```html
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--xz-space-8)">
  <nav aria-labelledby="ix-title">
    <h3 class="xz-index__title" id="ix-title">Selected work</h3>
    <ol class="xz-index" id="ix-demo">
      <li><button class="xz-index__item" type="button" aria-pressed="true" data-shows="A map of a city's trees">Tree map</button></li>
      <li><button class="xz-index__item" type="button" aria-pressed="false" data-shows="A shop for a pottery studio">Pottery studio</button></li>
      <li><button class="xz-index__item" type="button" aria-pressed="false" data-shows="A course catalogue for a college">Course catalogue</button></li>
      <li><button class="xz-index__item" type="button" aria-pressed="false" data-shows="A gallery of scanned paintings">Painting scans</button></li>
    </ol>
  </nav>
  <p class="xz-text-muted" id="ix-shows" aria-live="polite" style="margin: 0; max-width: 16rem">A map of a city's trees</p>
</div>
```

| Class | Use |
| --- | --- |
| `ol.xz-index` | The list. Numbers come from the stylesheet, two digits each. |
| `xz-index__item` | On each link or button. `aria-current="page"` or `aria-pressed="true"` marks the current row. |
| `xz-index__title` | A heading above the list. |
