# Aurora

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/aurora.html

Soft clouds of colour that drift slowly behind a section, for a hero or a launch.

```html
<section class="xz-aurora" style="display: grid; place-items: center; min-height: 16rem; padding: var(--xz-space-8); border-radius: var(--xz-radius-surface); background-color: var(--xz-bg); text-align: center">
  <div class="xz-stack xz-gap-3" style="justify-items: center; max-width: 30rem">
    <h3 class="xz-h2" style="margin: 0">Admissions are open</h3>
    <p class="xz-text-muted" style="margin: 0">Clouds of colour drift behind the words, slowly enough to read over.</p>
  </div>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `xz-aurora` | On the section. Its content sits on top. |
| `--xz-aurora-a`, `-b`, `-c` | The three colours. They start as two chart colours and the second accent. |

It is drawn in CSS from the theme's colours, so it suits light and dark, holds still with less motion and steps back in forced colours. Keep text on top of it in a box with its own background if the words must stay crisp.
