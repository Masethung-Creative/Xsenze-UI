# Weekly timesheet

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/timesheet-week.html

A week of hours by site, with a bar for the week against its target, last week copied in with one button, and a day over its limit turning red.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-6" action="#" method="post">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Timesheet</h1><p class="xz-page-header__text">Solar installation team · Rahul Verma</p></div>
      <div class="xz-page-header__actions">
        <div class="xz-row xz-row--nowrap"><button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="Last week"><i data-xz-icon="chevron-left" data-size="sm"></i></button><strong style="white-space: nowrap">8 to 14 Dec</strong><button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="Next week"><i data-xz-icon="chevron-right" data-size="sm"></i></button></div>
        <button class="xz-btn" type="button" data-xz-timesheet-copy="#tw-table"><i data-xz-icon="copy" data-size="sm"></i>Copy last week</button>
        <button class="xz-btn xz-btn--primary" type="submit">Send for approval</button>
      </div>
    </div>
    <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-2">
      <div class="xz-row xz-row--between"><span class="xz-text-muted xz-small">Hours this week</span><strong class="xz-timesheet__week"></strong></div>
      <span class="xz-timesheet-meter"></span>
      <p class="xz-small xz-text-muted" style="margin: 0">Overtime past 48 hours needs your supervisor's note.</p>
    </div></div>
    <div class="xz-table-wrap"><table class="xz-table xz-timesheet" id="tw-table" data-xz-timesheet data-week="48" data-day-max="12" aria-label="Hours by site, 8 to 14 December">
      <thead><tr><th scope="col">Site</th><th scope="col">Mon <small>8</small></th><th scope="col">Tue <small>9</small></th><th scope="col">Wed <small>10</small></th><th scope="col">Thu <small>11</small></th><th scope="col">Fri <small>12</small></th><th scope="col">Sat <small>13</small></th><th scope="col" class="is-weekend">Sun <small>14</small></th><th scope="col">Total</th></tr></thead>
      <tbody>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-1)">Rooftop, Hadapsar school</span><small>120 panels</small></th><td><input class="xz-timesheet__cell" name="h[hadapsar][]" value="8:00" data-last="8"></td><td><input class="xz-timesheet__cell" name="h[hadapsar][]" value="9:00" data-last="8"></td><td><input class="xz-timesheet__cell" name="h[hadapsar][]" value="4:00" data-last="8"></td><td><input class="xz-timesheet__cell" name="h[hadapsar][]" data-last="6"></td><td><input class="xz-timesheet__cell" name="h[hadapsar][]" data-last="4"></td><td><input class="xz-timesheet__cell" name="h[hadapsar][]"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[hadapsar][]"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-2)">Cold store, Talegaon</span><small>Inverter swap</small></th><td><input class="xz-timesheet__cell" name="h[talegaon][]"></td><td><input class="xz-timesheet__cell" name="h[talegaon][]"></td><td><input class="xz-timesheet__cell" name="h[talegaon][]" value="5:00" data-last="2"></td><td><input class="xz-timesheet__cell" name="h[talegaon][]" data-last="4"></td><td><input class="xz-timesheet__cell" name="h[talegaon][]" data-last="6"></td><td><input class="xz-timesheet__cell" name="h[talegaon][]" data-last="4"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[talegaon][]"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-4)">Travel</span><small>Between sites</small></th><td><input class="xz-timesheet__cell" name="h[travel][]" value="1:30" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[travel][]" value="1:30" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[travel][]" value="2:00" data-last="2"></td><td><input class="xz-timesheet__cell" name="h[travel][]" data-last="2"></td><td><input class="xz-timesheet__cell" name="h[travel][]" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[travel][]" data-last="1"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[travel][]"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-5)">Safety training</span><small>Working at height</small></th><td><input class="xz-timesheet__cell" name="h[training][]"></td><td><input class="xz-timesheet__cell" name="h[training][]"></td><td><input class="xz-timesheet__cell" name="h[training][]"></td><td><input class="xz-timesheet__cell" name="h[training][]"></td><td><input class="xz-timesheet__cell" name="h[training][]" data-last="2"></td><td><input class="xz-timesheet__cell" name="h[training][]"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[training][]"></td><td class="xz-timesheet__total"></td></tr>
      </tbody>
      <tfoot><tr><th scope="row">Day</th><td data-day="0"></td><td data-day="1"></td><td data-day="2"></td><td data-day="3"></td><td data-day="4"></td><td data-day="5"></td><td data-day="6" class="is-weekend"></td><td class="xz-timesheet__week"></td></tr></tfoot>
    </table></div>
  </form>
</div>
```

**Built from** [timesheet](https://xsenze-ui.vercel.app/docs/components/timesheet.html), [card](https://xsenze-ui.vercel.app/docs/components/cards.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
