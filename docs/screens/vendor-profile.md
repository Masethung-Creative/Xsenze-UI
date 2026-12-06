# Vendor profile

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/vendor-profile.html

One supplier: on-time deliveries, rejected goods, the year's spend and credit terms, its contracts and the one ending soon, recent orders, contact and bank details, and documents with their expiry.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)" id="vendor-profile-anchor">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div class="xz-row xz-row--nowrap" style="align-items: center; gap: var(--xz-space-4)"><span class="xz-avatar xz-avatar--lg" aria-hidden="true">NC</span><div><h1 class="xz-page-header__title">Narmada Cement Traders</h1><p class="xz-page-header__text">Cement, 53 grade · Sanand · GSTIN <code class="xz-code">24AAHFN4410K1Z2</code></p></div></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">New purchase order</button><button class="xz-btn xz-btn--primary" type="button">Renew contract</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">On time</div><div class="xz-stat__value">94%</div><div class="xz-stat__meta">of 212 deliveries</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Rejected bags</div><div class="xz-stat__value">0.3%</div><div class="xz-stat__meta">damp or torn</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Spend this year</div><div class="xz-stat__value">₹1.84 Cr</div><div class="xz-stat__meta">41,200 bags</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Credit terms</div><div class="xz-stat__value">45 days</div><div class="xz-stat__meta">we pay after delivery</div></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-5 xz-col-12 xz-col-lg-8">
        <section class="xz-card" aria-labelledby="vp-contracts"><header class="xz-card__header"><h2 class="xz-card__title" id="vp-contracts">Contracts</h2></header><div class="xz-card__body">
          <div class="xz-table-wrap"><table class="xz-table xz-table--compact">
            <caption class="xz-sr-only">Contracts with this vendor</caption>
            <thead><tr><th scope="col">Contract</th><th scope="col">Rate</th><th scope="col">From</th><th scope="col">To</th><th scope="col">Status</th></tr></thead>
            <tbody>
              <tr><td>Rate contract 2026</td><td>₹372 a bag</td><td>1 Jan 2026</td><td>31 Dec 2026</td><td><span class="xz-badge xz-badge--warning">Ends in 25 days</span></td></tr>
              <tr><td>Rate contract 2025</td><td>₹358 a bag</td><td>1 Jan 2025</td><td>31 Dec 2025</td><td><span class="xz-badge">Ended</span></td></tr>
            </tbody>
          </table></div>
        </div></section>
        <section class="xz-card" aria-labelledby="vp-orders"><header class="xz-card__header"><h2 class="xz-card__title" id="vp-orders">Recent orders</h2></header><div class="xz-card__body">
          <ul class="xz-stack xz-gap-3" style="margin: 0; padding: 0; list-style: none">
            <li class="xz-row xz-row--between"><span class="xz-stack" style="gap: 0"><strong>PO-1176 · 1,800 bags</strong><span class="xz-small xz-text-muted">Bopal site · delivered 2 Dec, 1 day late</span></span><span class="xz-badge xz-badge--warning">Late</span></li>
            <li class="xz-row xz-row--between"><span class="xz-stack" style="gap: 0"><strong>PO-1158 · 2,400 bags</strong><span class="xz-small xz-text-muted">Gota site · delivered 21 Nov</span></span><span class="xz-badge xz-badge--success">On time</span></li>
            <li class="xz-row xz-row--between"><span class="xz-stack" style="gap: 0"><strong>PO-1141 · 1,200 bags</strong><span class="xz-small xz-text-muted">Bopal site · delivered 9 Nov</span></span><span class="xz-badge xz-badge--success">On time</span></li>
          </ul>
        </div></section>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <section class="xz-card" aria-labelledby="vp-contact"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="vp-contact" style="margin: 0; font-size: var(--xz-font-size-md)">Contact</h2>
          <dl class="xz-stack xz-gap-2 xz-small" style="margin: 0">
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Person</dt><dd style="margin: 0">Hitesh Desai</dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Phone</dt><dd style="margin: 0"><a class="xz-link" href="tel:+919825011220">+91 98250 11220</a></dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Bank</dt><dd style="margin: 0">A/c ending 4410, verified</dd></div>
          </dl>
        </div></section>
        <section class="xz-card" aria-labelledby="vp-docs"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="vp-docs" style="margin: 0; font-size: var(--xz-font-size-md)">Documents</h2>
          <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
            <li class="xz-row xz-row--between"><span class="xz-row xz-gap-2"><i data-xz-icon="file-text" data-size="sm"></i>GST certificate</span><span class="xz-badge xz-badge--success">Checked</span></li>
            <li class="xz-row xz-row--between"><span class="xz-row xz-gap-2"><i data-xz-icon="file-text" data-size="sm"></i>PAN card</span><span class="xz-badge xz-badge--success">Checked</span></li>
            <li class="xz-row xz-row--between"><span class="xz-row xz-gap-2"><i data-xz-icon="file-text" data-size="sm"></i>MSME certificate</span><span class="xz-badge xz-badge--warning">Expires Jan</span></li>
          </ul>
        </div></section>
      </aside>
    </div>
  </div>
</div>
```

**Built from** [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--stat-or-kpi), [table](https://xsenze-ui.vercel.app/docs/components/table.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the main file only.
