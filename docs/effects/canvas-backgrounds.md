# Canvas backgrounds

Effects › Backgrounds. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/canvas-backgrounds.html

Light moving backgrounds drawn on a canvas behind a box: soft waves, flowing lines or a surface of dots. They use the text colour and the brand orange, so they suit both themes.

```html
<div class="xz-grid" style="width: 100%">
  <div class="xz-col-12 xz-col-md-4" data-xz-canvasbg="waves" style="min-height: 12rem; display: grid; place-items: end start; padding: var(--xz-space-4); border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)"><strong>Waves</strong></div>
  <div class="xz-col-12 xz-col-md-4" data-xz-canvasbg="lines" style="min-height: 12rem; display: grid; place-items: end start; padding: var(--xz-space-4); border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)"><strong>Flowing lines</strong></div>
  <div class="xz-col-12 xz-col-md-4" data-xz-canvasbg="dots" style="min-height: 12rem; display: grid; place-items: end start; padding: var(--xz-space-4); border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)"><strong>Dotted surface</strong></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-canvasbg` | On the box: `waves`, `lines` or `dots`. Its content stays on top. |

They draw only while on screen. With less motion they show one still frame.
