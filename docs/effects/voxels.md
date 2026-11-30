# Voxel relief

Effects › Pointer photo. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/voxels.html

> See also: [bead trail](https://xsenze-ui.vercel.app/docs/effects/beads.html), [voxel portrait](https://xsenze-ui.vercel.app/docs/effects/voxels-portrait.html) and [ink brush](https://xsenze-ui.vercel.app/docs/effects/ink.html).

The whole photo rebuilt in depth from a fine grid of cells drawn on the graphics card, so at rest it reads as the photo. The pointer casts a cone into the picture, and the cells inside it lift into dust: pulled towards the middle of the view, carried along with the pointer and curled by a slowly changing swirl. Dust turns from fine squares into soft round blobs as it speeds up, glows brighter the faster it goes, and grains brighter than white bloom into a soft glow, as a camera lens would show them. It grows as it comes towards you. A grain that slows down or travels too far fades out in 0.3 s and comes back home. A resting pointer keeps lifting dust, and the picture pans a little against the pointer, near things more than far ones. On a touch screen a finger stirs it while it is down.

How it works: each cell sits at a distance from a camera, taken from the photo (the edges near, the middle far, a little nearer where it is bright), and is one point drawn by a small shader. The script moves only the lifted cells, in world units and steps of at most 1/120 s: a pull towards the camera's axis, the pointer's sweep, a swirl from 3D noise and drag. A still layer behind keeps the picture whole while the dust is up. Without WebGL, or with a photo from another site that does not allow it, the photo stays as it is.

```html
<div class="xz-crt xz-crt--soft xz-crt--tape" data-xz-voxels style="aspect-ratio: 16 / 9; max-width: 48rem">
  <img src="assets/photos/lantern-alley.jpg" alt="Red and white paper lanterns over a narrow restaurant alley at night">
</div>
```
