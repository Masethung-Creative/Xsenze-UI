# Photo and dots

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/split.html

> See also: the [dot-matrix picture](https://xsenze-ui.vercel.app/docs/effects/dot-picture.html) draws a whole photo in coloured dots; this one keeps half of it a photo.

One picture, two ways: to the left of a line, the photo; to the right, the same picture in fine ink dots on paper, darker where the photo is darker, each dot wandering a little now and then. When it first comes into view the line sweeps in from the right, wide and ragged, and settles sharp and straight in 1.4 s. With the line at 0 the whole picture is dots, for a strip of a face or a quiet background. The pointer stirs the dots near it, so a darker patch of them follows it, even through words laid on top of the picture.

```html
<div data-xz-split="0.42" data-xz-dots="light" style="aspect-ratio: 16 / 9; max-width: 48rem">
  <img src="assets/photos/bust.jpg" alt="A marble head of a bearded man, half as a photo and half drawn in dots">
</div>
```

| Attribute or variable | Use | Default |
| --- | --- | --- |
| `data-xz-split` | On a box holding one `img`. The number is where the line rests, as a share of the width; 0 is all dots. | 0.4 |
| `data-xz-dots="light"` | Dots where the photo is light, for a pale subject on a dark background. Without it, dots gather where the photo is dark. | Dark |
| `data-xz-focus` | Which part of the photo stays in view, as two shares, like `object-position`. | 0.5 0.5 |
| `data-xz-no-push` | The dots ignore the pointer. | Push on |
| `--xz-split-paper`, `--xz-split-ink` | The paper and the dots' ink. | Cream, dark brown |
| `--xz-split-density` | How many dots, 0 to 1. | 0.95 |

The push follows a mouse or pen. With less motion the line is already in place, the dots stand still and the pointer does not stir them. Without WebGL, or with a photo from another site that does not allow it, the photo stays as it is.
