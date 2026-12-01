# Notifications

App screens › App basics. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/notifications.html

A full notifications page with filters, unread items marked, and Mark all as read.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 40rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Notifications</h1><p class="xz-page-header__text">3 unread</p></div><div class="xz-page-header__actions"><button class="xz-btn xz-btn--ghost" type="button"><i data-xz-icon="check-check" data-size="sm"></i>Mark all as read</button></div>
    </div>
    <div class="xz-segmented" role="radiogroup" aria-label="Show"><label><input type="radio" name="nt-show" checked><span>All</span></label><label><input type="radio" name="nt-show"><span>Fees</span></label><label><input type="radio" name="nt-show"><span>Mentions</span></label></div>
    <div class="xz-card"><ul class="xz-notifications__list" style="margin: 0">
      <li class="xz-notification is-unread"><a class="xz-notification__link" href="#"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">RD</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>Rohan Deshmukh</strong> approved the refund for Kabir Shah, ₹4,500</span><span class="xz-notification__time">5 min ago</span></span></a></li>
      <li class="xz-notification is-unread"><a class="xz-notification__link" href="#"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">SQ</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>Sana Qureshi</strong> mentioned you in Term 1 results: "Can you check 9B?"</span><span class="xz-notification__time">1 h ago</span></span></a></li>
      <li class="xz-notification is-unread"><a class="xz-notification__link" href="#"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">₹</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>42 payments</strong> arrived by UPI this morning, ₹3,78,000</span><span class="xz-notification__time">2 h ago</span></span></a></li>
      <li class="xz-notification"><a class="xz-notification__link" href="#"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MI</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>Meera Iyer</strong> added 12 students to Class 6C</span><span class="xz-notification__time">Yesterday</span></span></a></li>
    </ul></div>
  </div>
</div>
```

**Built from** [notification centre](https://xsenze-ui.vercel.app/docs/components/notifications.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/basics.html). It needs the main files.
