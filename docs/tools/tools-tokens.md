# Design tokens

Tools › Start here. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/tools-tokens.html

The pack adds no colours, fonts or corners of its own. Every part draws on the kit's tokens, so a theme made on the [Create](https://xsenze-ui.vercel.app/docs/create.html) page changes the tools too. Switch the preview to light or dark to see the colours the tools use in each theme.

| Style | Tokens |
| --- | --- |
| Hairlines between rows and cells | `--xz-border`, drawn as 1px gaps |
| Panels, title bars and stages | `--xz-surface`, `--xz-surface-2`, `--xz-surface-3` |
| The chosen cell and the main action | `--xz-accent` with `--xz-on-accent` |
| Highlights: fader handle, open menu, chosen page, dual list choice | `--xz-accent-2`, `--xz-accent-2-soft` |
| Corners | `--xz-radius-surface`, `--xz-radius-control` |
| Numbers, values and code | `--xz-font-mono` with tabular figures |
| Titles, labels and big numbers | `--xz-font-display`, `--xz-letter-spacing-label` |
| States | `--xz-success`, `--xz-warning`, `--xz-danger`, `--xz-info` and their `-text` and `-soft` forms |
| Focus | `--xz-focus`, drawn inside cells so it is never cut off |
| Motion | `--xz-duration-*`, `--xz-ease-out`; still with less motion or the page's motion button off |
| Touch | Rows and keys grow to `--xz-control-touch` (44px) on touch screens |

## Settings per part

Set these on a part, or on a parent, to change one instance.

| Custom property | Part | Default |
| --- | --- | --- |
| `--xz-panel-row`, `--xz-panel-pad` | Panel row height and side space | 3rem, 1rem (`xz-panel--compact`: 2.5rem, 0.75rem) |
| `--xz-cols` | Cells per line in `xz-panel__cells` | 2 |
| `--xz-split` | Size of the first pane in a split view | 50% |
| `--xz-fader-track` | The fader's track, such as a colour ramp | Filled to the value |
| `--xz-numfield-width` | Width of the number in a number field | 4ch |
| `--xz-readout-size` | Height of a readout's digits | 2.5rem |
| `--xz-loader-cell`, `--xz-loader-step` | Pixel loader cell size and speed | 0.375rem, 120ms |
| `--xz-level` | Bar under a reading | none |
| `--xz-value` | Width of a change bar | 100% |
| `--xz-ratio` | Shape of a measure box, page or stage, such as `210 / 297` | auto, A4 for pages |
| `--xz-page-width` | Page strip thumbnail width | 5.5rem |
| `--xz-swatch`, `--xz-swatch-height` | A swatch's colour and height | none, 3.5rem |
| `--xz-paper-stage` | Height of the paper stage. The page is fitted inside it, so the stage never changes size | 21rem |
| `--xz-paper-scale` | Share of the stage the page fills, for a zoom control (0.1 to 1) | 1 |
| `--xz-duallist-height` | Height of each list in a dual list. Long lists scroll inside it | 13.75rem |
| `--xz-mathpad-cols` | Keys per line on the maths keypad | 6 |
