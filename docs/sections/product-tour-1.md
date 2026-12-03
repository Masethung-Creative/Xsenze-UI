# Product tour 1

Sections › Product company. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/product-tour-1.html

Tabs that switch between the main screens of the product, each with a few words and a picture of the screen built from the kit, so it stays sharp and themed.

```html
<section class="xz-band" aria-labelledby="product-tour-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Product tour</p>
      <h2 class="xz-band__title" id="product-tour-1-title">See the screens your office <em>will use every day.</em></h2>
    </header>
    <div class="xz-tabs" data-xz-tabs>
      <div class="xz-tabs__list" aria-label="Parts of the product">
        <button class="xz-tabs__tab" type="button" aria-selected="true"><i data-xz-icon="wallet" data-size="sm"></i>Fees</button>
        <button class="xz-tabs__tab" type="button"><i data-xz-icon="square-check" data-size="sm"></i>Attendance</button>
        <button class="xz-tabs__tab" type="button"><i data-xz-icon="chart-column" data-size="sm"></i>Reports</button>
      </div>
      <div class="xz-tabs__panel">
        <div class="xz-grid" style="align-items: center; padding-top: var(--xz-space-6)">
          <div class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-3">
            <h3 class="xz-h4" style="margin: 0">Fees collect themselves</h3>
            <p class="xz-text-muted" style="margin: 0">Parents pay by UPI from a link, receipts and GST invoices go out at once, and reminders follow up before the due date.</p>
            <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
              <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>Paid, due and late at a glance</li>
              <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>Instalments and sibling discounts</li>
            </ul>
          </div>
          <div class="xz-col-12 xz-col-lg-7">
            <div class="xz-card xz-card--raised" role="img" aria-label="The fees screen: ₹18.4 lakh collected this month, 92% paid, and the latest payments">
              <div class="xz-card__body xz-stack xz-gap-4" aria-hidden="true">
                <div class="xz-row xz-row--between"><strong>Fees, December</strong><span class="xz-badge xz-badge--success">92% paid</span></div>
                <div class="xz-grid"><div class="xz-stat xz-col-6"><div class="xz-stat__label">Collected</div><div class="xz-stat__value">₹18.4 L</div></div><div class="xz-stat xz-col-6"><div class="xz-stat__label">Due</div><div class="xz-stat__value">₹1.6 L</div></div></div>
                <ul class="xz-list xz-list--sm">
                  <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm xz-avatar--round">AK</span><div class="xz-list__body"><div class="xz-list__title">Aarav Kulkarni</div><div class="xz-list__text">Class 6 · UPI</div></div><span class="xz-list__meta">₹9,000</span></li>
                  <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm xz-avatar--round">DS</span><div class="xz-list__body"><div class="xz-list__title">Diya Sharma</div><div class="xz-list__text">Class 9 · Card</div></div><span class="xz-list__meta">₹12,500</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="xz-tabs__panel">
        <div class="xz-grid" style="align-items: center; padding-top: var(--xz-space-6)">
          <div class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-3">
            <h3 class="xz-h4" style="margin: 0">Attendance in a minute</h3>
            <p class="xz-text-muted" style="margin: 0">Teachers mark a class on their phone; parents of absent students hear by SMS before the first period ends.</p>
          </div>
          <div class="xz-col-12 xz-col-lg-7">
            <div class="xz-card xz-card--raised" role="img" aria-label="The attendance screen: 29 of 32 present in Class 8 B, with two students to follow up">
              <div class="xz-card__body xz-stack xz-gap-3" aria-hidden="true">
                <div class="xz-row xz-row--between"><strong>Class 8 B, today</strong><span class="xz-badge">29 of 32</span></div>
                <div class="xz-progress" style="--xz-progress: 91%"><div class="xz-progress__bar"></div></div>
                <ul class="xz-list xz-list--sm">
                  <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-x" class="xz-text-danger"></i></span><div class="xz-list__body"><div class="xz-list__title">Ishaan Verma</div><div class="xz-list__text">Absent three days · parent told</div></div></li>
                  <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="clock" class="xz-text-warning"></i></span><div class="xz-list__body"><div class="xz-list__title">Myra Pillai</div><div class="xz-list__text">Late, 8:20 am</div></div></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="xz-tabs__panel">
        <div class="xz-grid" style="align-items: center; padding-top: var(--xz-space-6)">
          <div class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-3">
            <h3 class="xz-h4" style="margin: 0">Reports without a spreadsheet</h3>
            <p class="xz-text-muted" style="margin: 0">Collections, attendance and results for each class, ready for the management meeting, in rupees and lakh.</p>
          </div>
          <div class="xz-col-12 xz-col-lg-7">
            <div class="xz-card xz-card--raised" role="img" aria-label="The reports screen: collections rising from ₹12 lakh in June to ₹17 lakh in November">
              <div class="xz-card__body xz-stack xz-gap-3" aria-hidden="true">
                <div class="xz-row xz-row--between"><strong>Collections, Jun to Nov</strong><span class="xz-badge xz-badge--success">▲ 41%</span></div>
                <span class="xz-sparkline" data-xz-sparkline="12.4 13.9 11.9 15.2 16.1 17.5" data-xz-sparkline-area style="width: 100%; height: 5rem"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Built from** [tabs](https://xsenze-ui.vercel.app/docs/components/tabs.html), [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/product.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
