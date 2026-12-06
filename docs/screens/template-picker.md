# Template picker

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/template-picker.html

Processes to start from, by category, with a search; the chosen one shows its steps as a drawing, what it asks for and who can start it, and a button to use it.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Start from a template</h1><p class="xz-page-header__text">Processes other teams already run. Pick one, then change any step.</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="plus" data-size="sm"></i>Start blank</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-5">
        <div class="xz-field"><label class="xz-sr-only" for="tpl-search">Search templates</label><input class="xz-input" id="tpl-search" type="search" placeholder="Search templates, such as leave or refund"></div>
        <div class="xz-segmented" role="radiogroup" aria-label="Category">
          <label><input type="radio" name="tpl-cat" value="all" checked><span>All 24</span></label>
          <label><input type="radio" name="tpl-cat" value="approvals"><span>Approvals 8</span></label>
          <label><input type="radio" name="tpl-cat" value="sales"><span>Sales 5</span></label>
          <label><input type="radio" name="tpl-cat" value="ops"><span>Operations 7</span></label>
          <label><input type="radio" name="tpl-cat" value="people"><span>People 4</span></label>
        </div>
        <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none" aria-label="Templates">
          <li><a class="xz-card xz-card--interactive" href="#tpl-preview" aria-current="true" style="display: block; text-decoration: none; color: inherit; border-color: var(--xz-accent)"><div class="xz-card__body xz-row xz-gap-3" style="align-items: start"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="receipt" data-size="sm"></i></span><span class="xz-stack xz-gap-1" style="flex: 1"><strong>Purchase approval</strong><span class="xz-small xz-text-muted">Manager, then finance above a limit · 4 steps</span></span><span class="xz-badge">Approvals</span></div></a></li>
          <li><a class="xz-card xz-card--interactive" href="#tpl-preview" style="display: block; text-decoration: none; color: inherit"><div class="xz-card__body xz-row xz-gap-3" style="align-items: start"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="calendar" data-size="sm"></i></span><span class="xz-stack xz-gap-1" style="flex: 1"><strong>Leave request</strong><span class="xz-small xz-text-muted">Checks the balance and the team calendar · 4 steps</span></span><span class="xz-badge">People</span></div></a></li>
          <li><a class="xz-card xz-card--interactive" href="#tpl-preview" style="display: block; text-decoration: none; color: inherit"><div class="xz-card__body xz-row xz-gap-3" style="align-items: start"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="badge-check" data-size="sm"></i></span><span class="xz-stack xz-gap-1" style="flex: 1"><strong>New customer KYC</strong><span class="xz-small xz-text-muted">PAN, GSTIN and bank checks before credit · 6 steps</span></span><span class="xz-badge">Sales</span></div></a></li>
          <li><a class="xz-card xz-card--interactive" href="#tpl-preview" style="display: block; text-decoration: none; color: inherit"><div class="xz-card__body xz-row xz-gap-3" style="align-items: start"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="map-pin" data-size="sm"></i></span><span class="xz-stack xz-gap-1" style="flex: 1"><strong>Field service visit</strong><span class="xz-small xz-text-muted">Booking to signed job sheet · 7 steps</span></span><span class="xz-badge">Operations</span></div></a></li>
          <li><a class="xz-card xz-card--interactive" href="#tpl-preview" style="display: block; text-decoration: none; color: inherit"><div class="xz-card__body xz-row xz-gap-3" style="align-items: start"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="rotate-ccw" data-size="sm"></i></span><span class="xz-stack xz-gap-1" style="flex: 1"><strong>Returns and refunds</strong><span class="xz-small xz-text-muted">Pickup, check, refund to the same UPI ID · 5 steps</span></span><span class="xz-badge">Operations</span></div></a></li>
        </ul>
      </div>
      <section class="xz-card xz-col-12 xz-col-lg-7" id="tpl-preview" aria-labelledby="tpl-title">
        <header class="xz-card__header"><div class="xz-stack xz-gap-1"><h2 class="xz-card__title" id="tpl-title">Purchase approval</h2><span class="xz-small xz-text-muted">Used by 340 teams · takes 2 days on average</span></div><button class="xz-btn xz-btn--primary xz-btn--sm" type="button">Use this template</button></header>
        <div class="xz-card__body xz-stack xz-gap-4">
          <figure class="xz-process" data-xz-process aria-label="Purchase approval steps">
            <ol class="xz-process__steps">
              <li id="tpl-req" data-x="0" data-y="5" data-kind="start"><span class="xz-process__title">Request raised</span><span class="xz-process__meta">Anyone</span><ul class="xz-process__next"><li><a href="#tpl-mgr">Manager approves</a></li></ul></li>
              <li id="tpl-mgr" data-x="12" data-y="5" data-kind="decision"><span class="xz-process__title">Manager approves</span><span class="xz-process__meta">Within 1 day</span><ul class="xz-process__next"><li><a href="#tpl-order">Under ₹50,000</a></li><li><a href="#tpl-fin">₹50,000 or more</a></li><li><a href="#tpl-req">Sent back</a></li></ul></li>
              <li id="tpl-fin" data-x="19" data-y="14" data-kind="decision"><span class="xz-process__title">Finance approves</span><span class="xz-process__meta">Checks the budget</span><ul class="xz-process__next"><li><a href="#tpl-order">Order placed</a></li></ul></li>
              <li id="tpl-order" data-x="26" data-y="5" data-kind="end"><span class="xz-process__title">Order placed</span><span class="xz-process__meta">PO sent to vendor</span></li>
            </ol>
          </figure>
          <dl class="xz-grid" style="margin: 0; gap: var(--xz-space-3)">
            <div class="xz-col-12 xz-col-md-4"><dt class="xz-small xz-text-muted">Fields it asks for</dt><dd style="margin: 0">Item, vendor, amount, budget head</dd></div>
            <div class="xz-col-12 xz-col-md-4"><dt class="xz-small xz-text-muted">Automations</dt><dd style="margin: 0">Reminder after 1 day, alert above ₹5 lakh</dd></div>
            <div class="xz-col-12 xz-col-md-4"><dt class="xz-small xz-text-muted">Who can start it</dt><dd style="margin: 0">Everyone in the company</dd></div>
          </dl>
        </div>
      </section>
    </div>
  </div>
</div>
```

**Built from** [process editor](https://xsenze-ui.vercel.app/docs/components/process-editor.html), [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/process.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/process-editor.html).
