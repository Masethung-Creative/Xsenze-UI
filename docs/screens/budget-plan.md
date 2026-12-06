# Budget plan

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/budget-plan.html

Six months of a milk co-operative's budget in lakh: lines down the side, months across, totals for each line and month worked out as you type, a bar against the whole, and a button that fills the gaps from last year.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Budget plan</h1><p class="xz-page-header__text">Milk co-operative, Anand · April to September, FY 2027-28 · in ₹ lakh</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button" data-xz-timesheet-copy="#bp-table"><i data-xz-icon="copy" data-size="sm"></i>Fill from last year</button><button class="xz-btn xz-btn--primary" type="submit">Send to the board</button></div>
    </div>
    <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-2">
      <div class="xz-row xz-row--between"><span class="xz-text-muted xz-small">Planned, against the ₹540 lakh the board set</span><strong class="xz-timesheet__week"></strong></div>
      <span class="xz-timesheet-meter"></span>
      <p class="xz-small xz-text-muted" style="margin: 0">Type an amount in lakh (12.5 is ₹12,50,000). Empty months take last year's figure when you fill from last year; arrow keys and Enter move between cells.</p>
    </div></div>
    <div class="xz-table-wrap"><table class="xz-table xz-timesheet" id="bp-table" data-xz-timesheet="decimal" data-week="540" data-day-max="1000" aria-label="Budget by line and month, in lakh rupees">
      <thead><tr><th scope="col">Line</th><th scope="col">Apr</th><th scope="col">May</th><th scope="col">Jun</th><th scope="col">Jul</th><th scope="col">Aug</th><th scope="col">Sep</th><th scope="col">Total</th></tr></thead>
      <tbody>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-1)">Staff and drivers</span><small>142 people</small></th><td><input class="xz-timesheet__cell" name="b[staff][]" value="31.5" data-last="29"></td><td><input class="xz-timesheet__cell" name="b[staff][]" value="31.5" data-last="29"></td><td><input class="xz-timesheet__cell" name="b[staff][]" value="31.5" data-last="29"></td><td><input class="xz-timesheet__cell" name="b[staff][]" value="31.5" data-last="29"></td><td><input class="xz-timesheet__cell" name="b[staff][]" value="31.5" data-last="29"></td><td><input class="xz-timesheet__cell" name="b[staff][]" value="31.5" data-last="29"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-2)">Cattle feed at cost</span><small>For members</small></th><td><input class="xz-timesheet__cell" name="b[feed][]" value="22" data-last="20"></td><td><input class="xz-timesheet__cell" name="b[feed][]" value="24" data-last="21"></td><td><input class="xz-timesheet__cell" name="b[feed][]" value="18" data-last="17"></td><td><input class="xz-timesheet__cell" name="b[feed][]" data-last="15"></td><td><input class="xz-timesheet__cell" name="b[feed][]" data-last="15"></td><td><input class="xz-timesheet__cell" name="b[feed][]" data-last="16"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-3)">Chilling and power</span><small>11 chilling centres</small></th><td><input class="xz-timesheet__cell" name="b[power][]" value="14" data-last="12.5"></td><td><input class="xz-timesheet__cell" name="b[power][]" value="16.5" data-last="14"></td><td><input class="xz-timesheet__cell" name="b[power][]" value="15" data-last="13"></td><td><input class="xz-timesheet__cell" name="b[power][]" value="12" data-last="11"></td><td><input class="xz-timesheet__cell" name="b[power][]" value="11.5" data-last="10.5"></td><td><input class="xz-timesheet__cell" name="b[power][]" value="12" data-last="11"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-4)">Tankers and transport</span><small>Diesel and hire</small></th><td><input class="xz-timesheet__cell" name="b[transport][]" value="18" data-last="16"></td><td><input class="xz-timesheet__cell" name="b[transport][]" value="18" data-last="16"></td><td><input class="xz-timesheet__cell" name="b[transport][]" value="19.5" data-last="17"></td><td><input class="xz-timesheet__cell" name="b[transport][]" value="21" data-last="19"></td><td><input class="xz-timesheet__cell" name="b[transport][]" value="21" data-last="19"></td><td><input class="xz-timesheet__cell" name="b[transport][]" value="19" data-last="17"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-5)">Vet camps</span><small>Villages, monthly</small></th><td><input class="xz-timesheet__cell" name="b[vet][]" value="2.5" data-last="2"></td><td><input class="xz-timesheet__cell" name="b[vet][]" value="2.5" data-last="2"></td><td><input class="xz-timesheet__cell" name="b[vet][]" value="4" data-last="3"></td><td><input class="xz-timesheet__cell" name="b[vet][]" value="4" data-last="3"></td><td><input class="xz-timesheet__cell" name="b[vet][]" value="2.5" data-last="2"></td><td><input class="xz-timesheet__cell" name="b[vet][]" value="2.5" data-last="2"></td><td class="xz-timesheet__total"></td></tr>
        <tr><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-6)">Packaging</span><small>Pouches and crates</small></th><td><input class="xz-timesheet__cell" name="b[pack][]" value="6" data-last="5.5"></td><td><input class="xz-timesheet__cell" name="b[pack][]" value="7" data-last="6"></td><td><input class="xz-timesheet__cell" name="b[pack][]" value="6.5" data-last="6"></td><td><input class="xz-timesheet__cell" name="b[pack][]" value="5.5" data-last="5"></td><td><input class="xz-timesheet__cell" name="b[pack][]" value="5.5" data-last="5"></td><td><input class="xz-timesheet__cell" name="b[pack][]" value="6" data-last="5.5"></td><td class="xz-timesheet__total"></td></tr>
      </tbody>
      <tfoot><tr><th scope="row">Month</th><td data-day="0"></td><td data-day="1"></td><td data-day="2"></td><td data-day="3"></td><td data-day="4"></td><td data-day="5"></td><td class="xz-timesheet__week"></td></tr></tfoot>
    </table></div>
    <div class="xz-field" style="max-width: 40rem"><label class="xz-label" for="bp-note">Note for the board</label><textarea class="xz-textarea xz-textarea--grow" id="bp-note" name="note" rows="2">Feed at cost stays high until the monsoon. Power is higher in May with the new chilling centre at Borsad.</textarea></div>
  </form>
</div>
```

**Built from** [timesheet grid](https://xsenze-ui.vercel.app/docs/components/timesheet.html) with amounts in place of hours.

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
