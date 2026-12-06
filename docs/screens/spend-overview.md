# Spend overview

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/spend-overview.html

Spend for a group of cloud kitchens: the quarter's numbers, each category against its budget, and the months so far with the rest of the year forecast as a dashed stretch.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Spend</h1><p class="xz-page-header__text">Cloud kitchens, Bengaluru · October to December, FY 2026-27</p></div>
      <div class="xz-page-header__actions"><label class="xz-sr-only" for="so-period">Period</label><select class="xz-select" id="so-period" style="width: auto"><option>This quarter</option><option>This financial year</option><option>Last quarter</option></select><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Spent so far</div><div class="xz-stat__value">₹1.86 Cr</div><div class="xz-stat__meta">of ₹2.10 Cr this quarter</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Forecast for the quarter</div><div class="xz-stat__value">₹2.18 Cr</div><div class="xz-stat__meta" style="color: var(--xz-danger-text)">₹8 L over budget</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Food cost</div><div class="xz-stat__value">31.4%</div><div class="xz-stat__meta">of sales, aim 30%</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Bills to pay this week</div><div class="xz-stat__value">₹14.2 L</div><div class="xz-stat__meta">23 bills, 4 due today</div></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-card xz-col-12 xz-col-lg-7" aria-labelledby="so-cat"><header class="xz-card__header"><h2 class="xz-card__title" id="so-cat">By category, against budget</h2><span class="xz-small xz-text-muted">Quarter to date</span></header><div class="xz-card__body">
        <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr-compact" style="--xz-chart-height: 15rem">
          <figcaption class="xz-sr-only">Spend against budget by category, quarter to date</figcaption>
          <table><thead><tr><th>Category</th><th data-xz-type="budget">Budget</th><th>Spent</th></tr></thead><tbody>
            <tr><th scope="row">Ingredients</th><td>7800000</td><td>8240000</td></tr>
            <tr><th scope="row">Staff</th><td>5200000</td><td>4960000</td></tr>
            <tr><th scope="row">Rent</th><td>2400000</td><td>2400000</td></tr>
            <tr><th scope="row">Packaging</th><td>1500000</td><td>1730000</td></tr>
            <tr><th scope="row">Delivery</th><td>2600000</td><td>2310000</td></tr>
            <tr><th scope="row">Power</th><td>1100000</td><td>980000</td></tr>
          </tbody></table>
        </figure>
      </div></section>
      <section class="xz-card xz-col-12 xz-col-lg-5" aria-labelledby="so-month"><header class="xz-card__header"><h2 class="xz-card__title" id="so-month">By month</h2><span class="xz-small xz-text-muted">Last three forecast</span></header><div class="xz-card__body">
        <figure class="xz-chart" data-xz-chart="area" data-xz-chart-format="inr-compact" data-xz-chart-gradient data-xz-chart-forecast="3" data-xz-chart-target="7000000" data-xz-chart-target-label="Monthly budget" data-xz-chart-legend="off" style="--xz-chart-height: 15rem">
          <figcaption class="xz-sr-only">Spend by month from July, with January to March forecast</figcaption>
          <table><thead><tr><th>Month</th><th>Spend</th></tr></thead><tbody>
            <tr><th scope="row">Jul</th><td>6420000</td></tr><tr><th scope="row">Aug</th><td>6610000</td></tr><tr><th scope="row">Sep</th><td>6880000</td></tr><tr><th scope="row">Oct</th><td>7240000</td></tr><tr><th scope="row">Nov</th><td>7190000</td></tr><tr><th scope="row">Dec</th><td>7350000</td></tr><tr><th scope="row">Jan</th><td>7280000</td></tr><tr><th scope="row">Feb</th><td>7050000</td></tr><tr><th scope="row">Mar</th><td>7400000</td></tr>
          </tbody></table>
        </figure>
      </div></section>
    </div>
    <section class="xz-card" aria-labelledby="so-watch"><header class="xz-card__header"><h2 class="xz-card__title" id="so-watch">To look at</h2></header><div class="xz-card__body">
      <ul class="xz-stack xz-gap-3" style="margin: 0; padding: 0; list-style: none">
        <li class="xz-row xz-row--between" style="align-items: start"><span class="xz-stack" style="gap: 0"><strong>Ingredients ₹4.4 L over</strong><span class="xz-small xz-text-muted">Onion and tomato prices rose 38% in November. Two kitchens still buy from the retail market.</span></span><span class="xz-badge xz-badge--danger">5.6% over</span></li>
        <li class="xz-row xz-row--between" style="align-items: start"><span class="xz-stack" style="gap: 0"><strong>Packaging ₹2.3 L over</strong><span class="xz-small xz-text-muted">The new leak-proof bowls cost ₹4.10 each against ₹2.80; orders of biryani went up too.</span></span><span class="xz-badge xz-badge--danger">15.3% over</span></li>
        <li class="xz-row xz-row--between" style="align-items: start"><span class="xz-stack" style="gap: 0"><strong>Delivery fees ₹2.9 L under</strong><span class="xz-small xz-text-muted">More orders came through the own app, which has no commission.</span></span><span class="xz-badge xz-badge--success">11.2% under</span></li>
      </ul>
    </div></section>
  </div>
</div>
```

**Built from** [charts with budget and forecast](https://xsenze-ui.vercel.app/docs/components/charts.html#charts--forecast-and-target), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--stat-or-kpi), [progress bars](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--progress-bar).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
