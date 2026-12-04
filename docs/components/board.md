# Board and lists in order

Components › Data. Needs xsenze-data.min.css and xsenze-data.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/board.html

Cards in columns to move from stage to stage, such as enquiries from "To call" to "Enrolled", and lists to put in order, such as the lessons of a course. Drag with a mouse or a finger (hold a moment on a card), or use the keyboard: Space picks a card up, the arrow keys move it (Left and Right to the next column), Space puts it down and Escape puts it back. Every move is said aloud, and the page's own order is the result.

```html
<div class="xz-board" aria-label="Enquiries" role="group" style="width: 100%">
  <section class="xz-board__column">
    <div class="xz-board__head"><h3 id="board-call">To call</h3><span class="xz-board__count">3</span></div>
    <ul class="xz-board__list" data-xz-sortable="enquiries" aria-labelledby="board-call">
      <li class="xz-board__card" data-id="e1"><p class="xz-board__title">Arjun Nair</p><div class="xz-board__meta"><span class="xz-badge">Python basics</span><span>Kochi</span></div></li>
      <li class="xz-board__card" data-id="e2"><p class="xz-board__title">Sneha Joshi</p><div class="xz-board__meta"><span class="xz-badge">Power BI</span><span>Pune</span></div></li>
      <li class="xz-board__card" data-id="e3"><p class="xz-board__title">Imran Khan</p><div class="xz-board__meta"><span class="xz-badge">Excel</span><span>Lucknow</span></div></li>
    </ul>
  </section>
  <section class="xz-board__column">
    <div class="xz-board__head"><h3 id="board-called">Called back</h3><span class="xz-board__count">1</span></div>
    <ul class="xz-board__list" data-xz-sortable="enquiries" aria-labelledby="board-called">
      <li class="xz-board__card" data-id="e4"><p class="xz-board__title">Divya Menon</p><div class="xz-board__meta"><span class="xz-badge xz-badge--warning">Demo on Sat</span><span>Chennai</span></div></li>
    </ul>
  </section>
  <section class="xz-board__column">
    <div class="xz-board__head"><h3 id="board-enrolled">Enrolled</h3><span class="xz-board__count">0</span></div>
    <ul class="xz-board__list" data-xz-sortable="enquiries" aria-labelledby="board-enrolled" data-empty="Drop a card here when they pay"></ul>
  </section>
</div>
```

## A list in order

Add `xz-sortable--rows` for a plain list, and a handle button with `data-xz-handle` in each row when the rows hold links or buttons of their own. Hidden inputs in the rows post in the new order.

```html
<form style="width: 100%; max-width: 28rem" action="#board--rows">
  <ol class="xz-sortable--rows" data-xz-sortable="lessons" aria-label="Lessons in Module 1">
    <li><button type="button" data-xz-handle aria-label="Move Cells and ranges"><i data-xz-icon="grip-vertical" data-size="sm"></i></button>Cells and ranges<input type="hidden" name="lessons[]" value="cells"></li>
    <li><button type="button" data-xz-handle aria-label="Move Formulas"><i data-xz-icon="grip-vertical" data-size="sm"></i></button>Formulas<input type="hidden" name="lessons[]" value="formulas"></li>
    <li><button type="button" data-xz-handle aria-label="Move Charts"><i data-xz-icon="grip-vertical" data-size="sm"></i></button>Charts<input type="hidden" name="lessons[]" value="charts"></li>
    <li><button type="button" data-xz-handle aria-label="Move Pivot tables"><i data-xz-icon="grip-vertical" data-size="sm"></i></button>Pivot tables<input type="hidden" name="lessons[]" value="pivots"></li>
  </ol>
</form>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-sortable="name"` | On a `ul` or `ol`: its items can be put in order. Lists with the same name trade items, in the order they are in the page. Label each list with `aria-label` or `aria-labelledby`, so moves can be said aloud. |
| `data-xz-handle` | A button in the item to drag it by and to pick it up with Space. Without one, the whole item is dragged and takes focus. |
| `data-empty` | What an empty list says. "Drop here" unless set. |
| `xz-board`, `__column`, `__head`, `__count`, `__list`, `__card`, `__title`, `__meta` | The board. Columns scroll sideways on narrow screens; `__count` shows how many cards the column holds. `--xz-board-height` makes long columns scroll. |
| `xz-sortable--rows` | A plain list of rows with lines between them. |
| `xz:sort` | Fires on the list an item was put down in, with `item`, `id` (its `data-id`), `from`, `to`, `index` and `oldIndex`. Call `preventDefault()` to put it back, for example when your server says no. |
