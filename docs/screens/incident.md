# Incident

App screens › Engineering and IT. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/incident.html

Card payments failing on a power company's app: how bad it is, where it stands, every update in order, what customers were told, the services touched, the failure rate and the payment service's log.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><p class="xz-row xz-gap-2" style="margin: 0 0 var(--xz-space-2)"><span class="xz-badge xz-badge--solid xz-badge--danger">SEV 2</span><span class="xz-badge xz-badge--warning">Identified</span><span class="xz-small xz-text-muted">INC-318 · open 1 h 24 m</span></p><h1 class="xz-page-header__title">Bill payments failing on the customer app</h1><p class="xz-page-header__text">Power distribution company · about 1 in 6 payments by card fail; UPI and net banking work</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">Join the call</button><button class="xz-btn xz-btn--primary" type="button">Post an update</button></div>
    </div>
    <div class="xz-pipeline" data-xz-pipeline aria-label="Where the incident stands">
      <ol class="xz-pipeline__stages">
        <li data-id="investigating" data-state="done"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Investigating</span><span class="xz-pipeline__time">10:14 am, 48 m</span></p></li>
        <li data-id="identified" data-state="running" data-seconds="1320"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Identified</span><span class="xz-pipeline__time">22 m 00 s</span></p></li>
        <li data-id="monitoring" data-state="waiting"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Monitoring</span><span class="xz-pipeline__time">After the fix</span></p></li>
        <li data-id="resolved" data-state="waiting"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Resolved</span><span class="xz-pipeline__time"></span></p></li>
      </ol>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-5 xz-col-12 xz-col-lg-8">
        <section class="xz-card" aria-labelledby="inc-upd"><div class="xz-card__body xz-stack xz-gap-4">
          <h2 id="inc-upd" style="margin: 0; font-size: var(--xz-font-size-md)">Updates</h2>
          <ol class="xz-timeline">
            <li class="xz-timeline__item xz-timeline__item--warning"><span class="xz-timeline__marker"><i data-xz-icon="search" data-size="sm"></i></span><div class="xz-timeline__body"><p class="xz-timeline__title">Identified <time class="xz-timeline__time">11:02 am</time></p><p class="xz-timeline__meta">The card gateway's new certificate is not trusted by our payment service. A fix is being tested; we expect it out by 11:45 am. Customers can pay by UPI meanwhile. · Aditi Joshi</p></div></li>
            <li class="xz-timeline__item xz-timeline__item--info"><span class="xz-timeline__marker"><i data-xz-icon="message-square" data-size="sm"></i></span><div class="xz-timeline__body"><p class="xz-timeline__title">Customers told <time class="xz-timeline__time">10:31 am</time></p><p class="xz-timeline__meta">Banner in the app and an SMS to those whose payment failed: "Card payments are failing for some customers. Please use UPI; no money has been taken." · Faisal Khan</p></div></li>
            <li class="xz-timeline__item xz-timeline__item--danger"><span class="xz-timeline__marker"><i data-xz-icon="triangle-alert" data-size="sm"></i></span><div class="xz-timeline__body"><p class="xz-timeline__title">Investigating <time class="xz-timeline__time">10:14 am</time></p><p class="xz-timeline__meta">Alert: failed card payments above 10% for 5 minutes. On call: Aditi Joshi.</p></div></li>
          </ol>
        </div></section>
        <section class="xz-stack xz-gap-3" aria-labelledby="inc-log">
          <h2 id="inc-log" style="margin: 0; font-size: var(--xz-font-size-md)">Payment service log</h2>
          <div class="xz-log" data-xz-log data-wrap aria-label="Payment service log" style="--xz-log-height: 15rem">
<pre>10:13:58 INFO  Card payment BP-771204 sent to the gateway, ₹2,340
10:13:59 ERROR TLS handshake failed: certificate signed by an unknown authority (gateway.cards)
10:13:59 WARN  Card payment BP-771204 failed, customer shown "Try another way"
10:14:02 INFO  UPI payment BP-771205 confirmed, ₹1,180
10:14:05 ERROR TLS handshake failed: certificate signed by an unknown authority (gateway.cards)
10:14:05 WARN  Card payment BP-771206 failed, customer shown "Try another way"
10:14:09 INFO  Net banking payment BP-771207 confirmed, ₹4,960
10:14:12 INFO  Card payment BP-771208 confirmed through the backup route, ₹860</pre>
          </div>
        </section>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <section class="xz-card" aria-labelledby="inc-svc"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="inc-svc" style="margin: 0; font-size: var(--xz-font-size-md)">Services</h2>
          <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
            <li class="xz-row xz-row--between"><span>Card payments</span><span class="xz-badge xz-badge--danger">Failing for some</span></li>
            <li class="xz-row xz-row--between"><span>Customer app</span><span class="xz-badge xz-badge--warning">Slower</span></li>
            <li class="xz-row xz-row--between"><span>UPI payments</span><span class="xz-badge xz-badge--success">Working</span></li>
            <li class="xz-row xz-row--between"><span>Net banking</span><span class="xz-badge xz-badge--success">Working</span></li>
            <li class="xz-row xz-row--between"><span>Meter readings</span><span class="xz-badge xz-badge--success">Working</span></li>
          </ul>
        </div></section>
        <section class="xz-card" aria-labelledby="inc-num"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="inc-num" style="margin: 0; font-size: var(--xz-font-size-md)">Failed card payments</h2>
          <p class="xz-row xz-gap-3" style="margin: 0"><span class="xz-h3" style="margin: 0">16.4%</span><span class="xz-small xz-text-muted">last 15 minutes, usually under 1%</span></p>
          <span class="xz-sparkline" data-xz-sparkline="0.6 0.8 0.5 0.7 9.8 18.2 17.5 16.9 16.4" data-xz-sparkline-area aria-label="Failed card payments, from under 1% to about 17% since 10:10 am"></span>
        </div></section>
        <section class="xz-card" aria-labelledby="inc-team"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="inc-team" style="margin: 0; font-size: var(--xz-font-size-md)">People</h2>
          <dl class="xz-stack xz-gap-2 xz-small" style="margin: 0">
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Leads</dt><dd style="margin: 0">Aditi Joshi</dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Tells customers</dt><dd style="margin: 0">Faisal Khan</dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Gateway contact</dt><dd style="margin: 0">Asked at 10:40 am</dd></div>
          </dl>
        </div></section>
      </aside>
    </div>
  </div>
</div>
```

**Built from** [pipeline](https://xsenze-ui.vercel.app/docs/components/pipeline.html), [timeline](https://xsenze-ui.vercel.app/docs/components/timeline.html), [log viewer](https://xsenze-ui.vercel.app/docs/components/log-viewer.html), [sparkline](https://xsenze-ui.vercel.app/docs/components/charts.html#charts--sparkline-and-progress-ring).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/engineering.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/log-viewer.html).
