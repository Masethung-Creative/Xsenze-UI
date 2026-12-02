# Keycap

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/keycap.html

A key that presses down, for keyboard shortcuts in a guide, or a toggle that should feel physical.

```html
<div class="xz-row" style="justify-content: center">
  <button class="xz-keycap" type="button">Ctrl</button>
  <button class="xz-keycap" type="button">K</button>
  <button class="xz-keycap" type="button" aria-pressed="true">Caps</button>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-keycap` | On a button or `kbd`. It presses down while pressed. |
| `aria-pressed="true"` | Keeps a button down, for a switch. |

CSS only.
