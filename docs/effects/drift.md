# Drift

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/drift.html

Columns of pictures that move slowly up and then down, each the other way to its neighbour, and stop under the pointer. A quiet background for a hero or a gallery page.

```html
<div class="xz-drift" style="width: 100%">
  <div class="xz-drift__col"><img src="media/cover-campus.svg" alt=""><img src="media/cover-design.svg" alt=""><img src="media/cover-finance.svg" alt=""></div>
  <div class="xz-drift__col"><img src="media/cover-analytics.svg" alt=""><img src="media/cover-code.svg" alt=""><img src="media/cover-campus.svg" alt=""></div>
  <div class="xz-drift__col"><img src="media/cover-finance.svg" alt=""><img src="media/cover-design.svg" alt=""><img src="media/cover-analytics.svg" alt=""></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-drift` | On the holder, with a fixed height. |
| `xz-drift__col` | Each column; its children are pictures or cards. |
| `--xz-drift-height` | Height of the holder (26rem). |
| `--xz-drift-time` | Time for one way (36s). |

Columns stand still with less motion, and while the pointer or focus is inside.
