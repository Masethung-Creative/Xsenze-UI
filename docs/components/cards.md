# Cards

Components › Cards and numbers. Page with live previews: https://xsenze-ui.vercel.app/docs/components/cards.html

Use a card to group one subject: a course, an invoice, a setting. Use a stat card for a single number that people check often.

## Every way to show a number

## Basic

```html
<article class="xz-card">
  <header class="xz-card__header">
    <div>
      <h4 class="xz-card__title">Batch B-14, Data Analytics</h4>
      <p class="xz-card__subtitle">Starts 1 Dec 2026, weekday evenings</p>
    </div>
    <span class="xz-badge xz-badge--success">Enrolling</span>
  </header>
  <div class="xz-card__body">
    <p class="xz-small xz-text-muted">28 of 40 seats filled. Trainer: Ananya Krishnan. Classes run Monday to Thursday, 6:30 pm to 8:00 pm.</p>
  </div>
  <footer class="xz-card__footer">
    <button class="xz-btn xz-btn--ghost" type="button">View learners</button>
    <button class="xz-btn xz-btn--primary" type="button">Edit batch</button>
  </footer>
</article>
```

## Muted, raised, interactive

An interactive card is one link. Do not put other buttons or links inside it.

```html
<div class="xz-grid xz-grid--auto">
  <div class="xz-card xz-card--muted">
    <div class="xz-card__body">
      <h4 class="xz-card__title">Muted</h4>
      <p class="xz-small xz-text-muted">For secondary content next to a main card.</p>
    </div>
  </div>
  <div class="xz-card xz-card--raised">
    <div class="xz-card__body">
      <h4 class="xz-card__title">Raised</h4>
      <p class="xz-small xz-text-muted">Shadow in place of a border. For content that floats above the page.</p>
    </div>
  </div>
  <a class="xz-card xz-card--interactive" href="#cards">
    <div class="xz-card__body">
      <h4 class="xz-card__title">Interactive</h4>
      <p class="xz-small xz-text-muted">The whole card is a link. Hover or focus to see it lift.</p>
    </div>
  </a>
</div>
```

## Stat or KPI

Shorten large rupee amounts to lakh (L) and crore (Cr). Say what the trend compares against.

```html
<div class="xz-grid xz-grid--auto" style="--xz-grid-min: 200px">
  <div class="xz-stat xz-stat--accent">
    <div class="xz-stat__label">Revenue, FY 2026-27 <i data-xz-icon="indian-rupee" data-size="sm"></i></div>
    <div class="xz-stat__value">₹1.82 Cr</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend"><i data-xz-icon="trending-up" data-size="sm"></i>18.4%</span> against last year</div>
  </div>
  <div class="xz-stat">
    <div class="xz-stat__label">Collected this month <i data-xz-icon="wallet" data-size="sm"></i></div>
    <div class="xz-stat__value">₹12,48,500</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend xz-stat__trend--up"><i data-xz-icon="trending-up" data-size="sm"></i>6.2%</span> against October</div>
  </div>
  <div class="xz-stat">
    <div class="xz-stat__label">Active learners <i data-xz-icon="users" data-size="sm"></i></div>
    <div class="xz-stat__value">3,216</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend xz-stat__trend--up"><i data-xz-icon="trending-up" data-size="sm"></i>214</span> joined this month</div>
  </div>
  <div class="xz-stat">
    <div class="xz-stat__label">Fees overdue <i data-xz-icon="circle-alert" data-size="sm"></i></div>
    <div class="xz-stat__value">₹3.4 L</div>
    <div class="xz-stat__meta"><span class="xz-stat__trend xz-stat__trend--down"><i data-xz-icon="trending-down" data-size="sm"></i>12 learners</span> past 30 days</div>
  </div>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-card` | Container. Parts: `__header`, `__title`, `__subtitle`, `__body`, `__footer`. |
| `xz-card__body--flush` | No padding. For a table or list that touches the edges. |
| `xz-card--muted` `--raised` `--interactive` | Grey fill. Shadow. Clickable. |
| `xz-stat` | KPI card. Parts: `__label`, `__value`, `__meta`, `__trend` with `--up` or `--down`. |
| `xz-stat--accent` | Brand fill. For the one number that matters most. |
