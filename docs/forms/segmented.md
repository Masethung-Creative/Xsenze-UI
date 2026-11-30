# Segmented control

Forms › Choices. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/segmented.html

Two to five choices shown side by side, where one is always picked, such as a view or a time range. It is a group of radio buttons, so arrow keys move the choice and a form post sends the value. For switching panels of content, use tabs.

> See also: Part of the [choices family](https://xsenze-ui.vercel.app/docs/forms/choices.html#choices--family): every choice control side by side.

```html
<div class="xz-segmented" role="radiogroup" aria-label="Time range">
  <label><input type="radio" name="seg-range" value="7d"><span>7 days</span></label>
  <label><input type="radio" name="seg-range" value="30d" checked><span>30 days</span></label>
  <label><input type="radio" name="seg-range" value="qtr"><span>Quarter</span></label>
  <label><input type="radio" name="seg-range" value="fy"><span>FY 2026-27</span></label>
</div>
<div class="xz-segmented xz-segmented--lg" role="radiogroup" aria-label="Layout">
  <label><input type="radio" name="seg-view" value="grid" checked><span><i data-xz-icon="layout-grid" data-size="sm"></i>Grid</span></label>
  <label><input type="radio" name="seg-view" value="list"><span><i data-xz-icon="list" data-size="sm"></i>List</span></label>
  <label><input type="radio" name="seg-view" value="table" disabled><span><i data-xz-icon="table-2" data-size="sm"></i>Table</span></label>
</div>
<div class="xz-segmented xz-segmented--block" role="radiogroup" aria-label="Attendance">
  <label><input type="radio" name="seg-att" value="present" checked><span>Present</span></label>
  <label><input type="radio" name="seg-att" value="late"><span>Late</span></label>
  <label><input type="radio" name="seg-att" value="absent"><span>Absent</span></label>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-segmented` | Wrapper with `role="radiogroup"` and an `aria-label`. Each choice is `<label><input type="radio"><span>Text</span></label>`. |
| `xz-segmented--lg` `--block` | Taller. Full width with equal parts. |
