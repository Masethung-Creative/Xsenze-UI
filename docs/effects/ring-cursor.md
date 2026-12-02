# Ring cursor

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/ring-cursor.html

A ring that follows the pointer over a section and grows over links and buttons, for a portfolio or a showcase.

```html
<section data-xz-cursor style="display: grid; place-items: center; gap: var(--xz-space-4); min-height: 14rem; padding: var(--xz-space-6); border: 1px dashed var(--xz-border-control); border-radius: var(--xz-radius-surface)">
  <p class="xz-text-muted" style="margin: 0">Move the pointer here, then over the button.</p>
  <a class="xz-btn" href="#ring-cursor">See the work</a>
</section>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-cursor` | On a section, or on `body` for the whole page. |

The normal pointer stays, so nobody loses it; the ring follows a little behind. It does not show for touch or with less motion.
