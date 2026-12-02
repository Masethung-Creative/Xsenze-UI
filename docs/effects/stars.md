# Stars

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/stars.html

Small points of light that twinkle, for a dark band or a night scene.

```html
<section class="xz-stars" data-theme="dark" style="display: grid; place-items: center; min-height: 16rem; padding: var(--xz-space-8); border-radius: var(--xz-radius-surface); background-color: var(--xz-bg); text-align: center; color: var(--xz-text)">
  <div class="xz-stack xz-gap-3" style="justify-items: center; max-width: 30rem">
    <h3 class="xz-h2" style="margin: 0">After the bell</h3>
    <p class="xz-text-muted" style="margin: 0">Points of light twinkle across a dark band.</p>
  </div>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `xz-stars` | On the section. Best with `data-theme="dark"`. |

It is drawn in CSS from the theme's colours, so it suits light and dark, holds still with less motion and steps back in forced colours. Keep text on top of it in a box with its own background if the words must stay crisp.
