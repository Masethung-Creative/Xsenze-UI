# Phone notices

App screens › Phone. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/phone-notices.html

A parent app's notices: pull the list down to refresh it, swipe a notice right to mark it read or left to flag or delete it, and the menu opens an action sheet. A Refresh button does the same as the pull.

```html
<div style="padding-block: var(--xz-space-8)">
  <div style="width: 24rem; max-width: 100%; margin-inline: auto; border: 1px solid var(--xz-border-control); border-radius: 1.5rem; overflow: hidden; background: var(--xz-bg)">
    <div class="xz-row xz-row--between xz-row--nowrap" style="padding: var(--xz-space-4) var(--xz-space-5) var(--xz-space-2)">
      <h1 class="xz-h4" style="margin: 0">Notices</h1>
      <div class="xz-row xz-row--nowrap xz-gap-1">
        <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-pull-refresh="#pn-list" aria-label="Refresh"><i data-xz-icon="refresh-cw" data-size="sm"></i></button>
        <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-open="#pn-more" aria-label="More"><i data-xz-icon="ellipsis-vertical" data-size="sm"></i></button>
      </div>
    </div>
    <div data-xz-pull id="pn-list" style="height: 26rem; overflow-y: auto">
      <p class="xz-small xz-text-muted" style="margin: 0; padding: 0 var(--xz-space-5) var(--xz-space-2)">2 unread · swipe a notice for more</p>
      <ul class="xz-list" aria-label="Notices" style="padding-inline: var(--xz-space-5)">
          <li class="xz-list__item" data-xz-swipe>
            <span class="xz-list__media"><i data-xz-icon="graduation-cap"></i></span>
            <div class="xz-list__body"><div class="xz-list__title"><strong>Term 2 results are out</strong></div><div class="xz-list__text">Riya: 91% overall, see the report card</div></div>
            <span class="xz-list__meta">8:15</span>
            <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
            <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="flag" data-size="sm"></i>Flag</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
          </li>
          <li class="xz-list__item" data-xz-swipe>
            <span class="xz-list__media"><i data-xz-icon="wallet"></i></span>
            <div class="xz-list__body"><div class="xz-list__title"><strong>December fee due</strong></div><div class="xz-list__text">₹9,000 by 10 Dec, pay by UPI</div></div>
            <span class="xz-list__meta">Yesterday</span>
            <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
            <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="flag" data-size="sm"></i>Flag</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
          </li>
          <li class="xz-list__item" data-xz-swipe>
            <span class="xz-list__media"><i data-xz-icon="calendar"></i></span>
            <div class="xz-list__body"><div class="xz-list__title">Parent meeting</div><div class="xz-list__text">Saturday 13 Dec, 9:30 am, Room 12</div></div>
            <span class="xz-list__meta">Mon</span>
            <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
            <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="flag" data-size="sm"></i>Flag</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
          </li>
          <li class="xz-list__item" data-xz-swipe>
            <span class="xz-list__media"><i data-xz-icon="book-open"></i></span>
            <div class="xz-list__body"><div class="xz-list__title">Library books due</div><div class="xz-list__text">Two books, by Thursday</div></div>
            <span class="xz-list__meta">Sun</span>
            <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
            <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="flag" data-size="sm"></i>Flag</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
          </li>
          <li class="xz-list__item" data-xz-swipe>
            <span class="xz-list__media"><i data-xz-icon="bell"></i></span>
            <div class="xz-list__body"><div class="xz-list__title">Bus route 4 change</div><div class="xz-list__text">Pick-up 10 minutes earlier from Monday</div></div>
            <span class="xz-list__meta">Sat</span>
            <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
            <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="flag" data-size="sm"></i>Flag</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
          </li>
      </ul>
    </div>
    <nav class="xz-bottom-nav xz-bottom-nav--static" aria-label="Main">
      <a class="xz-bottom-nav__item" href="#"><i data-xz-icon="house"></i>Home</a>
      <a class="xz-bottom-nav__item" href="#"><i data-xz-icon="wallet"></i>Fees</a>
      <a class="xz-bottom-nav__item" href="#"><i data-xz-icon="calendar"></i>Diary</a>
      <a class="xz-bottom-nav__item" href="#" aria-current="page"><i data-xz-icon="bell"></i>Alerts<span class="xz-notify-count">2</span><span class="xz-sr-only">, 2 new</span></a>
    </nav>
    <dialog class="xz-sheet xz-sheet--actions" id="pn-more" aria-label="Notices">
      <form method="dialog">
        <div class="xz-sheet__actions">
          <button class="xz-sheet__action" value="read-all"><i data-xz-icon="check-check"></i>Mark all as read</button>
          <button class="xz-sheet__action" value="unread"><i data-xz-icon="list-filter"></i>Show only unread</button>
          <button class="xz-sheet__action" value="settings"><i data-xz-icon="settings"></i>Notice settings</button>
        </div>
        <button class="xz-sheet__action xz-sheet__action--cancel" value="">Cancel</button>
      </form>
    </dialog>
  </div>
</div>
```

**Built from** [swipe actions](https://xsenze-ui.vercel.app/docs/components/swipe-actions.html), [pull to refresh](https://xsenze-ui.vercel.app/docs/components/pull-to-refresh.html), [action sheet](https://xsenze-ui.vercel.app/docs/components/action-sheet.html), [bottom navigation](https://xsenze-ui.vercel.app/docs/components/bottom-nav.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/mobile.html). It needs the main files and the [apps file](https://xsenze-ui.vercel.app/docs/components/chat.html).
