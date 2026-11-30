# Spacing and layout

Foundations › Type and space. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/spacing.html

Spacing uses a 4px base. Pick from the scale for every margin, padding and gap.

| Token | Value |
| --- | --- |
| `--xz-space-0` | 0 |
| `--xz-space-1` | 0.25rem |
| `--xz-space-2` | 0.5rem |
| `--xz-space-3` | 0.75rem |
| `--xz-space-4` | 1rem |
| `--xz-space-5` | 1.25rem |
| `--xz-space-6` | 1.5rem |
| `--xz-space-8` | 2rem |
| `--xz-space-10` | 2.5rem |
| `--xz-space-12` | 3rem |
| `--xz-space-16` | 4rem |
| `--xz-space-20` | 5rem |
| `--xz-space-24` | 6rem |
| `--xz-space-px` | 1px |
| `--xz-space-0-5` | 0.125rem |

## Breakpoints and containers

Styles are written mobile first. A breakpoint applies from its width upwards.

| Name | From | Container width | Typical device |
| --- | --- | --- | --- |

## Grid

The grid has 12 columns. A column is full width until you give it a span, and spans can change at each breakpoint: `xz-col-sm-6 xz-col-lg-3`. The gutter is 16px on phones and 24px from 768px.

```html
<div class="xz-grid">
  <div class="xz-col-12 xz-col-md-8"><div class="doc-box" style="width: 100%; height: 3rem">8</div></div>
  <div class="xz-col-12 xz-col-md-4"><div class="doc-box" style="width: 100%; height: 3rem">4</div></div>
  <div class="xz-col-6 xz-col-lg-3"><div class="doc-box" style="width: 100%; height: 3rem">3</div></div>
  <div class="xz-col-6 xz-col-lg-3"><div class="doc-box" style="width: 100%; height: 3rem">3</div></div>
  <div class="xz-col-6 xz-col-lg-3"><div class="doc-box" style="width: 100%; height: 3rem">3</div></div>
  <div class="xz-col-6 xz-col-lg-3"><div class="doc-box" style="width: 100%; height: 3rem">3</div></div>
</div>
```

For a row of equal cards that wraps by itself, use `xz-grid xz-grid--auto` and set the smallest card width with `--xz-grid-min`.

## Stack and row

`xz-stack` places items in a column and `xz-row` in a wrapping line. Set the gap with `xz-gap-1` to `xz-gap-8`.

## Aspect ratios

Give images and video a fixed shape so the page does not jump while they load.
