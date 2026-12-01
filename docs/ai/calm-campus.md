# Look: Calm campus

> Light, quiet pages for colleges, schools and institutes: lots of white, one brand colour, clear numbers and no showy motion.

Use it for admissions, course pages and institute sites, where parents and students need to find fees, dates and contacts fast.

## Settings

- Theme: `data-theme="light"` on `html`, with the theme button so dark is one click away.
- Brand: one calm colour set on `--xz-accent` and its partners (see https://xsenze-ui.vercel.app/docs/theming.md), such as a deep teal or navy. Keep the orange second accent for small highlights only.
- Corners: `--xz-radius-control: var(--xz-radius-lg)`, `--xz-radius-surface: 12px`.
- Type: the kit's fonts. Headings at the sizes of `xz-h1` and `xz-h2`, never larger on phones.

## Build with

- Hero 1 without its flow, or a plain `xz-hero` with one picture: https://xsenze-ui.vercel.app/docs/sections/hero-1.md
- Social proof 1 for numbers parents trust (students placed, years running): https://xsenze-ui.vercel.app/docs/sections/social-proof-1.md
- Features 1 with one demo at most, Call to action 1, Footer 1.
- Tables, cards and badges from Components for fees and batches.

## Do

- Put fees, dates and a phone number in the first two screens.
- Use `xz-badge` for status (Open, Few seats, Closed) with words, not colour alone.

## Do not

- Use the effects file. Use one reveal at most per section.
- Use more than one accent colour.
