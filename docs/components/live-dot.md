# Live dot

Components › Labels and status. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/live-dot.html

> See also: Part of the [status family](https://xsenze-ui.vercel.app/docs/components/badges.html#badges--family): every status mark side by side.

A small blinking light next to a word, for "taking new work", "on air" or "class is live". Say the state in words as well, here for screen readers, so the blink is never the only signal. It stands still with less motion.

```html
<a class="xz-link" href="#live-dot">Let's talk<span class="xz-livedot" aria-hidden="true"></span><span class="xz-sr-only">, taking new work</span></a>
<span>On air<span class="xz-livedot xz-livedot--round xz-livedot--danger" aria-hidden="true"></span></span>
<span>Class starts soon<span class="xz-livedot xz-livedot--warning" aria-hidden="true"></span></span>
<span>New notes<span class="xz-livedot xz-livedot--round xz-livedot--accent" aria-hidden="true"></span></span>
```

| Class | Use |
| --- | --- |
| `xz-livedot` | A square dot, green. Add `aria-hidden="true"` and say the state in words. |
| `xz-livedot--round` | A round dot. |
| `xz-livedot--warning`, `--danger`, `--accent` | Other colours. |
