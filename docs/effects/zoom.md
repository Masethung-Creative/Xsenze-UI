# Hover zoom

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/zoom.html

A picture that grows a little inside its frame on hover or focus, with its caption sliding up, for a gallery of links.

```html
<div class="xz-grid" style="width: 100%">
  <a class="xz-zoom xz-col-12 xz-col-md-6" href="#zoom" style="aspect-ratio: 16 / 10"><img src="media/cover-campus.svg" alt=""><span class="xz-zoom__caption"><strong>Main campus</strong><br><span class="xz-small">Bengaluru · 1,200 students</span></span></a>
  <a class="xz-zoom xz-col-12 xz-col-md-6" href="#zoom" style="aspect-ratio: 16 / 10"><img src="media/cover-design.svg" alt=""><span class="xz-zoom__caption"><strong>Design studio</strong><br><span class="xz-small">Open every Saturday</span></span></a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-zoom` | On a link or box with an `img` inside. Give it a shape with `aspect-ratio`. |
| `xz-zoom__caption` | The caption that slides up over a dark fade. |

CSS only. With less motion the picture stays still and the caption shows.
