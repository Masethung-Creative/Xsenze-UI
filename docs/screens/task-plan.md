# Task plan

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/task-plan.html

A plan as a checklist with the steps done so far, a warning about something to check, and buttons to edit or continue.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 44rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Plan: publish Term 1 results</h1><p class="xz-page-header__text">3 of 5 steps done · the assistant stops before anything goes to parents</p></div>
    </div>
    <ol class="xz-checklist" aria-label="Plan">
      <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="table-2"></i></span>collect marks from 14 teachers</li>
      <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="sigma"></i></span>work out grades and ranks</li>
      <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="file-text"></i></span>make report cards for 1,240 students</li>
      <li class="xz-checklist__item"><span class="xz-checklist__icon"><i data-xz-icon="user"></i></span>principal checks 20 at random</li>
      <li class="xz-checklist__item"><span class="xz-checklist__icon"><i data-xz-icon="send"></i></span>send to parents</li>
    </ol>
    <div class="xz-alert xz-alert--warning" role="status"><i data-xz-icon="triangle-alert"></i><div class="xz-alert__body"><p class="xz-alert__title">Two marks look wrong</p><p class="xz-alert__text">Class 9B, Science: 104 out of 100 for one student. Check before step 4.</p></div></div>
    <div class="xz-row xz-row--end"><button class="xz-btn" type="button">Edit the plan</button><button class="xz-btn xz-btn--primary" type="button">Continue</button></div>
  </div>
</div>
```

**Built from** [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html), [checklist](https://xsenze-ui.vercel.app/docs/blocks.html#checklist).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
