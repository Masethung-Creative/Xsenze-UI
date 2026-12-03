# Use cases 1

Sections › Product company. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/use-cases-1.html

One card per kind of customer, each with what it does for them and a link to its own page.

```html
<section class="xz-band xz-band--muted" aria-labelledby="use-cases-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Use cases</p>
      <h2 class="xz-band__title" id="use-cases-1-title">One product, <em>shaped to how you teach.</em></h2>
    </header>
    <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 15rem">
      <article class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <span class="xz-list__media"><i data-xz-icon="building-2"></i></span>
        <h3 class="xz-h5" style="margin: 0">Schools</h3>
        <ul class="xz-stack xz-gap-2 xz-small" style="margin: 0; padding: 0; list-style: none"><li>Fees by term, with sibling discounts</li><li>Report cards from marks already entered</li><li>A parent app in English and Hindi</li></ul>
        <a class="xz-link" href="#">How schools use it <i data-xz-icon="arrow-right" data-size="sm"></i></a>
      </div></article>
      <article class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <span class="xz-list__media"><i data-xz-icon="book-open"></i></span>
        <h3 class="xz-h5" style="margin: 0">Coaching centres</h3>
        <ul class="xz-stack xz-gap-2 xz-small" style="margin: 0; padding: 0; list-style: none"><li>Batches, timings and test series</li><li>Instalments and late fees</li><li>Ranks after every mock test</li></ul>
        <a class="xz-link" href="#">How coaching centres use it <i data-xz-icon="arrow-right" data-size="sm"></i></a>
      </div></article>
      <article class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <span class="xz-list__media"><i data-xz-icon="graduation-cap"></i></span>
        <h3 class="xz-h5" style="margin: 0">Colleges</h3>
        <ul class="xz-stack xz-gap-2 xz-small" style="margin: 0; padding: 0; list-style: none"><li>Departments with their own roles</li><li>Exams, results and transcripts</li><li>Hostel and transport fees</li></ul>
        <a class="xz-link" href="#">How colleges use it <i data-xz-icon="arrow-right" data-size="sm"></i></a>
      </div></article>
      <article class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <span class="xz-list__media"><i data-xz-icon="briefcase"></i></span>
        <h3 class="xz-h5" style="margin: 0">Training companies</h3>
        <ul class="xz-stack xz-gap-2 xz-small" style="margin: 0; padding: 0; list-style: none"><li>Courses sold online with GST</li><li>Lessons, quizzes and certificates</li><li>Placement tracking</li></ul>
        <a class="xz-link" href="#">How training companies use it <i data-xz-icon="arrow-right" data-size="sm"></i></a>
      </div></article>
    </div>
  </div>
</section>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [links](https://xsenze-ui.vercel.app/docs/components/links.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/product.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
