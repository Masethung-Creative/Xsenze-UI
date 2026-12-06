# Marketing calendar

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/marketing-calendar.html

A café chain's month: posts, emails, offers and events on a calendar, each channel in its own colour with a key above.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Marketing calendar</h1><p class="xz-page-header__text">Café chain, Chennai and Coimbatore · December</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add to the calendar</button></div>
    </div>
    <ul class="xz-row xz-gap-4" style="margin: 0; padding: 0; list-style: none; flex-wrap: wrap" aria-label="Channels by colour">
      <li class="xz-row xz-gap-2 xz-small"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--xz-viz-1)"></span>Instagram</li>
      <li class="xz-row xz-gap-2 xz-small"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--xz-viz-2)"></span>Email</li>
      <li class="xz-row xz-gap-2 xz-small"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--xz-viz-3)"></span>In the cafés</li>
      <li class="xz-row xz-gap-2 xz-small"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--xz-viz-4)"></span>Delivery apps</li>
      <li class="xz-row xz-gap-2 xz-small"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--xz-viz-5)"></span>Events</li>
    </ul>
    <section class="xz-calendar-view" data-xz-calendar data-xz-month="2026-12" aria-label="December marketing">
      <ol class="xz-calendar-view__events">
        <li data-date="2026-12-01" data-time="09:00" data-color="viz-3">Filter coffee of the month: Chikmagalur estate</li>
        <li data-date="2026-12-04" data-time="18:00" data-color="viz-1">Reel: how we roast, Instagram</li>
        <li data-date="2026-12-06" data-time="10:00" data-color="viz-2">Email: Margazhi music season menu</li>
        <li data-date="2026-12-10" data-time="11:00" data-color="viz-4">Delivery apps: 20% off after 9 pm</li>
        <li data-date="2026-12-13" data-time="17:00" data-color="viz-5">Live veena evening, Mylapore café</li>
        <li data-date="2026-12-16" data-time="09:00" data-color="viz-3">Christmas plum cake on the counters</li>
        <li data-date="2026-12-18" data-time="18:00" data-color="viz-1">Creator visit: two food writers, Coimbatore</li>
        <li data-date="2026-12-20" data-time="10:00" data-color="viz-2">Email: gift cards for the holidays</li>
        <li data-date="2026-12-24" data-time="19:00" data-color="viz-5">Carol night, Besant Nagar café</li>
        <li data-date="2026-12-31" data-time="20:00" data-color="viz-4">New year's eve late delivery</li>
      </ol>
    </section>
  </div>
</div>
```

**Built from** [calendar](https://xsenze-ui.vercel.app/docs/components/calendar.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the [apps file](https://xsenze-ui.vercel.app/docs/components/calendar.html).
