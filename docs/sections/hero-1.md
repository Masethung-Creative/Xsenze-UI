# Hero 1

Sections › Hero. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/hero-1.html

A hero on a dot field: an eyebrow line, a headline with a word that changes, two buttons, an install command with a copy button, and a flow of small cards that shows the product working.

```html
<section class="xz-hero" id="top" aria-labelledby="hero-title">
  <div class="xz-dotfield"></div>
  <div class="xz-container xz-hero__inner">
    <p class="xz-eyebrow" data-xz-reveal="load" style="--xz-i: 0">
      <span class="xz-eyebrow__dot"></span><a href="#modules">40 modules</a><span class="xz-eyebrow__sep">·</span>1,200 institutes<span class="xz-eyebrow__sep">·</span><a href="#pricing">from ₹0</a>
    </p>
    <h1 class="xz-hero__title" id="hero-title" data-xz-reveal="load" style="--xz-i: 1">
      One screen for every class, fee and team
      <span class="xz-hero__line">Run <span class="xz-rotator" data-xz-rotator data-caret><span class="xz-rotator__item">fee collection</span><span class="xz-rotator__item">admissions</span><span class="xz-rotator__item">attendance</span><span class="xz-rotator__item">exam results</span><span class="xz-rotator__item">staff payroll</span></span> from one place</span>
    </h1>
    <p class="xz-hero__lead" data-xz-reveal="load" style="--xz-i: 2">Xsenze connects everyone who teaches, learns and pays to the tools they need. Priced per student, set up in a week.</p>
    <div class="xz-hero__actions" data-xz-reveal="load" style="--xz-i: 3">
      <a class="xz-btn xz-btn--primary xz-btn--lg" href="./signup.html">Start free</a>
      <a class="xz-btn xz-btn--lg" href="#demo">Book a demo</a>
    </div>

    <div class="xz-hero__media" data-xz-reveal="load" style="--xz-i: 4">
      <div class="xz-flow" data-xz-flow="auto">
        <div class="xz-flow__source xz-stack xz-gap-4">
          <p class="xz-overline">Who</p>
          <div class="xz-card xz-card--raised" data-xz-flow-anchor>
            <div class="xz-card__body xz-row xz-row--nowrap xz-gap-3">
              <span class="xz-avatar" aria-hidden="true"><i data-xz-icon="building-2" data-size="sm"></i></span>
              <span class="xz-stack xz-gap-1">
                <strong class="xz-card__title">Accounts office</strong>
                <span class="xz-mono xz-caption">role: fees-desk</span>
              </span>
            </div>
          </div>
          <ol class="xz-checklist" data-xz-sequence="420" data-xz-loop="6000" aria-label="Today's work">
            <li class="xz-checklist__item is-done" data-xz-step><span class="xz-checklist__icon"><i data-xz-icon="wallet"></i></span>collect term fees</li>
            <li class="xz-checklist__item is-done" data-xz-step><span class="xz-checklist__icon"><i data-xz-icon="mail"></i></span>remind late payers</li>
            <li class="xz-checklist__item is-done" data-xz-step><span class="xz-checklist__icon"><i data-xz-icon="receipt"></i></span>match bank credits</li>
            <li class="xz-checklist__item is-done" data-xz-step><span class="xz-checklist__icon"><i data-xz-icon="chart-column"></i></span>day closed, report sent</li>
          </ol>
        </div>

        <div class="xz-flow__hub xz-stack xz-gap-4">
          <div class="xz-layers" data-xz-layers="5" data-xz-flow-anchor>
            <div class="xz-layers__face"><i data-xz-icon="component" data-size="xl"></i></div>
          </div>
          <div class="xz-command xz-command--sm"><span class="xz-command__prompt">→</span><span class="xz-command__text">fees.collect · term 2</span><span class="xz-command__status">✓ synced</span></div>
        </div>

        <div class="xz-flow__targets xz-stack xz-gap-4">
          <p class="xz-overline">Modules in use</p>
          <div class="xz-tiles">
            <a class="xz-tile" href="#modules" data-xz-flow-target><i data-xz-icon="wallet"></i>Fees</a>
            <a class="xz-tile" href="#modules" data-xz-flow-target><i data-xz-icon="calendar"></i>Attendance</a>
            <a class="xz-tile" href="#modules" data-xz-flow-target><i data-xz-icon="book-open"></i>Courses</a>
            <a class="xz-tile" href="#modules" data-xz-flow-target><i data-xz-icon="file-text"></i>Exams</a>
            <a class="xz-tile" href="#modules" data-xz-flow-target><i data-xz-icon="indian-rupee"></i>Payroll</a>
            <a class="xz-tile" href="#modules" data-xz-flow-target><i data-xz-icon="chart-column"></i>Reports</a>
            <span class="xz-tile xz-tile--more xz-tile--wide">+34 more modules</span>
          </div>
        </div>
      </div>
    </div>

    <div class="xz-container xz-container--sm xz-stack xz-gap-2" data-xz-reveal="load" style="--xz-i: 5">
      <p class="xz-caption">Share this link with your team</p>
      <div class="xz-command xz-command--lg xz-beam">
        <span class="xz-command__prompt"><i data-xz-icon="link" data-size="sm"></i></span>
        <span class="xz-command__text">https://campus.example.com/join/7F3K-92QD</span>
        <button class="xz-btn xz-btn--primary xz-btn--sm" type="button" data-xz-copy aria-label="Copy invite link"><i data-xz-icon="copy" data-size="sm"></i>Copy</button>
      </div>
    </div>
  </div>
</section>
```

**Built from** [hero](https://xsenze-ui.vercel.app/docs/blocks.html#hero-block), [dot field](https://xsenze-ui.vercel.app/docs/blocks.html#dotfield), [rotator](https://xsenze-ui.vercel.app/docs/blocks.html#rotator), [flow](https://xsenze-ui.vercel.app/docs/blocks.html#flow), [command](https://xsenze-ui.vercel.app/docs/blocks.html#command), [beam](https://xsenze-ui.vercel.app/docs/blocks.html#beam).

From the [landing page template](https://xsenze-ui.vercel.app/docs/templates.html#landing). Copy it from the Code view and paste it into your page; it needs only the main files.
