# Hover card

Components › Overlays. Page with live previews: https://xsenze-ui.vercel.app/docs/components/hover-card.html

A preview of what a link leads to: a learner, a course, an invoice. It opens when the pointer rests on the link for half a second, or when the link gets keyboard focus, and it stays open while the pointer moves onto it. Esc closes it.

> See also: Part of the [overlays family](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--family): every overlay side by side.

The card is extra detail only. On touch screens a tap follows the link, so the page behind the link must show everything the card does, and the card must never hold the only way to do something.

```html
<span class="xz-hovercard" data-xz-hovercard>
  <a class="xz-link" href="#hover-card">Data Analytics, Batch B-14</a>
  <span class="xz-hovercard__panel">
    <span class="xz-hovercard__head">
      <span class="xz-avatar xz-avatar--sm">DA</span>
      <span><span class="xz-hovercard__title">Data Analytics</span><br><span class="xz-hovercard__meta">Batch B-14 · Starts 24/11/2026</span></span>
    </span>
    <span>Excel, SQL and Power BI over 16 weeks, with live classes on weekday evenings.</span>
    <span class="xz-row xz-row--between"><span class="xz-badge xz-badge--success">12 seats left</span><strong>₹24,999</strong></span>
  </span>
</span>
```

## One card for many rows

In a table, write the card once in a `template` and point each row at it. An element with `data-xz-field="batch"` shows the row's `data-batch`, and so on.

```html
<div class="xz-table-wrap">
  <table class="xz-table">
    <caption class="xz-sr-only">Learners, with batch and attendance</caption>
    <thead><tr><th scope="col">Learner</th><th scope="col">Batch</th><th scope="col" class="xz-table__num">Attendance</th></tr></thead>
    <tbody>
      <tr><td><span class="xz-hovercard" data-xz-hovercard="#learner-card" data-initials="AI" data-name="Ananya Iyer" data-batch="B-14 · Data Analytics" data-note="Fees paid. Next class: DAX measures, 18 Nov."><a class="xz-link" href="#hover-card">Ananya Iyer</a></span></td><td>B-14</td><td class="xz-table__num">96%</td></tr>
      <tr><td><span class="xz-hovercard" data-xz-hovercard="#learner-card" data-initials="RD" data-name="Rohan Deshmukh" data-batch="B-14 · Data Analytics" data-note="Second instalment due on 26 Nov."><a class="xz-link" href="#hover-card">Rohan Deshmukh</a></span></td><td>B-14</td><td class="xz-table__num">88%</td></tr>
      <tr><td><span class="xz-hovercard" data-xz-hovercard="#learner-card" data-initials="SQ" data-name="Sana Qureshi" data-batch="B-11 · UX Design" data-note="Assignment 3 is waiting for review."><a class="xz-link" href="#hover-card">Sana Qureshi</a></span></td><td>B-11</td><td class="xz-table__num">91%</td></tr>
    </tbody>
  </table>
</div>
<template id="learner-card">
  <div class="xz-hovercard__head">
    <span class="xz-avatar xz-avatar--sm" data-xz-field="initials"></span>
    <div><p class="xz-hovercard__title" data-xz-field="name"></p><p class="xz-hovercard__meta" data-xz-field="batch"></p></div>
  </div>
  <p data-xz-field="note"></p>
</template>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-hovercard` | On a wrapper around a link or a button, followed by its `xz-hovercard__panel`. Inside a sentence or a table cell, make the wrapper and the panel `span` elements. |
| `data-xz-hovercard="#id"` | Builds the panel from that `template`, filling each `data-xz-field` from the wrapper's `data-*` values. |
| `xz-hovercard__head` | A row for an avatar, `__title` and `__meta`. |
| `data-xz-delay` `data-xz-close-delay` | Milliseconds before it opens (500) and closes (300). |
| `data-xz-hovercard-describe` | Also reads the card's text out as the link's description. Use it only for short cards. |
| `xz:open` `xz:close` | Events on the wrapper. `element.xzPopover.open()` and `close()` work from script. |
