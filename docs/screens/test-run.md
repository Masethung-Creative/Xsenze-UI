# Test run

App screens › Engineering and IT. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/test-run.html

The checkout tests of a handloom store: passed and failed by suite, a failing test with what it expected against what it got, and which browsers and devices passed.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Test run 1,207</h1><p class="xz-page-header__text">Handloom store · checkout, branch <code class="xz-code">festive-offers</code> · 9 m 12 s</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="rotate-cw" data-size="sm"></i>Run failed again</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Passed</div><div class="xz-stat__value" style="color: var(--xz-success-text)">412</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Failed</div><div class="xz-stat__value" style="color: var(--xz-danger-text)">3</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Skipped</div><div class="xz-stat__value">6</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Flaky this week</div><div class="xz-stat__value">2</div></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-card xz-col-12 xz-col-lg-5" aria-labelledby="tr-suites"><div class="xz-card__body xz-stack xz-gap-4">
        <h2 id="tr-suites" style="margin: 0; font-size: var(--xz-font-size-md)">By suite</h2>
        <ul class="xz-stack xz-gap-3" style="margin: 0; padding: 0; list-style: none">
          <li class="xz-stack xz-gap-1"><div class="xz-row xz-row--between xz-small"><span>Cart</span><span>96 of 96</span></div><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 100%" role="img" aria-label="Cart: all 96 passed"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-stack xz-gap-1"><div class="xz-row xz-row--between xz-small"><span>Offers and coupons</span><span style="color: var(--xz-danger-text)">71 of 73</span></div><div class="xz-progress xz-progress--danger xz-progress--sm" style="--xz-progress: 97%" role="img" aria-label="Offers and coupons: 71 of 73 passed, 2 failed"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-stack xz-gap-1"><div class="xz-row xz-row--between xz-small"><span>Payment</span><span style="color: var(--xz-danger-text)">87 of 88</span></div><div class="xz-progress xz-progress--danger xz-progress--sm" style="--xz-progress: 99%" role="img" aria-label="Payment: 87 of 88 passed, 1 failed"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-stack xz-gap-1"><div class="xz-row xz-row--between xz-small"><span>Delivery and pin codes</span><span>110 of 110</span></div><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 100%" role="img" aria-label="Delivery and pin codes: all 110 passed"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-stack xz-gap-1"><div class="xz-row xz-row--between xz-small"><span>Account</span><span>48 of 48 · 6 skipped</span></div><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 100%" role="img" aria-label="Account: all 48 passed, 6 skipped"><div class="xz-progress__bar"></div></div></li>
        </ul>
      </div></section>
      <section class="xz-stack xz-gap-3 xz-col-12 xz-col-lg-7" aria-labelledby="tr-fail">
        <h2 id="tr-fail" style="margin: 0; font-size: var(--xz-font-size-md)">Offers › festive discount stacks with the bank offer</h2>
        <div class="xz-alert xz-alert--danger"><i data-xz-icon="circle-x"></i><div class="xz-alert__body"><p>The order summary did not match. Failed on Chrome, Firefox and Edge on the desktop; passed on phones, where the bank offer is not shown.</p></div></div>
        <div class="xz-diff" data-xz-diff data-file="Order summary" data-context="2">
<pre class="xz-diff__old" aria-label="Expected">Saree, Kanchipuram silk    ₹18,400
Festive discount 15%       −₹2,760
Bank offer 10%             −₹1,564
Delivery                   Free
GST 5%                     ₹704
Total                      ₹14,780</pre>
<pre class="xz-diff__new" aria-label="Received">Saree, Kanchipuram silk    ₹18,400
Festive discount 15%       −₹2,760
Bank offer 10%             −₹1,840
Delivery                   Free
GST 5%                     ₹690
Total                      ₹14,490</pre>
        </div>
        <p class="xz-small xz-text-muted" style="margin: 0">The bank offer was taken from the price before the festive discount. <code class="xz-code">offers/stack.test.js:142</code></p>
      </section>
    </div>
    <section class="xz-card" aria-labelledby="tr-grid"><div class="xz-card__body xz-stack xz-gap-3">
      <h2 id="tr-grid" style="margin: 0; font-size: var(--xz-font-size-md)">Browsers and devices</h2>
      <div class="xz-table-wrap">
        <table class="xz-table xz-table--compact">
          <caption class="xz-sr-only">Tests passed on each browser and device</caption>
          <thead><tr><th scope="col">Browser</th><th scope="col">Windows</th><th scope="col">Mac</th><th scope="col">Android</th><th scope="col">iPhone</th></tr></thead>
          <tbody>
            <tr><th scope="row">Chrome</th><td><span class="xz-badge xz-badge--danger">2 failed</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td></tr>
            <tr><th scope="row">Firefox</th><td><span class="xz-badge xz-badge--danger">1 failed</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td><td><span class="xz-text-muted xz-small">Not run</span></td></tr>
            <tr><th scope="row">Safari</th><td><span class="xz-text-muted xz-small">Not run</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td><td><span class="xz-text-muted xz-small">Not run</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td></tr>
            <tr><th scope="row">Edge</th><td><span class="xz-badge xz-badge--danger">1 failed</span></td><td><span class="xz-badge xz-badge--warning">1 flaky</span></td><td><span class="xz-text-muted xz-small">Not run</span></td><td><span class="xz-text-muted xz-small">Not run</span></td></tr>
            <tr><th scope="row">Samsung Internet</th><td><span class="xz-text-muted xz-small">Not run</span></td><td><span class="xz-text-muted xz-small">Not run</span></td><td><span class="xz-badge xz-badge--success">All passed</span></td><td><span class="xz-text-muted xz-small">Not run</span></td></tr>
          </tbody>
        </table>
      </div>
    </div></section>
  </div>
</div>
```

**Built from** [diff view](https://xsenze-ui.vercel.app/docs/components/diff-view.html), [progress bars](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--progress-bar), [table](https://xsenze-ui.vercel.app/docs/components/table.html), [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/engineering.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/diff-view.html).
