# List rows

Components › Lists. Page with live previews: https://xsenze-ui.vercel.app/docs/components/list-rows.html

> See also: numbered rows for a portfolio are the [index list](https://xsenze-ui.vercel.app/docs/components/index-list.html); moving items between two lists is the [dual list](https://xsenze-ui.vercel.app/docs/forms/dual-list.html).

A row with a picture or icon, a title and a line of detail, and actions at the end: files, lessons, people, payments. Plain rows have dividers. `xz-list--boxed` frames the list, `--framed` frames each row, `--muted` tints them and `--sm` makes them tighter. A row with an `xz-list__link` opens as a whole, and its actions still work on their own.

## Plain, with actions

```html
<ul class="xz-list" aria-label="Lesson files">
  <li class="xz-list__item">
    <span class="xz-list__media"><i data-xz-icon="file-text"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">Week 3 notes: pivot tables</div><div class="xz-list__text">PDF · 1.2 MB · added 12 Nov</div></div>
    <div class="xz-list__actions"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Download Week 3 notes" data-xz-tooltip="Download"><i data-xz-icon="download" data-size="sm"></i></button></div>
  </li>
  <li class="xz-list__item">
    <span class="xz-list__media"><i data-xz-icon="video"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">Recording: Power BI dashboards</div><div class="xz-list__text">1 h 42 min · watched by 28 of 32</div></div>
    <div class="xz-list__actions"><button class="xz-btn xz-btn--sm" type="button">Watch</button></div>
  </li>
  <li class="xz-list__item">
    <span class="xz-list__media"><i data-xz-icon="list-checks"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">Quiz 3: lookups and joins</div><div class="xz-list__text">10 questions · due Friday</div></div>
    <span class="xz-badge xz-badge--warning">Due soon</span>
  </li>
</ul>
```

## Boxed rows that open

```html
<ul class="xz-list xz-list--boxed" aria-label="Learners">
  <li class="xz-list__item">
    <span class="xz-list__media"><span class="xz-avatar xz-avatar--accent" aria-hidden="true">AI</span></span>
    <div class="xz-list__body"><a class="xz-list__link xz-list__title" href="#list-rows--boxed">Ananya Iyer</a><div class="xz-list__text">Batch B-14 · 92% attendance</div></div>
    <span class="xz-list__meta">Paid</span>
  </li>
  <li class="xz-list__item">
    <span class="xz-list__media"><span class="xz-avatar" aria-hidden="true">RK</span></span>
    <div class="xz-list__body"><a class="xz-list__link xz-list__title" href="#list-rows--boxed">Rohan Kulkarni</a><div class="xz-list__text">Batch B-14 · 76% attendance</div></div>
    <div class="xz-list__actions"><button class="xz-btn xz-btn--sm" type="button">Send reminder</button></div>
  </li>
</ul>
```

## Framed and tinted rows

```html
<ul class="xz-list xz-list--framed" aria-label="Payments">
  <li class="xz-list__item">
    <span class="xz-list__media"><i data-xz-icon="indian-rupee"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">₹24,999 from Priya Nair</div><div class="xz-list__text">UPI · 18 Nov, 10:42 am</div></div>
    <span class="xz-badge xz-badge--success">Received</span>
  </li>
  <li class="xz-list__item">
    <span class="xz-list__media"><i data-xz-icon="indian-rupee"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">₹12,500 from Arjun Mehta</div><div class="xz-list__text">Card · instalment 2 of 3</div></div>
    <span class="xz-badge xz-badge--warning">Pending</span>
  </li>
</ul>
<ul class="xz-list xz-list--framed xz-list--muted xz-list--sm" aria-label="Reminders">
  <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="bell" data-size="sm"></i></span><div class="xz-list__body"><div class="xz-list__title">Class at 7 pm today</div></div><span class="xz-list__meta">in 2 h</span></li>
  <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="calendar" data-size="sm"></i></span><div class="xz-list__body"><div class="xz-list__title">Fee due on 1 Dec</div></div><span class="xz-list__meta">in 13 days</span></li>
</ul>
```

| Class | What it does |
| --- | --- |
| `xz-list` + `__item` | A list of rows with dividers. Inside a row: `__media` (icon, avatar or `img`), `__body` with `__title` and `__text`, then `__meta` or `__actions`. |
| `xz-list__link` | On the title link: the whole row opens it. Buttons in `__actions` stay separate. |
| `xz-list--boxed` `--framed` `--muted` `--sm` | One frame round the list; a frame round each row; tinted rows; tighter rows. |
