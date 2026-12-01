# Pricing 2

Sections › Pricing. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/pricing-2.html

Every plan side by side in a table, with ticks and dashes that screen readers hear as words, and a button under each plan.

```html
<section class="xz-band xz-band--muted" aria-labelledby="pricing-2-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Compare plans</p>
      <h2 class="xz-band__title" id="pricing-2-title">Everything in each plan, <em>side by side.</em></h2>
      <p class="xz-band__lead">Start on Starter and move up when you need fees and exams. Your records come with you.</p>
    </header>
    <div class="xz-table-wrap xz-table-wrap--scroll">
      <table class="xz-table xz-table--sticky-first">
        <caption class="xz-sr-only">What each plan includes</caption>
        <thead>
          <tr><th scope="col">Feature</th><th scope="col">Starter <span class="xz-text-muted">₹0</span></th><th scope="col">School <span class="xz-badge xz-badge--highlight">Most chosen</span></th><th scope="col">Campus</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row" class="xz-table__primary">Students</th><td>40</td><td>Unlimited</td><td>Unlimited</td></tr>
          <tr><th scope="row" class="xz-table__primary">Batches and classes</th><td>1</td><td>Unlimited</td><td>Unlimited</td></tr>
          <tr><th scope="row" class="xz-table__primary">Fee collection by UPI</th><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row" class="xz-table__primary">GST invoices</th><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row" class="xz-table__primary">Parent app</th><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row" class="xz-table__primary">Exams and transcripts</th><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row" class="xz-table__primary">Department roles</th><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><span class="xz-text-subtle" aria-hidden="true">–</span><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row" class="xz-table__primary">Support</th><td>Email</td><td>Email and chat</td><td>Named manager</td></tr>
        </tbody>
        <tfoot>
          <tr><td></td><td><a class="xz-btn xz-btn--sm" href="#">Start free</a></td><td><a class="xz-btn xz-btn--primary xz-btn--sm" href="#">Choose School</a></td><td><a class="xz-btn xz-btn--sm" href="#">Talk to us</a></td></tr>
        </tfoot>
      </table>
    </div>
  </div>
</section>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/pricing.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
