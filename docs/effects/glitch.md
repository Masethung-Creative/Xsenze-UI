# Glitch band

Effects › Pictures. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/glitch.html

For a moment, a few thin bands of a picture or a title slide sideways with a red and blue split, like a bad signal. It plays when the pointer arrives or the part gets focus, now and then while it is on screen with `data-xz-glitch="auto"`, or only when your script calls `el.xzGlitch.run()` with `data-xz-glitch="manual"`. It never plays with less motion.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--xz-space-4); width: 100%; align-items: center">
  <div class="xz-crt xz-crt--soft" data-xz-glitch style="aspect-ratio: 4 / 3"><img src="assets/photos/night-street.jpg" alt="A city street at night under neon signs"></div>
  <div style="display: grid; place-items: center; gap: var(--xz-space-4)">
    <p class="xz-h2" data-xz-glitch="auto" style="margin: 0; text-transform: uppercase">Signal lost</p>
    <button class="xz-btn" type="button" id="gl-run">Run the glitch</button>
  </div>
</div>
```

| Attribute | Use |
| --- | --- |
| `data-xz-glitch` | On a picture box or a title. Plays on hover and focus. |
| `data-xz-glitch="auto"` | Plays every few seconds while on screen. Use one per screen at most. |
| `data-xz-glitch="manual"`, `el.xzGlitch.run()` | Plays only when your script asks, for example when a slide changes. |
