# Moving stripes

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/stripes.html

Diagonal stripes in the text colour that move along, for a banner that is waiting or a bar that is busy.

```html
<div class="xz-stack xz-gap-4" style="width: 100%">
  <div class="xz-stripes" style="padding: var(--xz-space-4); border: 1px solid var(--xz-border); border-radius: var(--xz-radius-control)"><strong>Importing 1,240 students…</strong></div>
  <div class="xz-progress"><div class="xz-progress__bar xz-stripes" style="width: 60%; color: var(--xz-on-accent)"></div></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-stripes` | On the box or bar. The stripes take the text colour; set `color` to change them. |

With less motion the stripes stand still.
