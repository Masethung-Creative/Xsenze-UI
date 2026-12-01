# Features 3

Sections › Features. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/features-3.html

A split feature: a checklist of what gets done for you beside a small window with a live total and a progress bar.

```html
<section class="xz-band xz-band--muted" aria-labelledby="features-3-title">
  <div class="xz-container">
    <div class="xz-grid" style="align-items: center">
      <div class="xz-col-12 xz-col-lg-6 xz-stack xz-gap-4">
        <p class="xz-overline">For the school office</p>
        <h2 class="xz-h2" id="features-3-title">Close the month in an afternoon</h2>
        <p class="xz-text-muted">Every payment arrives with the student's name on it, so the books match the bank without a day of ticking.</p>
        <ol class="xz-checklist" aria-label="What is done for you">
          <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="receipt"></i></span>receipts matched to bank credits</li>
          <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="file-text"></i></span>GST invoices filed by month</li>
          <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="download"></i></span>a spreadsheet for your accountant</li>
        </ol>
      </div>
      <div class="xz-col-12 xz-col-lg-6">
        <div class="xz-window xz-window--raised">
          <div class="xz-window__bar"><span>November dues</span></div>
          <div class="xz-window__body xz-stack xz-gap-3">
            <div class="xz-row xz-row--between"><span>Collected</span><strong class="xz-num">₹18,40,500</strong></div>
            <div class="xz-progress xz-progress--success" role="progressbar" aria-label="Collected" aria-valuenow="88" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 88%"></div></div>
            <div class="xz-row xz-row--between xz-text-muted"><span>Still due, 42 students</span><span class="xz-num">₹2,51,000</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Built from** [checklist](https://xsenze-ui.vercel.app/docs/blocks.html#checklist), [window](https://xsenze-ui.vercel.app/docs/blocks.html#window), [progress](https://xsenze-ui.vercel.app/docs/components/loading.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/more.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
