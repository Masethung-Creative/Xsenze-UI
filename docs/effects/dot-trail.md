# Dot trail

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/dot-trail.html

> See also: the [dot field](https://xsenze-ui.vercel.app/docs/blocks.html#dotfield) drifts on its own, the [dot-matrix picture](https://xsenze-ui.vercel.app/docs/effects/dot-picture.html) draws a photo; this one follows the pointer.

The pointer leaves a ring of halftone dots behind it that thins out and fades in about a second, and a press or tap sends out a wave: a ring of dots that runs out like a ripple on water to the far edges of the box, thinning as it goes. Put `data-xz-dottrail` on a section, or on `<body>` for the whole window. The dots sit behind the content and never catch the pointer.

```html
<div class="xz-texture xz-texture--halftone" data-xz-dottrail style="display: grid; place-items: center; width: 100%; min-height: 18rem; padding: var(--xz-space-6); background: var(--xz-surface); border-radius: var(--xz-radius-lg); text-align: center">
  <p class="xz-h3" style="margin: 0">Move the pointer here, or press</p>
</div>
```

| Attribute or property | Use | Default |
| --- | --- | --- |
| `data-xz-dottrail` | Starts the trail. A number sets the gap between dots in pixels. | 7 |
| `data-xz-dottrail-size` | The ring's radius in pixels. | 64 |
| `data-xz-dottrail-burst` | Caps how far the wave from a press or tap runs, in pixels. `0` turns it off. | To the far edges |
| `--xz-dottrail-color` | Colour of the dots. | `--xz-text-subtle` |
| Event `xz:burst` | Sent on each press, with `{ x, y }` in window pixels. A [hanging pass](https://xsenze-ui.vercel.app/docs/effects/lanyard.html) nearby swings away from it. |   |

The trail follows a mouse or pen; the burst also answers a finger. Both are off with less motion. It draws only while dots are still fading, so a still page costs nothing.
