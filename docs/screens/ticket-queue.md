# Ticket queue

App screens › Engineering and IT. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/ticket-queue.html

An IT helpdesk for six hospitals: the open tickets with their priority, who has each, and the time left on each SLA, which turns amber near the end and red once over. Filter by hospital and priority, search, and tick several tickets to assign, merge or close them at once.

```html
<div class="xz-container" id="eng-queue" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">IT helpdesk</h1><p class="xz-page-header__text">Six hospitals in Hyderabad · 41 open tickets, 3 past their SLA</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>New ticket</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Open</div><div class="xz-stat__value">41</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Past SLA</div><div class="xz-stat__value" style="color: var(--xz-danger-text)">3</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">First reply, median</div><div class="xz-stat__value">18 m</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Solved today</div><div class="xz-stat__value">27</div></div>
    </div>
    <div class="xz-table-toolbar">
      <div class="xz-table-filters">
        <select class="xz-select xz-select--sm" data-xz-filter="#tq-table" data-xz-column="site" data-xz-options="auto" aria-label="Hospital"><option value="">All hospitals</option></select>
        <div role="group" aria-label="Priority" class="xz-row xz-gap-1" data-xz-filter="#tq-table" data-xz-column="priority">
          <button type="button" class="xz-chip" aria-pressed="false" value="Urgent">Urgent</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="High">High</button>
          <button type="button" class="xz-chip" aria-pressed="false" value="Normal">Normal</button>
        </div>
      </div>
      <div class="xz-row xz-gap-2"><label class="xz-sr-only" for="tq-search">Search tickets</label><input class="xz-input xz-input--sm" id="tq-search" type="search" placeholder="Search tickets" style="width: 14rem"></div>
    </div>
    <div class="xz-table-bulk" data-xz-bulk="#tq-table">
      <span data-xz-bulk-count></span>
      <label class="xz-sr-only" for="tq-assign">Assign to</label>
      <select class="xz-select xz-select--sm" id="tq-assign" name="assign" style="width: auto"><option value="">Assign to…</option><option>Kiran Reddy</option><option>Nazia Begum</option><option>Pradeep Nair</option></select>
      <button type="submit" class="xz-btn xz-btn--sm" name="action" value="assign">Assign</button>
      <button type="submit" class="xz-btn xz-btn--sm" name="action" value="merge">Merge</button>
      <button type="submit" class="xz-btn xz-btn--sm" name="action" value="solve">Mark solved</button>
      <button type="button" class="xz-btn xz-btn--sm xz-btn--ghost" data-xz-bulk-clear>Clear</button>
    </div>
    <div class="xz-table-wrap">
      <table class="xz-table" id="tq-table" data-xz-table data-xz-search="#tq-search">
        <caption class="xz-sr-only">Open tickets, most urgent first</caption>
        <thead>
          <tr>
            <th class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select-all aria-label="Select all tickets"></label></th>
            <th data-xz-sort data-xz-fixed>Ticket</th>
            <th data-xz-key="site" data-xz-sort>Hospital</th>
            <th data-xz-key="priority">Priority</th>
            <th>Assigned to</th>
            <th data-xz-sort="number">SLA</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="4821" aria-label="Select HD-4821"></label></td><td class="xz-table__primary"><a class="xz-link" href="#eng-ticket">HD-4821 Lab printer not printing barcodes</a><div class="xz-small xz-text-muted">Lab · reported by Swathi K.</div></td><td>Gachibowli</td><td><span class="xz-badge xz-badge--danger">Urgent</span></td><td><span class="xz-row xz-gap-2 xz-row--nowrap"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">KR</span>Kiran Reddy</span></td><td data-value="-12"><span data-xz-sla data-minutes="-12">Over by 12 m</span></td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="4826" aria-label="Select HD-4826"></label></td><td class="xz-table__primary"><a class="xz-link" href="#eng-ticket">HD-4826 Ward 3 tablets cannot reach the nurse chart</a><div class="xz-small xz-text-muted">Network · reported by Sr. Mary Thomas</div></td><td>Kondapur</td><td><span class="xz-badge xz-badge--danger">Urgent</span></td><td><span class="xz-row xz-gap-2 xz-row--nowrap"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">PN</span>Pradeep Nair</span></td><td data-value="14"><span data-xz-sla data-minutes="14">14 m left</span></td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="4817" aria-label="Select HD-4817"></label></td><td class="xz-table__primary"><a class="xz-link" href="#eng-ticket">HD-4817 Billing counter scanner reads twice</a><div class="xz-small xz-text-muted">Hardware · reported by Imran Ali</div></td><td>Banjara Hills</td><td><span class="xz-badge xz-badge--warning">High</span></td><td><span class="xz-text-muted">No one yet</span></td><td data-value="48"><span data-xz-sla data-minutes="48" data-warn="60">48 m left</span></td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="4809" aria-label="Select HD-4809"></label></td><td class="xz-table__primary"><a class="xz-link" href="#eng-ticket">HD-4809 New doctor needs access to the imaging viewer</a><div class="xz-small xz-text-muted">Access · reported by Dr. Lakshmi Prasad</div></td><td>Secunderabad</td><td><span class="xz-badge xz-badge--warning">High</span></td><td><span class="xz-row xz-gap-2 xz-row--nowrap"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">NB</span>Nazia Begum</span></td><td data-value="135"><span data-xz-sla data-minutes="135">2 h 15 m left</span></td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="4794" aria-label="Select HD-4794"></label></td><td class="xz-table__primary"><a class="xz-link" href="#eng-ticket">HD-4794 Pharmacy stock report shows yesterday's numbers</a><div class="xz-small xz-text-muted">Software · waiting on the vendor</div></td><td>Gachibowli</td><td><span class="xz-badge">Normal</span></td><td><span class="xz-row xz-gap-2 xz-row--nowrap"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">KR</span>Kiran Reddy</span></td><td data-value="300"><span data-xz-sla data-minutes="300" data-paused>Paused · 5 h left</span></td></tr>
          <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="4790" aria-label="Select HD-4790"></label></td><td class="xz-table__primary"><a class="xz-link" href="#eng-ticket">HD-4790 Password reset for the front desk at OPD</a><div class="xz-small xz-text-muted">Access · reported by Ravi Teja</div></td><td>Miyapur</td><td><span class="xz-badge">Normal</span></td><td><span class="xz-row xz-gap-2 xz-row--nowrap"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">NB</span>Nazia Begum</span></td><td data-value="410"><span data-xz-sla data-minutes="410">6 h 50 m left</span></td></tr>
        </tbody>
      </table>
    </div>
  </form>
</div>
```

**Built from** [table with selection](https://xsenze-ui.vercel.app/docs/components/table.html#table--selection-filters-columns-and-export), [SLA timer](https://xsenze-ui.vercel.app/docs/components/sla-timer.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--stat-or-kpi).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/engineering.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/sla-timer.html).
