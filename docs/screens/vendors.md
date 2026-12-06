# Vendors

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/vendors.html

A construction company's suppliers: what each supplies, its rating, the year's spend, and when its contract ends, with renewals due soon marked.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Vendors</h1><p class="xz-page-header__text">Construction company, Ahmedabad · 64 vendors · 3 contracts end this month</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add a vendor</button></div>
    </div>
    <div class="xz-alert xz-alert--warning"><i data-xz-icon="triangle-alert"></i><div class="xz-alert__body"><p><strong>Renew soon:</strong> the cement and the scaffolding contracts end on 31 December. Start the quotes this week to keep the Bopal site on time.</p></div></div>
    <div class="xz-table-wrap">
      <table class="xz-table" data-xz-table>
        <caption class="xz-sr-only">Vendors with their rating, spend this year and contract end</caption>
        <thead><tr><th data-xz-sort data-xz-fixed>Vendor</th><th>Supplies</th><th data-xz-sort="number">Rating</th><th data-xz-sort="number" class="xz-table__num">Spend this year</th><th data-xz-sort="date">Contract ends</th></tr></thead>
        <tbody>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#vendor-profile-anchor">Narmada Cement Traders</a><div class="xz-small xz-text-muted">Sanand · since 2019</div></td><td>Cement, 53 grade</td><td data-value="4.5"><span class="xz-rating xz-rating--static" role="img" aria-label="Rated 4.5 out of 5"><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star"></i></span> <span class="xz-small">4.5</span></td><td class="xz-table__num" data-value="18400000">₹1.84 Cr</td><td data-value="2026-12-31"><span class="xz-badge xz-badge--warning">31 Dec 2026</span></td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#vendor-profile-anchor">Shah Steel and Rebar</a><div class="xz-small xz-text-muted">Vatva · since 2021</div></td><td>TMT bars, binding wire</td><td data-value="4.1"><span class="xz-rating xz-rating--static" role="img" aria-label="Rated 4.1 out of 5"><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star"></i></span> <span class="xz-small">4.1</span></td><td class="xz-table__num" data-value="26200000">₹2.62 Cr</td><td data-value="2027-06-30">30 Jun 2027</td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#vendor-profile-anchor">Gujarat Scaffold Hire</a><div class="xz-small xz-text-muted">Naroda · since 2023</div></td><td>Scaffolding, shuttering</td><td data-value="3.2"><span class="xz-rating xz-rating--static" role="img" aria-label="Rated 3.2 out of 5"><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star"></i><i data-xz-icon="star"></i></span> <span class="xz-small">3.2</span></td><td class="xz-table__num" data-value="3900000">₹39 L</td><td data-value="2026-12-31"><span class="xz-badge xz-badge--warning">31 Dec 2026</span></td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#vendor-profile-anchor">Sabarmati Sand and Aggregates</a><div class="xz-small xz-text-muted">Gandhinagar · since 2020</div></td><td>River sand, 20 mm stone</td><td data-value="3.8"><span class="xz-rating xz-rating--static" role="img" aria-label="Rated 3.8 out of 5"><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star"></i></span> <span class="xz-small">3.8</span></td><td class="xz-table__num" data-value="7600000">₹76 L</td><td data-value="2027-03-31">31 Mar 2027</td></tr>
          <tr><td class="xz-table__primary"><a class="xz-link" href="#vendor-profile-anchor">Patel Electricals</a><div class="xz-small xz-text-muted">Maninagar · since 2018</div></td><td>Wiring, panels, fittings</td><td data-value="4.7"><span class="xz-rating xz-rating--static" role="img" aria-label="Rated 4.7 out of 5"><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i></span> <span class="xz-small">4.7</span></td><td class="xz-table__num" data-value="5100000">₹51 L</td><td data-value="2027-09-30">30 Sep 2027</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [rating](https://xsenze-ui.vercel.app/docs/forms/rating.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the main file only.
