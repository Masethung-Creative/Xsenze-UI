# Cursor label

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/cursor-label.html

A small label that follows the pointer over a link or a picture, such as View or Play, in place of the arrow.

```html
<div class="xz-grid" style="width: 100%">
  <a class="xz-zoom xz-col-12 xz-col-md-6" href="#cursor-label" data-xz-cursor-label="View" style="aspect-ratio: 16 / 10"><img src="media/cover-design.svg" alt=""><span class="xz-zoom__caption"><strong>Design studio</strong></span></a>
  <a class="xz-zoom xz-col-12 xz-col-md-6" href="#cursor-label" data-xz-cursor-label="Play" style="aspect-ratio: 16 / 10"><img src="media/cover-analytics.svg" alt=""><span class="xz-zoom__caption"><strong>Results film</strong></span></a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-cursor-label` | On a link or box, with the words to show. |

The label repeats what the link already says, so it is hidden from screen readers. A mouse or pen only; with less motion the normal pointer stays.
