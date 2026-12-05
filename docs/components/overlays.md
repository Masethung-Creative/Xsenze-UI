# Modal, drawer, toast

Components › Overlays. Page with live previews: https://xsenze-ui.vercel.app/docs/components/overlays.html

Use a modal for a short task or a decision that must be made before going on. Use a drawer for details or a longer form next to the page. Use a toast to confirm something that just happened.

## Every overlay in the kit

- [Modal](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--modal)Components
- [Alert dialog](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--alert-dialog)Components
- [Drawer](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--drawer)Components
- [Toast](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--toast)Components
- [Bottom sheet](https://xsenze-ui.vercel.app/docs/components/bottom-sheet.html)Components
- [Action sheet](https://xsenze-ui.vercel.app/docs/components/action-sheet.html)Components
- [Popover](https://xsenze-ui.vercel.app/docs/components/popover.html)Components
- [Hover card](https://xsenze-ui.vercel.app/docs/components/hover-card.html)Components
- [Tooltip](https://xsenze-ui.vercel.app/docs/components/tooltips.html)Components
- [Lightbox](https://xsenze-ui.vercel.app/docs/components/lightbox.html)Components › Media
- [Command palette](https://xsenze-ui.vercel.app/docs/components/command-palette.html)Components › Menus
- [Context menu](https://xsenze-ui.vercel.app/docs/components/context-menu.html)Components › Menus

Modals and drawers are native `dialog` elements: focus is kept inside, Escape closes them, and focus returns to the button that opened them.

## Modal

```html
<button class="xz-btn" type="button" data-xz-open="#ov-modal-sm">Small</button>
<button class="xz-btn xz-btn--primary" type="button" data-xz-open="#ov-modal">Invite a trainer</button>
<button class="xz-btn" type="button" data-xz-open="#ov-modal-lg">Large</button>

<dialog class="xz-modal xz-modal--sm" id="ov-modal-sm" aria-labelledby="ov-modal-sm-title">
  <div class="xz-modal__header">
    <h3 class="xz-modal__title" id="ov-modal-sm-title">Sign out of all devices?</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-modal__body">You will need to sign in again on your phone and laptop.</div>
  <div class="xz-modal__footer">
    <button class="xz-btn" type="button" data-xz-close>Stay signed in</button>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-close>Sign out</button>
  </div>
</dialog>

<dialog class="xz-modal" id="ov-modal" aria-labelledby="ov-modal-title">
  <div class="xz-modal__header">
    <h3 class="xz-modal__title" id="ov-modal-title">Invite a trainer</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-modal__body">
    <div class="xz-form">
      <div class="xz-field">
        <label class="xz-label" for="ov-invite-email">Email address</label>
        <input class="xz-input" id="ov-invite-email" type="email" placeholder="name@example.com">
      </div>
      <div class="xz-field">
        <label class="xz-label" for="ov-invite-course">Course</label>
        <select class="xz-select" id="ov-invite-course">
          <option>Data Analytics</option>
          <option>Spoken English</option>
          <option>Tally with GST</option>
        </select>
      </div>
    </div>
  </div>
  <div class="xz-modal__footer">
    <button class="xz-btn" type="button" data-xz-close>Cancel</button>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-close data-xz-toast="Invitation sent" data-xz-toast-variant="success">Send invitation</button>
  </div>
</dialog>

<dialog class="xz-modal xz-modal--lg" id="ov-modal-lg" aria-labelledby="ov-modal-lg-title">
  <div class="xz-modal__header">
    <h3 class="xz-modal__title" id="ov-modal-lg-title">Refund policy</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-modal__body xz-prose">
    <p>Cancel before the batch starts and we refund the full fee to your original payment method in 5 to 7 working days.</p>
    <p>Cancel in the first week and we refund 80% of the fee and all of the GST. After the first week there is no refund, but you can move to a later batch once at no cost.</p>
  </div>
  <div class="xz-modal__footer">
    <button class="xz-btn xz-btn--primary" type="button" data-xz-close>Close</button>
  </div>
</dialog>
```

## Welcome dialog

A dialog for someone's first visit, with a short welcome and a few places to start. With `data-xz-welcome` it opens by itself the first time and not again once closed. This one opens from the button, so it does not interrupt the page.

```html
<button class="xz-btn" type="button" data-xz-open="#ov-welcome"><i data-xz-icon="sparkles" data-size="sm"></i>Show the welcome</button>
<dialog class="xz-modal xz-welcome" id="ov-welcome" aria-labelledby="ov-welcome-title">
  <div class="xz-modal__header">
    <h3 class="xz-modal__title" id="ov-welcome-title">Welcome to your store dashboard</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-modal__body">
    <p class="xz-welcome__intro">Everything for your shop is here. Pick one place to start; you can come back to the rest later.</p>
    <ul class="xz-welcome__starts">
      <li><button class="xz-welcome__start" type="button" data-xz-close="products"><i data-xz-icon="package"></i><strong>Add a product</strong><span>Name, price and photos.</span></button></li>
      <li><button class="xz-welcome__start" type="button" data-xz-close="payments"><i data-xz-icon="credit-card"></i><strong>Take payments</strong><span>UPI, cards and cash on delivery.</span></button></li>
      <li><button class="xz-welcome__start" type="button" data-xz-close="team"><i data-xz-icon="users"></i><strong>Invite your team</strong><span>Give each person their own login.</span></button></li>
    </ul>
  </div>
  <div class="xz-modal__footer" style="justify-content: space-between">
    <label class="xz-check"><input type="checkbox" data-xz-welcome-keep><span>Show this next time</span></label>
    <button class="xz-btn" type="button" data-xz-close>Skip for now</button>
  </div>
</dialog>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-welcome` | On an `xz-modal` dialog. Parts: `__intro`, `__starts` (a list) and `__start` (a link or button card with an icon, `strong` and `span`). |
| `data-xz-welcome="name"` | Opens the dialog by itself on the first visit. Closing it remembers the name on this device. |
| `data-xz-welcome-keep` | On a checkbox: when ticked, the dialog opens again next time. |
| `data-xz-close="value"` | On a start button: closes the dialog and leaves the value in `dialog.returnValue`, so your script can open that step. |
| `Xsenze.welcome.reset(name)` | Forgets it, so it opens again on the next visit. |

- **Use it sparingly:** one welcome for a whole product, never on every page. Keep it skippable and keep every start reachable from the page itself.

## Alert dialog

Ask before a step that is hard to undo. Name the thing and say what is lost. `role="alertdialog"` tells screen readers it needs an answer, `data-xz-static` stops a stray click on the backdrop from closing it, and the safe button comes first so it gets the focus. Escape answers with the safe choice.

```html
<button class="xz-btn xz-btn--danger-outline" type="button" data-xz-open="#ov-confirm"><i data-xz-icon="trash-2" data-size="sm"></i>Delete course</button>
<button class="xz-btn" type="button" id="ov-confirm-js"><i data-xz-icon="user" data-size="sm"></i>Remove a learner, from script</button>

<dialog class="xz-modal xz-modal--sm xz-modal--alert" id="ov-confirm" role="alertdialog" data-xz-static aria-labelledby="ov-confirm-title" aria-describedby="ov-confirm-text">
  <div class="xz-modal__body">
    <span class="xz-modal__icon"><i data-xz-icon="triangle-alert"></i></span>
    <h3 class="xz-modal__title" id="ov-confirm-title">Delete "Tally with GST"?</h3>
    <p id="ov-confirm-text">This removes 12 lessons and the progress of 28 learners. You cannot undo this.</p>
  </div>
  <div class="xz-modal__footer">
    <button class="xz-btn" type="button" data-xz-close>Keep course</button>
    <button class="xz-btn xz-btn--danger" type="button" data-xz-close="delete" data-xz-toast="Course deleted" data-xz-toast-variant="danger">Delete course</button>
  </div>
</dialog>
```

From script, `Xsenze.confirm()` builds the same dialog and answers `true` or `false`:

```text
const ok = await Xsenze.confirm({
  title: 'Remove Rohan from Batch B-14?',
  message: 'He loses the recordings and quizzes of this batch.',
  confirm: 'Remove learner',
  danger: true,
});
if (ok) removeLearner();
```

## Drawer

```html
<button class="xz-btn" type="button" data-xz-open="#ov-drawer-left"><i data-xz-icon="panel-left" data-size="sm"></i>Open left drawer</button>
<button class="xz-btn" type="button" data-xz-open="#ov-drawer-right">Open right drawer<i data-xz-icon="sliders-horizontal" data-size="sm"></i></button>

<dialog class="xz-drawer" id="ov-drawer-right" aria-labelledby="ov-drawer-right-title">
  <div class="xz-drawer__header">
    <h3 class="xz-drawer__title" id="ov-drawer-right-title">Filter learners</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-drawer__body">
    <div class="xz-form">
      <div class="xz-field">
        <label class="xz-label" for="ov-filter-city">City</label>
        <select class="xz-select" id="ov-filter-city">
          <option>All cities</option>
          <option>Bengaluru</option>
          <option>Chennai</option>
          <option>Pune</option>
        </select>
      </div>
      <fieldset class="xz-fieldset">
        <legend>Fee status</legend>
        <div class="xz-stack xz-gap-3">
          <label class="xz-check"><input type="checkbox" name="ov-fee" checked><span>Paid</span></label>
          <label class="xz-check"><input type="checkbox" name="ov-fee"><span>Due</span></label>
          <label class="xz-check"><input type="checkbox" name="ov-fee"><span>Overdue</span></label>
        </div>
      </fieldset>
    </div>
  </div>
  <div class="xz-drawer__footer">
    <button class="xz-btn" type="button" data-xz-close>Clear filters</button>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-close>Show 18 learners</button>
  </div>
</dialog>

<dialog class="xz-drawer xz-drawer--left" id="ov-drawer-left" aria-labelledby="ov-drawer-left-title">
  <div class="xz-drawer__header">
    <h3 class="xz-drawer__title" id="ov-drawer-left-title">Menu</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-drawer__body">
    <ul class="xz-sidebar__nav">
      <li><a class="xz-sidebar__link" href="#overlays" aria-current="page"><i data-xz-icon="layout-dashboard" data-size="sm"></i>Dashboard</a></li>
      <li><a class="xz-sidebar__link" href="#overlays"><i data-xz-icon="book-open" data-size="sm"></i>Courses</a></li>
      <li><a class="xz-sidebar__link" href="#overlays"><i data-xz-icon="users" data-size="sm"></i>Learners</a></li>
    </ul>
  </div>
</dialog>
```

## Toast

Toasts appear at the bottom right and leave after 5 seconds. They pause while the pointer or keyboard focus is on them. Keep the text to one line, and never use a toast for an error that needs a fix: put that next to the field.

```html
<button class="xz-btn" type="button" data-xz-toast="Changes saved">Neutral</button>
<button class="xz-btn" type="button" data-xz-toast="Invoice sent to priya.nair@example.com" data-xz-toast-title="Invoice sent" data-xz-toast-variant="success">Success</button>
<button class="xz-btn" type="button" data-xz-toast="3 learners have not paid this month" data-xz-toast-variant="warning">Warning</button>
<button class="xz-btn" type="button" data-xz-toast="Check your connection and try again" data-xz-toast-title="Could not save" data-xz-toast-variant="danger">Danger</button>
<button class="xz-btn" type="button" data-xz-toast="New attendance report is ready" data-xz-toast-variant="info">Info</button>
<button class="xz-btn xz-btn--primary" type="button" id="ov-toast-undo">With an action</button>
```

## Live toast

For something happening right now, such as people joining a class or a live page: a blinking dot before the title and a short line in mono. It needs the [effects stylesheet](https://xsenze-ui.vercel.app/docs/effects/add-effects.html); without it, it is a plain toast. Use `variant: 'live'`, or `data-xz-toast-variant="live"` on a button. The dot stands still with less motion.

```html
<button class="xz-btn" type="button" data-xz-toast="101 online" data-xz-toast-title="5 people joined" data-xz-toast-variant="live">Live toast</button>
```

```html
Xsenze.toast({ title: '5 people joined', message: '101 online', variant: 'live' });
```

```text
// Shortest form
Xsenze.toast('Changes saved');

// All options
const toast = Xsenze.toast({
  title: 'Learner removed',
  message: 'Kavya Reddy was removed from Batch B-14.',
  variant: 'success',        // success | warning | danger | info, or leave out
  duration: 8000,            // milliseconds. 0 keeps it until dismissed
  action: { label: 'Undo', onClick: () => restoreLearner() },
});

toast.dismiss();             // close it early

// Modals and drawers
Xsenze.modal.open('#ov-modal');
Xsenze.modal.close('#ov-modal');
document.querySelector('#ov-confirm').addEventListener('close', (event) => {
  if (event.target.returnValue === 'delete') deleteCourse();
});
```

| Class or attribute | What it does |
| --- | --- |
| `dialog.xz-modal` | Centred modal. Sizes: `--sm` 24rem, default 32rem, `--lg` 48rem. Parts: `__header`, `__title`, `__body`, `__footer`, `__close`. |
| `dialog.xz-drawer` | Slides in from the right, or from the left in right-to-left pages. `--left` for the other side. Same parts as the modal. |
| `data-xz-open="#id"` | On any button or link. Opens that dialog. |
| `data-xz-close` | Inside a dialog. Closes it. A value becomes the dialog's `returnValue`. |
| `data-xz-static` | On the dialog. Clicking the backdrop does not close it. |
| `role="alertdialog"` + `xz-modal--alert` | Alert dialog: needs an answer. `xz-modal__icon` shows the warning sign. |
| `Xsenze.confirm(options)` | Builds an alert dialog and resolves `true` or `false`. Options: `title`, `message`, `confirm`, `cancel`, `danger`. |
| `aria-labelledby` | On the dialog, pointing at its title. Always set it. |
| `data-xz-toast="Message"` | Shows a toast on click. Options: `data-xz-toast-title`, `data-xz-toast-variant`. |
