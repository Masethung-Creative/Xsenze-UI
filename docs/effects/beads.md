# Bead trail

Effects › Pointer photo. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/beads.html

> See also: the **bead trail** keeps the photo and boils beads up only where the pointer passes, the [voxel relief](https://xsenze-ui.vercel.app/docs/effects/voxels.html) rebuilds the whole photo in depth from beads, the [voxel portrait](https://xsenze-ui.vercel.app/docs/effects/voxels-portrait.html) builds a subject from cubes in front of a grid, and the [ink brush](https://xsenze-ui.vercel.app/docs/effects/ink.html) wears the photo away in a rough stroke.

Move the pointer across the photo. Where it passes, the picture boils up into glossy beads in its own colours, as if dust were stirred out of it: the beads follow the pointer's path, stretch with its speed, drift, slow down and settle back into the photo. A pointer that rests keeps a swell of beads under it, and coming into the photo sends one ring outwards. Away from the pointer the photo stays as it is.

How it works: the photo is split into a grid of cells, each with the colour under it. The pointer is smoothed, and its speed pushes the cells within `data-xz-radius` along its path. Each cell then moves, slows down and is pulled home; one pushed too far starts again at home and fades back in, so the picture never tears. Only stirred cells are drawn, so a still photo costs nothing.

```html
<div class="xz-crt xz-crt--soft" data-xz-beads data-xz-sway style="aspect-ratio: 16 / 9; max-width: 48rem">
  <img src="assets/photos/lantern-alley.jpg" alt="Red and white paper lanterns over a narrow restaurant alley at night">
</div>
```

## Sway

A smaller pointer effect that goes with it: `data-xz-sway` lets the photo drift a few pixels towards the pointer, like looking through a window. The [text scramble](https://xsenze-ui.vercel.app/docs/effects/scramble.html) for links is in Text and numbers.

| Attribute | Use | Default |
| --- | --- | --- |
| `data-xz-beads` | On a box holding one `img`, such as a closing section or an old-TV screen. |   |
| `data-xz-cell` | Size of one bead, in pixels (4 or more). Smaller is finer and costs more. | 9 |
| `data-xz-radius` | How far around the pointer the photo is stirred, in pixels. | 110 |
| `data-xz-push` | How hard the pointer pushes; 0.5 is gentler, 2 throws beads further. | 1 |
| `data-xz-no-wave` | No ring when the pointer comes in. | Ring on |
| `data-xz-sway="12"` | The photo drifts towards the pointer, up to this many pixels. | 12 |

Both follow a mouse or pen, never touch, and stand still with less motion. The bead trail reads the photo's pixels, so the photo must come from your own site or allow it (CORS); otherwise it stays plain.
