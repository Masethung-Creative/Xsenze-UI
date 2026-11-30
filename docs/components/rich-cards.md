# Media, profile and pricing cards

Components › Cards and numbers. Page with live previews: https://xsenze-ui.vercel.app/docs/components/rich-cards.html

Variants of the card for things people browse and compare. They use the same parts as the basic card.

## Media card

Put a picture or video in `xz-card__media`. It keeps a 16:9 shape so the page does not jump while the picture loads. Add `xz-card--horizontal` to place the picture on the left on wider screens.

```html
<div class="xz-grid xz-grid--auto" style="--xz-grid-min: 240px">
  <article class="xz-card">
    <div class="xz-card__media">
      <img src="media/cover-analytics.svg" alt="" width="800" height="450" loading="lazy">
      <span class="xz-badge xz-badge--highlight xz-card__media-badge">New batch</span>
      <span class="xz-card__media-meta">24 lessons</span>
    </div>
    <div class="xz-card__body">
      <p class="xz-card__eyebrow">Data</p>
      <h4 class="xz-card__title">Data Analytics with Excel and Power BI</h4>
      <div class="xz-card__meta"><span><i data-xz-icon="calendar" data-size="sm"></i> Starts 1 Dec 2026</span><span><i data-xz-icon="indian-rupee" data-size="sm"></i> 24,999</span></div>
    </div>
  </article>
  <article class="xz-card">
    <div class="xz-card__media">
      <img src="media/cover-design.svg" alt="" width="800" height="450" loading="lazy">
      <span class="xz-card__media-meta">18 lessons</span>
    </div>
    <div class="xz-card__body">
      <p class="xz-card__eyebrow">Design</p>
      <h4 class="xz-card__title">UX Design Foundations</h4>
      <div class="xz-card__meta"><span><i data-xz-icon="calendar" data-size="sm"></i> Starts 8 Dec 2026</span><span><i data-xz-icon="indian-rupee" data-size="sm"></i> 18,500</span></div>
    </div>
  </article>
</div>
<article class="xz-card xz-card--horizontal" style="margin-top: var(--xz-space-4)">
  <div class="xz-card__media"><img src="media/cover-code.svg" alt="" width="800" height="450" loading="lazy"></div>
  <div class="xz-card__body">
    <p class="xz-card__eyebrow">Development</p>
    <h4 class="xz-card__title">Full Stack Web Development</h4>
    <p class="xz-small xz-text-muted" style="margin-top: var(--xz-space-2)">Build and ship three projects with HTML, PHP and MySQL. Weekend batch with live classes.</p>
    <div class="xz-card__meta"><span><i data-xz-icon="clock" data-size="sm"></i> 16 weeks</span><span><i data-xz-icon="users" data-size="sm"></i> 32 seats</span></div>
  </div>
</article>
```

## Profile card

```html
<article class="xz-card xz-profile" style="width: 18rem">
  <div class="xz-profile__cover"></div>
  <span class="xz-avatar xz-avatar--xl xz-avatar--round xz-profile__avatar">AK</span>
  <h4 class="xz-profile__name">Ananya Krishnan</h4>
  <p class="xz-profile__role">Lead trainer, Data Analytics · Chennai</p>
  <dl class="xz-profile__stats">
    <div><dt>Batches</dt><dd>14</dd></div>
    <div><dt>Learners</dt><dd>1,240</dd></div>
    <div><dt>Rating</dt><dd>4.8</dd></div>
  </dl>
  <div class="xz-profile__actions">
    <button class="xz-btn" type="button"><i data-xz-icon="mail" data-size="sm"></i>Message</button>
    <button class="xz-btn xz-btn--primary" type="button">View profile</button>
  </div>
</article>
```

## Pricing

Wrap the plans in `data-xz-pricing`. Any element with `data-monthly` and `data-yearly` swaps its text when the period changes. Mark one plan as featured, at most.

```html
<div class="xz-pricing" data-xz-pricing>
  <div class="xz-segmented" role="radiogroup" aria-label="Billing period">
    <label><input type="radio" name="pr-period" value="monthly" checked><span>Monthly</span></label>
    <label><input type="radio" name="pr-period" value="yearly"><span>Yearly <span class="xz-badge xz-badge--highlight">Save 20%</span></span></label>
  </div>
  <div class="xz-pricing__plans">
    <article class="xz-card xz-price-card">
      <h4 class="xz-price-card__name">Starter</h4>
      <div class="xz-price-card__price"><span class="xz-price-card__amount">₹0</span><span class="xz-price-card__period">free for ever</span></div>
      <p class="xz-price-card__desc">For a single trainer trying things out.</p>
      <ul class="xz-price-card__features">
        <li><i data-xz-icon="check" data-size="sm"></i>Up to 25 learners</li>
        <li><i data-xz-icon="check" data-size="sm"></i>1 batch at a time</li>
        <li class="is-off"><i data-xz-icon="x" data-size="sm"></i>Fee collection</li>
      </ul>
      <button class="xz-btn xz-btn--block" type="button">Start free</button>
    </article>
    <article class="xz-card xz-price-card xz-price-card--featured">
      <span class="xz-badge xz-badge--highlight">Most popular</span>
      <h4 class="xz-price-card__name">Institute</h4>
      <div class="xz-price-card__price"><span class="xz-price-card__amount" data-monthly="₹2,499" data-yearly="₹1,999">₹2,499</span><span class="xz-price-card__period" data-monthly="per month" data-yearly="per month, billed yearly">per month</span></div>
      <p class="xz-price-card__desc">For a training centre with several batches.</p>
      <ul class="xz-price-card__features">
        <li><i data-xz-icon="check" data-size="sm"></i>Up to 500 learners</li>
        <li><i data-xz-icon="check" data-size="sm"></i>Unlimited batches</li>
        <li><i data-xz-icon="check" data-size="sm"></i>UPI fee collection and GST invoices</li>
      </ul>
      <button class="xz-btn xz-btn--primary xz-btn--block" type="button">Choose Institute</button>
    </article>
    <article class="xz-card xz-price-card">
      <h4 class="xz-price-card__name">Campus</h4>
      <div class="xz-price-card__price"><span class="xz-price-card__amount" data-monthly="₹7,999" data-yearly="₹6,399">₹7,999</span><span class="xz-price-card__period" data-monthly="per month" data-yearly="per month, billed yearly">per month</span></div>
      <p class="xz-price-card__desc">For colleges with many departments.</p>
      <ul class="xz-price-card__features">
        <li><i data-xz-icon="check" data-size="sm"></i>Unlimited learners</li>
        <li><i data-xz-icon="check" data-size="sm"></i>Roles for each department</li>
        <li><i data-xz-icon="check" data-size="sm"></i>Priority support in Hindi, Tamil and English</li>
      </ul>
      <button class="xz-btn xz-btn--block" type="button">Talk to sales</button>
    </article>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-card__media` | 16:9 picture area. Holds `__media-badge` (top left) and `__media-meta` (bottom right). |
| `xz-card__eyebrow` `xz-card__meta` | Small label above the title. Row of facts with icons under it. |
| `xz-card--horizontal` | Picture on the left from 640px. |
| `xz-profile` | Parts: `__cover`, `__avatar`, `__name`, `__role`, `__stats` (a `dl`), `__actions`. |
| `xz-price-card` | Parts: `__name`, `__price`, `__amount`, `__period`, `__desc`, `__features`. Add `is-off` to a feature the plan does not have. |
| `xz-price-card--featured` | Orange outline for the plan you recommend. |
| `data-xz-pricing` | Swaps `data-monthly` and `data-yearly` text. Fires `xz:period`. |
| `xz-badge--highlight` | Orange badge for "New" or "Most popular". |
