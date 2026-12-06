# Inventory

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/inventory.html

A medicine distributor's warehouse: stock against the reorder level, items running low or near their expiry, a reorder button on each, and the day's stock moves.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Stock</h1><p class="xz-page-header__text">Medicine distributor, Lucknow · main warehouse · counted at 7:00 am</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="upload" data-size="sm"></i>Receive goods</button><button class="xz-btn xz-btn--primary" type="button">Order the low ones</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Items</div><div class="xz-stat__value">1,842</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Low</div><div class="xz-stat__value" style="color: var(--xz-warning-text)">37</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Out of stock</div><div class="xz-stat__value" style="color: var(--xz-danger-text)">4</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Stock value</div><div class="xz-stat__value">₹3.62 Cr</div></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-3 xz-col-12 xz-col-lg-8">
        <div class="xz-table-toolbar">
          <div class="xz-table-filters">
            <div role="group" aria-label="Stock level" class="xz-row xz-gap-1" data-xz-filter="#inv-table" data-xz-column="level">
              <button type="button" class="xz-chip" aria-pressed="false" value="Low">Low</button>
              <button type="button" class="xz-chip" aria-pressed="false" value="Out">Out</button>
              <button type="button" class="xz-chip" aria-pressed="false" value="Fine">Fine</button>
            </div>
          </div>
          <label class="xz-sr-only" for="inv-search">Search items</label><input class="xz-input xz-input--sm" id="inv-search" type="search" placeholder="Search by name or batch" style="width: 14rem">
        </div>
        <div class="xz-table-wrap">
          <table class="xz-table" id="inv-table" data-xz-table data-xz-search="#inv-search">
            <caption class="xz-sr-only">Stock by item, lowest first</caption>
            <thead><tr><th data-xz-sort data-xz-fixed>Item</th><th data-xz-sort="number">In stock</th><th>Against reorder level</th><th data-xz-key="level">Level</th><th class="xz-table__actions"><span class="xz-sr-only">Action</span></th></tr></thead>
            <tbody>
              <tr><td class="xz-table__primary">Paracetamol 650 mg, strip of 15<div class="xz-small xz-text-muted">Batch PC-2611 · expires Aug 2028</div></td><td data-value="0">0 strips</td><td><div class="xz-progress xz-progress--danger xz-progress--sm" style="--xz-progress: 0%; min-width: 6rem" role="img" aria-label="None left, reorder at 2,000"><div class="xz-progress__bar"></div></div></td><td><span class="xz-badge xz-badge--danger">Out</span></td><td class="xz-table__actions"><button class="xz-btn xz-btn--sm" type="button">Reorder</button></td></tr>
              <tr><td class="xz-table__primary">ORS sachets, orange<div class="xz-small xz-text-muted">Batch OR-0926 · expires Mar 2028</div></td><td data-value="340">340 boxes</td><td><div class="xz-progress xz-progress--warning xz-progress--sm" style="--xz-progress: 34%; min-width: 6rem" role="img" aria-label="340 of the 1,000 reorder level"><div class="xz-progress__bar"></div></div></td><td><span class="xz-badge xz-badge--warning">Low</span></td><td class="xz-table__actions"><button class="xz-btn xz-btn--sm" type="button">Reorder</button></td></tr>
              <tr><td class="xz-table__primary">Insulin glargine pen<div class="xz-small xz-text-muted">Cold store 2 · expires Jun 2027</div></td><td data-value="96">96 pens</td><td><div class="xz-progress xz-progress--warning xz-progress--sm" style="--xz-progress: 64%; min-width: 6rem" role="img" aria-label="96 of the 150 reorder level"><div class="xz-progress__bar"></div></div></td><td><span class="xz-badge xz-badge--warning">Low</span></td><td class="xz-table__actions"><button class="xz-btn xz-btn--sm" type="button">Reorder</button></td></tr>
              <tr><td class="xz-table__primary">Amoxicillin 500 mg, strip of 10<div class="xz-small xz-text-muted">Batch AM-3310 · expires Jan 2028</div></td><td data-value="4120">4,120 strips</td><td><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 100%; min-width: 6rem" role="img" aria-label="Well over the 1,500 reorder level"><div class="xz-progress__bar"></div></div></td><td><span class="xz-badge xz-badge--success">Fine</span></td><td class="xz-table__actions"></td></tr>
              <tr><td class="xz-table__primary">Surgical gloves, size 7<div class="xz-small xz-text-muted">Box of 100</div></td><td data-value="1280">1,280 boxes</td><td><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 100%; min-width: 6rem" role="img" aria-label="Well over the 600 reorder level"><div class="xz-progress__bar"></div></div></td><td><span class="xz-badge xz-badge--success">Fine</span></td><td class="xz-table__actions"></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <section class="xz-card xz-col-12 xz-col-lg-4" aria-labelledby="inv-moves"><div class="xz-card__body xz-stack xz-gap-3">
        <h2 id="inv-moves" style="margin: 0; font-size: var(--xz-font-size-md)">Stock moves today</h2>
        <ol class="xz-timeline xz-timeline--compact">
          <li class="xz-timeline__item xz-timeline__item--danger"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">Out: 600 strips paracetamol <time class="xz-timeline__time">10:20 am</time></p><p class="xz-timeline__meta">To Kanpur Road chemists · the last of it</p></div></li>
          <li class="xz-timeline__item xz-timeline__item--success"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">In: 2,000 strips amoxicillin <time class="xz-timeline__time">9:05 am</time></p><p class="xz-timeline__meta">PO-4471 from Baddi · checked by Shalini</p></div></li>
          <li class="xz-timeline__item xz-timeline__item--warning"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">Moved: 40 insulin pens <time class="xz-timeline__time">8:40 am</time></p><p class="xz-timeline__meta">To the Aliganj branch cold store</p></div></li>
          <li class="xz-timeline__item"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">Written off: 12 boxes ORS <time class="xz-timeline__time">7:30 am</time></p><p class="xz-timeline__meta">Damaged in the rain · photo attached</p></div></li>
        </ol>
      </div></section>
    </div>
  </div>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [progress bars](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--progress-bar), [timeline](https://xsenze-ui.vercel.app/docs/components/timeline.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the main file only.
