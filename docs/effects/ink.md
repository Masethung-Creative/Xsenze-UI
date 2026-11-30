# Ink brush

Effects › Pointer photo. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/ink.html

> See also: [bead trail](https://xsenze-ui.vercel.app/docs/effects/beads.html), [voxel relief](https://xsenze-ui.vercel.app/docs/effects/voxels.html) and [voxel portrait](https://xsenze-ui.vercel.app/docs/effects/voxels-portrait.html).

Move the pointer over the photo: it wears away in a rough ink stroke along the pointer's path, and the same picture shows underneath as grey dust on near black. The stroke has torn edges, not round ones, and fades back to the photo in two seconds. The photo carries a fine film grain that moves 24 times a second.

How it works: the pointer paints its path into a small grid, 192 cells across, as a line with a soft edge. Every cell fades a little each frame. On the graphics card the grid wears the photo through three layers of noise, which tear the edge of the stroke. Only a small grid is updated, so it stays light. Without WebGL, or with a photo from another site that does not allow it, the photo stays as it is.

```html
<div class="xz-crt xz-crt--film" data-xz-ink style="aspect-ratio: 16 / 9; max-width: 48rem">
  <img src="assets/photos/apartment.jpg" alt="A quiet living room with a brick wall, a grey sofa, a yellow armchair and a desk lamp">
</div>
```

| Attribute | Use | Default |
| --- | --- | --- |
| `data-xz-ink` | On a box holding one `img`. |   |
| `data-xz-radius` | Half the stroke's width, in pixels. | 0.15 of the height |
| `data-xz-softness` | How soft the stroke's edge is, 0.05 to 1 of its half width. | 0.6 |
| `data-xz-trail` | How long the stroke takes to fade, in seconds. | 2 |
| `data-xz-rough` | How torn the edge is, 0 (smooth) to 1. | 0.7 |
| `data-xz-grain` | How strong the film grain is; 0 turns it off. | 0.3 |

It follows a mouse or pen, and a finger while it is down; the page still scrolls up and down over it. With less motion the photo stands still and nothing wears away. The photo stays in the page under the canvas, so screen readers still read its `alt`.
