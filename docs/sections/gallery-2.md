# Gallery 2

Sections › Gallery. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/gallery-2.html

Events as picture cards in a carousel, three at a time on wide screens and one on phones.

```html
<section class="xz-band xz-band--muted" aria-labelledby="gallery-2-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Events</p>
      <h2 class="xz-band__title" id="gallery-2-title">This term <em>at school.</em></h2>
    </header>
    <section class="xz-carousel xz-carousel--3" data-xz-carousel aria-label="Events this term">
      <div class="xz-carousel__track">
        <article class="xz-card">
          <div class="xz-card__media"><img src="../../docs/media/cover-campus.svg" alt="" width="800" height="450" loading="lazy"></div>
          <div class="xz-card__body"><p class="xz-card__eyebrow">14 Nov 2026</p><h3 class="xz-card__title">Children's Day fair</h3></div>
        </article>
        <article class="xz-card">
          <div class="xz-card__media"><img src="../../docs/media/cover-analytics.svg" alt="" width="800" height="450" loading="lazy"></div>
          <div class="xz-card__body"><p class="xz-card__eyebrow">2 Dec 2026</p><h3 class="xz-card__title">Science exhibition</h3></div>
        </article>
        <article class="xz-card">
          <div class="xz-card__media"><img src="../../docs/media/cover-design.svg" alt="" width="800" height="450" loading="lazy"></div>
          <div class="xz-card__body"><p class="xz-card__eyebrow">9 Dec 2026</p><h3 class="xz-card__title">Art week</h3></div>
        </article>
        <article class="xz-card">
          <div class="xz-card__media"><img src="../../docs/media/cover-code.svg" alt="" width="800" height="450" loading="lazy"></div>
          <div class="xz-card__body"><p class="xz-card__eyebrow">16 Dec 2026</p><h3 class="xz-card__title">Coding club demo day</h3></div>
        </article>
        <article class="xz-card">
          <div class="xz-card__media"><img src="../../docs/media/cover-finance.svg" alt="" width="800" height="450" loading="lazy"></div>
          <div class="xz-card__body"><p class="xz-card__eyebrow">20 Dec 2026</p><h3 class="xz-card__title">Annual day</h3></div>
        </article>
      </div>
    </section>
  </div>
</section>
```

**Built from** [carousel](https://xsenze-ui.vercel.app/docs/components/carousel.html), [media cards](https://xsenze-ui.vercel.app/docs/components/rich-cards.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/gallery.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
