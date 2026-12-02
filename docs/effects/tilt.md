# Tilt

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/tilt.html

Any card that leans towards the pointer, with a glare where the pointer is, like holding it in your hand.

```html
<article class="xz-card" data-xz-tilt style="width: min(100%, 20rem)"><div class="xz-card__body xz-stack xz-gap-2"><span class="xz-overline">New batch</span><strong class="xz-h4">Data Analytics, B-15</strong><span class="xz-small xz-text-muted">Starts 1 Dec · ₹24,999</span></div></article>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-tilt` | On the box. A number sets the most it leans, in degrees (10). |

It follows a mouse or pen, not a finger, and stays flat with less motion. For a bank card with a back, use the payment card.
