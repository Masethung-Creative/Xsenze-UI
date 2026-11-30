# Spinners, progress, skeleton

Components › Loading. Page with live previews: https://xsenze-ui.vercel.app/docs/components/loading.html

Use a spinner for a short wait with no known length, a progress bar when you can measure it, and a skeleton when a whole block of content is loading. For waits under a second, show nothing.

## Every loader in the kit

## Spinner

```html
<span class="xz-spinner xz-spinner--sm" role="status" aria-label="Loading"></span>
<span class="xz-spinner" role="status" aria-label="Loading"></span>
<span class="xz-spinner xz-spinner--lg" role="status" aria-label="Loading"></span>
<span class="xz-row xz-gap-2"><span class="xz-spinner xz-spinner--sm" aria-hidden="true"></span><span class="xz-small" role="status">Checking payment status</span></span>
```

## Progress bar

Set the value twice: `aria-valuenow` for assistive technology and `--xz-progress` for the bar.

```html
<div>
  <div class="xz-progress-label"><span id="pg-course">Course progress</span><span class="xz-num">64%</span></div>
  <div class="xz-progress" role="progressbar" aria-labelledby="pg-course" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 64%">
    <div class="xz-progress__bar"></div>
  </div>
</div>
<div class="xz-progress xz-progress--sm xz-progress--success" role="progressbar" aria-label="Attendance" aria-valuenow="92" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 92%">
  <div class="xz-progress__bar"></div>
</div>
<div class="xz-progress xz-progress--warning" role="progressbar" aria-label="Storage used" aria-valuenow="78" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 78%">
  <div class="xz-progress__bar"></div>
</div>
<div class="xz-progress xz-progress--lg xz-progress--danger" role="progressbar" aria-label="Fee overdue" aria-valuenow="35" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 35%">
  <div class="xz-progress__bar"></div>
</div>
<div class="xz-progress xz-progress--indeterminate" role="progressbar" aria-label="Uploading learner list">
  <div class="xz-progress__bar"></div>
</div>
```

## Skeleton

Match the skeleton to the shape of the content that will replace it. Mark the container `aria-busy="true"` while it loads.

```html
<div class="xz-card" aria-busy="true" aria-label="Loading course">
  <div class="xz-card__body xz-stack xz-gap-3">
    <span class="xz-skeleton xz-skeleton--block"></span>
    <span class="xz-skeleton xz-skeleton--title"></span>
    <span class="xz-skeleton xz-skeleton--text"></span>
    <span class="xz-skeleton xz-skeleton--text" style="width: 80%"></span>
    <div class="xz-row xz-row--nowrap">
      <span class="xz-skeleton xz-skeleton--avatar"></span>
      <span class="xz-skeleton xz-skeleton--text xz-grow"></span>
    </div>
  </div>
</div>
```

## Shimmer text

A light sweeps along a line of text while the work goes on, so people can read what is happening: "Checking the timetable", "Matching bank credits". Put it in a `role="status"` region. It stands still with less motion or the motion button off.

```html
<p class="xz-shimmer" role="status">Checking the timetable for Batch B-14…</p>
```

| Class | What it does |
| --- | --- |
| `xz-shimmer` | Text with a moving light, for work in progress. |
| `xz-spinner` | Sizes: `--sm`, `--lg`. |
| `xz-progress` + `xz-progress__bar` | Sizes: `--sm`, `--lg`. Colours: `--success`, `--warning`, `--danger`. |
| `xz-progress--indeterminate` | Moving bar for unknown length. Leave out `aria-valuenow`. |
| `xz-skeleton` | Shapes: `--text`, `--title`, `--avatar`, `--block`. |
