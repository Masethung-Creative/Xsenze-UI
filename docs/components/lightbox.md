# Gallery and lightbox

Components › Media. Page with live previews: https://xsenze-ui.vercel.app/docs/components/lightbox.html

Thumbnails that open a full-screen viewer. Use the arrows, the Left and Right keys, or a swipe to move between pictures. Without the script, each thumbnail is a plain link to the full picture.

```html
<div class="xz-gallery" data-xz-lightbox>
  <a href="media/cover-campus.svg" data-caption="Main campus, Bengaluru"><img src="media/cover-campus.svg" alt="Campus building" loading="lazy"></a>
  <a href="media/cover-analytics.svg" data-caption="Analytics lab with 40 seats"><img src="media/cover-analytics.svg" alt="Analytics lab" loading="lazy"></a>
  <a href="media/cover-design.svg" data-caption="Design studio"><img src="media/cover-design.svg" alt="Design studio" loading="lazy"></a>
  <a href="media/cover-code.svg" data-caption="Coding lab"><img src="media/cover-code.svg" alt="Coding lab" loading="lazy"></a>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-lightbox` | On a wrapper of links. Each link's `href` is the full picture. |
| `data-caption` | Caption shown under the picture. The thumbnail's `alt` text is used for the full picture. |
| `xz-gallery` | Optional grid of 4:3 thumbnails. |
