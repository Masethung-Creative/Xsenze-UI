# Border light

Effects › Buttons and fields. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/border-light.html

A light that runs round the edge of a card or a field. `xz-borderlight--focus` runs it only while the field inside has focus.

```html
<div class="xz-grid" style="width: 100%">
  <article class="xz-card xz-col-12 xz-col-md-6 xz-borderlight"><div class="xz-card__body"><p class="xz-overline">Featured</p><strong class="xz-h4">Data Analytics, Batch B-15</strong><p class="xz-small xz-text-muted">Starts 5 January · 12 seats left</p></div></article>
  <div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="bl-mail">Email for updates</label><div class="xz-borderlight xz-borderlight--focus" style="border-radius: var(--xz-radius-control)"><input class="xz-input" id="bl-mail" type="email" placeholder="you@example.com" style="border-color: transparent"></div></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-borderlight` | On a card or a box around a field. |
| `xz-borderlight--focus` | Runs the light only while something inside has focus. |
| `--xz-light-time` | Time for one turn (4s). |

CSS only. It stands still with less motion.
