# Slices

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/slices.html

A row of tall picture slices; the one under the pointer or keyboard focus opens wide and shows its caption. On a phone the slices stack, and the open one grows taller.

```html
<div class="xz-slices" style="width: 100%">
  <a class="xz-slices__item is-open" href="#slices"><img src="media/cover-campus.svg" alt=""><span class="xz-slices__caption"><strong>Campus</strong><br><span class="xz-small">Twelve acres, two playgrounds</span></span></a>
  <a class="xz-slices__item" href="#slices"><img src="media/cover-design.svg" alt=""><span class="xz-slices__caption"><strong>Studio</strong><br><span class="xz-small">Art and design, Class 6 up</span></span></a>
  <a class="xz-slices__item" href="#slices"><img src="media/cover-analytics.svg" alt=""><span class="xz-slices__caption"><strong>Labs</strong><br><span class="xz-small">Science and computers</span></span></a>
  <a class="xz-slices__item" href="#slices"><img src="media/cover-finance.svg" alt=""><span class="xz-slices__caption"><strong>Office</strong><br><span class="xz-small">Fees, forms and transport</span></span></a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-slices` | On the row. |
| `xz-slices__item` | Each slice, a link or a box with an `img`. |
| `xz-slices__caption` | Words shown when the slice is open. |
| `is-open` | The slice open while none has the pointer or focus. |
| `--xz-slices-height` | Height of the row (22rem). |

Each slice is a link, so it opens with Tab as well as the pointer. With less motion it opens at once.
