# Orbit

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/orbit.html

Cards on a ring that turns to bring one to the front. The arrow keys, the buttons under it, a drag or a click on a side card turn it. For a few highlights that each deserve a look.

```html
<div data-xz-orbit aria-label="What is on this term" style="width: 100%">
  <figure class="xz-card" style="margin: 0; overflow: hidden"><img src="media/cover-campus.svg" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover"><figcaption class="xz-card__body"><strong>Campus tours</strong><br><span class="xz-small xz-text-muted">Every Saturday</span></figcaption></figure>
  <figure class="xz-card" style="margin: 0; overflow: hidden"><img src="media/cover-design.svg" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover"><figcaption class="xz-card__body"><strong>Design club</strong><br><span class="xz-small xz-text-muted">Class 6 to 10</span></figcaption></figure>
  <figure class="xz-card" style="margin: 0; overflow: hidden"><img src="media/cover-finance.svg" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover"><figcaption class="xz-card__body"><strong>Fee plans</strong><br><span class="xz-small xz-text-muted">Three instalments</span></figcaption></figure>
  <figure class="xz-card" style="margin: 0; overflow: hidden"><img src="media/cover-analytics.svg" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover"><figcaption class="xz-card__body"><strong>Results</strong><br><span class="xz-small xz-text-muted">Board 2026</span></figcaption></figure>
  <figure class="xz-card" style="margin: 0; overflow: hidden"><img src="media/cover-code.svg" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover"><figcaption class="xz-card__body"><strong>Code club</strong><br><span class="xz-small xz-text-muted">After school</span></figcaption></figure>
  <figure class="xz-card" style="margin: 0; overflow: hidden"><img src="media/cover-campus.svg" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover"><figcaption class="xz-card__body"><strong>Sports day</strong><br><span class="xz-small xz-text-muted">14 January</span></figcaption></figure>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-orbit` | On the holder, with an `aria-label`. Each child, three or more, is a card. |
| `--xz-orbit-card` | Width of each card (12rem). The ring grows to fit them. |
| `xz:orbit` | Event with `{ index }` of the card now in front. |

Only the front card is read by screen readers and can take focus, and the new one is announced. Without the script the cards sit in a row that scrolls sideways. With less motion the ring turns at once.
