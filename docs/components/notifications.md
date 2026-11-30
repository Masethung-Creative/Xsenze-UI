# Notification centre

Components › Messages. Page with live previews: https://xsenze-ui.vercel.app/docs/components/notifications.html

A bell button with an unread count that opens a list of recent updates. Opening an update marks it read. The count is read out with the button's name, such as "Notifications, 2 unread".

> See also: Part of the [messages family](https://xsenze-ui.vercel.app/docs/components/alerts.html#alerts--family): every message side by side.

```html
<div class="xz-popover" data-xz-popover="end" data-xz-notifications>
  <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="Notifications"><i data-xz-icon="bell"></i></button>
  <div class="xz-popover__panel xz-notifications">
    <div class="xz-notifications__header">
      <h4 class="xz-popover__title">Notifications</h4>
      <button class="xz-btn xz-btn--link xz-btn--sm" type="button" data-xz-mark-all><i data-xz-icon="check-check" data-size="sm"></i>Mark all as read</button>
    </div>
    <ul class="xz-notifications__list">
      <li class="xz-notification is-unread"><a class="xz-notification__link" href="#notifications"><span class="xz-avatar xz-avatar--sm xz-avatar--round">RD</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>Rohan Deshmukh</strong> paid ₹24,999 for Data Analytics.</span><time class="xz-notification__time" datetime="2026-11-16T10:12">12 minutes ago</time></span></a></li>
      <li class="xz-notification is-unread"><a class="xz-notification__link" href="#notifications"><span class="xz-avatar xz-avatar--sm xz-avatar--round">SQ</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>Sana Qureshi</strong> submitted Assignment 3 for review.</span><time class="xz-notification__time" datetime="2026-11-16T09:40">45 minutes ago</time></span></a></li>
      <li class="xz-notification"><a class="xz-notification__link" href="#notifications"><span class="xz-avatar xz-avatar--sm xz-avatar--round">MI</span><span class="xz-notification__body"><span class="xz-notification__text"><strong>Batch B-14</strong> starts tomorrow at 6:30 pm.</span><time class="xz-notification__time" datetime="2026-11-15T18:00">Yesterday</time></span></a></li>
    </ul>
    <p class="xz-notifications__empty" hidden>You are all caught up.</p>
    <div class="xz-notifications__footer"><a class="xz-link" href="#notifications">See all notifications</a></div>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-notifications` | Add to a popover wrapper. Counts `.xz-notification.is-unread` and shows the count on the button. |
| `xz-notification` | One update. Parts: `__link`, `__body`, `__text`, `__time`. Add `is-unread` when it is new. |
| `data-xz-mark-all` | Button that marks every update read. |
| `xz-notifications__empty` | Shown when the list has no items. |
| `xz:read` | Fires with `event.detail.items`, the updates just marked read. Save this on your server. |
| `element.xzNotifications.sync()` | Call after you add or remove updates from script. |
