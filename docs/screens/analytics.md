# Report

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/analytics.html

A report with three numbers and their trend, a period switch and a bar chart drawn from a table.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Fee report</h1><p class="xz-page-header__text">April to November 2026</p></div><div class="xz-page-header__actions"><div class="xz-segmented" role="radiogroup" aria-label="Period"><label><input type="radio" name="an-p"><span>Term</span></label><label><input type="radio" name="an-p" checked><span>Year</span></label></div></div>
    </div>
    <div class="xz-grid">
      <div class="xz-stat xz-col-12 xz-col-md-4"><div class="xz-stat__label">Collected</div><div class="xz-stat__value">₹1.38 Cr</div><div class="xz-stat__trend xz-stat__trend--up"><i data-xz-icon="trending-up" data-size="sm"></i>14% on last year</div></div>
      <div class="xz-stat xz-col-12 xz-col-md-4"><div class="xz-stat__label">Paid on time</div><div class="xz-stat__value">91%</div><div class="xz-stat__trend xz-stat__trend--up"><i data-xz-icon="trending-up" data-size="sm"></i>27 points</div></div>
      <div class="xz-stat xz-col-12 xz-col-md-4"><div class="xz-stat__label">Still due</div><div class="xz-stat__value">₹9.6 L</div><div class="xz-stat__trend xz-stat__trend--down"><i data-xz-icon="trending-down" data-size="sm"></i>42% less</div></div>
    </div>
    <div class="xz-card"><div class="xz-card__body">
      <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr">
        <figcaption>Fees by month</figcaption>
        <table>
          <thead><tr><th>Month</th><th>Collected</th><th>Due</th></tr></thead>
          <tbody>
            <tr><th scope="row">Apr</th><td>2410000</td><td>320000</td></tr>
            <tr><th scope="row">May</th><td>980000</td><td>210000</td></tr>
            <tr><th scope="row">Jun</th><td>2210000</td><td>260000</td></tr>
            <tr><th scope="row">Jul</th><td>1640000</td><td>180000</td></tr>
            <tr><th scope="row">Aug</th><td>1590000</td><td>150000</td></tr>
            <tr><th scope="row">Sep</th><td>1720000</td><td>130000</td></tr>
            <tr><th scope="row">Oct</th><td>1530000</td><td>110000</td></tr>
            <tr><th scope="row">Nov</th><td>1740000</td><td>96000</td></tr>
          </tbody>
        </table>
      </figure>
    </div></div>
  </div>
</div>
```

**Built from** [stats](https://xsenze-ui.vercel.app/docs/components/readouts.html), [bar chart](https://xsenze-ui.vercel.app/docs/components/charts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/admin.html). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
