# Dot-matrix picture

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/dot-picture.html

> See also: A picture style of the [dot field](https://xsenze-ui.vercel.app/docs/blocks.html#dotfield): the plain dot field drifts behind a section; this one draws a photo.

Redraws a photo as dots, or squares, in the photo's own colours. Brighter dots stand higher, so as the pointer moves over the picture it tilts and the bright dots shift further than the dark ones: a 2.5D look from a flat photo. The dots grow outwards from the middle the first time it comes into view. The photo stays in the page for its alt text, and shows as it is without the script.

```html
<div data-xz-dotimage style="aspect-ratio: 16 / 9; max-width: 44rem">
  <img src="assets/photos/night-street.jpg" alt="A city street at night under neon signs, drawn in coloured dots">
</div>
```

## Squares, size and one colour

`data-xz-dotimage="square"` draws squares. `data-xz-cell` sets the distance between dots in pixels; `data-xz-lift` how far the bright dots move (0 keeps them still). `data-xz-mono` draws every dot in the text colour on the page background, so it follows the theme.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--xz-space-4); width: 100%">
  <figure style="margin: 0"><div data-xz-dotimage="square" data-xz-cell="10" style="aspect-ratio: 4 / 3"><img src="assets/photos/alley.jpg" alt="A night alley drawn in coloured squares"></div><figcaption class="xz-caption">square, cell 10</figcaption></figure>
  <figure style="margin: 0"><div data-xz-dotimage data-xz-cell="6" data-xz-lift="2" style="aspect-ratio: 4 / 3"><img src="assets/photos/alley.jpg" alt="A night alley drawn in fine dots"></div><figcaption class="xz-caption">cell 6, lift 2</figcaption></figure>
  <figure style="margin: 0"><div data-xz-dotimage data-xz-mono data-xz-cell="7" style="aspect-ratio: 4 / 3"><img src="assets/photos/alley.jpg" alt="A night alley drawn in dots of one colour"></div><figcaption class="xz-caption">mono</figcaption></figure>
</div>
```

| Attribute | Use | Default |
| --- | --- | --- |
| `data-xz-dotimage` | On a box holding one `img`. `="square"` for squares. | Round dots |
| `data-xz-cell` | Distance between dots, in pixels (3 or more) | 8 |
| `data-xz-lift` | How far bright dots move with the pointer; 0 for none | 1 |
| `data-xz-floor` | Brightness below which no dot is drawn, 0 to 1 | 0.06 |
| `data-xz-mono` | One colour: the text colour, on the page background | Off |
| `el.xzDotImage.redraw()` | Draw again, for example after changing the photo |   |

The tilt follows a mouse or pen, never touch, and stays still with less motion.
