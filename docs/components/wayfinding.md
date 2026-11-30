# Breadcrumbs and pagination

Components › Navigation. Page with live previews: https://xsenze-ui.vercel.app/docs/components/wayfinding.html

Breadcrumbs show where a page sits and let people step back up. Pagination splits a long list into pages. For tables, the table script builds the pagination for you.

> See also: Part of the [navigation family](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--family): every way to move around.

## Breadcrumbs

```html
<nav aria-label="Breadcrumb">
  <ol class="xz-breadcrumbs">
    <li><a href="#wayfinding">Home</a></li>
    <li><a href="#wayfinding">Courses</a></li>
    <li><a href="#wayfinding">Data Analytics</a></li>
    <li><span aria-current="page">Batch B-14</span></li>
  </ol>
</nav>
```

## Pagination

```html
<nav class="xz-pagination" aria-label="Pagination">
  <span class="xz-pagination__info">Showing 41 to 50 of 196</span>
  <button class="xz-pagination__item" type="button" aria-label="Previous page">←</button>
  <button class="xz-pagination__item" type="button" aria-label="Page 1">1</button>
  <span class="xz-pagination__gap">…</span>
  <button class="xz-pagination__item" type="button" aria-label="Page 4">4</button>
  <button class="xz-pagination__item" type="button" aria-label="Page 5" aria-current="page">5</button>
  <button class="xz-pagination__item" type="button" aria-label="Page 6">6</button>
  <span class="xz-pagination__gap">…</span>
  <button class="xz-pagination__item" type="button" aria-label="Page 20">20</button>
  <button class="xz-pagination__item" type="button" aria-label="Next page">→</button>
</nav>
```

```html
<nav class="xz-pagination" aria-label="Pagination, first page">
  <span class="xz-pagination__info">Showing 1 to 10 of 24</span>
  <button class="xz-pagination__item" type="button" aria-label="Previous page" disabled>←</button>
  <button class="xz-pagination__item" type="button" aria-label="Page 1" aria-current="page">1</button>
  <button class="xz-pagination__item" type="button" aria-label="Page 2">2</button>
  <button class="xz-pagination__item" type="button" aria-label="Page 3">3</button>
  <button class="xz-pagination__item" type="button" aria-label="Next page">→</button>
</nav>
```

| Class or attribute | What it does |
| --- | --- |
| `ol.xz-breadcrumbs` | Inside `nav aria-label="Breadcrumb"`. Separators are added for you. |
| `aria-current="page"` | The current page, in breadcrumbs and pagination. |
| `xz-pagination` | Wrapper. Parts: `__info`, `__item`, `__gap`. |
| `disabled` | On Previous for the first page and Next for the last. |
