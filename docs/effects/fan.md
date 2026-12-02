# Fan

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/fan.html

Up to five pictures or cards in a neat pile that spread out into a fan on hover or keyboard focus, for a team, a set of courses or the best of a portfolio.

```html
<div class="xz-fan" style="width: 100%">
  <a href="#fan" aria-label="Campus"><img src="media/cover-campus.svg" alt=""></a>
  <a href="#fan" aria-label="Design studio"><img src="media/cover-design.svg" alt=""></a>
  <a href="#fan" aria-label="Fees and finance"><img src="media/cover-finance.svg" alt=""></a>
  <a href="#fan" aria-label="Reports"><img src="media/cover-analytics.svg" alt=""></a>
  <a href="#fan" aria-label="Code club"><img src="media/cover-code.svg" alt=""></a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-fan` | On the holder. Each child, up to five, is a picture or a card. |
| `is-open` | Keeps it spread. |
| `--xz-fan-width` | Width of each child (9rem, less on a phone). |
| `--xz-fan-spread` | How far apart they spread, as a share of a width (48%). |

With less motion the pile spreads at once.
