# Your dashboard

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/custom-dashboard.html

A front office home each person arranges: numbers, a forecast with its goal, revenue against budget and arrivals as cards to move, resize, hide and bring back. One card starts hidden, in the tray.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <section class="xz-widgets" data-xz-widgets="screen-hotels" aria-label="Front office home">
    <div class="xz-widgets__bar">
      <div><h1 class="xz-page-header__title">Front office</h1><p class="xz-page-header__text" style="margin: 0">Hill hotels group · Saturday 6 December</p></div>
      <select class="xz-select xz-select--sm" aria-label="Property" style="width: auto"><option>All four hotels</option><option>Lake View, Nainital</option><option>Cedar Court, Shimla</option><option>Tea Bungalow, Munnar</option><option>Fort Stay, Kumbhalgarh</option></select>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-widgets-reset hidden><i data-xz-icon="rotate-ccw"></i>Reset</button>
      <button class="xz-btn xz-btn--sm" type="button" data-xz-widgets-edit><i data-xz-icon="layout-grid"></i><span class="xz-widgets__edit-label">Edit layout</span></button>
    </div>
    <ul class="xz-widgets__grid">
      <li class="xz-widget" data-id="occupancy-now" data-size="s"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Rooms taken tonight</h2></header><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-stat__value">82%</div><div class="xz-progress xz-progress--sm" role="progressbar" aria-valuenow="82" aria-valuemin="0" aria-valuemax="100" aria-label="Rooms taken tonight" style="--xz-progress: 82%"><div class="xz-progress__bar"></div></div><p class="xz-small xz-text-muted" style="margin: 0">131 of 160 rooms</p></div></article></li>
      <li class="xz-widget" data-id="arrivals-count" data-size="s"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Arriving today</h2></header><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-stat__value">46</div><p class="xz-small xz-text-muted" style="margin: 0">12 checked in · 9 early requests</p></div></article></li>
      <li class="xz-widget" data-id="rating" data-size="s"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Guest rating</h2></header><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-stat__value">4.6</div><p class="xz-small xz-text-muted" style="margin: 0">From 312 reviews this month</p></div></article></li>
      <li class="xz-widget" data-id="occupancy-trend" data-size="l"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Rooms taken by month</h2></header><div class="xz-card__body">
        <figure class="xz-chart" data-xz-chart="area" data-xz-chart-format="percent" data-xz-chart-gradient data-xz-chart-forecast="3" data-xz-chart-target="0.8" data-xz-chart-target-label="Goal" data-xz-chart-legend="off" style="--xz-chart-height: 12rem">
          <figcaption class="xz-sr-only">Share of rooms taken by month, with the next three months forecast</figcaption>
          <table><thead><tr><th>Month</th><th>Rooms taken</th></tr></thead><tbody>
            <tr><th scope="row">Jun</th><td>0.88</td></tr><tr><th scope="row">Jul</th><td>0.61</td></tr><tr><th scope="row">Aug</th><td>0.58</td></tr><tr><th scope="row">Sep</th><td>0.66</td></tr><tr><th scope="row">Oct</th><td>0.79</td></tr><tr><th scope="row">Nov</th><td>0.74</td></tr><tr><th scope="row">Dec</th><td>0.86</td></tr><tr><th scope="row">Jan</th><td>0.81</td></tr><tr><th scope="row">Feb</th><td>0.72</td></tr>
          </tbody></table>
        </figure>
      </div></article></li>
      <li class="xz-widget" data-id="revenue" data-size="m"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Room revenue against budget</h2></header><div class="xz-card__body">
        <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr-compact" style="--xz-chart-height: 12rem">
          <figcaption class="xz-sr-only">Room revenue against budget by hotel, November</figcaption>
          <table><thead><tr><th>Hotel</th><th data-xz-type="target" data-xz-color="var(--xz-text-subtle)">Budget</th><th>Revenue</th></tr></thead><tbody>
            <tr><th scope="row">Nainital</th><td>4200000</td><td>4560000</td></tr><tr><th scope="row">Shimla</th><td>3800000</td><td>3420000</td></tr><tr><th scope="row">Munnar</th><td>2900000</td><td>3010000</td></tr><tr><th scope="row">Kumbhalgarh</th><td>3500000</td><td>2870000</td></tr>
          </tbody></table>
        </figure>
      </div></article></li>
      <li class="xz-widget" data-id="arrivals" data-size="m"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Arrivals to watch</h2></header><div class="xz-card__body">
        <ul class="xz-stack xz-gap-3" style="margin: 0; padding: 0; list-style: none">
          <li class="xz-row xz-row--between" style="flex-wrap: nowrap"><span class="xz-stack" style="gap: 0; min-width: 0"><strong>Deshmukh wedding party</strong><span class="xz-small xz-text-muted">18 rooms · Fort Stay · 2 pm</span></span><span class="xz-badge xz-badge--info">Group</span></li>
          <li class="xz-row xz-row--between" style="flex-wrap: nowrap"><span class="xz-stack" style="gap: 0; min-width: 0"><strong>Ms. Okafor</strong><span class="xz-small xz-text-muted">Suite · Lake View · gluten free</span></span><span class="xz-badge xz-badge--accent">Returning</span></li>
          <li class="xz-row xz-row--between" style="flex-wrap: nowrap"><span class="xz-stack" style="gap: 0; min-width: 0"><strong>Mr. and Mrs. Iyer</strong><span class="xz-small xz-text-muted">Cedar Court · wheelchair access</span></span><span class="xz-badge xz-badge--warning">Needs room 104</span></li>
        </ul>
      </div></article></li>
      <li class="xz-widget" data-id="housekeeping" data-size="m" hidden><article class="xz-card"><header class="xz-card__header xz-widget__head"><h2 class="xz-card__title">Housekeeping</h2></header><div class="xz-card__body"><p style="margin: 0">38 rooms to turn before 2 pm; 6 waiting for inspection.</p></div></article></li>
    </ul>
  </section>
</div>
```

**Built from** [widget dashboard](https://xsenze-ui.vercel.app/docs/components/widget-dashboard.html), [forecast, target and budget](https://xsenze-ui.vercel.app/docs/components/charts.html#charts--forecast-and-target), [stats](https://xsenze-ui.vercel.app/docs/components/readouts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/insights.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/widget-dashboard.html), the data file and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
