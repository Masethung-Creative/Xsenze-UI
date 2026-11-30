# Old-TV screen

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/crt.html

Lays scan lines, dark corners and moving grain over a picture, a video or a whole section, so it looks like it plays on an old television. The layers never catch the pointer, and the grain stands still when motion is off. Put words over the picture in `xz-crt__over`: they sit under the lines, as part of the screen.

```html
<div class="xz-crt" style="aspect-ratio: 16 / 9; max-width: 44rem">
  <img src="assets/photos/night-street.jpg" alt="A city street at night under red and blue neon signs" loading="lazy">
  <div class="xz-crt__over">
    <p class="xz-overline">Now showing</p>
    <p class="xz-h2" style="margin: 0">Night shift</p>
  </div>
</div>
```

## Strength

Soft for long reading next to the picture, the default for most uses, strong for a full-screen moment.

```html
<div class="doc-crt-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: var(--xz-space-4); width: 100%">
  <figure style="margin: 0"><div class="xz-crt xz-crt--soft" style="aspect-ratio: 4 / 3"><img src="assets/photos/alley.jpg" alt="" loading="lazy"></div><figcaption class="xz-caption">xz-crt--soft</figcaption></figure>
  <figure style="margin: 0"><div class="xz-crt" style="aspect-ratio: 4 / 3"><img src="assets/photos/alley.jpg" alt="" loading="lazy"></div><figcaption class="xz-caption">xz-crt</figcaption></figure>
  <figure style="margin: 0"><div class="xz-crt xz-crt--strong" style="aspect-ratio: 4 / 3"><img src="assets/photos/alley.jpg" alt="" loading="lazy"></div><figcaption class="xz-caption">xz-crt--strong</figcaption></figure>
</div>
```

## Curved glass, fringing, flicker, tape and film

Add them one by one. Fringing gives words a red and a blue edge; keep it to big titles, where it does not hurt reading.

```html
<div class="xz-crt xz-crt--curve xz-crt--flicker xz-crt--tape" style="aspect-ratio: 16 / 9; max-width: 44rem">
  <img src="assets/photos/alley.jpg" alt="A narrow stone alley at night, lit by one street lamp" loading="lazy">
  <div class="xz-crt__over xz-crt--fringe">
    <p class="xz-h1" style="margin: 0; text-transform: uppercase">Channel 03</p>
  </div>
</div>
```

| Class | Use |
| --- | --- |
| `xz-crt` | On the box that holds the picture, video or section. A picture or video inside fills it. |
| `xz-crt__over` | Words over the picture, centred, on a shade that keeps them readable. `xz-crt__over--start` puts them at the bottom start corner, with the shade rising from there. `--xz-crt-shade` sets how dark the shade is (0.45). |
| `xz-crt--soft`, `xz-crt--strong` | Weaker or stronger lines, grain and corners. |
| `xz-crt--curve` | Rounded corners with a shadow inside the edge. |
| `xz-crt--cover` | The picture fills the box behind the words, and the words set the height, so a long title never spills out on a phone. Give the box a `min-height`. |
| `xz-crt--fringe` | Red and blue edges on the words inside. |
| `xz-crt--flicker` | The brightness dips now and then. Stops with less motion. |
| `xz-crt--film` | Warm film instead of a tube: no scan lines, finer grain, a slightly warmer picture, and a black frame with rounded, bulging corners and soft dark edges, drawn by the effects script. Pairs with the [ink brush](https://xsenze-ui.vercel.app/docs/effects/ink.html). |
| `xz-crt--tape` | Worn video tape: short white dropouts, a soft bar of light rolling down every twelve seconds and now and then a tracking slip, drawn by the effects script over the picture and under the words. Over a voxel picture the rows the bar crosses also shake. Stops with less motion. |
