# Banner 2

Sections › Banners. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/banner-2.html

An event as a dark card: the date as a block, the name, the place and time, and a button to book.

```html
<section class="xz-band xz-band--tight" aria-labelledby="banner-2-title">
  <div class="xz-container">
    <div class="xz-card" data-theme="dark" style="background: var(--xz-bg); color: var(--xz-text)">
      <div class="xz-card__body xz-row xz-row--between" style="align-items: center; gap: var(--xz-space-6)">
        <div class="xz-row xz-row--nowrap" style="gap: var(--xz-space-5)">
          <div class="xz-stack" style="text-align: center; padding: var(--xz-space-3) var(--xz-space-4); border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)"><span class="xz-overline">Jan</span><span class="xz-h2" style="margin: 0">24</span></div>
          <div class="xz-stack xz-gap-1">
            <span class="xz-badge xz-badge--highlight" style="justify-self: start">Free event</span>
            <h2 class="xz-h4" id="banner-2-title" style="margin: 0">School Office Day, Bengaluru</h2>
            <span class="xz-small xz-text-muted"><i data-xz-icon="map-pin" data-size="sm"></i> Indiranagar · 10 am to 4 pm · 200 seats</span>
          </div>
        </div>
        <a class="xz-btn xz-btn--primary" href="#">Book a seat</a>
      </div>
    </div>
  </div>
</section>
```

**Built from** [card](https://xsenze-ui.vercel.app/docs/components/cards.html), [badge](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/banner.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
