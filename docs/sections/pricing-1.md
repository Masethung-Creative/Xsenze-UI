# Pricing 1

Sections › Pricing. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/pricing-1.html

Three plans as cards with a monthly and yearly switch, the middle one marked as most chosen, with GST stated under them.

```html
<section class="xz-band" aria-labelledby="pricing-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Pricing</p>
      <h2 class="xz-band__title" id="pricing-1-title">One price per student, <em>no surprises.</em></h2>
      <p class="xz-band__lead">Every plan includes fee collection by UPI, GST invoices and support in English, Hindi and Tamil. Switch to yearly and save two months.</p>
    </header>
    <div class="xz-pricing" data-xz-pricing>
      <div class="xz-segmented" role="radiogroup" aria-label="Billing period" style="justify-self: center">
        <label><input type="radio" name="pr1-period" value="monthly" checked><span>Monthly</span></label>
        <label><input type="radio" name="pr1-period" value="yearly"><span>Yearly <span class="xz-badge xz-badge--highlight">2 months free</span></span></label>
      </div>
      <div class="xz-pricing__plans">
        <article class="xz-card xz-price-card">
          <h3 class="xz-price-card__name">Starter</h3>
          <div class="xz-price-card__price"><span class="xz-price-card__amount">₹0</span><span class="xz-price-card__period">free for ever</span></div>
          <p class="xz-price-card__desc">For one teacher trying it with a single batch.</p>
          <ul class="xz-price-card__features">
            <li><i data-xz-icon="check" data-size="sm"></i>Up to 40 students</li>
            <li><i data-xz-icon="check" data-size="sm"></i>Attendance and notes</li>
            <li class="is-off"><i data-xz-icon="x" data-size="sm"></i>Fee collection</li>
          </ul>
          <a class="xz-btn xz-btn--block" href="#">Start free</a>
        </article>
        <article class="xz-card xz-price-card xz-price-card--featured">
          <span class="xz-badge xz-badge--highlight">Most chosen</span>
          <h3 class="xz-price-card__name">School</h3>
          <div class="xz-price-card__price"><span class="xz-price-card__amount" data-monthly="₹18" data-yearly="₹15">₹18</span><span class="xz-price-card__period" data-monthly="per month" data-yearly="per month, billed yearly">per month</span></div>
          <p class="xz-price-card__desc">Per student. For schools and coaching centres.</p>
          <ul class="xz-price-card__features">
            <li><i data-xz-icon="check" data-size="sm"></i>Unlimited batches</li>
            <li><i data-xz-icon="check" data-size="sm"></i>UPI fees and GST invoices</li>
            <li><i data-xz-icon="check" data-size="sm"></i>Parent app and SMS</li>
          </ul>
          <a class="xz-btn xz-btn--primary xz-btn--block" href="#">Choose School</a>
        </article>
        <article class="xz-card xz-price-card">
          <h3 class="xz-price-card__name">Campus</h3>
          <div class="xz-price-card__price"><span class="xz-price-card__amount" data-monthly="₹29" data-yearly="₹24">₹29</span><span class="xz-price-card__period" data-monthly="per month" data-yearly="per month, billed yearly">per month</span></div>
          <p class="xz-price-card__desc">Per student. For colleges with many departments.</p>
          <ul class="xz-price-card__features">
            <li><i data-xz-icon="check" data-size="sm"></i>Everything in School</li>
            <li><i data-xz-icon="check" data-size="sm"></i>Roles for each department</li>
            <li><i data-xz-icon="check" data-size="sm"></i>Exams, results and transcripts</li>
          </ul>
          <a class="xz-btn xz-btn--block" href="#">Talk to us</a>
        </article>
      </div>
      <p class="xz-small xz-text-muted xz-text-center">Prices are per student and include GST. Billed in rupees.</p>
    </div>
  </div>
</section>
```

**Built from** [price cards](https://xsenze-ui.vercel.app/docs/components/rich-cards.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/pricing.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
