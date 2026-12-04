# Data grid

Components › Data. Needs xsenze-data.min.css and xsenze-data.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/data-grid.html

A spreadsheet-like grid for thousands of rows: only the rows on screen are drawn, so scrolling 5,000 learners stays smooth. Columns can be resized, pinned to the start or end, sorted and edited in place, and the arrow keys move from cell to cell. Use the [table](https://xsenze-ui.vercel.app/docs/components/table.html) for pages of records with filters and bulk actions; use the grid when people scan and correct many rows at once.

```html
<div class="xz-stack xz-gap-3" style="width: 100%">
  <div class="xz-row" style="justify-content: space-between">
    <div class="xz-input-group" style="max-width: 18rem">
      <i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i>
      <input class="xz-input" id="grid-search" type="search" placeholder="Search learners" aria-label="Search learners">
    </div>
    <p class="xz-small" id="grid-count" style="margin: 0">5,000 learners</p>
  </div>
  <div class="xz-datagrid" id="grid-demo" data-xz-datagrid data-xz-search="#grid-search" aria-label="Learners and fees" style="--xz-datagrid-height: 24rem">
    <table>
      <thead><tr>
        <th data-key="roll" data-pin="start" data-width="6.5rem">Roll no.</th>
        <th data-key="name" data-pin="start" data-width="11rem" data-edit>Name</th>
        <th data-key="batch" data-width="7rem">Batch</th>
        <th data-key="course" data-width="11rem">Course</th>
        <th data-key="city" data-width="8rem" data-edit>City</th>
        <th data-key="fee" data-type="inr" data-width="7rem">Fee</th>
        <th data-key="paid" data-type="inr" data-width="7rem" data-edit>Paid</th>
        <th data-key="due" data-type="date" data-width="8rem">Due</th>
        <th data-key="status" data-pin="end" data-width="6.5rem">Status</th>
      </tr></thead>
      <tbody>
        <tr><td>B14-001</td><td>Ananya Iyer</td><td>B-14</td><td>Excel for business</td><td>Chennai</td><td>12000</td><td>12000</td><td>2026-11-15</td><td>Paid</td></tr>
        <tr><td>B14-002</td><td>Rahul Verma</td><td>B-14</td><td>Excel for business</td><td>Pune</td><td>12000</td><td>6000</td><td>2026-12-15</td><td>Part paid</td></tr>
        <tr><td>B15-003</td><td>Fatima Shaikh</td><td>B-15</td><td>Tally Prime with GST</td><td>Mumbai</td><td>9500</td><td>0</td><td>2026-12-20</td><td>Due</td></tr>
      </tbody>
    </table>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-datagrid` + `data-xz-datagrid` | On a box around a `table` with a heading row. Give it an `aria-label`. `--xz-datagrid-height` sets how tall it is (28rem unless set) and `--xz-datagrid-row` the height of every row (2.5rem). |
| `th data-key` | The field each column shows, for `setRows()` and the events. |
| `data-type="number"`, `"inr"`, `"date"` | Numbers line up at the end and sort as numbers; `inr` shows ₹ with Indian grouping; `date` shows yyyy-mm-dd as "15 Nov 2026". |
| `data-pin="start"` or `"end"` | Keeps the column in view while the others scroll sideways. |
| `data-width` | The starting width, such as `8rem`. People change it by dragging the edge of the heading, or with Alt and Left or Right on the heading; a double-click on the edge fits the longest value. |
| `data-edit` | The column can be edited: Enter, F2, a double-click or just typing starts; Enter saves and moves down, Tab saves and moves along, Escape cancels. |
| `data-xz-search="#id"` | A search box that narrows the rows as people type. |
| `data-xz-datagrid-src` | A web address that answers with a JSON array of rows, loaded when the page opens. |
| `xz:edit` | Before an edit is kept, with `row`, `key`, `value` and `old`. Call `preventDefault()` to refuse it, for example when your server says no. |
| `xz:sort`, `xz:resize` | When the order changes (`key`, `dir`) and when a column's width changes (`key`, `width`), so you can save them. |
| `element.xzGrid` | `setRows([...])`, `rows()` with edits, `visible()`, `search('text')`, `filter(row => …)`, `sort('fee', 'desc')`, `scrollTo(index)`. |

**Keyboard:** Tab moves into the grid and out of it. Inside, the arrow keys move by cell, Page Up and Page Down by a screen, Home and End to the ends of the row, Ctrl with Home or End to the first and last cell. On a heading, Enter sorts. Without the script, the rows written in the page show as a plain table that scrolls; write the first page of rows there and load the rest.
