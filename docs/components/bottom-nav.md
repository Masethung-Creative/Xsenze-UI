# Bottom navigation

Components › Navigation. Page with live previews: https://xsenze-ui.vercel.app/docs/components/bottom-nav.html

Three to five top-level places for a phone app, fixed to the bottom of the screen where thumbs reach. It hides from 768px, where the sidebar or navbar takes over. Add `xz-has-bottom-nav` to the body so content is not hidden under it.

> See also: Part of the [navigation family](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--family): every way to move around.

```html
<div style="width: 22rem; max-width: 100%; border: 1px solid var(--xz-border-control); border-radius: var(--xz-radius-surface); overflow: hidden; background: var(--xz-bg)">
  <div style="height: 8rem; padding: var(--xz-space-4)" class="xz-small xz-text-muted">Page content</div>
  <nav class="xz-bottom-nav xz-bottom-nav--static" aria-label="Main">
    <a class="xz-bottom-nav__item" href="#bottom-nav" aria-current="page"><i data-xz-icon="house"></i>Home</a>
    <a class="xz-bottom-nav__item" href="#bottom-nav"><i data-xz-icon="book-open"></i>Courses</a>
    <a class="xz-bottom-nav__item" href="#bottom-nav"><i data-xz-icon="calendar"></i>Schedule</a>
    <a class="xz-bottom-nav__item" href="#bottom-nav"><i data-xz-icon="bell"></i>Alerts<span class="xz-notify-count">3</span><span class="xz-sr-only">, 3 new</span></a>
    <a class="xz-bottom-nav__item" href="#bottom-nav"><i data-xz-icon="user"></i>Profile</a>
  </nav>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-bottom-nav` | Fixed bar. Each link is `xz-bottom-nav__item` with an icon and a short label. Mark the current place with `aria-current="page"`. |
| `xz-bottom-nav--static` | Not fixed and never hidden. For previews like this one. |
| `xz-has-bottom-nav` | On `body`. Leaves room at the bottom on phones. |
| `xz-notify-count` | Count badge. Repeat the count in hidden text for screen readers. |
