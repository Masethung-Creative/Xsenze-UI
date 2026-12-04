# Date picker

Forms › Dates and times. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/date.html

> See also: a month view with events is the [calendar](https://xsenze-ui.vercel.app/docs/components/calendar.html) in Components.

People can type a date as DD/MM/YYYY or pick it from the calendar. The hidden field holds the value as YYYY-MM-DD, which is what your server should read. The calendar always shows six weeks, so it keeps its size from month to month.

> See also: Part of the [inputs family](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--family): every input side by side.

```html
<div class="xz-field" style="max-width: 20rem">
  <label class="xz-label" for="dp-start">Batch start date</label>
  <div class="xz-datepicker" data-xz-datepicker data-xz-min="2026-11-01" data-xz-max="2027-03-31">
    <div class="xz-input-group xz-input-group--action">
      <input class="xz-input" id="dp-start" type="text" inputmode="numeric" placeholder="DD/MM/YYYY" aria-describedby="dp-start-help">
      <button type="button" class="xz-input-group__action" aria-label="Choose a date"><i data-xz-icon="calendar" data-size="sm"></i></button>
    </div>
    <input type="hidden" name="start_date" value="2026-11-20">
  </div>
  <p class="xz-help" id="dp-start-help">Between 1 Nov 2026 and 31 Mar 2027.</p>
</div>
```

## Date range

Add `data-xz-datepicker="range"` and a second hidden field. The first click sets the start and the second sets the end.

```html
<div class="xz-field" style="max-width: 20rem">
  <label class="xz-label" for="dp-range">Report period</label>
  <div class="xz-datepicker" data-xz-datepicker="range">
    <div class="xz-input-group xz-input-group--action">
      <input class="xz-input" id="dp-range" type="text" placeholder="DD/MM/YYYY – DD/MM/YYYY">
      <button type="button" class="xz-input-group__action" aria-label="Choose dates"><i data-xz-icon="calendar-range" data-size="sm"></i></button>
    </div>
    <input type="hidden" name="from" value="2026-11-01">
    <input type="hidden" name="to" value="2026-11-15">
  </div>
</div>
```

## Quick ranges

Add `data-xz-presets` to a range and the calendar gets quick choices beside it: last 7 or 30 days, this month, last month, this quarter and India's April to March financial year. They sit in a column on wide screens and in a row that scrolls on phones. Name the ones you want, in order, or leave the value empty for a useful set.

```html
<div class="xz-field" style="max-width: 20rem">
  <label class="xz-label" for="dp-report">Report period</label>
  <div class="xz-datepicker" data-xz-datepicker="range" data-xz-presets="7d 30d month last-month quarter fy last-fy">
    <div class="xz-input-group xz-input-group--action">
      <input class="xz-input" id="dp-report" type="text" placeholder="DD/MM/YYYY – DD/MM/YYYY">
      <button type="button" class="xz-input-group__action" aria-label="Choose dates"><i data-xz-icon="calendar-range" data-size="sm"></i></button>
    </div>
    <input type="hidden" name="report_from">
    <input type="hidden" name="report_to">
  </div>
</div>
```

```html
<div class="xz-datepicker" data-xz-datepicker="range" data-xz-inline data-xz-presets role="group" aria-label="Sales period">
  <input type="hidden" name="sales_from">
  <input type="hidden" name="sales_to">
</div>
```

## Calendar in the page

Add `data-xz-inline` and the calendar is drawn in the page and stays open, with or without a text box: for booking pages and side panels. It takes the same values and keys as the date picker.

```html
<div class="xz-datepicker" data-xz-datepicker data-xz-inline data-xz-min="2026-11-01" role="group" aria-label="Demo class date">
  <input type="hidden" name="demo_date" value="2026-11-24">
</div>
<div class="xz-datepicker" data-xz-datepicker="range" data-xz-inline role="group" aria-label="Leave dates">
  <input type="hidden" name="leave_from" value="2026-11-23">
  <input type="hidden" name="leave_to" value="2026-11-27">
</div>
```

## Several dates

With `data-xz-datepicker="multiple"` each click adds or removes a day, such as the holidays of a batch. The hidden field holds the dates as a comma list, and a text box, if there is one, says how many are chosen.

```html
<div class="xz-datepicker" data-xz-datepicker="multiple" data-xz-inline role="group" aria-label="Holidays in Batch B-14">
  <input type="hidden" name="holidays" value="2026-11-14,2026-11-26">
</div>
```

| Attribute | What it does |
| --- | --- |
| `data-xz-datepicker` | Turns the wrapper into a date picker. Use the value `range` for two dates, or `multiple` for any number of dates kept as a comma list. |
| `data-xz-inline` | Draws the calendar in the page, always open. The text box is optional. |
| `data-xz-min`, `data-xz-max` | Earliest and latest allowed date, as YYYY-MM-DD. Days outside are struck through and cannot be chosen. |
| `data-xz-week-start="0"` | Starts the week on Sunday. The default is Monday. |
| `data-xz-presets` | On a range: quick choices beside the calendar. Any of `today`, `yesterday`, `7d`, `30d`, `90d`, `month`, `last-month`, `quarter`, `fy` and `last-fy`, in the order given; empty gives `7d 30d month last-month quarter fy`. The chosen one is pressed. |
| `xz:date` event | Fires on the wrapper when the value changes. `event.detail` has `start` and `end`, or `dates` for several dates. |

**Keyboard:** Down arrow in the field opens the calendar. Arrow keys move by day and week, Page Up and Page Down by month, Home and End to the ends of the week, Enter chooses, Escape closes.
