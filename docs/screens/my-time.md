# My time

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/my-time.html

A person's day: four numbers for the day and week, a timer to start on a piece of work, and today's entries, each one ready to start again.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">My time</h1><p class="xz-page-header__text">Law chambers · Aditi Kulkarni, associate</p></div>
      <div class="xz-page-header__actions"><div class="xz-segmented" role="radiogroup" aria-label="Show"><label><input type="radio" name="mt-view" value="day" checked><span>Day</span></label><label><input type="radio" name="mt-view" value="week"><span>Week</span></label></div></div>
    </div>
    <div class="xz-grid">
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">Today</span><span class="xz-stat__value">4 h 50 min</span><span class="xz-stat__meta">3 entries</span></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">This week</span><span class="xz-stat__value">26 h 10 min</span><span class="xz-stat__meta">of 40 h</span></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">Billable</span><span class="xz-stat__value">82%</span><span class="xz-stat__meta">Aim 75%</span></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><span class="xz-stat__label">To bill</span><span class="xz-stat__value">₹1.84 L</span><span class="xz-stat__meta">At client rates</span></div>
    </div>
    <section class="xz-tracker" data-xz-tracker="screen-my-time" aria-label="Time tracker">
      <div class="xz-tracker__bar">
        <input class="xz-tracker__task" aria-label="What are you working on?" placeholder="What are you working on?">
        <select class="xz-select xz-tracker__project" aria-label="Matter"><option value="lease" data-color="viz-1">Warehouse lease, Chakan</option><option value="trademark" data-color="viz-2">Trademark filing, tea brand</option><option value="arbitration" data-color="viz-3">Supply contract arbitration</option><option value="internal" data-color="viz-5">Chambers (not billed)</option></select>
        <span class="xz-tracker__clock">0:00:00</span>
        <button class="xz-btn xz-btn--primary xz-tracker__toggle" type="button"><i data-xz-icon="play" data-size="sm"></i><span class="xz-tracker__label">Start</span></button>
      </div>
      <div class="xz-tracker__day"><h2>Today, Tuesday 9 December</h2><span>Total <span class="xz-tracker__total"></span></span></div>
      <ol class="xz-tracker__entries" data-empty="Nothing tracked today yet.">
        <li data-seconds="3600" data-task="Call with the landlord's counsel" data-project="lease"><span class="xz-tracker__what"><span class="xz-tracker__name">Call with the landlord's counsel</span><span class="xz-tracker__tag" style="--_c: var(--xz-viz-1)">Warehouse lease, Chakan</span></span><span class="xz-tracker__when">2:00 pm to 3:00 pm</span><span class="xz-tracker__length">1 h</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start Call with the landlord's counsel again"><i data-xz-icon="play" data-size="sm"></i></button></li>
        <li data-seconds="9000" data-task="Draft statement of claim" data-project="arbitration"><span class="xz-tracker__what"><span class="xz-tracker__name">Draft statement of claim</span><span class="xz-tracker__tag" style="--_c: var(--xz-viz-3)">Supply contract arbitration</span></span><span class="xz-tracker__when">10:30 am to 1:00 pm</span><span class="xz-tracker__length">2 h 30 min</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start Draft statement of claim again"><i data-xz-icon="play" data-size="sm"></i></button></li>
        <li data-seconds="4800" data-task="Search earlier marks in class 30" data-project="trademark"><span class="xz-tracker__what"><span class="xz-tracker__name">Search earlier marks in class 30</span><span class="xz-tracker__tag" style="--_c: var(--xz-viz-2)">Trademark filing, tea brand</span></span><span class="xz-tracker__when">9:00 am to 10:20 am</span><span class="xz-tracker__length">1 h 20 min</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start Search earlier marks in class 30 again"><i data-xz-icon="play" data-size="sm"></i></button></li>
      </ol>
    </section>
  </div>
</div>
```

**Built from** [time tracker](https://xsenze-ui.vercel.app/docs/components/time-tracker.html), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
