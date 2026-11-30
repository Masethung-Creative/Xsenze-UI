# Paper texture

Effects › Page parts. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/paper-texture.html

> See also: Pairs with the [paper colours](https://xsenze-ui.vercel.app/docs/effects/paper.html), and the [page cover](https://xsenze-ui.vercel.app/docs/effects/page-cover.html) uses the same grain.

A faint grain behind any box, like printed paper, with fold lines or fine halftone dots on top if you like. It lightens and darkens what is under it, so it works on any colour and in both themes, and it sits behind the content.

```html
<div class="xz-texture" style="display: grid; place-items: end start; width: 12rem; aspect-ratio: 4 / 5; padding: var(--xz-space-3); background: var(--xz-surface-2); border-radius: var(--xz-radius-md)"><code class="xz-code">xz-texture</code></div>
<div class="xz-texture xz-texture--folds" style="display: grid; place-items: end start; width: 12rem; aspect-ratio: 4 / 5; padding: var(--xz-space-3); background: var(--xz-surface-2); border-radius: var(--xz-radius-md)"><code class="xz-code">--folds</code></div>
<div class="xz-texture xz-texture--halftone" style="display: grid; place-items: end start; width: 12rem; aspect-ratio: 4 / 5; padding: var(--xz-space-3); background: var(--xz-surface-2); border-radius: var(--xz-radius-md)"><code class="xz-code">--halftone</code></div>
<div class="xz-texture xz-texture--folds xz-texture--halftone" data-xz-palette="paper" style="display: grid; place-items: end start; width: 12rem; aspect-ratio: 4 / 5; padding: var(--xz-space-3); border-radius: var(--xz-radius-md)"><code class="xz-code">paper colours</code></div>
```

| Class or property | Use |
| --- | --- |
| `xz-texture` | Grain behind the box's content. |
| `xz-texture--folds`, `--halftone` | Add fold lines (a sheet folded in half one way and in three the other), or fine dots. Both together work. |
| `xz-texture--fixed` | On `<body>`: the texture stays put while the page scrolls, so the folds fit the window. |
| `--xz-texture-strength` | How strong it shows, 0 to 1. Default 1. |

It is hidden in high-contrast mode.
