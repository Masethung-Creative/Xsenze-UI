# Scheduling

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/scheduling.html

A month of meetings beside free time slots for the chosen day and a button to book one.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Parent-teacher meetings</h1><p class="xz-page-header__text">Saturday 13 December · pick a free slot</p></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-7">
        <section class="xz-calendar-view" data-xz-calendar data-xz-month="2026-12" aria-label="December meetings">
          <ol class="xz-calendar-view__events">
            <li data-date="2026-12-06" data-time="10:00" data-color="info">Class 6 meetings</li>
            <li data-date="2026-12-13" data-time="09:00" data-color="accent">Class 8 meetings</li>
            <li data-date="2026-12-13" data-time="11:00" data-color="accent">Class 9 meetings</li>
            <li data-date="2026-12-20" data-time="10:00" data-color="info">Class 10 meetings</li>
          </ol>
        </section>
      </div>
      <div class="xz-card xz-col-12 xz-col-lg-5"><div class="xz-card__body xz-stack xz-gap-3">
        <h2 class="xz-h5" style="margin: 0">Free slots, 13 Dec</h2>
        <div class="xz-row" role="group" aria-label="Times"><button class="xz-chip" type="button" aria-pressed="false">9:00</button><button class="xz-chip" type="button" aria-pressed="false" disabled>9:15</button><button class="xz-chip" type="button" aria-pressed="true">9:30</button><button class="xz-chip" type="button" aria-pressed="false">9:45</button><button class="xz-chip" type="button" aria-pressed="false">10:00</button></div>
        <p class="xz-small xz-text-muted" style="margin: 0">15 minutes with Ms Sana Qureshi, class teacher of 8B, in Room 12.</p>
        <button class="xz-btn xz-btn--primary" type="button">Book 9:30</button>
      </div></div>
    </div>
  </div>
</div>
```

**Built from** [calendar](https://xsenze-ui.vercel.app/docs/components/calendar.html), [chips](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
