# Picture trail

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/picture-trail.html

The pointer leaves pictures behind it that pop in and fade, taken in turn from a list. For a studio or event hero where the work is the point.

```html
<div data-xz-trail="90" style="width: 100%; min-height: 20rem; display: grid; place-items: center; text-align: center; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <template><img src="media/cover-campus.svg" alt=""><img src="media/cover-design.svg" alt=""><img src="media/cover-finance.svg" alt=""><img src="media/cover-analytics.svg" alt=""><img src="media/cover-code.svg" alt=""></template>
  <div><p class="xz-overline">Annual show</p><p class="xz-h2" style="margin: 0">Move the pointer here</p></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-trail` | On the area. A number sets the distance between pictures in pixels (90). |
| `template` | Inside the area, with the pictures to use. |
| `--xz-trail-size` | Width of each picture (9rem). |

The pictures are decoration and hidden from screen readers. A mouse or pen only; nothing appears on touch or with less motion.
