# Campaign results

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/campaign-results.html

How a festival campaign did: four numbers, the funnel from a visit to an order, spend and revenue by channel, and the posts and messages that worked best.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)" id="mk-results">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Diwali gift boxes: results</h1><p class="xz-page-header__text">Ayurvedic skincare brand · 10 October to 3 November</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Report as PDF</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Revenue</div><div class="xz-stat__value">₹1.04 Cr</div><div class="xz-stat__meta" style="color: var(--xz-success-text)">4.8× the spend</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Orders</div><div class="xz-stat__value">11,840</div><div class="xz-stat__meta">₹878 average</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">New customers</div><div class="xz-stat__value">6,920</div><div class="xz-stat__meta">58% of orders · 28.4 lakh saw an ad</div></div>
      <div class="xz-stat xz-col-6 xz-col-md-3"><div class="xz-stat__label">Cost an order</div><div class="xz-stat__value">₹182</div><div class="xz-stat__meta">aim was ₹220</div></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-card xz-col-12 xz-col-lg-5" aria-labelledby="cr-funnel"><header class="xz-card__header"><h2 class="xz-card__title" id="cr-funnel">From visit to order</h2></header><div class="xz-card__body">
        <figure class="xz-chart" data-xz-chart="funnel" style="--xz-chart-height: 15rem">
          <figcaption class="xz-sr-only">People at each step, from visiting the shop to buying</figcaption>
          <table><thead><tr><th>Step</th><th>People</th></tr></thead><tbody>
            <tr><th scope="row">Visited the shop</th><td>186000</td></tr>
            <tr><th scope="row">Looked at a gift box</th><td>84200</td></tr>
            <tr><th scope="row">Added to basket</th><td>31400</td></tr>
            <tr><th scope="row">Started to pay</th><td>16900</td></tr>
            <tr><th scope="row">Bought</th><td>11840</td></tr>
          </tbody></table>
        </figure>
      </div></section>
      <section class="xz-card xz-col-12 xz-col-lg-7" aria-labelledby="cr-channel"><header class="xz-card__header"><h2 class="xz-card__title" id="cr-channel">Spend and revenue by channel</h2></header><div class="xz-card__body">
        <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr-compact" style="--xz-chart-height: 15rem">
          <figcaption class="xz-sr-only">Spend and revenue by channel</figcaption>
          <table><thead><tr><th>Channel</th><th>Spend</th><th>Revenue</th></tr></thead><tbody>
            <tr><th scope="row">Instagram</th><td>820000</td><td>3610000</td></tr>
            <tr><th scope="row">Marketplaces</th><td>690000</td><td>3940000</td></tr>
            <tr><th scope="row">Search ads</th><td>380000</td><td>1520000</td></tr>
            <tr><th scope="row">WhatsApp</th><td>90000</td><td>870000</td></tr>
            <tr><th scope="row">Creators</th><td>180000</td><td>460000</td></tr>
          </tbody></table>
        </figure>
      </div></section>
    </div>
    <section class="xz-card" aria-labelledby="cr-best"><header class="xz-card__header"><h2 class="xz-card__title" id="cr-best">What worked best</h2></header><div class="xz-card__body">
      <ol class="xz-stack xz-gap-3" style="margin: 0; padding-inline-start: var(--xz-space-5)">
        <li><strong>Reel: "Ubtan in 60 seconds"</strong> <span class="xz-text-muted xz-small">· Instagram · 1.2 million views, ₹9.4 lakh in orders</span></li>
        <li><strong>WhatsApp: "Your gift box is ready to send"</strong> <span class="xz-text-muted xz-small">· 41% opened the link, 9.6% bought</span></li>
        <li><strong>Gift box with a handwritten card</strong> <span class="xz-text-muted xz-small">· the best seller, 4,180 boxes</span></li>
      </ol>
    </div></section>
  </div>
</div>
```

**Built from** [funnel chart](https://xsenze-ui.vercel.app/docs/components/charts.html#charts--funnel), [bar chart](https://xsenze-ui.vercel.app/docs/components/charts.html#charts--bar), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--stat-or-kpi).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
