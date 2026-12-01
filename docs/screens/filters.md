# Filter builder

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/filters.html

Rules to narrow a list, joined by "and": a field, a rule and values as chips, with Add a rule and Save as view.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 52rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Students</h1><p class="xz-page-header__text">1,240 students · 3 filters on</p></div>
    </div>
    <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
      <div class="xz-row"><span class="xz-small xz-text-muted">Show students where</span></div>
      <div class="xz-row xz-row--nowrap" style="flex-wrap: wrap"><select class="xz-select" aria-label="Field" style="width: auto"><option>Class</option></select><select class="xz-select" aria-label="Rule" style="width: auto"><option>is one of</option></select><span class="xz-chip">8A<button class="xz-chip__remove" type="button" aria-label="Remove 8A"><i data-xz-icon="x" data-size="xs"></i></button></span><span class="xz-chip">8B<button class="xz-chip__remove" type="button" aria-label="Remove 8B"><i data-xz-icon="x" data-size="xs"></i></button></span></div>
      <div class="xz-row xz-row--nowrap" style="flex-wrap: wrap"><span class="xz-small xz-text-muted">and</span><select class="xz-select" aria-label="Field" style="width: auto"><option>Fee due</option></select><select class="xz-select" aria-label="Rule" style="width: auto"><option>more than</option></select><input class="xz-input" aria-label="Amount" value="₹5,000" style="width: 8rem"></div>
      <div class="xz-row xz-row--nowrap" style="flex-wrap: wrap"><span class="xz-small xz-text-muted">and</span><select class="xz-select" aria-label="Field" style="width: auto"><option>Attendance</option></select><select class="xz-select" aria-label="Rule" style="width: auto"><option>below</option></select><input class="xz-input" aria-label="Percent" value="75%" style="width: 6rem"></div>
      <div class="xz-row xz-row--between"><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add a rule</button><div class="xz-row"><button class="xz-btn xz-btn--sm" type="button">Save as view</button><button class="xz-btn xz-btn--primary xz-btn--sm" type="button">Show 9 students</button></div></div>
    </div></div>
  </div>
</div>
```

**Built from** [select](https://xsenze-ui.vercel.app/docs/forms/select.html), [chips](https://xsenze-ui.vercel.app/docs/components/badges.html), [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/admin.html). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
