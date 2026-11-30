# Roll-away pictures

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/roll.html

> See also: The same roll as the [project strip](https://xsenze-ui.vercel.app/docs/effects/strip.html)'s grid view, for ordinary pictures in a page.

As the page scrolls, each picture curls back over a fold line near the top of the window, like paper going round a drum, darkening and fading as it turns, instead of sliding out under a fixed header. Scroll the page past the pictures below to see it; the [project page](https://xsenze-ui.vercel.app/docs/templates.html#template-project) uses it for its picture column.

```html
<div data-xz-roll data-xz-fold="120" style="display: grid; gap: var(--xz-space-3); width: 100%; max-width: 40rem">
  <figure style="margin: 0; overflow: hidden; border-radius: var(--xz-radius-md)"><img src="assets/photos/apartment.jpg" alt="A living room with a brick wall" style="display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover"></figure>
  <figure style="margin: 0; overflow: hidden; border-radius: var(--xz-radius-md)"><img src="assets/photos/lantern-alley.jpg" alt="Paper lanterns over a narrow lane" style="display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover"></figure>
</div>
```

| Attribute | Use | Default |
| --- | --- | --- |
| `data-xz-roll` | On a box of `figure`s holding one `img` each, or of `img`s. |   |
| `data-xz-fold` | Where the fold sits, in pixels from the top of the window; put it just under a fixed header. | 64 |
| `data-xz-radius` | How far the picture curls before it is gone, in pixels. | 9/192 of the window's width, 40 to 110 |

Each picture is drawn into its own canvas only while it crosses the fold; the rest of the time the picture itself shows. With less motion, or without the script, the pictures simply scroll.
