# Billing

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/billing.html

The plan and what it costs this year, how it is paid, and invoices with their status and downloads.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Billing</h1><p class="xz-page-header__text">School plan · 1,240 students · renews 1 April 2027</p></div><div class="xz-page-header__actions"><button class="xz-btn" type="button">Change plan</button></div>
    </div>
    <div class="xz-grid">
      <div class="xz-card xz-col-12 xz-col-md-6"><div class="xz-card__body xz-stack xz-gap-2"><span class="xz-overline">This year</span><span class="xz-h3" style="margin: 0">₹2,67,840</span><span class="xz-small xz-text-muted">₹18 × 1,240 students × 12 months, GST included</span></div></div>
      <div class="xz-card xz-col-12 xz-col-md-6"><div class="xz-card__body xz-stack xz-gap-2"><span class="xz-overline">Pays by</span><span class="xz-row xz-row--nowrap"><i data-xz-icon="building-2"></i><strong>NACH from HDFC Bank ·· 4821</strong></span><a class="xz-link xz-small" href="#">Change</a></div></div>
    </div>
    <div class="xz-table-wrap"><table class="xz-table">
      <caption class="xz-sr-only">Invoices</caption>
      <thead><tr><th scope="col">Invoice</th><th scope="col">Date</th><th scope="col" class="xz-table__num">Amount</th><th scope="col">Status</th><th scope="col"><span class="xz-sr-only">Download</span></th></tr></thead>
      <tbody>
        <tr><td class="xz-table__primary">INV-2026-11</td><td>1 Nov 2026</td><td class="xz-table__num">₹22,320</td><td><span class="xz-badge xz-badge--success">Paid</span></td><td><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#" aria-label="Download INV-2026-11"><i data-xz-icon="download" data-size="sm"></i></a></td></tr>
        <tr><td class="xz-table__primary">INV-2026-10</td><td>1 Oct 2026</td><td class="xz-table__num">₹22,320</td><td><span class="xz-badge xz-badge--success">Paid</span></td><td><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#" aria-label="Download INV-2026-10"><i data-xz-icon="download" data-size="sm"></i></a></td></tr>
        <tr><td class="xz-table__primary">INV-2026-12</td><td>1 Dec 2026</td><td class="xz-table__num">₹22,320</td><td><span class="xz-badge xz-badge--warning">Due 10 Dec</span></td><td><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#" aria-label="Download INV-2026-12"><i data-xz-icon="download" data-size="sm"></i></a></td></tr>
      </tbody>
    </table></div>
  </div>
</div>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [table](https://xsenze-ui.vercel.app/docs/components/table.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
