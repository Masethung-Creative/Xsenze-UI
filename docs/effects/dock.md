# Dock

Effects › Parts for pages. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/dock.html

A row of icon links that grow as the pointer passes along them, for an app launcher or the foot of a portfolio.

```html
<ul data-xz-dock aria-label="Apps">
  <li><a class="xz-dock__item" href="#dock" aria-label="Home" data-xz-tooltip="Home" aria-current="page"><i data-xz-icon="house"></i></a></li>
  <li><a class="xz-dock__item" href="#dock" aria-label="Courses" data-xz-tooltip="Courses"><i data-xz-icon="graduation-cap"></i></a></li>
  <li><a class="xz-dock__item" href="#dock" aria-label="Timetable" data-xz-tooltip="Timetable"><i data-xz-icon="calendar"></i></a></li>
  <li><a class="xz-dock__item" href="#dock" aria-label="Messages" data-xz-tooltip="Messages"><i data-xz-icon="message-square"></i></a></li>
  <li><a class="xz-dock__item" href="#dock" aria-label="Fees" data-xz-tooltip="Fees"><i data-xz-icon="indian-rupee"></i></a></li>
  <li class="xz-dock__sep" aria-hidden="true"></li>
  <li><a class="xz-dock__item" href="#dock" aria-label="Settings" data-xz-tooltip="Settings"><i data-xz-icon="settings"></i></a></li>
</ul>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-dock` | On the list, with an `aria-label`. |
| `xz-dock__item` | Each link, with an `aria-label` and a tooltip of the same name. |
| `xz-dock__sep` | A line between groups. |
| `aria-current` | Marks the open app with a dot. |
| `--xz-dock-size` | Size of each icon at rest (3rem). |

A mouse or pen makes them grow; touch and less motion leave them still. Keyboard focus grows the focused one.
