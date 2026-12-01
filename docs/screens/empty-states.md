# Empty states

App screens › App basics. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/empty-states.html

Three empty screens side by side: nothing added yet, no search results, and all done.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-grid">
      <div class="xz-card xz-col-12 xz-col-lg-4"><div class="xz-empty"><div class="xz-empty__icon"><i data-xz-icon="users" data-size="lg"></i></div><h2 class="xz-empty__title">No students yet</h2><p class="xz-empty__text">Bring in a spreadsheet or add students one by one.</p><div class="xz-empty__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="upload" data-size="sm"></i>Import</button></div></div></div>
      <div class="xz-card xz-col-12 xz-col-lg-4"><div class="xz-empty"><div class="xz-empty__icon"><i data-xz-icon="search" data-size="lg"></i></div><h2 class="xz-empty__title">No matches for "Kabir Sha"</h2><p class="xz-empty__text">Check the spelling, or search by admission number.</p><div class="xz-empty__actions"><button class="xz-btn" type="button">Clear search</button></div></div></div>
      <div class="xz-card xz-col-12 xz-col-lg-4"><div class="xz-empty"><div class="xz-empty__icon"><i data-xz-icon="circle-check" data-size="lg"></i></div><h2 class="xz-empty__title">All fees are in</h2><p class="xz-empty__text">Nobody owes anything for November. Well done.</p></div></div>
    </div>
  </div>
</div>
```

**Built from** [empty states](https://xsenze-ui.vercel.app/docs/components/empty-states.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/basics.html). It needs the main files.
