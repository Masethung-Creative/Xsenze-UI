# Data connections

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/data-connectors.html

Where the numbers of a company come from: each source with its state (connected, syncing with its progress, failed with what to do, paused), when it last synced and how much it holds, a warning when one stops, and the recent syncs.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Connections</h1><p class="xz-page-header__text">Tea company · where the numbers on your reports come from</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="upload" data-size="sm"></i>Import a file</button><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add a source</button></div>
    </div>
    <div class="xz-alert xz-alert--danger" role="alert">
      <i data-xz-icon="circle-alert"></i>
      <div class="xz-alert__body"><p class="xz-alert__title">The payment gateway stopped syncing</p><p>Its key ran out on 4 December. Payments since then are missing from the sales report.</p></div>
      <button class="xz-btn xz-btn--sm" type="button">Reconnect</button>
    </div>
    <ul class="xz-grid" style="margin: 0; padding: 0; list-style: none">
      <li class="xz-col-12 xz-col-md-6 xz-col-lg-4"><article class="xz-card xz-source" data-state="ok">
        <div class="xz-source__head"><span class="xz-source__mark" aria-hidden="true"><i data-xz-icon="receipt"></i></span><div><h2 class="xz-source__name">Accounts ledger</h2><p class="xz-source__kind">Accounting · every 30 minutes</p></div><span class="xz-badge xz-badge--success">Connected</span></div>
        <dl class="xz-source__facts"><div><dt>Last sync</dt><dd><time datetime="2026-12-06T09:42">9:42 am</time></dd></div><div><dt>Records</dt><dd>48,216</dd></div></dl>
        <div class="xz-source__foot"><label class="xz-toggle"><input type="checkbox" role="switch" checked><span>Sync on its own</span></label><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button">Settings</button></div>
      </article></li>
      <li class="xz-col-12 xz-col-md-6 xz-col-lg-4"><article class="xz-card xz-source" data-state="busy">
        <div class="xz-source__head"><span class="xz-source__mark" aria-hidden="true"><i data-xz-icon="package"></i></span><div><h2 class="xz-source__name">Online store</h2><p class="xz-source__kind">Orders and stock · every 15 minutes</p></div><span class="xz-badge xz-badge--info"><i data-xz-icon="refresh-cw" class="xz-source__spin"></i>Syncing</span></div>
        <div class="xz-stack xz-gap-1"><div class="xz-progress xz-progress--sm" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Online store sync" style="--xz-progress: 64%"><div class="xz-progress__bar"></div></div><span class="xz-small xz-text-muted">2,140 of 3,350 new orders</span></div>
        <div class="xz-source__foot"><label class="xz-toggle"><input type="checkbox" role="switch" checked><span>Sync on its own</span></label><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button">Stop</button></div>
      </article></li>
      <li class="xz-col-12 xz-col-md-6 xz-col-lg-4"><article class="xz-card xz-source" data-state="failed">
        <div class="xz-source__head"><span class="xz-source__mark" aria-hidden="true"><i data-xz-icon="credit-card"></i></span><div><h2 class="xz-source__name">Payment gateway</h2><p class="xz-source__kind">Payments and refunds · hourly</p></div><span class="xz-badge xz-badge--danger">Failed</span></div>
        <p class="xz-source__error">The key was refused (401). Make a new key in the gateway's dashboard and paste it here.</p>
        <dl class="xz-source__facts"><div><dt>Last good sync</dt><dd><time datetime="2026-12-04T23:00">4 Dec, 11 pm</time></dd></div><div><dt>Tries</dt><dd>14</dd></div></dl>
        <div class="xz-source__foot"><button class="xz-btn xz-btn--sm xz-btn--primary" type="button">Reconnect</button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button">See the error log</button></div>
      </article></li>
      <li class="xz-col-12 xz-col-md-6 xz-col-lg-4"><article class="xz-card xz-source" data-state="ok">
        <div class="xz-source__head"><span class="xz-source__mark" aria-hidden="true"><i data-xz-icon="table-2"></i></span><div><h2 class="xz-source__name">Estate harvest sheet</h2><p class="xz-source__kind">Shared spreadsheet · daily at 6 pm</p></div><span class="xz-badge xz-badge--success">Connected</span></div>
        <dl class="xz-source__facts"><div><dt>Last sync</dt><dd><time datetime="2026-12-05T18:00">Yesterday, 6 pm</time></dd></div><div><dt>Rows</dt><dd>2,912</dd></div></dl>
        <div class="xz-source__foot"><label class="xz-toggle"><input type="checkbox" role="switch" checked><span>Sync on its own</span></label><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button">Settings</button></div>
      </article></li>
      <li class="xz-col-12 xz-col-md-6 xz-col-lg-4"><article class="xz-card xz-source" data-state="paused">
        <div class="xz-source__head"><span class="xz-source__mark" aria-hidden="true"><i data-xz-icon="mail"></i></span><div><h2 class="xz-source__name">Email campaigns</h2><p class="xz-source__kind">Opens, clicks and unsubscribes</p></div><span class="xz-badge">Paused</span></div>
        <dl class="xz-source__facts"><div><dt>Last sync</dt><dd><time datetime="2026-11-28T10:15">28 Nov</time></dd></div><div><dt>Records</dt><dd>1,18,404</dd></div></dl>
        <div class="xz-source__foot"><label class="xz-toggle"><input type="checkbox" role="switch"><span>Sync on its own</span></label><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button">Settings</button></div>
      </article></li>
      <li class="xz-col-12 xz-col-md-6 xz-col-lg-4"><article class="xz-card xz-source xz-source--add">
        <span class="xz-source__mark" aria-hidden="true"><i data-xz-icon="plus"></i></span>
        <h2 class="xz-source__name">Connect another source</h2>
        <p class="xz-source__kind">A database, a warehouse system, a courier or a sheet. Or bring rows in once from a CSV file.</p>
        <button class="xz-btn xz-btn--sm" type="button">Browse sources</button>
      </article></li>
    </ul>
    <section class="xz-stack xz-gap-3" aria-labelledby="dc-history">
      <h2 id="dc-history" style="margin: 0; font-size: var(--xz-font-size-md)">Recent syncs</h2>
      <div class="xz-table-wrap"><table class="xz-table">
        <thead><tr><th scope="col">When</th><th scope="col">Source</th><th scope="col" class="xz-table__num">New or changed</th><th scope="col" class="xz-table__num">Took</th><th scope="col">Result</th></tr></thead>
        <tbody>
          <tr><td>Today, 9:42 am</td><td>Accounts ledger</td><td class="xz-table__num">316</td><td class="xz-table__num">48 s</td><td><span class="xz-badge xz-badge--success">Done</span></td></tr>
          <tr><td>Today, 9:30 am</td><td>Online store</td><td class="xz-table__num">2,140</td><td class="xz-table__num">Running</td><td><span class="xz-badge xz-badge--info">Syncing</span></td></tr>
          <tr><td>Today, 9:00 am</td><td>Payment gateway</td><td class="xz-table__num">0</td><td class="xz-table__num">2 s</td><td><span class="xz-badge xz-badge--danger">Key refused</span></td></tr>
          <tr><td>Yesterday, 6 pm</td><td>Estate harvest sheet</td><td class="xz-table__num">84</td><td class="xz-table__num">6 s</td><td><span class="xz-badge xz-badge--warning">3 rows skipped</span></td></tr>
        </tbody>
      </table></div>
    </section>
  </div>
</div>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html), [progress](https://xsenze-ui.vercel.app/docs/components/loading.html), [alerts](https://xsenze-ui.vercel.app/docs/components/alerts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/insights.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/widget-dashboard.html), the data file and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
