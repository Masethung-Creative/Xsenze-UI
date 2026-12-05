# Timesheet

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/timesheet.html

A week of work as a table: each row is a project or kind of work, each day a field. People type hours the way they think of them, `7.5`, `7:30`, `7h 30m` or `45m`, and every entry is written the same way when they leave the cell. Row, day and week totals keep up as they type; the arrow keys and Enter move between cells as in a spreadsheet; one button fills the empty cells from last week. Without the script, it is a form that posts every cell.

```html
<form class="xz-stack xz-gap-4" id="ts-demo" style="width: 100%" action="#" method="post" onsubmit="return false">
  <div class="xz-row xz-row--between" style="align-items: end">
    <div class="xz-stack xz-gap-1"><strong>8 to 14 December</strong><span class="xz-text-muted xz-small">Architecture studio · Anjali Pillai</span></div>
    <div class="xz-row"><button class="xz-btn xz-btn--sm" type="button" data-xz-timesheet-copy="#ts-table"><i data-xz-icon="copy" data-size="sm"></i>Copy last week</button><button class="xz-btn xz-btn--primary xz-btn--sm" type="button" id="ts-submit">Submit week</button></div>
  </div>
  <div class="xz-stack xz-gap-1"><div class="xz-row xz-row--between xz-small"><span class="xz-text-muted">This week</span><span class="xz-timesheet__week"></span></div><span class="xz-timesheet-meter"></span></div>
  <div class="xz-table-wrap"><table class="xz-table xz-timesheet" id="ts-table" data-xz-timesheet data-week="40" aria-label="Hours, 8 to 14 December">
    <thead><tr><th scope="col">Work</th><th scope="col">Mon <small>8</small></th><th scope="col">Tue <small>9</small></th><th scope="col">Wed <small>10</small></th><th scope="col">Thu <small>11</small></th><th scope="col">Fri <small>12</small></th><th scope="col" class="is-weekend">Sat <small>13</small></th><th scope="col" class="is-weekend">Sun <small>14</small></th><th scope="col">Total</th></tr></thead>
    <tbody>
      <tr data-row="kochi-library"><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-1)">Kochi library</span><small>Working drawings</small></th><td><input class="xz-timesheet__cell" name="h[kochi][]" value="4:00" data-last="4"></td><td><input class="xz-timesheet__cell" name="h[kochi][]" value="5:30" data-last="5"></td><td><input class="xz-timesheet__cell" name="h[kochi][]" value="3:00" data-last="4"></td><td><input class="xz-timesheet__cell" name="h[kochi][]" data-last="4"></td><td><input class="xz-timesheet__cell" name="h[kochi][]" data-last="3"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[kochi][]"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[kochi][]"></td><td class="xz-timesheet__total"></td></tr>
      <tr data-row="pune-housing"><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-2)">Pune housing</span><small>Site visits</small></th><td><input class="xz-timesheet__cell" name="h[pune][]" value="2:30" data-last="2"></td><td><input class="xz-timesheet__cell" name="h[pune][]" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[pune][]" value="4:00" data-last="3"></td><td><input class="xz-timesheet__cell" name="h[pune][]" data-last="2"></td><td><input class="xz-timesheet__cell" name="h[pune][]" data-last="3"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[pune][]"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[pune][]"></td><td class="xz-timesheet__total"></td></tr>
      <tr data-row="internal"><th scope="row"><span class="xz-timesheet__project" style="--_c: var(--xz-viz-4)">Studio</span><small>Reviews and admin</small></th><td><input class="xz-timesheet__cell" name="h[studio][]" value="1:30" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[studio][]" value="1:00" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[studio][]" value="1:00" data-last="1"></td><td><input class="xz-timesheet__cell" name="h[studio][]" data-last="1:30"></td><td><input class="xz-timesheet__cell" name="h[studio][]" data-last="2"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[studio][]"></td><td class="is-weekend"><input class="xz-timesheet__cell" name="h[studio][]"></td><td class="xz-timesheet__total"></td></tr>
    </tbody>
    <tfoot><tr><th scope="row">Day</th><td data-day="0"></td><td data-day="1"></td><td data-day="2"></td><td data-day="3"></td><td data-day="4"></td><td data-day="5" class="is-weekend"></td><td data-day="6" class="is-weekend"></td><td class="xz-timesheet__week"></td></tr></tfoot>
  </table></div>
</form>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-timesheet` + `data-xz-timesheet` | On an `xz-table`. The first cell of each row is a `th` naming the work; each day is an `input.xz-timesheet__cell`; the row's total goes in `.xz-timesheet__total`. `data-xz-timesheet="decimal"` writes 7.5 in place of 7:30. |
| `tfoot [data-day="0"]` … `"6"` | Each day's total, by its column (0 is the first day). |
| `.xz-timesheet__week`, `data-week="40"` | The week's total, in the table or anywhere in the same form; with `data-week` it reads "29:00 of 40:00" and is amber until the week is full. `xz-timesheet-meter` is a bar for it. |
| `data-day-max="12"` | Most hours in a day (24 unless set); a day over it turns red. |
| `data-last` on a cell, `data-xz-timesheet-copy="#id"` | Last week's hours for that cell; the button fills every empty cell from them. |
| `is-weekend` | On the day's `th` and `td`s, to shade the weekend. |
| `data-state="submitted"` | Makes the cells read-only. `element.xzTimesheet.lock(true)` does the same. |
| `element.xzTimesheet` | `total()`, `copyLast()`, `lock(on)`, `value()` (each row's hours by day). |
| `xz:timesheet` | Fires as the totals change, with `total`, `days` and `rows` in hours. |

- **Keyboard:** arrow up and down move between rows; left and right move between days once the caret is at the end of the text (or the whole entry is chosen); Enter moves down and Shift+Enter up. Tab still goes through every cell.
- **Accessibility:** each field gets a name from its row and day, such as "Kochi library, Tue 9". A cell that cannot be read as hours is marked invalid. Copying last week says how many cells it filled.
