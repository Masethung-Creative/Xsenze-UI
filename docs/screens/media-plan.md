# Media plan

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/media-plan.html

A two-wheeler dealer's launch: channels down the side, weeks across, amounts in lakh with totals for each channel and week, a bar against the money there is, and a fill from the last launch.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Media plan</h1><p class="xz-page-header__text">Two-wheeler dealer group, Jaipur · new scooter launch · 5 weeks from 4 January · in ₹ lakh</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button" data-xz-timesheet-copy="#mp-table"><i data-xz-icon="copy" data-size="sm"></i>Fill from the last launch</button><button class="xz-btn xz-btn--primary" type="submit">Send for sign-off</button></div>
    </div>
    <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-2">
      <div class="xz-row xz-row--between"><span class="xz-text-muted xz-small">Planned, against ₹40 lakh from the maker and the group</span><strong class="xz-timesheet__week"></strong></div>
      <span class="xz-timesheet-meter"></span>
    </div></div>
    <div class="xz-table-wrap"><table class="xz-table xz-timesheet" id="mp-table" data-xz-timesheet="decimal" data-week="40" data-day-max="100" aria-label="Media budget by channel and week, in lakh rupees">
      <thead><tr><th scope="col">Channel</th><th scope="col">Week 1 <small>4 Jan</small></th><th scope="col">Week 2 <small>11 Jan</small></th><th scope="col">Week 3 <small>18 Jan</small></th><th scope="col">Week 4 <small>25 Jan</small></th><th scope="col">Week 5 <small>1 Feb</small></th><th scope="col">Total</th></tr></thead>
      <tbody>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-1)">Newspaper</span><small>Hindi daily, Jaipur edition</small></th><td><input class="xz-timesheet__cell" name="m[paper][]" value="4.5" data-last="4"></td><td><input class="xz-timesheet__cell" name="m[paper][]" value="2" data-last="2"></td><td><input class="xz-timesheet__cell" name="m[paper][]" data-last="1.5"></td><td><input class="xz-timesheet__cell" name="m[paper][]" data-last="1.5"></td><td><input class="xz-timesheet__cell" name="m[paper][]" value="1.5" data-last="1"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-2)">FM radio</span><small>Morning and evening drive</small></th><td><input class="xz-timesheet__cell" name="m[radio][]" value="1.8" data-last="1.5"></td><td><input class="xz-timesheet__cell" name="m[radio][]" value="1.8" data-last="1.5"></td><td><input class="xz-timesheet__cell" name="m[radio][]" value="1.2" data-last="1"></td><td><input class="xz-timesheet__cell" name="m[radio][]" value="1.2" data-last="1"></td><td><input class="xz-timesheet__cell" name="m[radio][]" data-last="1"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-3)">Social and video</span><small>Reels, short video</small></th><td><input class="xz-timesheet__cell" name="m[social][]" value="2.5" data-last="2"></td><td><input class="xz-timesheet__cell" name="m[social][]" value="2.5" data-last="2"></td><td><input class="xz-timesheet__cell" name="m[social][]" value="2" data-last="2"></td><td><input class="xz-timesheet__cell" name="m[social][]" value="2" data-last="1.5"></td><td><input class="xz-timesheet__cell" name="m[social][]" value="1.5" data-last="1.5"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-4)">Hoardings</span><small>Tonk Road, MI Road, Sikar Road</small></th><td><input class="xz-timesheet__cell" name="m[ooh][]" value="3" data-last="3"></td><td><input class="xz-timesheet__cell" name="m[ooh][]" value="3" data-last="3"></td><td><input class="xz-timesheet__cell" name="m[ooh][]" value="3" data-last="3"></td><td><input class="xz-timesheet__cell" name="m[ooh][]" data-last="0"></td><td><input class="xz-timesheet__cell" name="m[ooh][]" data-last="0"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-5)">Test-ride camps</span><small>Colleges and markets</small></th><td><input class="xz-timesheet__cell" name="m[camps][]"></td><td><input class="xz-timesheet__cell" name="m[camps][]" value="1" data-last="1"></td><td><input class="xz-timesheet__cell" name="m[camps][]" value="1" data-last="1"></td><td><input class="xz-timesheet__cell" name="m[camps][]" value="1" data-last="1"></td><td><input class="xz-timesheet__cell" name="m[camps][]" value="1" data-last="1"></td><td class="xz-timesheet__total"></td></tr>
      </tbody>
      <tfoot><tr><th scope="row">Week</th><td data-day="0"></td><td data-day="1"></td><td data-day="2"></td><td data-day="3"></td><td data-day="4"></td><td class="xz-timesheet__week"></td></tr></tfoot>
    </table></div>
    <p class="xz-small xz-text-muted" style="margin: 0">Heavy in the first two weeks while bookings open; hoardings stay up for three weeks, the shortest the agency rents.</p>
  </form>
</div>
```

**Built from** [timesheet grid](https://xsenze-ui.vercel.app/docs/components/timesheet.html) with amounts in place of hours.

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
