# System status

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/monitoring.html

Each service with its state and uptime, an alert for a current problem, and recent incidents.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 46rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">System status</h1><p class="xz-page-header__text">Checked every minute from Mumbai and Hyderabad</p></div>
    </div>
    <div class="xz-alert xz-alert--warning" role="status"><i data-xz-icon="triangle-alert"></i><div class="xz-alert__body"><p class="xz-alert__title">SMS delays on one network</p><p class="xz-alert__text">Messages to some numbers arrive up to 10 minutes late since 9:40 am. WhatsApp is not affected.</p></div></div>
    <ul class="xz-list xz-list--boxed" aria-label="Services">
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">Web app and parent app</div><div class="xz-list__text">99.98% up in the last 90 days</div></div><div class="xz-list__actions"><span class="xz-badge xz-badge--dot xz-badge--success">Working</span></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">UPI payments</div><div class="xz-list__text">99.95% up in the last 90 days</div></div><div class="xz-list__actions"><span class="xz-badge xz-badge--dot xz-badge--success">Working</span></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="triangle-alert" class="xz-text-warning"></i></span><div class="xz-list__body"><div class="xz-list__title">SMS</div><div class="xz-list__text">99.71% up in the last 90 days</div></div><div class="xz-list__actions"><span class="xz-badge xz-badge--dot xz-badge--warning">Slow</span></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">Report cards</div><div class="xz-list__text">100% up in the last 90 days</div></div><div class="xz-list__actions"><span class="xz-badge xz-badge--dot xz-badge--success">Working</span></div></li>
    </ul>
    <h2 class="xz-h5" style="margin: 0">Recent incidents</h2>
    <ol class="xz-timeline xz-timeline--compact">
      <li class="xz-timeline__item xz-timeline__item--warning">
        <span class="xz-timeline__marker"><i data-xz-icon="triangle-alert" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">SMS delays <time class="xz-timeline__time">Today</time></p><p class="xz-timeline__meta">Investigating with the provider.</p></div>
      </li>
      <li class="xz-timeline__item xz-timeline__item--success">
        <span class="xz-timeline__marker"><i data-xz-icon="check" data-size="sm"></i></span>
        <div class="xz-timeline__body"><p class="xz-timeline__title">Payments slow for 12 minutes <time class="xz-timeline__time">18 Nov</time></p><p class="xz-timeline__meta">A bank partner was slow; fixed at 7:52 pm.</p></div>
      </li>
    </ol>
  </div>
</div>
```

**Built from** [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html), [timeline](https://xsenze-ui.vercel.app/docs/components/timeline.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/admin.html). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
