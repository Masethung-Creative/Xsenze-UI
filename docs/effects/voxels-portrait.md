# Voxel portrait

Effects › Pointer photo. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/voxels-portrait.html

> See also: [bead trail](https://xsenze-ui.vercel.app/docs/effects/beads.html), [voxel relief](https://xsenze-ui.vercel.app/docs/effects/voxels.html) and [ink brush](https://xsenze-ui.vercel.app/docs/effects/ink.html).

A head or an object, cut from a dark background and built from small rounded cubes in depth, in front of a curved grid. Where the outline crosses the grid, its squares break into smaller and smaller ones. The first time it shows, it builds itself from the nearest point back, with a teal edge running through it. The pointer does nothing until it is half built; coming in after that sends one gentle ring outwards (`data-xz-no-wave` turns it off). It drifts a little on its own and turns with the pointer. A moving pointer pushes the cubes near it along its path: a slow one carries a shimmering disc of cubes with rainbow edges, a fast one throws a burst of streaks, and the picture closes behind it.

How it works: like the voxel relief, with cubes. Cells darker than `data-xz-threshold` are background and are left out; the rest are rounded like a head, so the middle comes forward, and lit from the top left. A pushed cube is pulled home; one pushed past its own limit starts again at home and fades in. Use a photo with a dark, plain background, and add `xz-crt--tape` for the worn tape over it.

```html
<div class="xz-crt xz-crt--curve xz-crt--tape" data-xz-voxels="portrait" style="aspect-ratio: 16 / 10; max-width: 48rem">
  <img src="assets/photos/bust.jpg" alt="A marble head of a bearded man with curly hair, on black">
</div>
```

| Attribute | Use | Default |
| --- | --- | --- |
| `data-xz-voxels` | On a box holding one `img`: the relief variant, the photo as beads in depth. `data-xz-voxels="relief"` is the same. |   |
| `data-xz-voxels="portrait"` | The portrait variant: the subject as cubes in front of a curved grid. |   |
| `data-xz-cell` | Size of one cell or cube, in pixels (3 or more). | 4, portrait about a hundredth of the height |
| `data-xz-relief` | How deep the picture is; 0 is flat, 2 is twice as deep. | 1 |
| `data-xz-pan` | Relief: how far the picture pans against the pointer; 0 keeps it still. | 1 |
| `data-xz-tilt` | Portrait: how far the view turns with the pointer, in degrees. | 9 |
| `data-xz-radius` | How far around the pointer cells are moved, in pixels on screen. | A fifth of the height (an eighth with a finger), portrait 0.15 of it |
| `data-xz-push` | How hard the pointer pushes. | 1 |
| `data-xz-shimmer` | Portrait: how much rainbow colour pushed cubes catch, 0 to 1. | 1 |
| `data-xz-threshold` | Portrait: how dark the background is, 0 to 1. Darker cells are left out. | 0.1 |
| `data-xz-grid` | Portrait: size of the grid squares behind, in pixels. | 48 |
| `data-xz-no-reveal` | Portrait: show it whole at once, without building from the front. | Builds over 3 s |
| `data-xz-no-wave` | Portrait: no ring when the pointer comes in. | Ring on |

Both follow a mouse or pen; the relief also follows a finger while it is down, and the page still scrolls up and down over it. With less motion the picture stands still in depth, shows whole at once and nothing moves. The photo stays in the page, hidden under the canvas, so screen readers still read its `alt`.
