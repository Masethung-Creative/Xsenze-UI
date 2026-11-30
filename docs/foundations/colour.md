# Colour

Foundations › Colour. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/colour.html

> See also: themes are in [Get started](https://xsenze-ui.vercel.app/docs/getting-started.html#themes), the [paper colours](https://xsenze-ui.vercel.app/docs/effects/paper.html) in the effects pack, and colour tools in [Tools](https://xsenze-ui.vercel.app/docs/tools/colour.html).

The palette is black and white on pure grey neutrals, one orange for highlights, and four status colours. Use the **theme tokens** in your styles, not the raw palette, so your screen works in both themes.

## Brand

`brand-500` is the brand orange. It is the logo colour and the second accent: use it for small highlights and data, such as a featured tag or one series in a chart. Main actions are black in the light theme and white in the dark theme, not orange.

| Token | Value |
| --- | --- |
| `--xz-brand-50` | #fff5eb |
| `--xz-brand-100` | #ffe8d1 |
| `--xz-brand-200` | #ffcfa3 |
| `--xz-brand-300` | #ffae6b |
| `--xz-brand-400` | #ff8a33 |
| `--xz-brand-500` | #ff6300 |
| `--xz-brand-600` | #db5200 |
| `--xz-brand-700` | #a83e00 |
| `--xz-brand-800` | #853200 |
| `--xz-brand-900` | #5e2400 |
| `--xz-brand-950` | #381500 |

## Neutrals

| Token | Value |
| --- | --- |
| `--xz-neutral-50` | #fafafa |
| `--xz-neutral-100` | #f5f5f5 |
| `--xz-neutral-200` | #e5e5e5 |
| `--xz-neutral-300` | #d4d4d4 |
| `--xz-neutral-400` | #a3a3a3 |
| `--xz-neutral-500` | #737373 |
| `--xz-neutral-600` | #525252 |
| `--xz-neutral-700` | #404040 |
| `--xz-neutral-800` | #262626 |
| `--xz-neutral-900` | #171717 |
| `--xz-neutral-950` | #0a0a0a |

## Status

Green means success, amber means warning, rose means error or a destructive action, blue means information. Rose is used for errors because it stays clearly different from the brand orange.

| Token | Value |
| --- | --- |
| `--xz-green-100` | #dcfce7 |
| `--xz-green-300` | #86efac |
| `--xz-green-400` | #4ade80 |
| `--xz-green-500` | #22c55e |
| `--xz-green-700` | #15803d |
| `--xz-green-800` | #166534 |

| Token | Value |
| --- | --- |
| `--xz-amber-100` | #fef3c7 |
| `--xz-amber-300` | #fcd34d |
| `--xz-amber-400` | #fbbf24 |
| `--xz-amber-500` | #f59e0b |
| `--xz-amber-700` | #b45309 |
| `--xz-amber-800` | #92400e |

| Token | Value |
| --- | --- |
| `--xz-rose-100` | #ffe4e6 |
| `--xz-rose-300` | #fda4af |
| `--xz-rose-400` | #fb7185 |
| `--xz-rose-500` | #f43f5e |
| `--xz-rose-600` | #e11d48 |
| `--xz-rose-700` | #be123c |

| Token | Value |
| --- | --- |
| `--xz-blue-100` | #dbeafe |
| `--xz-blue-300` | #93c5fd |
| `--xz-blue-400` | #60a5fa |
| `--xz-blue-500` | #3b82f6 |
| `--xz-blue-600` | #2563eb |
| `--xz-blue-700` | #1d4ed8 |

## Theme tokens

These names describe a job, and each one has a light and a dark value. The swatches show the theme that is active now. Use the button in the top bar to switch.

## Surfaces

| Token | Light | Dark |
| --- | --- | --- |
| `--xz-bg` | #fafafa | #0a0a0a |
| `--xz-surface` | #ffffff | #171717 |
| `--xz-surface-2` | #f5f5f5 | #262626 |
| `--xz-surface-3` | #e5e5e5 | #404040 |
| `--xz-inverse` | #171717 | #fafafa |
| `--xz-overlay` | rgba(10, 10, 10, 0.55) | rgba(0, 0, 0, 0.7) |

## Text

| Token | Light | Dark |
| --- | --- | --- |
| `--xz-text` | #0a0a0a | #fafafa |
| `--xz-text-muted` | #525252 | #a3a3a3 |
| `--xz-text-subtle` | #666666 | #9a9a9a |
| `--xz-accent-text` | #171717 | #fafafa |
| `--xz-on-accent` | #fafafa | #171717 |
| `--xz-on-inverse` | #fafafa | #171717 |

## Borders

| Token | Light | Dark |
| --- | --- | --- |
| `--xz-border` | #d4d4d4 | rgba(255, 255, 255, 0.12) |
| `--xz-border-control` | #8a8a8a | #737373 |
| `--xz-border-strong` | #0a0a0a | #fafafa |
| `--xz-focus` | #171717 | #d4d4d4 |

## Interaction states

The main fill shifts one step toward grey on hover and one more when pressed, and its label stays readable in every state. Disabled controls use the two disabled tokens and no brand colour.

| Token | Light | Dark |
| --- | --- | --- |
| `--xz-accent` | #171717 | #fafafa |
| `--xz-accent-hover` | #404040 | #e5e5e5 |
| `--xz-accent-active` | #525252 | #d4d4d4 |
| `--xz-accent-strong` | #171717 | #fafafa |
| `--xz-accent-soft` | #f5f5f5 | rgba(255, 255, 255, 0.1) |
| `--xz-accent-border` | #d4d4d4 | rgba(255, 255, 255, 0.3) |
| `--xz-accent-2` | #ff6300 | #ff6300 |
| `--xz-accent-2-text` | #a83e00 | #ff8a33 |
| `--xz-accent-2-soft` | #fff5eb | rgba(255, 99, 0, 0.16) |
| `--xz-accent-2-border` | #ffcfa3 | rgba(255, 99, 0, 0.45) |
| `--xz-disabled-bg` | #e5e5e5 | #262626 |
| `--xz-disabled-text` | #a3a3a3 | #737373 |

## Status tokens

Each status has a fill, a text colour for use on plain surfaces, a soft background and a border.

| Token | Light | Dark |
| --- | --- | --- |
| `--xz-success` | #15803d | #22c55e |
| `--xz-success-text` | #166534 | #4ade80 |
| `--xz-success-soft` | #dcfce7 | rgba(34, 197, 94, 0.14) |
| `--xz-success-border` | #86efac | rgba(34, 197, 94, 0.4) |
| `--xz-warning` | #f59e0b | #f59e0b |
| `--xz-warning-text` | #92400e | #fbbf24 |
| `--xz-warning-soft` | #fef3c7 | rgba(245, 158, 11, 0.14) |
| `--xz-warning-border` | #fcd34d | rgba(245, 158, 11, 0.4) |
| `--xz-danger` | #e11d48 | #f43f5e |
| `--xz-danger-text` | #be123c | #fb7185 |
| `--xz-danger-soft` | #ffe4e6 | rgba(244, 63, 94, 0.14) |
| `--xz-danger-border` | #fda4af | rgba(244, 63, 94, 0.4) |
| `--xz-info` | #2563eb | #3b82f6 |
| `--xz-info-text` | #1d4ed8 | #60a5fa |
| `--xz-info-soft` | #dbeafe | rgba(59, 130, 246, 0.16) |
| `--xz-info-border` | #93c5fd | rgba(59, 130, 246, 0.4) |

## Contrast

Text pairs meet 4.5:1 and control outlines and focus rings meet 3:1 in both themes. `npm run check` tests every pair and fails if one drops below the limit.

**Do**

- Pair `on-accent` with `accent`, and `on-accent-2` (dark) with the orange `accent-2`.
- Use `accent-text` for links and `accent-2-text` for orange text.
- Pair colour with an icon or a word for status.

**Do not**

- Put white text on the brand orange. It fails AA.
- Use the orange `accent-2` as a text colour on light surfaces.
- Use colour alone to show an error.

## Gradients

The kit is flat, so a gradient stands out. Use at most one per screen, for a hero band or a featured card.

| Class | Token | Use |
| --- | --- | --- |
| `xz-gradient-brand` | `--xz-gradient-brand` | Orange band. Text on it is dark. |
| `xz-gradient-ink` | `--xz-gradient-ink` | Near-black band. Text on it is light. |
| `xz-scrim` | `--xz-gradient-scrim` | Darkens the lower part of a photo so light text on it stays readable. |
