# Pixel preloader

Components › Loading. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/preloader.html

> See also: Part of the [loaders family](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--family): every loader side by side.

A cover for a page that needs a moment, such as one full of large photos: a pixel picture lights up square by square, with the word "Loading" and a thin bar, over a faint grid. With `data-xz-preloader="page"` it follows the page's pictures and fades out when the page has loaded. It tells screen readers it is loading, and "Ready" when done. Without the script it hides itself after six seconds, so it never blocks a page.

Here it sits inside a box with `xz-preloader--inline`, and waits for the buttons.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--xz-space-4); width: 100%">
  <div style="position: relative; height: 16rem; overflow: hidden; border-radius: var(--xz-radius-surface)">
    <div class="xz-preloader xz-preloader--inline" data-xz-preloader="manual" id="pl-ring">
      <p class="xz-preloader__label">Loading</p>
    </div>
  </div>
  <div class="xz-crt xz-crt--curve xz-crt--strong" data-theme="dark" style="position: relative; height: 16rem">
    <div class="xz-preloader xz-preloader--inline" data-xz-preloader="manual" id="pl-book" data-xz-pixels="000000000000000 011111101111110 010000101000010 010110101011010 010000101000010 010110101011010 010000101000010 010110101011010 011111101111110 000000111000000">
      <p class="xz-preloader__label">Loading lessons</p>
    </div>
  </div>
</div>
<div style="display: flex; justify-content: center; gap: var(--xz-space-3); margin-top: var(--xz-space-4)">
  <button class="xz-btn xz-btn--primary" type="button" id="pl-play">Play</button>
  <button class="xz-btn" type="button" id="pl-reset">Reset</button>
</div>
```

## For a whole page

Put it first in the body. It covers the screen and fades out by itself.

```html
<div class="xz-preloader" data-xz-preloader="page" data-theme="dark">
  <p class="xz-preloader__label">Loading</p>
</div>
```

| Attribute or method | Use | Default |
| --- | --- | --- |
| `data-xz-preloader="page"` | Follows the page's pictures; fades out when the page has loaded | page |
| `data-xz-preloader="manual"` | Waits for `el.xzPreloader.set(0.4)` and `el.xzPreloader.done()`. `reset()` starts again. |   |
| `data-xz-pixels` | The picture: rows of 0 and 1, split by spaces | A ring with a dot |
| `data-xz-min` | Shortest time on screen for a page, in milliseconds, so it never just flashes | 600 |
| `data-xz-done-label` | Words said when loading ends | Ready |
| `xz-preloader--inline` | Fills its nearest positioned box instead of the screen |   |
| `xz:loaded` | Fired when it is done |   |
