# Team capacity

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/team-capacity.html

How full each person is over the next six weeks, as cells that deepen as they fill and turn red when someone is booked past their time.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Team capacity</h1><p class="xz-page-header__text">Brand and packaging studio · 6 people · next 6 weeks</p></div>
      <div class="xz-page-header__actions"><select class="xz-select" aria-label="Team" style="width: auto"><option>Everyone</option><option>Design</option><option>Copy</option></select><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Book time</button></div>
    </div>
    <div class="xz-grid">
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">Booked</span><span class="xz-stat__value">78%</span><span class="xz-stat__meta">Of hours we have</span></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">Over</span><span class="xz-stat__value">2 people</span><span class="xz-stat__meta">In the week of 22 Dec</span></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">Free</span><span class="xz-stat__value">94 h</span><span class="xz-stat__meta">Mostly in January</span></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">Billable</span><span class="xz-stat__value">71%</span><span class="xz-stat__meta">Aim 70%</span></div>
    </div>
    <div class="xz-table-wrap"><table class="xz-table" aria-label="Load by person and week" style="min-width: 44rem">
      <thead><tr><th scope="col">Person</th><th scope="col">8 Dec</th><th scope="col">15 Dec</th><th scope="col">22 Dec</th><th scope="col">29 Dec</th><th scope="col">5 Jan</th><th scope="col">12 Jan</th></tr></thead>
      <tbody>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MB</span><span>Meghna Bose<br><small class="xz-text-muted">Design lead</small></span></span></th><td class="xz-load is-high" style="--load: 90">90%</td><td class="xz-load is-high" style="--load: 100">100%</td><td class="xz-load is-over" style="--load: 125">125%</td><td class="xz-load is-free" style="--load: 0">Leave</td><td class="xz-load" style="--load: 60">60%</td><td class="xz-load" style="--load: 40">40%</td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">TN</span><span>Tenzin Norbu<br><small class="xz-text-muted">Packaging</small></span></span></th><td class="xz-load" style="--load: 70">70%</td><td class="xz-load is-high" style="--load: 85">85%</td><td class="xz-load is-over" style="--load: 110">110%</td><td class="xz-load" style="--load: 50">50%</td><td class="xz-load" style="--load: 30">30%</td><td class="xz-load is-free" style="--load: 10">10%</td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">SR</span><span>Sara Rebello<br><small class="xz-text-muted">Copy</small></span></span></th><td class="xz-load" style="--load: 55">55%</td><td class="xz-load" style="--load: 60">60%</td><td class="xz-load is-high" style="--load: 80">80%</td><td class="xz-load" style="--load: 40">40%</td><td class="xz-load is-free" style="--load: 20">20%</td><td class="xz-load is-free" style="--load: 20">20%</td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">KP</span><span>Karan Pandit<br><small class="xz-text-muted">Illustration</small></span></span></th><td class="xz-load is-high" style="--load: 95">95%</td><td class="xz-load" style="--load: 75">75%</td><td class="xz-load" style="--load: 60">60%</td><td class="xz-load" style="--load: 60">60%</td><td class="xz-load" style="--load: 50">50%</td><td class="xz-load is-free" style="--load: 0">0%</td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">AJ</span><span>Aisha Jaffer<br><small class="xz-text-muted">Motion</small></span></span></th><td class="xz-load" style="--load: 45">45%</td><td class="xz-load" style="--load: 65">65%</td><td class="xz-load is-high" style="--load: 90">90%</td><td class="xz-load is-high" style="--load: 85">85%</td><td class="xz-load" style="--load: 70">70%</td><td class="xz-load" style="--load: 40">40%</td></tr>
      </tbody>
    </table></div>
    <div class="xz-load-legend" aria-hidden="true"><span><i class="xz-load" style="--load: 20"></i>Free</span><span><i class="xz-load" style="--load: 60"></i>Busy</span><span><i class="xz-load" style="--load: 100"></i>Full</span><span><i class="xz-load is-over"></i>Over</span></div>
  </div>
</div>
```

**Built from** [load](https://xsenze-ui.vercel.app/docs/components/shifts.html), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
