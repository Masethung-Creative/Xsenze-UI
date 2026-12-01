# Bento 2

Sections › Bento grids. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/bento-2.html

A term in numbers as a mixed grid: stats, a progress bar, a quote and a checklist.

```html
<section class="xz-band xz-band--muted" aria-labelledby="bento-2-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">At a glance</p>
      <h2 class="xz-band__title" id="bento-2-title">A term in <em>numbers.</em></h2>
    </header>
    <div class="xz-grid">
      <div class="xz-stat xz-col-12 xz-col-md-6 xz-col-lg-3"><div class="xz-stat__label">Attendance</div><div class="xz-stat__value">94%</div><div class="xz-stat__meta">across 48 classes</div></div>
      <div class="xz-card xz-col-12 xz-col-md-6 xz-col-lg-5"><div class="xz-card__body xz-stack xz-gap-3"><span class="xz-overline">Fees paid on time</span><div class="xz-progress xz-progress--success" role="progressbar" aria-label="Fees paid on time" aria-valuenow="91" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 91%"></div></div><span class="xz-small xz-text-muted">91% by the due date, up from 64%</span></div></div>
      <div class="xz-stat xz-stat--accent xz-col-12 xz-col-lg-4"><div class="xz-stat__label">Hours saved</div><div class="xz-stat__value">6 a week</div><div class="xz-stat__meta">in the school office</div></div>
      <div class="xz-card xz-col-12 xz-col-lg-7"><div class="xz-card__body xz-stack xz-gap-3"><span class="xz-overline">What parents say</span><blockquote style="margin: 0" class="xz-h5">"I see the homework and the dues on one screen. No more calls to the office."</blockquote><span class="xz-small xz-text-muted">Parent of a Class 6 student, Pune</span></div></div>
      <div class="xz-card xz-col-12 xz-col-lg-5"><div class="xz-card__body xz-stack xz-gap-3"><span class="xz-overline">This week</span><ol class="xz-checklist" aria-label="This week"><li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="mail"></i></span>reminders sent</li><li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="receipt"></i></span>receipts matched</li><li class="xz-checklist__item"><span class="xz-checklist__icon"><i data-xz-icon="award"></i></span>results to publish</li></ol></div></div>
    </div>
  </div>
</section>
```

**Built from** [stats](https://xsenze-ui.vercel.app/docs/components/readouts.html), [progress](https://xsenze-ui.vercel.app/docs/components/loading.html), [checklist](https://xsenze-ui.vercel.app/docs/blocks.html#checklist).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/bento.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
