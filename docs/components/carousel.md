# Carousel

Components › Media. Page with live previews: https://xsenze-ui.vercel.app/docs/components/carousel.html

A row of cards that scrolls sideways, with arrows and dots. Swipe, the arrow keys and a trackpad work as normal scrolling. It never moves by itself, so nobody misses a slide while reading. Use it for optional browsing; never hide the only copy of important content in slide 4.

```html
<section class="xz-carousel xz-carousel--3" data-xz-carousel aria-label="Upcoming batches">
  <ul class="xz-carousel__track">
    <li><article class="xz-card"><div class="xz-card__media"><img src="media/cover-analytics.svg" alt="" width="800" height="450" loading="lazy"></div><div class="xz-card__body"><h4 class="xz-card__title">Data Analytics, B-15</h4><p class="xz-small xz-text-muted">Starts 1 Dec · 12 seats left</p></div></article></li>
    <li><article class="xz-card"><div class="xz-card__media"><img src="media/cover-design.svg" alt="" width="800" height="450" loading="lazy"></div><div class="xz-card__body"><h4 class="xz-card__title">UX Design, B-08</h4><p class="xz-small xz-text-muted">Starts 8 Dec · 6 seats left</p></div></article></li>
    <li><article class="xz-card"><div class="xz-card__media"><img src="media/cover-code.svg" alt="" width="800" height="450" loading="lazy"></div><div class="xz-card__body"><h4 class="xz-card__title">Full Stack, B-21</h4><p class="xz-small xz-text-muted">Starts 15 Dec · 20 seats left</p></div></article></li>
    <li><article class="xz-card"><div class="xz-card__media"><img src="media/cover-finance.svg" alt="" width="800" height="450" loading="lazy"></div><div class="xz-card__body"><h4 class="xz-card__title">Finance for Managers, B-03</h4><p class="xz-small xz-text-muted">Starts 5 Jan · 30 seats left</p></div></article></li>
    <li><article class="xz-card"><div class="xz-card__media"><img src="media/cover-campus.svg" alt="" width="800" height="450" loading="lazy"></div><div class="xz-card__body"><h4 class="xz-card__title">Campus Placement Prep, B-11</h4><p class="xz-small xz-text-muted">Starts 12 Jan · 40 seats left</p></div></article></li>
  </ul>
</section>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-carousel` | On the wrapper, with an `aria-label`. The script adds the arrows and dots. |
| `xz-carousel__track` | The scrolling row. Each child is one slide. |
| `xz-carousel--2` `--3` | Slides in view: 1 on phones, 2 from 640px, 3 from 1024px. Or set `--xz-carousel-per-view`. |
| `element.xzCarousel.to(n)` | Scroll to a slide from script. |
