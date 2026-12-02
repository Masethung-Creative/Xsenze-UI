# Link preview

Effects › Parts for pages. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/link-preview.html

A [hover card](https://xsenze-ui.vercel.app/docs/components/hover-card.html) that shows what a link opens: a picture, a title, a line and the address. It opens after the pointer rests on the link, or on keyboard focus.

```html
<p class="xz-body">Read about the <span class="xz-hovercard" data-xz-hovercard><a class="xz-link" href="#link-preview">annual science fair</a><span class="xz-hovercard__panel xz-linkpreview"><img src="media/cover-analytics.svg" alt=""><span class="xz-linkpreview__body"><strong>Science fair 2026</strong><span class="xz-small xz-text-muted">Forty projects, from water filters to a solar oven.</span><span class="xz-linkpreview__url">sunrise.school/news/science-fair</span></span></span></span> before you visit.</p>
```

| Class or attribute | Use |
| --- | --- |
| `xz-linkpreview` | On the hover card's panel. |
| `xz-linkpreview__body` | Holds the title, line and address under the picture. |
| `xz-linkpreview__url` | The address, in small mono. |

The preview repeats what the page behind the link says, so nothing is lost on touch screens, where a tap simply follows the link.
