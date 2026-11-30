# Showcase

Effects › Showcases. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/showcase.html

> See also: the [project strip](https://xsenze-ui.vercel.app/docs/effects/strip.html) shows many projects at once; the [showcase section](https://xsenze-ui.vercel.app/docs/blocks.html#sections--showcase) in Blocks is a plain page section.

An index list beside a curved screen. Choosing a row shows its slide on the screen, with a short glitch when the screen has `data-xz-glitch="manual"`. Up and Down move between the rows. `data-xz-autoplay="6000"` moves on every six seconds, and pauses while the pointer or focus is inside, while it is off screen, and with less motion. Without the script every slide shows, one under the other.

```html
<section class="xz-showcase" data-xz-showcase data-xz-autoplay="6000" aria-labelledby="sc-title" style="width: 100%">
  <nav aria-labelledby="sc-title">
    <h3 class="xz-index__title" id="sc-title">Selected work</h3>
    <ol class="xz-index">
      <li><button class="xz-index__item" type="button" aria-pressed="true" aria-controls="sc-1">Night school</button></li>
      <li><button class="xz-index__item" type="button" aria-pressed="false" aria-controls="sc-2">Old town walks</button></li>
      <li><button class="xz-index__item" type="button" aria-pressed="false" aria-controls="sc-3">Electronics lab</button></li>
      <li><button class="xz-index__item" type="button" aria-pressed="false" aria-controls="sc-4">Garden quarter</button></li>
    </ol>
  </nav>
  <div class="xz-showcase__screen xz-crt xz-crt--curve" data-xz-glitch="manual">
    <figure class="xz-showcase__slide is-current" id="sc-1"><img src="assets/photos/night-street.jpg" alt="A street under neon signs"><figcaption>Night school · Website and timetable</figcaption></figure>
    <figure class="xz-showcase__slide" id="sc-2"><img src="assets/photos/alley.jpg" alt="A stone alley at night"><figcaption>Old town walks · Booking site</figcaption></figure>
    <figure class="xz-showcase__slide" id="sc-3"><img src="assets/photos/circuit.jpg" alt="A hand-etched circuit board beside a glass tray"><figcaption>Electronics lab · Course pages</figcaption></figure>
    <figure class="xz-showcase__slide" id="sc-4"><img src="assets/photos/lane.jpg" alt="A tree-lined lane at night seen from above"><figcaption>Garden quarter · Residents' app</figcaption></figure>
  </div>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-showcase` | On the outer box, `xz-showcase`. |
| `xz-index__item` with `aria-controls` | Each row names the `id` of its slide. `aria-pressed="true"` marks the first one shown. |
| `xz-showcase__screen`, `xz-showcase__slide` | The screen, usually also `xz-crt xz-crt--curve`, and a `figure` per slide with an optional caption. |
| `xz-showcase--flat` | No turn on the screen. Phones always show it flat, under the list. |
| `data-xz-autoplay` | Milliseconds between slides. |
| `xz:change`, `el.xzShowcase.show(2)` | Fired on each change with `{ index, user }`; show a slide from script. |
