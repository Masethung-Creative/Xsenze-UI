# Buttons

Components › Actions. Page with live previews: https://xsenze-ui.vercel.app/docs/components/buttons.html

Use a button for an action and a link for navigation. Give each screen one primary button, and label it with a verb and an object: "Save changes", not "OK".

```html
<button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i><span>Add learner</span></button>
```

## Variants

```html
<button class="xz-btn xz-btn--primary" type="button">Save changes</button>
<button class="xz-btn" type="button">Cancel</button>
<button class="xz-btn xz-btn--soft" type="button">Add learner</button>
<button class="xz-btn xz-btn--ghost" type="button">Skip for now</button>
<button class="xz-btn xz-btn--link" type="button">View all invoices</button>
<button class="xz-btn xz-btn--danger" type="button">Delete course</button>
<button class="xz-btn xz-btn--danger-outline" type="button">Remove access</button>
```

## Sizes

Small is 32px, medium 40px and large 48px. On touch screens every size grows to at least 44px.

```html
<button class="xz-btn xz-btn--primary xz-btn--sm" type="button">Small</button>
<button class="xz-btn xz-btn--primary" type="button">Medium</button>
<button class="xz-btn xz-btn--primary xz-btn--lg" type="button">Large</button>
```

## With icons

```html
<button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add learner</button>
<button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export CSV</button>
<button class="xz-btn xz-btn--ghost" type="button">Next step<i data-xz-icon="arrow-right" data-size="sm"></i></button>
```

## Icon only

An icon-only button always needs an `aria-label`. Add a tooltip so sighted people get the same name.

```html
<button class="xz-btn xz-btn--icon xz-btn--sm" type="button" aria-label="Edit" data-xz-tooltip="Edit"><i data-xz-icon="pencil" data-size="sm"></i></button>
<button class="xz-btn xz-btn--icon" type="button" aria-label="Copy link" data-xz-tooltip="Copy link"><i data-xz-icon="copy"></i></button>
<button class="xz-btn xz-btn--icon xz-btn--primary" type="button" aria-label="Add course" data-xz-tooltip="Add course"><i data-xz-icon="plus"></i></button>
<button class="xz-btn xz-btn--icon xz-btn--ghost xz-btn--lg" type="button" aria-label="Settings" data-xz-tooltip="Settings"><i data-xz-icon="settings" data-size="lg"></i></button>
```

## Block

```html
<button class="xz-btn xz-btn--primary xz-btn--block xz-btn--lg" type="button">Sign in</button>
```

## States

The `is-*` classes pin a state for documentation and design review. Real buttons get these states by themselves.

```html
<button class="xz-btn xz-btn--primary" type="button">Default</button>
<button class="xz-btn xz-btn--primary is-hover" type="button">Hover</button>
<button class="xz-btn xz-btn--primary is-active" type="button">Pressed</button>
<button class="xz-btn xz-btn--primary is-focus" type="button">Focus</button>
<button class="xz-btn xz-btn--primary" type="button" disabled>Disabled</button>
<button class="xz-btn xz-btn--primary is-loading" type="button" aria-busy="true">Saving</button>
```

```html
<button class="xz-btn" type="button">Default</button>
<button class="xz-btn is-hover" type="button">Hover</button>
<button class="xz-btn is-active" type="button">Pressed</button>
<button class="xz-btn is-focus" type="button">Focus</button>
<button class="xz-btn" type="button" disabled>Disabled</button>
<button class="xz-btn is-loading" type="button" aria-busy="true">Saving</button>
```

## Button group

Joined buttons with square inner corners. With `data-xz-toggle` the group works as a single choice: the pressed button gets `aria-pressed="true"`. `xz-btn-group--vertical` stacks them, as for a short list of views in a side panel.

```html
<div class="xz-btn-group" data-xz-toggle role="group" aria-label="Report period">
  <button class="xz-btn" type="button" aria-pressed="true">Week</button>
  <button class="xz-btn" type="button" aria-pressed="false">Month</button>
  <button class="xz-btn" type="button" aria-pressed="false">Quarter</button>
  <button class="xz-btn" type="button" aria-pressed="false">FY</button>
</div>
<div class="xz-btn-group" role="group" aria-label="Export">
  <button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export</button>
  <button class="xz-btn xz-btn--icon" type="button" aria-label="More export options" data-xz-tooltip="More options"><i data-xz-icon="chevron-down" data-size="sm"></i></button>
</div>
<div class="xz-btn-group xz-btn-group--vertical" data-xz-toggle role="group" aria-label="Lesson view">
  <button class="xz-btn" type="button" aria-pressed="true">Video</button>
  <button class="xz-btn" type="button" aria-pressed="false">Notes</button>
  <button class="xz-btn" type="button" aria-pressed="false">Transcript</button>
</div>
```

## Toggle button

A button that stays pressed until it is pressed again, such as Mute or Pin. Give it `aria-pressed="false"` and `data-xz-toggle`; the kit flips the state and fires `xz:press`. Keep the label the same in both states, because screen readers say "pressed" or "not pressed" for you.

```html
<button class="xz-btn" type="button" aria-pressed="true" data-xz-toggle><i data-xz-icon="volume-x" data-size="sm"></i>Mute class</button>
<button class="xz-btn" type="button" aria-pressed="false" data-xz-toggle><i data-xz-icon="star" data-size="sm"></i>Pin to top</button>
<button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-pressed="false" data-xz-toggle aria-label="Bold" data-xz-tooltip="Bold"><i data-xz-icon="bold" data-size="sm"></i></button>
<button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-pressed="true" data-xz-toggle aria-label="Italic" data-xz-tooltip="Italic"><i data-xz-icon="italic" data-size="sm"></i></button>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-btn` | Default outlined button. Works on `button` and `a`. |
| `xz-btn--primary` | The main action. One per view. |
| `xz-btn--soft` `--ghost` `--link` | Secondary emphasis levels, strongest to quietest. |
| `xz-btn--solid` | Looks the same as `--primary` since 0.3.0. Kept so existing pages keep working; use `--primary` in new work. |
| `xz-btn--danger` `--danger-outline` | Destructive actions. Pair with a confirm modal. |
| `xz-btn--sm` `--lg` | Size. |
| `xz-btn--icon` | Square, icon only. Needs `aria-label`. |
| `xz-btn--block` | Full width. |
| `is-loading` | Shows a spinner and blocks clicks. Add `aria-busy="true"`. |
| `xz-btn-group` + `data-xz-toggle` | Joined buttons, single choice. `xz-btn-group--vertical` stacks them. |
| `aria-pressed` + `data-xz-toggle` on a button | Toggle button: stays pressed until pressed again. Fires `xz:press` with `pressed`. |
