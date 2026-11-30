# 2.5D scene

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/scene.html

Flat photos and words on layers at different depths, seen through one camera. The scene turns a little towards the pointer, so near layers move more than far ones. With `data-xz-scene="scroll"` the section grows tall, the view stays on screen, and the camera moves forward through the layers as the page scrolls: near layers pass by and fade, far ones come closer. It is the light, no-model stand-in for a 3D scene.

Each layer gets a depth in `data-xz-z`: 0 is the screen, negative numbers are further back. A far layer is scaled up so that, at rest, it fills the same space as a near one.

```html
<div data-xz-scene style="--xz-scene-height: 30rem; width: 100%">
  <div class="xz-scene__view">
    <div class="xz-scene__stage">
      <div class="xz-scene__layer" data-xz-z="-900"><img src="assets/photos/lane.jpg" alt=""></div>
      <div class="xz-scene__layer xz-scene__shade" data-xz-z="-500"></div>
      <div class="xz-scene__layer" data-xz-z="-300">
        <figure class="xz-scene__card xz-crt xz-crt--soft" style="--x: 6%; --y: 12%; --w: 26%"><img src="assets/photos/alley.jpg" alt="A night alley lit by one lamp"></figure>
        <figure class="xz-scene__card xz-crt xz-crt--soft" style="--x: 68%; --y: 50%; --w: 26%"><img src="assets/photos/night-street.jpg" alt="A street under neon signs"></figure>
      </div>
      <div class="xz-scene__layer" data-xz-z="-80">
        <div class="xz-corners" style="--xz-corners-color: #fff; padding: var(--xz-space-5) var(--xz-space-8); text-align: center">
          <p class="xz-overline" style="margin: 0 0 var(--xz-space-2)">Night school</p>
          <p class="xz-h1" style="margin: 0; text-transform: uppercase">Learn after dark</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

| Class or attribute | Use | Default |
| --- | --- | --- |
| `data-xz-scene` | On the outer box. `="scroll"` makes it tall, with a view that stays on screen while the camera moves. | Pointer only |
| `xz-scene__view`, `xz-scene__stage` | The window onto the scene, and the stage that turns and moves. |   |
| `xz-scene__layer`, `data-xz-z` | A layer and its depth in pixels; negative is further back. | 0 |
| `xz-scene__card` | A picture on a layer, placed with `--x`, `--y` and `--w`. | 10%, 10%, 30% |
| `xz-scene__shade` | A layer that darkens the edges, between photos and words. |   |
| `--xz-scene-height`, `--xz-scene-run` | Height of the view; how tall the scroll version is, which sets how slow the camera moves. | 32rem, 220svh |
| `data-xz-travel` | How far the camera moves in the scroll version, in pixels. | 600 |

The turn follows a mouse or pen, never touch. With less motion the scene is flat and still, and every layer stays readable.
