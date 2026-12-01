# Gallery 1

Sections › Gallery. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/gallery-1.html

A grid of pictures that open larger with their caption, moved between with the arrow keys.

```html
<section class="xz-band" aria-labelledby="gallery-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Campus</p>
      <h2 class="xz-band__title" id="gallery-1-title">Take a look <em>around.</em></h2>
      <p class="xz-band__lead">Press a picture to see it larger. Use the arrow keys to move between them.</p>
    </header>
    <div class="xz-gallery" data-xz-lightbox>
      <a href="../../docs/media/cover-campus.svg" data-caption="Main campus, Bengaluru"><img src="../../docs/media/cover-campus.svg" alt="Main campus, Bengaluru" loading="lazy"></a>
      <a href="../../docs/media/cover-analytics.svg" data-caption="Analytics lab with 40 seats"><img src="../../docs/media/cover-analytics.svg" alt="Analytics lab with 40 seats" loading="lazy"></a>
      <a href="../../docs/media/cover-design.svg" data-caption="Design studio"><img src="../../docs/media/cover-design.svg" alt="Design studio" loading="lazy"></a>
      <a href="../../docs/media/cover-code.svg" data-caption="Coding lab"><img src="../../docs/media/cover-code.svg" alt="Coding lab" loading="lazy"></a>
      <a href="../../docs/media/cover-finance.svg" data-caption="Library and reading room"><img src="../../docs/media/cover-finance.svg" alt="Library and reading room" loading="lazy"></a>
    </div>
  </div>
</section>
```

**Built from** [gallery and lightbox](https://xsenze-ui.vercel.app/docs/components/lightbox.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/gallery.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
