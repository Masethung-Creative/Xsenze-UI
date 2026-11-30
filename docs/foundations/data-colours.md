# Data colours

Foundations › Colour. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/data-colours.html

Eight colours for charts, one per series. Use them in order, so a chart with two series always uses the first two. Each one has a light and a dark value and reaches 3:1 against the surface.

| Token | Light | Dark |
| --- | --- | --- |
| `--xz-viz-1` | #db5200 | #ff8a33 |
| `--xz-viz-2` | #2563eb | #60a5fa |
| `--xz-viz-3` | #16a34a | #4ade80 |
| `--xz-viz-4` | #9333ea | #c084fc |
| `--xz-viz-5` | #0891b2 | #22d3ee |
| `--xz-viz-6` | #db2777 | #f472b6 |
| `--xz-viz-7` | #a16207 | #facc15 |
| `--xz-viz-8` | #737373 | #a3a3a3 |

**Do**

- Label each series in the chart or its legend, so colour is never the only clue.
- Use one colour in lighter and darker steps when the data is a single scale, such as low to high.
- Keep green and red for good and bad only when that is what the data means.

**Do not**

- Use more than eight series in one chart. Group the small ones as "Other".
- Use the status colours as series colours next to real statuses.
