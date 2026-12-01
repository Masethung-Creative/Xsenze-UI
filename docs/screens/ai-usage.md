# Usage

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/ai-usage.html

What the assistant cost this month: three numbers, the monthly limit as a bar with a warning, and use by person.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Assistant usage</h1><p class="xz-page-header__text">December 2026 · resets on 1 January</p></div><div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export</button></div>
    </div>
    <div class="xz-grid">
      <div class="xz-stat xz-col-12 xz-col-md-4"><div class="xz-stat__label">Questions asked</div><div class="xz-stat__value">2,418</div><div class="xz-stat__meta">by 23 staff</div></div>
      <div class="xz-stat xz-col-12 xz-col-md-4"><div class="xz-stat__label">Spent</div><div class="xz-stat__value">₹1,940</div><div class="xz-stat__meta">of ₹3,000 this month</div></div>
      <div class="xz-stat xz-col-12 xz-col-md-4"><div class="xz-stat__label">Messages sent for you</div><div class="xz-stat__value">640</div><div class="xz-stat__meta">all approved first</div></div>
    </div>
    <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-2">
      <div class="xz-row xz-row--between"><span>Monthly limit</span><strong class="xz-num">65%</strong></div>
      <div class="xz-progress xz-progress--warning" role="progressbar" aria-label="Monthly limit used" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 65%"></div></div>
      <span class="xz-small xz-text-muted">At this pace you reach the limit on 27 December. <a class="xz-link" href="#">Raise the limit</a></span>
    </div></div>
    <div class="xz-table-wrap"><table class="xz-table">
      <caption class="xz-sr-only">Use by person</caption>
      <thead><tr><th scope="col">Person</th><th scope="col" class="xz-table__num">Questions</th><th scope="col" class="xz-table__num">Spent</th></tr></thead>
      <tbody>
        <tr><td class="xz-table__primary">Meera Iyer, office</td><td class="xz-table__num">912</td><td class="xz-table__num">₹720</td></tr>
        <tr><td class="xz-table__primary">Rohan Deshmukh, accounts</td><td class="xz-table__num">640</td><td class="xz-table__num">₹540</td></tr>
        <tr><td class="xz-table__primary">Teachers (21)</td><td class="xz-table__num">866</td><td class="xz-table__num">₹680</td></tr>
      </tbody>
    </table></div>
  </div>
</div>
```

**Built from** [stats](https://xsenze-ui.vercel.app/docs/components/readouts.html), [progress](https://xsenze-ui.vercel.app/docs/components/loading.html), [table](https://xsenze-ui.vercel.app/docs/components/table.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
