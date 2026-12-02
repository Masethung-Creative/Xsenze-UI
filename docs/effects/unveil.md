# Unveil

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/unveil.html

A picture that opens out from a smaller window as it scrolls into view, for the first picture of a project or a campus.

```html
<div data-xz-scroller style="width: 100%; height: 24rem; overflow-y: auto; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div style="padding: 20rem var(--xz-space-6) 6rem"><div class="xz-unveil" style="aspect-ratio: 16 / 9"><img src="media/cover-campus.svg" alt=""></div></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-unveil` | On a box with an `img` inside. Give it a shape with `aspect-ratio`. |

With less motion, or where the browser cannot time animation to scrolling, the picture shows whole.
