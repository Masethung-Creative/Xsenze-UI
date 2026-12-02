# Read along

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/read-along.html

A paragraph whose lines brighten from top to bottom as it moves up the screen, for one strong statement on a page.

```html
<div data-xz-scroller style="width: 100%; height: 24rem; overflow-y: auto; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div style="padding: 18rem var(--xz-space-6)"><p class="xz-h3 xz-readalong" style="margin: 0">We started with one classroom and twelve children. Today the school has nine hundred, and every one of them is still known by name.</p></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-readalong` | On a paragraph or heading. |

With less motion, or where the browser cannot time animation to scrolling, the text shows at full strength.
