# Release notes

App screens › Engineering and IT. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/release-notes.html

A grocery app's new version: what people can do now, what got better and what was fixed, a note for stores, how far the release has gone out, and the version each environment runs.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <article class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 52rem">
    <header class="xz-stack xz-gap-2">
      <p class="xz-row xz-gap-2" style="margin: 0"><span class="xz-badge xz-badge--accent">Version 4.13.0</span><span class="xz-small xz-text-muted">Grocery app · out to everyone on 9 December 2026</span></p>
      <h1 class="xz-h2" style="margin: 0">Slots you can hold, and a faster checkout</h1>
      <p class="xz-lead" style="margin: 0">Customers can hold a delivery slot for ten minutes while they shop, pay in one step with a saved UPI app, and see which items the store may swap.</p>
    </header>
    <section class="xz-stack xz-gap-3" aria-labelledby="rn-where">
      <h2 class="xz-h5" id="rn-where" style="margin: 0">Where it is</h2>
      <div class="xz-pipeline" data-xz-pipeline aria-label="Release 4.13.0">
        <ol class="xz-pipeline__stages">
          <li data-id="build" data-state="done"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Built and tested</span><span class="xz-pipeline__time">6 Dec</span></p></li>
          <li data-id="staging" data-state="done"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Staging</span><span class="xz-pipeline__time">7 Dec</span></p></li>
          <li data-id="five" data-state="running" data-seconds="5400"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">5% of customers</span><span class="xz-pipeline__time">1 h 30 m</span></p></li>
          <li data-id="all" data-state="waiting"><p class="xz-pipeline__stage"><span class="xz-pipeline__name">Everyone</span><span class="xz-pipeline__time">Planned 9 Dec</span></p></li>
        </ol>
      </div>
    </section>
    <section class="xz-stack xz-gap-3" aria-labelledby="rn-new">
      <h2 class="xz-h5" id="rn-new" style="margin: 0"><span class="xz-badge xz-badge--success">New</span> What people can do now</h2>
      <ul class="xz-stack xz-gap-2" style="margin: 0; padding-inline-start: var(--xz-space-5)">
        <li><strong>Hold a delivery slot.</strong> Choosing a slot keeps it for ten minutes; a timer in the basket says how long is left.</li>
        <li><strong>Pay with a saved UPI app</strong> in one tap, after the first payment.</li>
        <li><strong>Swaps you agree to.</strong> Each item can say "Swap for a similar one" or "Leave it out"; the picker sees the choice.</li>
      </ul>
    </section>
    <section class="xz-stack xz-gap-3" aria-labelledby="rn-better">
      <h2 class="xz-h5" id="rn-better" style="margin: 0"><span class="xz-badge xz-badge--info">Better</span> Improved</h2>
      <ul class="xz-stack xz-gap-2" style="margin: 0; padding-inline-start: var(--xz-space-5)">
        <li>Checkout opens in under a second on most phones, down from about 2.4 seconds.</li>
        <li>Search understands Hindi and Tamil names for vegetables, such as "bhindi" and "vendakkai".</li>
      </ul>
    </section>
    <section class="xz-stack xz-gap-3" aria-labelledby="rn-fixed">
      <h2 class="xz-h5" id="rn-fixed" style="margin: 0"><span class="xz-badge xz-badge--warning">Fixed</span> Fixed</h2>
      <ul class="xz-stack xz-gap-2" style="margin: 0; padding-inline-start: var(--xz-space-5)">
        <li>Coupons no longer drop off the basket after you change the address.</li>
        <li>The order screen shows the right total when one item is out of stock.</li>
      </ul>
    </section>
    <div class="xz-alert xz-alert--info"><i data-xz-icon="info"></i><div class="xz-alert__body"><p><strong>For stores:</strong> update the picker app to 2.8 before 9 December to see customers' swap choices. Older versions show every item as "Swap".</p></div></div>
    <section class="xz-stack xz-gap-3" aria-labelledby="rn-envs">
      <h2 class="xz-h5" id="rn-envs" style="margin: 0">Versions running now</h2>
      <ul class="xz-envs" aria-labelledby="rn-envs">
        <li><p class="xz-envs__head"><span class="xz-envs__name">Staging</span><span class="xz-badge xz-badge--success">Healthy</span></p><span class="xz-envs__version">4.13.0</span><p class="xz-envs__meta"><code>7d20be4</code> · 7 Dec by Arjun Rao</p></li>
        <li><p class="xz-envs__head"><span class="xz-envs__name">5% of customers</span><span class="xz-badge xz-badge--info">Watching</span></p><span class="xz-envs__version">4.13.0</span><p class="xz-envs__meta">Errors 0.2%, same as 4.12</p></li>
        <li><p class="xz-envs__head"><span class="xz-envs__name">Everyone else</span><span class="xz-badge xz-badge--success">Healthy</span></p><span class="xz-envs__version">4.12.0</span><p class="xz-envs__meta"><code>c3e8f19</code> · 2 Dec by Fatima Sheikh</p></li>
      </ul>
    </section>
  </article>
</div>
```

**Built from** [pipeline and environments](https://xsenze-ui.vercel.app/docs/components/pipeline.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html), [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/engineering.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/pipeline.html).
