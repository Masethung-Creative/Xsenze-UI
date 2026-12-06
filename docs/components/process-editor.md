# Process editor

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/process-editor.html

The steps of a process on a grid, joined by curved arrows, with the words on each branch. Drag a step to rearrange the drawing, or focus it and press Space, the arrow keys and Space again. Steps can show where the work stands: done, current or blocked. The same steps read as a numbered list, which narrow screens show first and anyone can switch to.

```html
<figure class="xz-process" data-xz-process aria-label="Export order at a garment unit" style="width: 100%">
  <ol class="xz-process__steps">
    <li id="pe-order" data-x="0" data-y="5" data-kind="start" data-state="done"><span class="xz-process__title">Order confirmed</span><span class="xz-process__meta">Buyer in Hamburg</span><ul class="xz-process__next"><li><a href="#pe-fabric">Check fabric stock</a></li></ul></li>
    <li id="pe-fabric" data-x="14" data-y="5" data-kind="decision" data-state="done"><span class="xz-process__title">Check fabric stock</span><span class="xz-process__meta">Store · 2 hours</span><ul class="xz-process__next"><li><a href="#pe-cut">In stock</a></li><li><a href="#pe-buy">Short</a></li></ul></li>
    <li id="pe-buy" data-x="14" data-y="14" data-kind="wait"><span class="xz-process__title">Buy fabric</span><span class="xz-process__meta">Mill in Erode · 5 days</span><ul class="xz-process__next"><li><a href="#pe-cut">Cut and stitch</a></li></ul></li>
    <li id="pe-cut" data-x="28" data-y="5" data-state="current"><span class="xz-process__title">Cut and stitch</span><span class="xz-process__meta">Line 3 · 2,400 pieces</span><ul class="xz-process__next"><li><a href="#pe-qc">Quality check</a></li></ul></li>
    <li id="pe-qc" data-x="42" data-y="5" data-kind="decision"><span class="xz-process__title">Quality check</span><span class="xz-process__meta">AQL 2.5</span><ul class="xz-process__next"><li><a href="#pe-ship">Passed</a></li><li><a href="#pe-cut">Rework</a></li></ul></li>
    <li id="pe-ship" data-x="42" data-y="14" data-kind="end"><span class="xz-process__title">Pack and ship</span><span class="xz-process__meta">Tuticorin port</span></li>
  </ol>
</figure>
```

| Class or attribute | What it does |
| --- | --- |
| `figure.xz-process` + `data-xz-process` | The editor. `data-grid` sets the size of a grid cell in pixels (16). Name it with `aria-label` or a `figcaption`. |
| `ol.xz-process__steps > li` | One step each, with an `id` and its place: `data-x` and `data-y`, in cells. |
| `data-kind` | `start` and `end` are round, `decision` has an amber edge, `wait` a dashed border; `step` is the plain one. |
| `data-state` | `done` (a tick, and the lines out of it turn green), `current` (a ring) or `blocked` (red). |
| `__title`, `__meta` | The step's name and a line under it: who, where or how long. |
| `ul.xz-process__next` | A link to each step that follows, `<a href="#id">`. Its words label the arrow, so name the branch ("In stock", "Rework"); a link that only names the next step leaves its arrow unlabelled. In the drawing the list is hidden from sight but still read. |
| `element.xzProcess` | `layout()` gives `{ id: { x, y } }`; `set(layout)`, `view('diagram' \| 'list')`, `redraw()`. |
| `xz:process`, `xz:select` | After a step is moved, with `id`, `x`, `y` and the whole `layout` to save; when a step is clicked or Enter is pressed on it, with `id` and `node`, to open its settings. |

- **Accessibility:** the steps stay an ordered list with links to what comes next, so a screen reader follows every branch. A picked-up step and each move are said aloud with the column and row; Escape puts it back. The list view shows the same order for anyone who finds the drawing hard to follow.
- A line back to an earlier step, such as Rework, arcs over the steps; leave a few cells above them.
