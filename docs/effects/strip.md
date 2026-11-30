# Project strip

Effects › Showcases. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/strip.html

> See also: see also the [showcase](https://xsenze-ui.vercel.app/docs/effects/showcase.html), which switches one picture on a curved screen from an index list.

A list of projects in two views. **Strip**: the cards sit side by side on a band seen through a wide lens, so they bulge taller, fringe red and blue and blur towards the sides. Drag it, flick it, scroll sideways or use the arrow keys: it glides on a spring, settles on a card and loops round. The middle card gets a thin frame with a "+" at each corner and its title below. The faster it moves, the further it falls back and the wider the corners spread. **Grid**: two columns that scroll inside the box; near the top the cards roll back over a fold like paper round a drum, darkening and fading as they turn. Filters show one kind of project. The view turns a little with the pointer. **Hover preview**: a project can carry a second picture or a short muted video; on the strip's middle card, or the grid card under the pointer, it opens as a smaller rounded window near the bottom while the card dims round it, and a grid card gets a "+" at each corner.

```html
  <div style="width: 100%; padding: var(--xz-space-6) 0; color: #f4ede4; background: #1c1714; border-radius: var(--xz-radius-lg)">
<div class="xz-strip" data-xz-strip aria-labelledby="strip" style="--xz-strip-height: 30rem">
  <div class="xz-strip__bar">
    <div class="xz-strip__group" role="group" aria-label="Show">
      <button type="button" data-xz-filter="all" aria-pressed="true">All</button>
      <button type="button" data-xz-filter="web" aria-pressed="false">Web</button>
      <button type="button" data-xz-filter="motion" aria-pressed="false">Motion</button>
    </div>
    <div class="xz-strip__group" role="group" aria-label="View">
      <button type="button" data-xz-view="strip" aria-pressed="true"><i data-xz-icon="columns-3" data-size="sm"></i><span class="xz-sr-only">As a strip</span></button>
      <button type="button" data-xz-view="grid" aria-pressed="false"><i data-xz-icon="layout-grid" data-size="sm"></i><span class="xz-sr-only">As a grid</span></button>
    </div>
  </div>
  <div class="xz-strip__stage">
  <ul class="xz-strip__list">
    <li data-kind="web"><a href="#strip"><img src="assets/photos/night-street.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/lane.jpg" alt="" loading="lazy"><span class="xz-strip__title">Night school</span><span class="xz-strip__sub">Website and timetable</span></a></li>
    <li data-kind="web"><a href="#strip"><img src="assets/photos/lantern-alley.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/alley.jpg" alt="" loading="lazy"><span class="xz-strip__title">Lantern lane</span><span class="xz-strip__sub">Restaurant booking</span></a></li>
    <li data-kind="motion"><a href="#strip"><img src="assets/photos/circuit.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/apartment.jpg" alt="" loading="lazy"><span class="xz-strip__title">Electronics lab</span><span class="xz-strip__sub">Course film</span></a></li>
    <li data-kind="web"><a href="#strip"><img src="assets/photos/alley.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/lantern-alley.jpg" alt="" loading="lazy"><span class="xz-strip__title">Old town walks</span><span class="xz-strip__sub">Booking site</span></a></li>
    <li data-kind="motion"><a href="#strip"><img src="assets/photos/bust.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/circuit.jpg" alt="" loading="lazy"><span class="xz-strip__title">Museum night</span><span class="xz-strip__sub">Opening titles</span></a></li>
    <li data-kind="web"><a href="#strip"><img src="assets/photos/lane.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/night-street.jpg" alt="" loading="lazy"><span class="xz-strip__title">Garden quarter</span><span class="xz-strip__sub">Residents' app</span></a></li>
    <li data-kind="motion"><a href="#strip"><img src="assets/photos/apartment.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="assets/photos/bust.jpg" alt="" loading="lazy"><span class="xz-strip__title">Brick house</span><span class="xz-strip__sub">Show reel</span></a></li>
  </ul>
  </div>
</div>
  </div>
```

How it works: the cards are drawn once into a picture on the graphics card, which then goes through a lens that stretches its sides. The strip moves on a spring, as in a phone's scrolling; the grid's cards bend round a cylinder above a fold line. The links stay in the page: Tab reaches them, and a focused link brings its card to the middle.

| Part | Use |
| --- | --- |
| `data-xz-strip` | On the box; `="grid"` starts in the grid view. |
| `.xz-strip__list > li` | One project: a link holding an `img`, `.xz-strip__title` and `.xz-strip__sub`. `data-kind` on the `li` is what the filters match. |
| `.xz-strip__peek` | Optional, in a project's link: an `img` or a muted `video` for the hover preview. It stays hidden in the plain list. |
| `data-xz-filter` | A button that shows one kind, or `all`. |
| `data-xz-view` | A button for `strip` or `grid`. |
| `--xz-strip-height` | The stage's height while it draws (34rem). |

It needs WebGL 2 and a mouse or pen. On touch screens, without WebGL 2 or without the script, the same list shows as a row that scrolls sideways or as a grid, and the filters and view buttons still work. Sideways scrolling moves the strip; up and down scrolling moves the grid while it can, then the page. With less motion it moves without gliding and the view stays straight.
