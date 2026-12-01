# Showcase 1

Sections › Features. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/showcase-1.html

Tabs that open one group of cards at a time, with cards that tip slightly near the screen edges, for showing who a product is for.

```html
<section class="xz-band xz-band--muted" id="modules" aria-labelledby="modules-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-eyebrow">40 modules<span class="xz-eyebrow__sep">·</span>one login</p>
      <h2 class="xz-band__title" id="modules-title">Everything a campus <em>runs on</em></h2>
      <p class="xz-band__lead">Switch on what you need today and add the rest later. Each module is priced per use, so nothing sits idle.</p>
    </header>

    <div class="xz-tabs" data-xz-tabs data-xz-tabs-expand>
      <div class="xz-tabs__list" aria-label="Module groups">
        <button class="xz-tabs__tab" aria-selected="true">Academics</button>
        <button class="xz-tabs__tab">Finance</button>
        <button class="xz-tabs__tab">People</button>
        <button class="xz-tabs__tab">Campus</button>
      </div>

      <div class="xz-tabs__panel">
        <h3 class="xz-tabs__heading">Academics</h3>
        <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 15rem" data-xz-depth>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="book-open" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Courses and lessons</span><span class="xz-caption"><s>₹40,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="calendar-range" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Timetable</span><span class="xz-caption"><s>₹18,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="file-text" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Exams and results</span><span class="xz-caption"><s>₹80,000 a year elsewhere</s></span><span><span class="xz-badge">Add-on</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="clipboard-list" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Report cards</span><span class="xz-caption"><s>₹25,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
        </div>
      </div>

      <div class="xz-tabs__panel">
        <h3 class="xz-tabs__heading">Finance</h3>
        <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 15rem" data-xz-depth>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="wallet" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Fee collection</span><span class="xz-caption"><s>₹60,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="indian-rupee" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Staff payroll</span><span class="xz-caption"><s>₹45,000 a year elsewhere</s></span><span><span class="xz-badge">Add-on</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="receipt" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Receipts and GST</span><span class="xz-caption"><s>₹15,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="graduation-cap" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Scholarships</span><span class="xz-caption"><s>₹20,000 a year elsewhere</s></span><span><span class="xz-badge">Add-on</span></span></span></div></div>
        </div>
      </div>

      <div class="xz-tabs__panel">
        <h3 class="xz-tabs__heading">People</h3>
        <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 15rem" data-xz-depth>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="user" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Admissions</span><span class="xz-caption"><s>₹35,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="calendar" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Attendance</span><span class="xz-caption"><s>₹1,20,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="smartphone" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Parents' app</span><span class="xz-caption"><s>₹50,000 a year elsewhere</s></span><span><span class="xz-badge">Add-on</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="users" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Staff records</span><span class="xz-caption"><s>₹22,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
        </div>
      </div>

      <div class="xz-tabs__panel">
        <h3 class="xz-tabs__heading">Campus</h3>
        <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 15rem" data-xz-depth>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="folder" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Library</span><span class="xz-caption"><s>₹12,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="map-pin" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Transport</span><span class="xz-caption"><s>₹30,000 a year elsewhere</s></span><span><span class="xz-badge">Add-on</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="house" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Hostel</span><span class="xz-caption"><s>₹28,000 a year elsewhere</s></span><span><span class="xz-badge">Add-on</span></span></span></div></div>
          <div class="xz-card"><div class="xz-card__body xz-row xz-row--nowrap xz-gap-3"><span class="xz-avatar" aria-hidden="true"><i data-xz-icon="badge-check" data-size="sm"></i></span><span class="xz-stack xz-gap-1"><span class="xz-card__title">Certificates</span><span class="xz-caption"><s>₹10,000 a year elsewhere</s></span><span><span class="xz-badge xz-badge--success">Included</span></span></span></div></div>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Built from** [expanding tabs](https://xsenze-ui.vercel.app/docs/blocks.html#tabs-expand), [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [depth](https://xsenze-ui.vercel.app/docs/blocks.html#depth).

From the [landing page template](https://xsenze-ui.vercel.app/docs/templates.html#landing). Copy it from the Code view and paste it into your page; it needs only the main files.
