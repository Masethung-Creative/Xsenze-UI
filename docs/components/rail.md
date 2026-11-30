# Rail sidebar

Components › Navigation. Needs xsenze-tools.min.css and xsenze-tools.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/rail.html

The sidebar as a column of icons, for tool screens that need the room. Each link keeps its words for screen readers; a tooltip shows them to everyone else. `data-tone` gives a row a coloured edge for a live state. Since 0.10.0 the rail itself is in the main stylesheet, with a button that folds any sidebar into it and back: see [Sidebar that folds to icons](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--rail). The tools pack adds the lit rows.

> See also: Part of the [navigation family](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--family): every way to move around.

```html
<div style="display: flex; height: 19rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface); overflow: hidden">
  <nav class="xz-sidebar xz-sidebar--rail" aria-label="Teacher tools">
    <div class="xz-sidebar__header"><i data-xz-icon="graduation-cap"></i></div>
    <ul class="xz-sidebar__nav xz-sidebar__section">
      <li><a class="xz-sidebar__link" href="#rail" aria-current="page" data-xz-tooltip="Dashboard"><i data-xz-icon="layout-dashboard"></i>Dashboard</a></li>
      <li><a class="xz-sidebar__link" href="#rail" data-tone="danger" data-xz-tooltip="Live class, on air"><i data-xz-icon="radio"></i>Live class, on air</a></li>
      <li><a class="xz-sidebar__link" href="#rail" data-xz-tooltip="Learners"><i data-xz-icon="users"></i>Learners</a></li>
      <li><a class="xz-sidebar__link" href="#rail" data-xz-tooltip="Tests"><i data-xz-icon="list-checks"></i>Tests</a></li>
      <li><a class="xz-sidebar__link" href="#rail" data-xz-tooltip="Fees, 3 overdue"><i data-xz-icon="indian-rupee"></i>Fees <span class="xz-badge xz-badge--count">3</span></a></li>
    </ul>
    <div class="xz-sidebar__footer"><a class="xz-sidebar__link" href="#rail" data-xz-tooltip="Settings"><i data-xz-icon="settings"></i>Settings</a></div>
  </nav>
  <div style="flex: 1; min-width: 0; padding: var(--xz-space-5)">
    <p class="xz-overline">Dashboard</p>
    <p class="xz-small">The rail leaves the rest of the screen to the work. Point at an icon, or move to it with Tab, to see its name.</p>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-sidebar--rail` | On the kit's `xz-sidebar`. The words stay in each link, hidden from sight; add `data-xz-tooltip` with the same words. Section headings become thin lines. |
| `data-tone` | On an `xz-sidebar__link`: `success`, `danger`, `warning` or `accent`. Say the state in the link's words too, such as "Live class, on air". |
