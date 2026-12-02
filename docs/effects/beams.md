# Light beams

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/beams.html

Slanted bands of light that sweep across a section, slowly, from one side.

```html
<section class="xz-beams" style="display: grid; place-items: center; min-height: 16rem; padding: var(--xz-space-8); border-radius: var(--xz-radius-surface); background-color: var(--xz-bg); text-align: center">
  <div class="xz-stack xz-gap-3" style="justify-items: center; max-width: 30rem">
    <h3 class="xz-h2" style="margin: 0">Light from the side</h3>
    <p class="xz-text-muted" style="margin: 0">Bands of the second accent colour pass across and fade towards the foot.</p>
  </div>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `xz-beams` | On the section. |

It is drawn in CSS from the theme's colours, so it suits light and dark, holds still with less motion and steps back in forced colours. Keep text on top of it in a box with its own background if the words must stay crisp.
