# Rise in depth

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/rise-depth.html

A box that tips up out of the page as it scrolls into view, driven by the scroll itself, with no script. Browsers without scroll timing show it still.

```html
<div class="xz-grid xz-grid--auto" style="width: 100%; --xz-grid-min: 12rem">
  <article class="xz-card xz-rise3d"><div class="xz-card__body"><p class="xz-overline">Step 1</p><strong class="xz-h4">Fill the form</strong></div></article>
  <article class="xz-card xz-rise3d"><div class="xz-card__body"><p class="xz-overline">Step 2</p><strong class="xz-h4">Visit the school</strong></div></article>
  <article class="xz-card xz-rise3d"><div class="xz-card__body"><p class="xz-overline">Step 3</p><strong class="xz-h4">Pay the fee</strong></div></article>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-rise3d` | On each box that should rise. |

Scroll the page to see it. With less motion the boxes stay still.
