# Announcement pill

Effects › Parts for pages. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/announce.html

The small link above a hero title that points to news: a tag, a few words and an arrow. `xz-announce--glow` sends a light around its edge.

```html
<div class="xz-stack xz-gap-3" style="align-items: center; width: 100%">
  <a class="xz-announce" href="#announce"><span class="xz-announce__tag">New</span><span class="xz-announce__text">Admissions for 2027 are open</span><i data-xz-icon="arrow-right" data-size="sm"></i></a>
  <a class="xz-announce xz-announce--glow" href="#announce"><span class="xz-announce__tag">Live</span><span class="xz-announce__text">Results for Class 10 are out</span><i data-xz-icon="arrow-right" data-size="sm"></i></a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-announce` | On a link. |
| `xz-announce__tag` | The short tag at the start. |
| `xz-announce__text` | The words; they cut off with an ellipsis on a narrow screen. |
| `xz-announce--glow` | A light that runs around the edge. |

CSS only. The glow stands still with less motion.
