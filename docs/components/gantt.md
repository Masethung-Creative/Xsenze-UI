# Gantt chart

Components › Data. Needs xsenze-data.min.css and xsenze-data.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/gantt.html

Tasks on a time line: when each starts and ends, how much is done, which task waits for which, and where today falls. Write the tasks as a table; the script draws the chart and keeps the table one button away, for screen readers and for printing.

```html
<figure class="xz-gantt" data-xz-gantt data-today="2026-12-09" style="width: 100%">
  <figcaption>Batch B-15 launch</figcaption>
  <table class="xz-table">
    <thead><tr><th data-key="task">Task</th><th data-key="start">Start</th><th data-key="end">End</th><th data-key="progress">Done</th><th data-key="after">After</th><th data-key="owner">Owner</th></tr></thead>
    <tbody>
      <tr data-group="Plan"><td>Syllabus</td><td>2026-12-01</td><td>2026-12-05</td><td>100%</td><td></td><td>Meera</td></tr>
      <tr data-group="Plan"><td>Fees and offers</td><td>2026-12-03</td><td>2026-12-08</td><td>100%</td><td></td><td>Rahul</td></tr>
      <tr data-group="Prepare" data-status="warning"><td>Lesson videos</td><td>2026-12-06</td><td>2026-12-22</td><td>40%</td><td>Syllabus</td><td>Kabir</td></tr>
      <tr data-group="Prepare"><td>Practice sets</td><td>2026-12-14</td><td>2026-12-26</td><td>10%</td><td>Syllabus</td><td>Priya</td></tr>
      <tr data-group="Sell"><td>Ads and posts</td><td>2026-12-09</td><td>2027-01-05</td><td>15%</td><td>Fees and offers</td><td>Neha</td></tr>
      <tr data-group="Sell"><td>Demo classes</td><td>2026-12-19</td><td>2026-12-28</td><td>0%</td><td>Lesson videos</td><td>Meera</td></tr>
      <tr data-group="Sell"><td>Batch starts</td><td>2027-01-04</td><td></td><td></td><td>Demo classes, Practice sets</td><td></td></tr>
    </tbody>
  </table>
</figure>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-gantt` + `data-xz-gantt` | On a `figure` with a `figcaption` and the table of tasks. |
| `th data-key` | `task`, `start`, `end` (yyyy-mm-dd), `progress` (a share done), `after` (the names of the tasks it waits for, with commas) and `owner`. Without them, the columns are read in that order. |
| `tr data-group` | Starts a group heading when it changes. |
| `tr data-status` | `success`, `warning` or `danger` colours the bar. Say the same in words in the table, too. |
| A task with no end, or `data-milestone` | A milestone, shown as a diamond. |
| `data-start`, `data-end`, `data-today`, `data-scale` | The dates the time line covers (the tasks' own dates unless set), the day marked as today, and the marks: `day`, `week` or `month` (chosen by the length unless set). |
| `xz:task` | Fires when a bar is chosen, with its table `row`, to open the task. |
| `element.xzGantt.update()` | Draws the chart again after you change the table. |
