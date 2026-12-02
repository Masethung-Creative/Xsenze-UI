# Grid lines

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/gridlines.html

A fine grid that fades out from the middle, for a technical or tidy look behind a heading.

```html
<section class="xz-gridlines" style="display: grid; place-items: center; min-height: 16rem; padding: var(--xz-space-8); border-radius: var(--xz-radius-surface); background-color: var(--xz-bg); text-align: center">
  <div class="xz-stack xz-gap-3" style="justify-items: center; max-width: 30rem">
    <h3 class="xz-h2" style="margin: 0">Built on a grid</h3>
    <p class="xz-text-muted" style="margin: 0">Lines fade towards the edges, so the middle stays clear for the words.</p>
  </div>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `xz-gridlines` | Lines. |
| `xz-gridlines--dots` | Dots instead of lines. |
| `xz-gridlines--pan` | The grid moves slowly. |
| `--xz-grid-size`, `--xz-grid-ink` | Square size (2.5rem) and colour. |

It is drawn in CSS from the theme's colours, so it suits light and dark, holds still with less motion and steps back in forced colours. Keep text on top of it in a box with its own background if the words must stay crisp.
