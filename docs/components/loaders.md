# Pixel loaders

Components › Loading. Needs xsenze-tools.min.css and xsenze-tools.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/loaders.html

Nine cells that light up in a pattern while something loads, for tool screens where a spinner feels out of place. It is CSS only. With less motion, or the page's motion button off, the cells hold a still pattern. Give it `role="status"` and say what is loading in `aria-label`.

> See also: Part of the [loaders family](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--family): every loader side by side.

```html
<span class="xz-loader" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
```

```html
<figure style="display: grid; justify-items: center; gap: var(--xz-space-2); margin: 0"><span class="xz-loader" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><figcaption class="xz-caption">snake</figcaption></figure>
<figure style="display: grid; justify-items: center; gap: var(--xz-space-2); margin: 0"><span class="xz-loader xz-loader--comet" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><figcaption class="xz-caption">comet</figcaption></figure>
<figure style="display: grid; justify-items: center; gap: var(--xz-space-2); margin: 0"><span class="xz-loader xz-loader--dot" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><figcaption class="xz-caption">dot</figcaption></figure>
<figure style="display: grid; justify-items: center; gap: var(--xz-space-2); margin: 0"><span class="xz-loader xz-loader--twin" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><figcaption class="xz-caption">twin</figcaption></figure>
<figure style="display: grid; justify-items: center; gap: var(--xz-space-2); margin: 0"><span class="xz-loader xz-loader--pulse" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><figcaption class="xz-caption">pulse</figcaption></figure>
<figure style="display: grid; justify-items: center; gap: var(--xz-space-2); margin: 0"><span class="xz-loader xz-loader--lg xz-loader--accent xz-loader--reverse" role="status" aria-label="Loading results"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><figcaption class="xz-caption">large, accent, reverse</figcaption></figure>
```

| Class | What it does |
| --- | --- |
| `xz-loader` | Around nine empty `i` elements. Snake is the pattern unless another is set. |
| `--comet`, `--dot`, `--twin`, `--pulse` | The other patterns. |
| `--lg`, `--accent`, `--reverse` | Bigger cells, the brand colour, and the ring the other way round. |
| `--xz-loader-cell`, `--xz-loader-step` | Cell size and the time per step. |
