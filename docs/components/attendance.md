# Attendance grid

Components › Learning. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/attendance.html

A class's attendance for the week: each cell is Present, Absent, Late or not marked yet. Click a cell to go round them, or type P, A or L. The share present for each student updates as you mark, and the grid posts with a normal form.

It lives in the apps files, with the chat and the quiz: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script. Without it, the table shows the letters as they are.

```html
<div class="xz-table-wrap" style="width: 100%">
  <table class="xz-table" data-xz-attendance>
    <caption>Batch B-14, week of 1 December 2026</caption>
    <thead><tr><th scope="col">Learner</th><th scope="col" data-date="2026-12-01">Mon 1</th><th scope="col" data-date="2026-12-02">Tue 2</th><th scope="col" data-date="2026-12-03">Wed 3</th><th scope="col" data-date="2026-12-04">Thu 4</th><th scope="col" data-date="2026-12-05">Fri 5</th><th scope="col" class="xz-table__num">Present</th></tr></thead>
    <tbody>
    <tr data-student="s1"><th scope="row">Ananya Iyer</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03">L</td><td data-date="2026-12-04">P</td><td data-date="2026-12-05">P</td><td class="xz-table__num xz-attendance__total"></td></tr>
    <tr data-student="s2"><th scope="row">Rohan Kulkarni</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">A</td><td data-date="2026-12-03">P</td><td data-date="2026-12-04">P</td><td data-date="2026-12-05">A</td><td class="xz-table__num xz-attendance__total"></td></tr>
    <tr data-student="s3"><th scope="row">Meera Nair</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03">P</td><td data-date="2026-12-04">P</td><td data-date="2026-12-05"></td><td class="xz-table__num xz-attendance__total"></td></tr>
    <tr data-student="s4"><th scope="row">Arjun Mehta</th><td data-date="2026-12-01">L</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03">A</td><td data-date="2026-12-04">P</td><td data-date="2026-12-05"></td><td class="xz-table__num xz-attendance__total"></td></tr>
    </tbody>
  </table>
</div>
<p class="xz-attendance__legend"><span><strong>P</strong> Present</span><span><strong>A</strong> Absent</span><span><strong>L</strong> Late</span><span>Arrow keys move between cells; Delete clears one.</span></p>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-attendance` | On a `table`. |
| `th[data-date]` | Each date in the head, with the date as YYYY-MM-DD. |
| `tr[data-student]` | Each student's row, with their id; the hidden fields are named `attendance[id][date]`. |
| `td[data-date]` | Each mark: P, A, L or empty. `data-name` gives the field another name. |
| `xz-attendance__total` | A cell at the end of the row for the share present (late counts as present). |
| `xz:attendance` | Event with `{ student, date, value }` on each change. |

The grid is one tab stop: arrow keys move inside it, Home and End go to the start and end of a row, and each cell is read as "Ananya Iyer, Mon 1: Present". Colour is never the only sign: every mark is a letter.
