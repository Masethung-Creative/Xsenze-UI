# Expenses

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/expenses.html

Claims from a trucking company's drivers: filter by status and kind, search, tick several to approve or send them back, and see the note on a claim that came back.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Expenses</h1><p class="xz-page-header__text">Trucking company, Nagpur · 7 claims wait for you, ₹38,640</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export for accounts</button></div>
    </div>
    <div class="xz-table-toolbar">
      <div class="xz-table-filters">
        <div role="group" aria-label="Status" class="xz-row xz-gap-1" data-xz-filter="#ex-table" data-xz-column="status">
          <button type="button" class="xz-chip" aria-pressed="true" value="Waiting for you">Waiting for you</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="Approved">Approved</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="Sent back">Sent back</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="Paid">Paid</button>
        </div>
        <select class="xz-select xz-select--sm" data-xz-filter="#ex-table" data-xz-column="kind" data-xz-options="auto" aria-label="Kind"><option value="">All kinds</option></select>
      </div>
      <label class="xz-sr-only" for="ex-search">Search claims</label><input class="xz-input xz-input--sm" id="ex-search" type="search" placeholder="Search claims" style="width: 13rem">
    </div>
    <div class="xz-table-bulk" data-xz-bulk="#ex-table">
      <span data-xz-bulk-count></span>
      <button type="submit" class="xz-btn xz-btn--sm xz-btn--primary" name="action" value="approve"><i data-xz-icon="check" data-size="sm"></i>Approve</button>
      <button type="submit" class="xz-btn xz-btn--sm" name="action" value="return">Send back</button>
      <button type="button" class="xz-btn xz-btn--sm xz-btn--ghost" data-xz-bulk-clear>Clear</button>
    </div>
    <div class="xz-table-wrap">
      <table class="xz-table" id="ex-table" data-xz-table data-xz-search="#ex-search">
        <caption class="xz-sr-only">Expense claims</caption>
        <thead><tr>
          <th class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select-all aria-label="Select all claims"></label></th>
          <th data-xz-sort data-xz-fixed>Claim</th>
          <th data-xz-key="kind">Kind</th>
          <th data-xz-sort="date">Date</th>
          <th data-xz-key="status">Status</th>
          <th data-xz-sort="number" class="xz-table__num">Amount</th>
        </tr></thead>
        <tbody>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="881" aria-label="Select claim from Sunil Wankhede"></label></td><td class="xz-table__primary">Sunil Wankhede<div class="xz-small xz-text-muted">Toll and diesel, Nagpur to Raipur · 3 bills</div></td><td>Trip</td><td data-value="2026-12-04">4 Dec</td><td>Waiting for you</td><td class="xz-table__num" data-value="12480">₹12,480</td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="884" aria-label="Select claim from Farida Sheikh"></label></td><td class="xz-table__primary">Farida Sheikh<div class="xz-small xz-text-muted">Tyre puncture repair, MH-31 CQ 4410 · 1 bill</div></td><td>Repair</td><td data-value="2026-12-05">5 Dec</td><td>Waiting for you</td><td class="xz-table__num" data-value="1850">₹1,850</td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="886" aria-label="Select claim from Gurpreet Singh"></label></td><td class="xz-table__primary">Gurpreet Singh<div class="xz-small xz-text-muted">Dhaba meals, 3 days · <span style="color: var(--xz-warning-text)">no bill for ₹640</span></div></td><td>Meals</td><td data-value="2026-12-05">5 Dec</td><td>Waiting for you</td><td class="xz-table__num" data-value="2160">₹2,160</td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="879" aria-label="Select claim from Anita Bhosale"></label></td><td class="xz-table__primary">Anita Bhosale<div class="xz-small xz-text-muted">RTO fitness certificate, 2 trucks · 2 receipts</div></td><td>Permits</td><td data-value="2026-12-03">3 Dec</td><td>Waiting for you</td><td class="xz-table__num" data-value="18400">₹18,400</td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="870" aria-label="Select claim from Ramesh Yadav"></label></td><td class="xz-table__primary">Ramesh Yadav<div class="xz-small xz-text-muted">Loading labour, Butibori depot</div></td><td>Trip</td><td data-value="2026-12-01">1 Dec</td><td>Approved</td><td class="xz-table__num" data-value="3600">₹3,600</td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="866" aria-label="Select claim from Vikram Patil"></label></td><td class="xz-table__primary">Vikram Patil<div class="xz-small xz-text-muted">Hotel, Hyderabad · sent back: "Add the GST bill"</div></td><td>Stay</td><td data-value="2026-11-29">29 Nov</td><td>Sent back</td><td class="xz-table__num" data-value="4200">₹4,200</td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="851" aria-label="Select claim from Sunil Wankhede, November"></label></td><td class="xz-table__primary">Sunil Wankhede<div class="xz-small xz-text-muted">Toll and diesel, Nagpur to Indore</div></td><td>Trip</td><td data-value="2026-11-24">24 Nov</td><td>Paid</td><td class="xz-table__num" data-value="14920">₹14,920</td></tr>
        </tbody>
      </table>
    </div>
    <p class="xz-small xz-text-muted" style="margin: 0">Claims you approve go to accounts and are paid with the next salary run, on 10 December. Over ₹15,000 the operations head approves as well.</p>
  </form>
</div>
```

**Built from** [table with selection](https://xsenze-ui.vercel.app/docs/components/table.html#table--selection-filters-columns-and-export), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the main file only.
