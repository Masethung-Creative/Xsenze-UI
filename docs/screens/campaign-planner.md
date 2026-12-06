# Campaign planner

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/campaign-planner.html

A skincare brand's winter campaign: each channel's activities along the weeks, what waits on what, how far each has gone and today's line, with the budget by channel above.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Winter care campaign</h1><p class="xz-page-header__text">Ayurvedic skincare brand · 1 December to 15 January · ₹18 lakh across five channels</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="share-2" data-size="sm"></i>Share plan</button><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add an activity</button></div>
    </div>
    <div class="xz-row xz-gap-2" style="flex-wrap: wrap" aria-label="Channels">
      <span class="xz-chip"><span aria-hidden="true" style="width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--xz-viz-1)"></span>Instagram · ₹6 L</span>
      <span class="xz-chip"><span aria-hidden="true" style="width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--xz-viz-2)"></span>Search ads · ₹4.5 L</span>
      <span class="xz-chip"><span aria-hidden="true" style="width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--xz-viz-3)"></span>Email and WhatsApp · ₹1.5 L</span>
      <span class="xz-chip"><span aria-hidden="true" style="width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--xz-viz-4)"></span>Creators · ₹4 L</span>
      <span class="xz-chip"><span aria-hidden="true" style="width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--xz-viz-5)"></span>Stores · ₹2 L</span>
    </div>
    <figure class="xz-gantt" data-xz-gantt data-today="2026-12-09" data-scale="week" style="width: 100%">
      <figcaption>Winter care campaign by channel, December and January</figcaption>
      <div style="display: grid; gap: var(--xz-space-2); overflow-x: auto">
      <table class="xz-table">
        <thead><tr><th data-key="task">Activity</th><th data-key="start">Start</th><th data-key="end">End</th><th data-key="progress">Done</th><th data-key="after">After</th><th data-key="owner">Owner</th></tr></thead>
        <tbody>
          <tr data-group="Instagram"><td>Teaser reels</td><td>2026-12-01</td><td>2026-12-07</td><td>100%</td><td></td><td>Tanvi</td></tr>
          <tr data-group="Instagram"><td>Saffron night cream launch</td><td>2026-12-08</td><td>2026-12-28</td><td>35%</td><td>Teaser reels</td><td>Tanvi</td></tr>
          <tr data-group="Search ads"><td>"Dry skin winter" keywords</td><td>2026-12-05</td><td>2027-01-15</td><td>20%</td><td></td><td>Arif</td></tr>
          <tr data-group="Email and WhatsApp" data-status="warning"><td>Winter routine series, 4 emails</td><td>2026-12-10</td><td>2026-12-31</td><td>10%</td><td>Teaser reels</td><td>Neha</td></tr>
          <tr data-group="Creators"><td>12 creators in Pune and Delhi</td><td>2026-12-12</td><td>2027-01-05</td><td>0%</td><td>Saffron night cream launch</td><td>Kabir</td></tr>
          <tr data-group="Stores"><td>Counter displays, 40 chemists</td><td>2026-12-15</td><td>2027-01-15</td><td>0%</td><td></td><td>Rafiq</td></tr>
          <tr data-group="Stores"><td>New year offer ends</td><td>2027-01-15</td><td></td><td></td><td>Counter displays, 40 chemists</td><td></td></tr>
        </tbody>
      </table>
      </div>
    </figure>
  </div>
</div>
```

**Built from** [Gantt chart](https://xsenze-ui.vercel.app/docs/components/gantt.html), [chips](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the [data file](https://xsenze-ui.vercel.app/docs/components/gantt.html).
