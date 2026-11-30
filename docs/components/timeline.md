# Timeline

Components › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/components/timeline.html

What happened, in order: a learner's activity, an application's progress, an order's history. Each item has a marker, a title and a line of detail, and day headings group the items. It is CSS only.

```html
<ol class="xz-timeline" style="max-width: 34rem">
  <li class="xz-timeline__day">Today</li>
  <li class="xz-timeline__item xz-timeline__item--success">
    <span class="xz-timeline__marker"><i data-xz-icon="indian-rupee" data-size="sm"></i></span>
    <div class="xz-timeline__body">
      <p class="xz-timeline__title">Fee paid <time class="xz-timeline__time" datetime="2026-11-17T10:42">10:42 am</time></p>
      <p class="xz-timeline__meta">₹12,500 by UPI. The receipt went to ananya.iyer@example.com.</p>
    </div>
  </li>
  <li class="xz-timeline__item xz-timeline__item--info">
    <span class="xz-timeline__marker"><i data-xz-icon="play" data-size="sm"></i></span>
    <div class="xz-timeline__body">
      <p class="xz-timeline__title">Watched Lesson 7: Pivot tables <time class="xz-timeline__time" datetime="2026-11-17T09:05">9:05 am</time></p>
      <p class="xz-timeline__meta">42 of 42 minutes</p>
    </div>
  </li>
  <li class="xz-timeline__day">Yesterday</li>
  <li class="xz-timeline__item xz-timeline__item--warning">
    <span class="xz-timeline__marker"><i data-xz-icon="file-text" data-size="sm"></i></span>
    <div class="xz-timeline__body">
      <p class="xz-timeline__title">Assignment 3 sent back for changes <time class="xz-timeline__time" datetime="2026-11-16T17:20">5:20 pm</time></p>
      <p class="xz-timeline__meta">Meera Iyer: "Label both axes on the sales chart."</p>
      <div class="xz-timeline__actions"><a class="xz-btn xz-btn--sm" href="#timeline">Open feedback</a></div>
    </div>
  </li>
  <li class="xz-timeline__item">
    <span class="xz-timeline__marker"></span>
    <div class="xz-timeline__body">
      <p class="xz-timeline__title">Joined Batch B-14 <time class="xz-timeline__time" datetime="2026-11-16T11:00">11:00 am</time></p>
    </div>
  </li>
</ol>
```

## Steps

What a job or an assistant did, step by step: what it read, what it checked, what it found. Each step shows its state, done, running (`is-running`) or waiting (`is-waiting`), and a step whose body is a `details` element opens to show its detail. It suits reports being made, imports, and the working behind an assistant's answer.

```html
<ol class="xz-timeline xz-timeline--steps" aria-label="How the answer was found" style="max-width: 34rem">
  <li class="xz-timeline__item xz-timeline__item--success">
    <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="xs"></i></span>
    <details class="xz-timeline__body">
      <summary class="xz-timeline__title">Read the fee rules for Batch B-14 <span class="xz-timeline__time">0.8 s</span></summary>
      <div class="xz-timeline__detail">Fee plan: 3 instalments of ₹12,500. Second instalment due 26 November.</div>
    </details>
  </li>
  <li class="xz-timeline__item xz-timeline__item--success">
    <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="xs"></i></span>
    <details class="xz-timeline__body">
      <summary class="xz-timeline__title">Checked Ananya's payments <span class="xz-timeline__time">1.2 s</span></summary>
      <div class="xz-timeline__detail">Instalment 1 paid on 26 October by UPI. Nothing overdue.</div>
    </details>
  </li>
  <li class="xz-timeline__item is-running">
    <span class="xz-timeline__marker"><span class="xz-spinner"></span></span>
    <div class="xz-timeline__body"><p class="xz-timeline__title xz-shimmer" role="status">Writing the answer</p></div>
  </li>
  <li class="xz-timeline__item is-waiting">
    <span class="xz-timeline__marker"></span>
    <div class="xz-timeline__body"><p class="xz-timeline__title">Send a reminder on WhatsApp</p></div>
  </li>
</ol>
```

| Class | What it does |
| --- | --- |
| `xz-timeline--steps` | Smaller markers for a list of steps. Make a step's body `details.xz-timeline__body` with `summary.xz-timeline__title` and an `xz-timeline__detail` to open it. `is-running` and `is-waiting` on an item set its state; put an `xz-spinner` in a running step's marker. |
| `xz-timeline` | On an `ol`. Newest first is usual for activity; oldest first suits steps. |
| `xz-timeline__item` | One event: `__marker` then `__body` with `__title`, `__meta` and optional `__actions`. Put a `time` with `__time` in the title. |
| `xz-timeline__marker` | Holds a small icon. Leave it empty for a dot. |
| `--success` `--warning` `--danger` `--info` `--accent` | Colours the marker. The title must still say what happened. |
| `xz-timeline__day` | A heading item, such as "Today", between events. |
| `xz-timeline--compact` | Smaller markers and less space, for side panels. |
