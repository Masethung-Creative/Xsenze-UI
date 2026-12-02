# Browser frame

Effects › Mockups. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/browser.html

A browser window with its address, around a screenshot or a live part, to show a product the way people will see it.

```html
<div class="xz-browser" style="width: min(100%, 36rem)">
  <div class="xz-browser__bar"><span class="xz-browser__url">school.example.com/fees</span></div>
  <div class="xz-browser__body"><img src="media/cover-finance.svg" alt="The fees screen" width="800" height="450"></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-browser` | The window. |
| `xz-browser__bar` | The top bar with its three dots. |
| `xz-browser__url` | The address. |
| `xz-browser__body` | Holds a picture or live markup. |

CSS only.
