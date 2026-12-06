# Campaign list

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/campaign-list.html

Every campaign of the year with its status, what it has spent of its budget, orders, cost an order and return, sorted by any number.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Campaigns</h1><p class="xz-page-header__text">Ayurvedic skincare brand · FY 2026-27</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>New campaign</button></div>
    </div>
    <div class="xz-table-toolbar">
      <div class="xz-table-filters">
        <div role="group" aria-label="Status" class="xz-row xz-gap-1" data-xz-filter="#cl-table" data-xz-column="status">
          <button type="button" class="xz-chip" aria-pressed="false" value="Running">Running</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="Planned">Planned</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="Ended">Ended</button>
        </div>
      </div>
      <label class="xz-sr-only" for="cl-search">Search campaigns</label><input class="xz-input xz-input--sm" id="cl-search" type="search" placeholder="Search campaigns" style="width: 13rem">
    </div>
    <div class="xz-table-wrap">
      <table class="xz-table" id="cl-table" data-xz-table data-xz-search="#cl-search">
        <caption class="xz-sr-only">Campaigns with their budget, spend and results</caption>
        <thead><tr><th data-xz-sort data-xz-fixed>Campaign</th><th data-xz-key="status">Status</th><th>Spent of budget</th><th data-xz-sort="number" class="xz-table__num">Orders</th><th data-xz-sort="number" class="xz-table__num">Cost an order</th><th data-xz-sort="number" class="xz-table__num">Return</th></tr></thead>
        <tbody>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#mk-results">Winter care</a><div class="xz-small xz-text-muted">1 Dec to 15 Jan · Instagram, search, email, creators, stores</div></td><td><span class="xz-badge xz-badge--info">Running</span></td><td><div class="xz-stack xz-gap-1" style="min-width: 9rem"><span class="xz-small">₹7.2 L of ₹18 L</span><div class="xz-progress xz-progress--sm" style="--xz-progress: 40%" role="img" aria-label="40% spent"><div class="xz-progress__bar"></div></div></div></td><td class="xz-table__num" data-value="3420">3,420</td><td class="xz-table__num" data-value="211">₹211</td><td class="xz-table__num" data-value="3.4">3.4×</td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#mk-results">Diwali gift boxes</a><div class="xz-small xz-text-muted">10 Oct to 3 Nov · Instagram, marketplaces</div></td><td><span class="xz-badge">Ended</span></td><td><div class="xz-stack xz-gap-1" style="min-width: 9rem"><span class="xz-small">₹21.6 L of ₹22 L</span><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 98%" role="img" aria-label="98% spent"><div class="xz-progress__bar"></div></div></div></td><td class="xz-table__num" data-value="11840">11,840</td><td class="xz-table__num" data-value="182">₹182</td><td class="xz-table__num" data-value="4.8">4.8×</td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#mk-results">Monsoon hair care</a><div class="xz-small xz-text-muted">1 Jul to 31 Aug · search, creators</div></td><td><span class="xz-badge">Ended</span></td><td><div class="xz-stack xz-gap-1" style="min-width: 9rem"><span class="xz-small">₹9.8 L of ₹9 L</span><div class="xz-progress xz-progress--danger xz-progress--sm" style="--xz-progress: 100%" role="img" aria-label="Over budget by ₹80,000"><div class="xz-progress__bar"></div></div></div></td><td class="xz-table__num" data-value="2210">2,210</td><td class="xz-table__num" data-value="443">₹443</td><td class="xz-table__num" data-value="1.6">1.6×</td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#mk-results">Holi skin shield</a><div class="xz-small xz-text-muted">20 Feb to 15 Mar · Instagram, WhatsApp</div></td><td><span class="xz-badge xz-badge--accent">Planned</span></td><td><span class="xz-small xz-text-muted">₹6 L planned</span></td><td class="xz-table__num" data-value="0">–</td><td class="xz-table__num" data-value="0">–</td><td class="xz-table__num" data-value="0">–</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

**Built from** [table with filters and sorting](https://xsenze-ui.vercel.app/docs/components/table.html), [progress bars](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--progress-bar), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the main file only.
