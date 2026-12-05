# Report builder

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/report-builder.html

Choose what a report measures, how it breaks down, the period and how it shows; the preview beside it draws sales against target by region, and the table gives the gap for each.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">New report</h1><p class="xz-page-header__text">Medicine distributor · sales by region</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export CSV</button><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="save" data-size="sm"></i>Save report</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <form class="xz-card xz-col-12 xz-col-lg-4" action="#" aria-label="What the report shows">
        <div class="xz-card__body xz-stack xz-gap-5">
          <div class="xz-field"><label class="xz-label" for="rb-name">Name</label><input class="xz-input" id="rb-name" value="Sales by region, this quarter"></div>
          <fieldset class="xz-stack xz-gap-2" style="margin: 0; padding: 0; border: 0">
            <legend class="xz-label" style="margin-bottom: var(--xz-space-2)">Measures</legend>
            <label class="xz-check"><input type="checkbox" name="rb-m" checked><span>Sales value</span></label>
            <label class="xz-check"><input type="checkbox" name="rb-m" checked><span>Sales target</span></label>
            <label class="xz-check"><input type="checkbox" name="rb-m"><span>Units sold</span></label>
            <label class="xz-check"><input type="checkbox" name="rb-m"><span>Returns and expiry</span></label>
            <label class="xz-check"><input type="checkbox" name="rb-m"><span>Margin</span></label>
          </fieldset>
          <div class="xz-field"><label class="xz-label" for="rb-by">Broken down by</label><select class="xz-select" id="rb-by"><option selected>Region</option><option>Month</option><option>Product line</option><option>Stockist</option><option>Sales person</option></select></div>
          <div class="xz-field"><label class="xz-label" for="rb-when">Period</label><select class="xz-select" id="rb-when"><option>This month</option><option selected>This quarter (Oct to Dec)</option><option>This financial year</option><option>Last 12 months</option></select></div>
          <div class="xz-field"><span class="xz-label" id="rb-show">Show as</span><div class="xz-segmented" role="radiogroup" aria-labelledby="rb-show"><label><input type="radio" name="rb-as" value="bar" checked><span>Bars</span></label><label><input type="radio" name="rb-as" value="line"><span>Line</span></label><label><input type="radio" name="rb-as" value="table"><span>Table</span></label></div></div>
          <div class="xz-field"><label class="xz-label" for="rb-filter">Only</label><select class="xz-select" id="rb-filter"><option>All product lines</option><option>Antibiotics</option><option>Diabetes care</option><option>Cardiac</option></select></div>
        </div>
      </form>
      <section class="xz-card xz-col-12 xz-col-lg-8" aria-labelledby="rb-preview">
        <header class="xz-card__header"><h2 class="xz-card__title" id="rb-preview">Preview</h2><span class="xz-small xz-text-muted">Updated 9:51 am · 6 regions</span></header>
        <div class="xz-card__body xz-stack xz-gap-5">
          <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr-compact">
            <figcaption>Sales value against target by region, October to December</figcaption>
            <table><thead><tr><th>Region</th><th data-xz-type="target" data-xz-color="var(--xz-text-subtle)">Target</th><th>Sales value</th></tr></thead><tbody>
              <tr><th scope="row">North</th><td>18500000</td><td>19240000</td></tr>
              <tr><th scope="row">West</th><td>22000000</td><td>20810000</td></tr>
              <tr><th scope="row">South</th><td>24000000</td><td>25630000</td></tr>
              <tr><th scope="row">East</th><td>12500000</td><td>10920000</td></tr>
              <tr><th scope="row">Central</th><td>9800000</td><td>10140000</td></tr>
              <tr><th scope="row">North-east</th><td>4200000</td><td>3880000</td></tr>
            </tbody></table>
          </figure>
          <div class="xz-table-wrap"><table class="xz-table xz-table--compact">
            <caption class="xz-sr-only">Sales value, target and the gap by region</caption>
            <thead><tr><th scope="col">Region</th><th scope="col" class="xz-table__num">Sales value</th><th scope="col" class="xz-table__num">Target</th><th scope="col" class="xz-table__num">Gap</th></tr></thead>
            <tbody>
              <tr><td>North</td><td class="xz-table__num">₹1.92 Cr</td><td class="xz-table__num">₹1.85 Cr</td><td class="xz-table__num"><span class="xz-text-success">+₹7.4 L</span></td></tr>
              <tr><td>West</td><td class="xz-table__num">₹2.08 Cr</td><td class="xz-table__num">₹2.20 Cr</td><td class="xz-table__num"><span class="xz-text-danger">−₹11.9 L</span></td></tr>
              <tr><td>South</td><td class="xz-table__num">₹2.56 Cr</td><td class="xz-table__num">₹2.40 Cr</td><td class="xz-table__num"><span class="xz-text-success">+₹16.3 L</span></td></tr>
              <tr><td>East</td><td class="xz-table__num">₹1.09 Cr</td><td class="xz-table__num">₹1.25 Cr</td><td class="xz-table__num"><span class="xz-text-danger">−₹15.8 L</span></td></tr>
              <tr><td>Central</td><td class="xz-table__num">₹1.01 Cr</td><td class="xz-table__num">₹98 L</td><td class="xz-table__num"><span class="xz-text-success">+₹3.4 L</span></td></tr>
              <tr><td>North-east</td><td class="xz-table__num">₹38.8 L</td><td class="xz-table__num">₹42 L</td><td class="xz-table__num"><span class="xz-text-danger">−₹3.2 L</span></td></tr>
            </tbody>
            <tfoot><tr><th scope="row">All six</th><td class="xz-table__num">₹9.06 Cr</td><td class="xz-table__num">₹9.10 Cr</td><td class="xz-table__num"><span class="xz-text-danger">−₹3.8 L</span></td></tr></tfoot>
          </table></div>
        </div>
      </section>
    </div>
  </div>
</div>
```

**Built from** [bars against a budget](https://xsenze-ui.vercel.app/docs/components/charts.html#charts--forecast-and-target), [table](https://xsenze-ui.vercel.app/docs/components/table.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/insights.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/widget-dashboard.html), the data file and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
