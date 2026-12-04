# Calendar

Components › Data. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/calendar.html

It lives in the apps files, with the chat and the quiz: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script, on the pages that use it. Without it, the markup still works as a list of events by date.

A month of events: classes, tests, fee dates and holidays. Write the events as a list and the script draws the month from it. Picking a day lists its events under the grid. Every month shows six weeks at the same height, so moving between months or days never moves the page. On phones the month shows as an agenda, and without the script the list itself reads as one.

```html
<section class="xz-calendar-view" data-xz-calendar data-xz-month="2026-11" aria-label="Batch B-14 schedule" id="calendar-demo">
  <ol class="xz-calendar-view__events">
    <li data-date="2026-11-02" data-time="18:30" data-color="info"><a href="#calendar">Live class: Pivot tables</a></li>
    <li data-date="2026-11-04" data-time="18:30" data-color="info"><a href="#calendar">Live class: Lookups</a></li>
    <li data-date="2026-11-05" data-color="warning">First fee instalment due</li>
    <li data-date="2026-11-07" data-end="2026-11-11" data-color="accent">Diwali break</li>
    <li data-date="2026-11-16" data-time="18:30" data-color="info"><a href="#calendar">Live class: Power BI basics</a></li>
    <li data-date="2026-11-18" data-time="10:00" data-color="viz-5">Mentor office hours</li>
    <li data-date="2026-11-18" data-time="16:00" data-color="viz-3">Guest talk: Analytics at a bank</li>
    <li data-date="2026-11-18" data-time="18:30" data-color="info"><a href="#calendar">Live class: DAX measures</a></li>
    <li data-date="2026-11-18" data-time="23:59" data-color="warning">Assignment 3 due</li>
    <li data-date="2026-11-21" data-time="10:00" data-color="danger">Mock test</li>
    <li data-date="2026-11-23" data-time="18:30" data-color="info"><a href="#calendar">Live class: Dashboards</a></li>
    <li data-date="2026-11-26" data-color="warning">Second fee instalment due</li>
    <li data-date="2026-11-28" data-time="11:00" data-color="success">Project demo day</li>
  </ol>
</section>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-calendar` | On a `section` with an `aria-label`, around the events list. |
| `data-xz-month="2026-11"` | The month to show first. Without it, this month. |
| `data-xz-week-start` | `1` starts weeks on Monday (the default), `0` on Sunday. |
| `xz-calendar-view__events` | The `ol` of events. Each `li` has `data-date` (YYYY-MM-DD) and can have `data-end` for events over several days, `data-time` in 24-hour form (`18:30`, so the day sorts in order) and `data-color`. A link inside opens the event. |
| `data-color` | `info`, `success`, `warning`, `danger`, `accent`, `viz-1` to `viz-8`, or any CSS colour. Colour is a hint only: the event's name says what it is. |
| `data-xz-calendar-url` | Loads each month's events from your server. `{start}` and `{end}` in the address become the first and last dates on the grid, and the reply is a JSON list of `{title, date, end, time, href, color}`. |
| `xz:day` | Fires when a day is picked, with `event.detail.date` and `event.detail.events`. Call `preventDefault()` to show the day your own way. |
| `xz:month` | Fires when the month changes, with `month`, `start` and `end`. |
| `element.xzCalendar` | `go('2026-12')`, `select('2026-11-18')`, `setEvents(list)` and `month()`. |
