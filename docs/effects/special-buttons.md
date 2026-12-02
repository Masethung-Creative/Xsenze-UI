# Special buttons

Effects › Buttons and fields. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/special-buttons.html

Kit buttons with one extra touch, for the one action a page is about: a shimmer that passes now and then, a light running round the edge, a fill that rises on hover, or an arrow that slides in.

```html
<div class="xz-row xz-gap-3" style="flex-wrap: wrap; justify-content: center">
  <button class="xz-btn xz-btn--primary xz-btn--shimmer" type="button">Apply now</button>
  <button class="xz-btn xz-btn--glow" type="button"><i data-xz-icon="zap" data-size="sm"></i>Try it free</button>
  <button class="xz-btn xz-btn--fill" type="button">Book a visit</button>
  <a class="xz-btn xz-btn--ghost xz-btn--slide" href="#special-buttons">See all courses<i data-xz-icon="arrow-right" data-size="sm"></i></a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-btn--shimmer` | A band of light crosses the button every few seconds. Best on a primary button. |
| `xz-btn--glow` | A light runs round the edge, and a glow on hover. |
| `xz-btn--fill` | The brand colour rises from the bottom on hover or focus. |
| `xz-btn--slide` | The last icon slides in on hover or focus. |

One of these per screen is plenty. All stand still with less motion, and keep the normal button's focus ring and contrast.
