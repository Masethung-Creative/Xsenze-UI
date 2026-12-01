# Page header

App screens › App shell. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/page-header.html

The title row at the top of an app page: a title and a line under it, with the page's main actions on the right.

```html
<div class="xz-page-header">
  <div>
    <h1 class="xz-page-header__title">Dashboard</h1>
    <p class="xz-page-header__text">1 Nov to 15 Nov 2026 · FY 2026-27</p>
  </div>
  <div class="xz-page-header__actions">
    <button class="xz-btn" type="button" data-xz-toast="Your export is being prepared. We will email it to you." data-xz-toast-title="Export started"><i data-xz-icon="download"></i> Export</button>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-open="#new-course"><i data-xz-icon="plus"></i> New course</button>
  </div>
</div>
```

**Built from** [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [dashboard template](https://xsenze-ui.vercel.app/docs/templates.html#dashboard). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html) for its charts.
