# Water reflection

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/water.html

The bottom of a photo becomes water: it mirrors the part above it, a little darker, and ripples. It runs only while the photo is on screen, and with less motion the water is still. `data-xz-ripple="0.3"` sets the share of the height under water, from 0.1 to 0.6.

```html
<div class="xz-crt xz-crt--soft" data-xz-ripple="0.35" style="aspect-ratio: 16 / 9; max-width: 44rem">
  <img src="assets/photos/night-street.jpg" alt="A city street at night under neon signs, reflected in water at the bottom">
</div>
```
