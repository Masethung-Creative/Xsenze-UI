# Alerts and banners

Components › Messages. Page with live previews: https://xsenze-ui.vercel.app/docs/components/alerts.html

An alert is a message inside the page about that page's content. A banner runs across the top and applies to the whole product. For feedback on something the person just did, use a toast.

```html
<div class="xz-alert xz-alert--info" role="status">
  <i data-xz-icon="info"></i>
  <div class="xz-alert__body">
    <p class="xz-alert__title">New batch dates are open</p>
    <p class="xz-alert__text">December batches for all courses can now be booked.</p>
  </div>
  <button class="xz-alert__close" type="button" data-xz-dismiss aria-label="Dismiss"><i data-xz-icon="x" data-size="sm"></i></button>
</div>
```

## Every message in the kit

- [Alert](https://xsenze-ui.vercel.app/docs/components/alerts.html#alerts--alerts)Components
- [Banner](https://xsenze-ui.vercel.app/docs/components/alerts.html#alerts--banners)Components
- [Toast](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--toast)Components › Overlays
- [Notification centre](https://xsenze-ui.vercel.app/docs/components/notifications.html)Components
- [Empty state](https://xsenze-ui.vercel.app/docs/components/empty-states.html)Components
- [Field errors](https://xsenze-ui.vercel.app/docs/forms/validation.html)Components › Inputs
- [Status](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--status)Tools

Use `role="alert"` only for errors that need attention now, since it interrupts screen readers. Use `role="status"` for everything else that appears after the page loads. Alerts that are there from the start need no role.

## Alerts

```html
<div class="xz-alert">
  <i data-xz-icon="info"></i>
  <div class="xz-alert__body">
    <p class="xz-alert__title">Scheduled maintenance</p>
    <p class="xz-alert__text">The portal is offline on Sunday, 22 Nov 2026, from 2:00 am to 4:00 am.</p>
  </div>
</div>
<div class="xz-alert xz-alert--info" role="status">
  <i data-xz-icon="info"></i>
  <div class="xz-alert__body">
    <p class="xz-alert__title">New batch dates are open</p>
    <p class="xz-alert__text">December batches for all courses can now be booked.</p>
  </div>
  <button class="xz-alert__close" type="button" data-xz-dismiss aria-label="Dismiss"><i data-xz-icon="x" data-size="sm"></i></button>
</div>
<div class="xz-alert xz-alert--success" role="status">
  <i data-xz-icon="circle-check"></i>
  <div class="xz-alert__body">
    <p class="xz-alert__title">Payment received</p>
    <p class="xz-alert__text">₹24,999 paid by UPI. Your invoice is on its way to priya.nair@example.com.</p>
  </div>
  <button class="xz-alert__close" type="button" data-xz-dismiss aria-label="Dismiss"><i data-xz-icon="x" data-size="sm"></i></button>
</div>
<div class="xz-alert xz-alert--warning" role="status">
  <i data-xz-icon="triangle-alert"></i>
  <div class="xz-alert__body">
    <p class="xz-alert__title">Your plan ends in 3 days</p>
    <p class="xz-alert__text">Renew by 18 Nov 2026 to keep access for all 40 learners.</p>
    <div class="xz-alert__actions">
      <button class="xz-btn xz-btn--sm xz-btn--solid" type="button">Renew plan</button>
      <button class="xz-btn xz-btn--sm xz-btn--ghost" type="button">Remind me tomorrow</button>
    </div>
  </div>
</div>
<div class="xz-alert xz-alert--danger" role="alert">
  <i data-xz-icon="circle-alert"></i>
  <div class="xz-alert__body">
    <p class="xz-alert__title">We could not import 4 rows</p>
    <p class="xz-alert__text">Rows 12, 18, 31 and 44 have no mobile number. Add the numbers and upload the file again.</p>
    <div class="xz-alert__actions">
      <button class="xz-btn xz-btn--sm xz-btn--solid" type="button">Download error report</button>
    </div>
  </div>
</div>
```

## Banners

```html
<div class="xz-banner">
  <span>Republic Day offer: 20% off all yearly plans until 26 Jan.</span>
  <a href="#alerts">See plans</a>
  <button class="xz-banner__close" type="button" data-xz-dismiss aria-label="Dismiss"><i data-xz-icon="x" data-size="sm"></i></button>
</div>
<div class="xz-banner xz-banner--accent">
  <span>You are viewing the demo workspace. Changes are not saved.</span>
  <a href="#alerts">Create your workspace</a>
</div>
<div class="xz-banner xz-banner--warning" role="status">
  <i data-xz-icon="triangle-alert" data-size="sm"></i>
  <span>You are offline. We will save your changes when you reconnect.</span>
</div>
<div class="xz-banner xz-banner--danger" role="alert">
  <i data-xz-icon="circle-alert" data-size="sm"></i>
  <span>Payment failed for invoice INV-2026-00482.</span>
  <a href="#alerts">Update payment method</a>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-alert` | Neutral. Colours: `--info`, `--success`, `--warning`, `--danger`. |
| `xz-alert__body` | Holds `__title`, `__text` and `__actions`. |
| `xz-alert__close` + `data-xz-dismiss` | Removes the alert. Leave it out when the message must stay. |
| `xz-banner` | Dark strip. Colours: `--accent`, `--warning`, `--danger`. |
