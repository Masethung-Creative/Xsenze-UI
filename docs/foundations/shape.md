# Shape and depth

Foundations › Shape and motion. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/shape.html

Corners, borders, shadows, layers, opacity and blur. Together they say how a part is cut and how far it sits above the page.

## Radius

Components use a 4px corner: buttons, inputs and badges through `radius-control`, cards and dialogs through `radius-surface`. The rest of the scale exists for avatars, chips and products that choose a different look.

## Border width

Borders are 1px. Use 2px for the active tab and 4px for the edge of an alert.

## Elevation

The kit is flat. Borders separate surfaces, and shadows are kept for things that float above the page: menus, toasts, modals.

| Token | Use |
| --- | --- |
| `--xz-shadow-xs`, `--xz-shadow-sm` | Raised cards |
| `--xz-shadow-md` | Dropdown menus, combobox lists |
| `--xz-shadow-lg` | Toasts |
| `--xz-shadow-xl` | Modals and drawers |

## Layers

Use these z-index tokens so overlays always stack in the same order.

| Token | Value |
| --- | --- |
| `--xz-z-base` | 0 |
| `--xz-z-raised` | 10 |
| `--xz-z-sticky` | 1000 |
| `--xz-z-dropdown` | 1100 |
| `--xz-z-overlay` | 1300 |
| `--xz-z-modal` | 1400 |
| `--xz-z-toast` | 1500 |
| `--xz-z-tooltip` | 1600 |

## Opacity

## Blur

`xz-glass` gives a bar that floats over content a frosted background. Where the browser cannot blur, it falls back to a solid surface. Tokens: `--xz-blur-sm` 4px, `-md` 8px, `-lg` 16px, `-xl` 24px.
