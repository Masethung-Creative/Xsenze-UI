# Avatars

Components › Labels and status. Page with live previews: https://xsenze-ui.vercel.app/docs/components/avatars.html

Use an avatar to represent a person or a team. Show a photo when there is one, and fall back to one or two initials.

```html
<span class="xz-avatar xz-avatar--lg" role="img" aria-label="Meera Iyer">MI</span>
```

## Sizes

```html
<span class="xz-avatar xz-avatar--xs" aria-hidden="true">AK</span>
<span class="xz-avatar xz-avatar--sm" aria-hidden="true">AK</span>
<span class="xz-avatar" aria-hidden="true">AK</span>
<span class="xz-avatar xz-avatar--lg" aria-hidden="true">AK</span>
<span class="xz-avatar xz-avatar--xl" aria-hidden="true">AK</span>
```

## Shape and colour

```html
<span class="xz-avatar" role="img" aria-label="Meera Iyer">MI</span>
<span class="xz-avatar xz-avatar--round" role="img" aria-label="Rohan Deshmukh">RD</span>
<span class="xz-avatar xz-avatar--accent" role="img" aria-label="Sana Qureshi">SQ</span>
<span class="xz-avatar xz-avatar--accent xz-avatar--round" role="img" aria-label="Vikram Singh">VS</span>
<span class="xz-avatar" role="img" aria-label="Guest"><i data-xz-icon="user"></i></span>
```

## Status

```html
<span class="xz-avatar" role="img" aria-label="Meera Iyer, online">MI<span class="xz-avatar__status"></span></span>
<span class="xz-avatar" role="img" aria-label="Rohan Deshmukh, away">RD<span class="xz-avatar__status xz-avatar__status--away"></span></span>
<span class="xz-avatar" role="img" aria-label="Sana Qureshi, offline">SQ<span class="xz-avatar__status xz-avatar__status--offline"></span></span>
```

## Group and with text

```html
<div class="xz-avatar-group" role="img" aria-label="Meera, Rohan, Sana and 5 others">
  <span class="xz-avatar xz-avatar--sm">MI</span>
  <span class="xz-avatar xz-avatar--sm xz-avatar--accent">RD</span>
  <span class="xz-avatar xz-avatar--sm">SQ</span>
  <span class="xz-avatar xz-avatar--sm">+5</span>
</div>
<div class="xz-row xz-row--nowrap">
  <span class="xz-avatar xz-avatar--accent" aria-hidden="true">AK</span>
  <div>
    <div class="xz-small"><strong>Ananya Krishnan</strong></div>
    <div class="xz-caption">Trainer, Coimbatore</div>
  </div>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-avatar` | 40px square. Put initials, an `img` or an icon inside. |
| `--xs` `--sm` `--lg` `--xl` | 24, 32, 48 and 64px. |
| `--round` `--accent` | Circle. Brand fill. |
| `xz-avatar__status` | Status dot. Add `--away` or `--offline`. Say the status in the label too. |
| `xz-avatar-group` | Overlapping stack. |
