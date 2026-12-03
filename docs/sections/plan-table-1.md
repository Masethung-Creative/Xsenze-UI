# Plan table 1

Sections › Product company. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/plan-table-1.html

Every feature of every plan in one table, grouped, with ticks that screen readers read as Included or Not included, and a button under each plan.

```html
<section class="xz-band" aria-labelledby="plan-table-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Compare plans</p>
      <h2 class="xz-band__title" id="plan-table-1-title">Everything in each plan, <em>side by side.</em></h2>
    </header>
    <div class="xz-table-wrap">
      <table class="xz-table">
        <caption class="xz-sr-only">What each plan includes</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Starter<br><span class="xz-small xz-text-muted">₹0</span></th><th scope="col">School<br><span class="xz-small xz-text-muted">₹18 per student</span></th><th scope="col">Campus<br><span class="xz-small xz-text-muted">₹29 per student</span></th></tr></thead>
        <tbody>
          <tr><th scope="colgroup" colspan="4" class="xz-overline">Fees</th></tr>
          <tr><th scope="row">UPI and card payments</th><td><i data-xz-icon="minus" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row">GST invoices</th><td><i data-xz-icon="minus" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row">Reminders by SMS</th><td>—</td><td>500 a month</td><td>Unlimited</td></tr>
          <tr><th scope="colgroup" colspan="4" class="xz-overline">Classes</th></tr>
          <tr><th scope="row">Students</th><td>40</td><td>Unlimited</td><td>Unlimited</td></tr>
          <tr><th scope="row">Attendance and parent app</th><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="row">Exams, results and transcripts</th><td><i data-xz-icon="minus" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="minus" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
          <tr><th scope="colgroup" colspan="4" class="xz-overline">Support and safety</th></tr>
          <tr><th scope="row">Support</th><td>Email</td><td>Phone and chat</td><td>A named manager</td></tr>
          <tr><th scope="row">Single sign-on</th><td><i data-xz-icon="minus" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="minus" data-size="sm" aria-hidden="true"></i><span class="xz-sr-only">Not included</span></td><td><i data-xz-icon="check" data-size="sm" class="xz-text-success" aria-hidden="true"></i><span class="xz-sr-only">Included</span></td></tr>
        </tbody>
        <tfoot><tr><td></td><td><a class="xz-btn xz-btn--sm" href="#">Start free</a></td><td><a class="xz-btn xz-btn--primary xz-btn--sm" href="#">Choose School</a></td><td><a class="xz-btn xz-btn--sm" href="#">Talk to sales</a></td></tr></tfoot>
      </table>
    </div>
  </div>
</section>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/product.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
