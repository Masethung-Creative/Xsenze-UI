# Tabs

Components › Panels. Page with live previews: https://xsenze-ui.vercel.app/docs/components/tabs.html

Use tabs to switch between views of the same thing without leaving the page. If each view is its own page, use navigation links.

Keyboard: Tab moves into the list, Left and Right arrows move between tabs, Home and End jump to the first and last.

## Underline

```html
<div class="xz-tabs" data-xz-tabs>
  <div class="xz-tabs__list" aria-label="Course sections">
    <button class="xz-tabs__tab" aria-selected="true">Overview</button>
    <button class="xz-tabs__tab">Lessons <span class="xz-badge xz-badge--count">12</span></button>
    <button class="xz-tabs__tab">Learners</button>
    <button class="xz-tabs__tab" disabled>Certificates</button>
  </div>
  <div class="xz-tabs__panel"><p class="xz-small xz-text-muted">A 6-week course on spreadsheets and dashboards for working professionals.</p></div>
  <div class="xz-tabs__panel"><p class="xz-small xz-text-muted">12 lessons, 6 hours of video and 4 graded quizzes.</p></div>
  <div class="xz-tabs__panel"><p class="xz-small xz-text-muted">28 learners enrolled. 24 attended the last session.</p></div>
  <div class="xz-tabs__panel"><p class="xz-small xz-text-muted">Certificates open when the batch ends.</p></div>
</div>
```

## Boxed

```html
<div class="xz-tabs xz-tabs--boxed" data-xz-tabs>
  <div class="xz-tabs__list" aria-label="Billing period">
    <button class="xz-tabs__tab" aria-selected="true">Monthly</button>
    <button class="xz-tabs__tab">Quarterly</button>
    <button class="xz-tabs__tab">Yearly</button>
  </div>
  <div class="xz-tabs__panel"><p class="xz-h3">₹2,499 <span class="xz-small xz-text-muted">a month</span></p></div>
  <div class="xz-tabs__panel"><p class="xz-h3">₹6,999 <span class="xz-small xz-text-muted">a quarter</span></p></div>
  <div class="xz-tabs__panel"><p class="xz-h3">₹24,999 <span class="xz-small xz-text-muted">a year</span></p></div>
</div>
```

| Class, attribute or event | What it does |
| --- | --- |
| `data-xz-tabs` | On the wrapper. Adds roles, ids and keyboard support. |
| `xz-tabs__list` > `xz-tabs__tab` | The tab buttons. Give the list an `aria-label`. |
| `xz-tabs__panel` | One per tab, in the same order, as direct children of the wrapper. |
| `aria-selected="true"` | The tab that starts open. Defaults to the first. |
| `xz-tabs--boxed` | Segmented style. |
| `xz:tab` | Event on the wrapper. `event.detail.index` is the new tab. |
