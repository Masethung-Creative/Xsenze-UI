# Search with suggestions

Forms › Fields. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/search.html

A search field that suggests matches as people type, grouped by kind, and remembers the last five searches on this device. Pressing Enter without picking a suggestion runs a normal search, so the field still works as a plain form.

> See also: Part of the [inputs family](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--family): every input side by side.

```html
<form class="xz-search" role="search" action="#search" data-xz-search data-xz-recent="docs-demo" data-xz-shortcut="/" id="search-demo">
  <div class="xz-input-group">
    <i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i>
    <input class="xz-input" type="search" name="q" placeholder="Search courses, learners and invoices" aria-label="Search">
    <kbd class="xz-input-group__kbd">/</kbd>
  </div>
  <ul class="xz-search__source" hidden>
    <li data-group="Courses" data-href="#search" data-meta="12 batches">Data Analytics</li>
    <li data-group="Courses" data-href="#search" data-meta="8 batches">Data Science with Python</li>
    <li data-group="Courses" data-href="#search" data-meta="5 batches">UX Design Foundations</li>
    <li data-group="Courses" data-href="#search" data-meta="9 batches">Full Stack Web Development</li>
    <li data-group="Learners" data-href="#search" data-meta="B-14">Ananya Iyer</li>
    <li data-group="Learners" data-href="#search" data-meta="B-12">Rohan Deshmukh</li>
    <li data-group="Learners" data-href="#search" data-meta="B-14" data-keywords="data">Meenakshi Sundaram</li>
    <li data-group="Invoices" data-href="#search" data-meta="₹24,999">INV-2026-0412</li>
    <li data-group="Invoices" data-href="#search" data-meta="₹18,500" data-keywords="design">INV-2026-0413</li>
  </ul>
</form>
```

For results from your server, add `data-xz-search-url="/api/search?q={q}"`. The kit waits until typing pauses, cancels older requests, and expects JSON like `[{ "label": "Data Analytics", "group": "Courses", "href": "/courses/12", "meta": "12 batches" }]`.

| Attribute | What it does |
| --- | --- |
| `data-xz-search` | On the form (or any wrapper) around a search field. |
| `.xz-search__source > li` | Suggestions written in the page. `data-group`, `data-href`, `data-meta` and `data-keywords` are all optional. |
| `data-xz-search-url` | Also fetch suggestions from this address. `{q}` is replaced with the typed text. |
| `data-xz-recent="name"` | Remember recent searches on this device under this name. Shown when the field is empty. |
| `data-xz-shortcut="/"` | Pressing this key anywhere on the page moves focus to the field. |
| `data-xz-max` | Most suggestions to show. Default 8. |
| `xz:select` `xz:search` | Fire when a suggestion is picked or a search runs. Call `event.preventDefault()` to handle it yourself. |
