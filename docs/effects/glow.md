# Glowing heading

Effects › Text. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/glow.html

> See also: see also the [odometer](https://xsenze-ui.vercel.app/docs/components/odometer.html) and the [text scramble](https://xsenze-ui.vercel.app/docs/effects/scramble.html), and the [rotator](https://xsenze-ui.vercel.app/docs/blocks.html#rotator), [typewriter](https://xsenze-ui.vercel.app/docs/blocks.html#typewriter) and [reveal](https://xsenze-ui.vercel.app/docs/blocks.html#reveal) blocks.

A big title with a thin bright edge and a wide soft glow in its own colour, like lettering on film. Add `data-xz-goo` and the title melts into view when it first comes on screen: it starts as a few soft blobs that run together into its letters over 1.2 s. Titles that come into view together follow each other a tenth of a second apart.

```html
<div style="display: grid; gap: var(--xz-space-2); padding: var(--xz-space-8); background: #1c1714; border-radius: var(--xz-radius-lg)">
  <p class="xz-glow" data-xz-goo style="margin: 0; color: #f1da75; font-family: var(--xz-font-display); font-size: clamp(2.5rem, 7vw, 4.5rem); font-weight: var(--xz-font-weight-bold); line-height: 1; letter-spacing: -0.03em">Web &amp; motion</p>
  <p class="xz-glow" data-xz-goo style="margin: 0; color: #e0602f; font-family: var(--xz-font-display); font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: var(--xz-font-weight-bold); line-height: 1.1">Something complex? Let's make it clear.</p>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-glow` | The edge and glow, in the text's colour, scaled to its size. Best on titles of 2rem and up. |
| `data-xz-goo` | The title melts into view once, when it comes on screen. Needs the effects script; without it, or with less motion, the title simply shows. |
