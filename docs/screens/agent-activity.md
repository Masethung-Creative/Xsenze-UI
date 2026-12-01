# Agent activity

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/agent-activity.html

A job the assistant is running, step by step: finished steps ticked, the current one spinning, the next one waiting, and a progress bar.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 44rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Monthly fee run</h1><p class="xz-page-header__text">Started by Meera Iyer at 9:00 am · 4 of 6 steps done</p></div><div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="pause" data-size="sm"></i>Pause</button></div>
    </div>
    <div class="xz-progress" role="progressbar" aria-label="Fee run" aria-valuenow="66" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 66%"></div></div>
    <ol class="xz-timeline">
      <li class="xz-timeline__item xz-timeline__item--success">
        <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Read the fee rules <time class="xz-timeline__time">9:00</time></p><p class="xz-timeline__meta">14 fee heads, 3 late-fee rules.</p></div>
      </li>
      <li class="xz-timeline__item xz-timeline__item--success">
        <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Worked out dues <time class="xz-timeline__time">9:01</time></p><p class="xz-timeline__meta">1,240 students, ₹18,40,500 due.</p></div>
      </li>
      <li class="xz-timeline__item xz-timeline__item--success">
        <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Matched bank credits <time class="xz-timeline__time">9:03</time></p><p class="xz-timeline__meta">1,112 payments matched; 6 need a look.</p></div>
      </li>
      <li class="xz-timeline__item xz-timeline__item--success">
        <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Drafted reminders <time class="xz-timeline__time">9:04</time></p><p class="xz-timeline__meta">128 messages in English, Hindi and Marathi.</p></div>
      </li>
      <li class="xz-timeline__item xz-timeline__item--info">
        <span class="xz-timeline__marker"><span class="xz-spinner xz-spinner--sm" aria-hidden="true"></span></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Sending reminders <time class="xz-timeline__time">now</time></p><p class="xz-timeline__meta">74 of 128 sent by SMS and WhatsApp.</p></div>
      </li>
      <li class="xz-timeline__item">
        <span class="xz-timeline__marker"><i data-xz-icon="clock" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Report to the office <time class="xz-timeline__time">next</time></p><p class="xz-timeline__meta">A summary by email when sending ends.</p></div>
      </li>
    </ol>
  </div>
</div>
```

**Built from** [timeline](https://xsenze-ui.vercel.app/docs/components/timeline.html), [progress and spinner](https://xsenze-ui.vercel.app/docs/components/loading.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
