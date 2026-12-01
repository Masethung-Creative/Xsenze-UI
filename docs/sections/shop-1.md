# Shop 1

Sections › Shop. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/shop-1.html

Products as cards with a stock badge, the price in rupees and an Add button, disabled when out of stock.

```html
<section class="xz-band" aria-labelledby="shop-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">School shop</p>
      <h2 class="xz-band__title" id="shop-1-title">Uniforms and books, <em>delivered to class.</em></h2>
      <p class="xz-band__lead">Order by Thursday and it reaches your child's class on Monday. Pay with the term fees or by UPI.</p>
    </header>
    <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 14rem">
      <article class="xz-card">
        <div class="xz-card__media"><img src="../../docs/media/cover-design.svg" alt="" width="800" height="450" loading="lazy"><span class="xz-badge xz-badge--success xz-card__media-badge">In stock</span></div>
        <div class="xz-card__body xz-stack xz-gap-3">
          <h3 class="xz-card__title">School diary 2026</h3>
          <div class="xz-row xz-row--between"><strong class="xz-h5" style="margin: 0">₹180</strong><button class="xz-btn xz-btn--sm xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add</button></div>
        </div>
      </article>
      <article class="xz-card">
        <div class="xz-card__media"><img src="../../docs/media/cover-code.svg" alt="" width="800" height="450" loading="lazy"><span class="xz-badge xz-badge--warning xz-card__media-badge">Few left</span></div>
        <div class="xz-card__body xz-stack xz-gap-3">
          <h3 class="xz-card__title">Science lab coat</h3>
          <div class="xz-row xz-row--between"><strong class="xz-h5" style="margin: 0">₹420</strong><button class="xz-btn xz-btn--sm xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add</button></div>
        </div>
      </article>
      <article class="xz-card">
        <div class="xz-card__media"><img src="../../docs/media/cover-campus.svg" alt="" width="800" height="450" loading="lazy"><span class="xz-badge xz-badge--success xz-card__media-badge">In stock</span></div>
        <div class="xz-card__body xz-stack xz-gap-3">
          <h3 class="xz-card__title">Sports T-shirt, house colours</h3>
          <div class="xz-row xz-row--between"><strong class="xz-h5" style="margin: 0">₹350</strong><button class="xz-btn xz-btn--sm xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add</button></div>
        </div>
      </article>
      <article class="xz-card">
        <div class="xz-card__media"><img src="../../docs/media/cover-finance.svg" alt="" width="800" height="450" loading="lazy"><span class="xz-badge xz-badge--danger xz-card__media-badge">Out of stock</span></div>
        <div class="xz-card__body xz-stack xz-gap-3">
          <h3 class="xz-card__title">Geometry box</h3>
          <div class="xz-row xz-row--between"><strong class="xz-h5" style="margin: 0">₹120</strong><button class="xz-btn xz-btn--sm" type="button" disabled><i data-xz-icon="plus" data-size="sm"></i>Add</button></div>
        </div>
      </article>
    </div>
  </div>
</section>
```

**Built from** [media cards](https://xsenze-ui.vercel.app/docs/components/rich-cards.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/shop.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
