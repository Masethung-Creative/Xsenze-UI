# Reading line

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/progress-line.html

A thin line along the top of the page that fills as you read. In a box that scrolls, `xz-progress-line--box` keeps it at the top of the box.

```html
<div data-xz-scroller style="width: 100%; height: 24rem; overflow-y: auto; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div class="xz-progress-line xz-progress-line--box"></div>
  <article class="xz-prose" style="padding: var(--xz-space-6)"><h3>Admissions 2027</h3><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p><p class="xz-body">Admissions for 2027 open on 5 January. Forms are online, and the office helps anyone who would rather fill one in on paper.</p></article>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-progress-line` | An empty element anywhere in the page. It sits along the top of the window. |
| `xz-progress-line--box` | Put first inside a box that scrolls, to show how far the box has scrolled. |

Drawn by CSS where the browser can time animation to scrolling; elsewhere the script moves it.
