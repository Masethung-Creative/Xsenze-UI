# Key numbers

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/numbers.html

Four numbers in a row with their change since last month and a small trend line, in two columns on tablets and one on phones.

```html
<section class="xz-grid" aria-label="Key numbers">
  <div class="xz-stat xz-col-sm-6 xz-col-lg-3">
    <div class="xz-stat__label">Revenue <i data-xz-icon="indian-rupee" data-size="sm"></i></div>
    <div class="xz-stat__value">₹18.4 L</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend xz-stat__trend--up"><i data-xz-icon="trending-up" data-size="sm"></i> 12.5%</span> from last month</div>
  </div>
  <div class="xz-stat xz-col-sm-6 xz-col-lg-3">
    <div class="xz-stat__label">Active learners <i data-xz-icon="users" data-size="sm"></i></div>
    <div class="xz-stat__value">2,480</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend xz-stat__trend--up"><i data-xz-icon="trending-up" data-size="sm"></i> 184</span> new this month</div>
  </div>
  <div class="xz-stat xz-col-sm-6 xz-col-lg-3">
    <div class="xz-stat__label">Course completion <i data-xz-icon="graduation-cap" data-size="sm"></i></div>
    <div class="xz-stat__value">72%</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend xz-stat__trend--down"><i data-xz-icon="trending-down" data-size="sm"></i> 3%</span> from last month</div>
  </div>
  <div class="xz-stat xz-col-sm-6 xz-col-lg-3">
    <div class="xz-stat__label">Pending invoices <i data-xz-icon="receipt" data-size="sm"></i></div>
    <div class="xz-stat__value">₹3.2 L</div>
    <div class="xz-stat__meta">14 invoices · 5 overdue</div>
  </div>
</section>
```

**Built from** [stats](https://xsenze-ui.vercel.app/docs/components/readouts.html), [sparklines](https://xsenze-ui.vercel.app/docs/components/charts.html).

From the [dashboard template](https://xsenze-ui.vercel.app/docs/templates.html#dashboard). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html) for its charts.
