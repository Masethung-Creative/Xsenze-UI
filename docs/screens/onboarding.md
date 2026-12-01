# Onboarding

App screens › App basics. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/onboarding.html

A set-up checklist with progress: done steps ticked, the next one with a Start button.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 40rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Set up your school</h1><p class="xz-page-header__text">3 of 6 done · about 20 minutes left</p></div>
    </div>
    <div class="xz-progress xz-progress--success" role="progressbar" aria-label="Set-up" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 50%"></div></div>
    <ul class="xz-list xz-list--boxed" aria-label="Set-up steps">
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">Add your school's details</div><div class="xz-list__text">Name, board, address and logo</div></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">Bring in students</div><div class="xz-list__text">1,240 students from your spreadsheet</div></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">Set fee heads</div><div class="xz-list__text">Tuition, transport and lab fees</div></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-dot" class="xz-text-accent"></i></span><div class="xz-list__body"><div class="xz-list__title">Connect your bank for UPI</div><div class="xz-list__text">Takes 5 minutes with a cancelled cheque</div></div><div class="xz-list__actions"><a class="xz-btn xz-btn--primary xz-btn--sm" href="#">Start</a></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-dot" class="xz-text-subtle"></i></span><div class="xz-list__body"><div class="xz-list__title">Invite your staff</div><div class="xz-list__text">Teachers mark attendance from their phones</div></div></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-dot" class="xz-text-subtle"></i></span><div class="xz-list__body"><div class="xz-list__title">Send the parent app link</div><div class="xz-list__text">One SMS to every family</div></div></li>
    </ul>
  </div>
</div>
```

**Built from** [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [progress](https://xsenze-ui.vercel.app/docs/components/loading.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/basics.html). It needs the main files.
