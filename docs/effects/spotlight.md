# Spotlight

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/spotlight.html

A soft light follows the pointer over a section or card, so the area under the mouse glows a little.

```html
<section class="xz-gridlines" data-xz-spotlight="" style="display: grid; place-items: center; min-height: 16rem; padding: var(--xz-space-8); border-radius: var(--xz-radius-surface); background-color: var(--xz-bg); text-align: center">
  <div class="xz-stack xz-gap-3" style="justify-items: center; max-width: 30rem">
    <h3 class="xz-h2" style="margin: 0">Move the pointer here</h3>
    <p class="xz-text-muted" style="margin: 0">A soft light follows it across the box.</p>
  </div>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-spotlight` | On the box. Needs the effects script. |
| `--xz-spot-size` | The light's size (24rem). |

It follows a mouse or pen, not a finger, and stands still with less motion.
