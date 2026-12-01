# Progress and activity

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/progress-activity.html

Batch progress bars and a list of recent activity, for the narrow column beside a table.

```html
<div class="xz-col-lg-4 xz-stack xz-gap-6">

  <section class="xz-card" aria-labelledby="batch-title">
    <div class="xz-card__header">
      <h2 class="xz-card__title" id="batch-title">Batch progress</h2>
      <a class="xz-link xz-small" href="#">View all</a>
    </div>
    <div class="xz-card__body xz-stack xz-gap-4">
      <div>
        <div class="xz-progress-label"><span id="batch-1">Excel · Batch 12</span><span class="xz-num">86%</span></div>
        <div class="xz-progress xz-progress--success" role="progressbar" aria-labelledby="batch-1" aria-valuenow="86" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 86%"><div class="xz-progress__bar"></div></div>
      </div>
      <div>
        <div class="xz-progress-label"><span id="batch-2">Python · Batch 7</span><span class="xz-num">64%</span></div>
        <div class="xz-progress" role="progressbar" aria-labelledby="batch-2" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 64%"><div class="xz-progress__bar"></div></div>
      </div>
      <div>
        <div class="xz-progress-label"><span id="batch-3">Sales · Batch 4</span><span class="xz-num">41%</span></div>
        <div class="xz-progress xz-progress--warning" role="progressbar" aria-labelledby="batch-3" aria-valuenow="41" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 41%"><div class="xz-progress__bar"></div></div>
      </div>
      <div>
        <div class="xz-progress-label"><span id="batch-4">Leadership · Batch 2</span><span class="xz-num">18%</span></div>
        <div class="xz-progress xz-progress--danger" role="progressbar" aria-labelledby="batch-4" aria-valuenow="18" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 18%"><div class="xz-progress__bar"></div></div>
      </div>
    </div>
  </section>

  <section class="xz-card" aria-labelledby="activity-title">
    <div class="xz-card__header">
      <h2 class="xz-card__title" id="activity-title">Recent activity</h2>
    </div>
    <div class="xz-card__body xz-stack xz-gap-4">
      <div class="xz-row xz-row--nowrap">
        <span class="xz-avatar xz-avatar--sm" aria-hidden="true">PN</span>
        <div class="xz-grow">
          <p class="xz-small"><strong>Priya Nair</strong> finished module 4 of Data Analytics</p>
          <p class="xz-caption">10 minutes ago</p>
        </div>
      </div>
      <div class="xz-row xz-row--nowrap">
        <span class="xz-avatar xz-avatar--sm" aria-hidden="true">RM</span>
        <div class="xz-grow">
          <p class="xz-small"><strong>Rohan Mehta</strong> paid ₹48,000 for Sales Leadership</p>
          <p class="xz-caption">2 hours ago</p>
        </div>
      </div>
      <div class="xz-row xz-row--nowrap">
        <span class="xz-avatar xz-avatar--sm" aria-hidden="true">AS</span>
        <div class="xz-grow">
          <p class="xz-small"><strong>Aarav Sharma</strong> enrolled in Advanced Excel for Finance</p>
          <p class="xz-caption">Today, 9:15 am</p>
        </div>
      </div>
      <div class="xz-row xz-row--nowrap">
        <span class="xz-avatar xz-avatar--sm" aria-hidden="true">KM</span>
        <div class="xz-grow">
          <p class="xz-small"><strong>Kavya Menon</strong> asked a question in Batch 7</p>
          <p class="xz-caption">Yesterday, 6:40 pm</p>
        </div>
      </div>
    </div>
  </section>

</div>
```

**Built from** [progress](https://xsenze-ui.vercel.app/docs/components/loading.html), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [timeline](https://xsenze-ui.vercel.app/docs/components/timeline.html).

From the [dashboard template](https://xsenze-ui.vercel.app/docs/templates.html#dashboard). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html) for its charts.
