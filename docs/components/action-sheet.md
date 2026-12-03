# Action sheet

Components › Overlays. Page with live previews: https://xsenze-ui.vercel.app/docs/components/action-sheet.html

A short list of choices that rises from the bottom of the screen, with Cancel set apart at the end: change a photo, share a receipt, leave a class. It is a [bottom sheet](https://xsenze-ui.vercel.app/docs/components/bottom-sheet.html) with a form inside, so each choice closes it with its value, and on wide screens it sits in the middle at up to 28rem wide.

> See also: Part of the [overlays family](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--family): every overlay side by side.

```html
<button class="xz-btn" type="button" data-xz-open="#as-photo"><i data-xz-icon="image" data-size="sm"></i>Change photo</button>
<button class="xz-btn" type="button" id="as-script"><i data-xz-icon="share-2" data-size="sm"></i>Share receipt</button>
<dialog class="xz-sheet xz-sheet--actions" id="as-photo" aria-labelledby="as-photo-title">
  <form method="dialog">
    <p class="xz-sheet__lead"><strong id="as-photo-title">Profile photo</strong>Teachers and classmates see it.</p>
    <div class="xz-sheet__actions">
      <button class="xz-sheet__action" value="gallery"><i data-xz-icon="images"></i>Choose from gallery</button>
      <button class="xz-sheet__action" value="upload"><i data-xz-icon="upload"></i>Upload a file</button>
      <button class="xz-sheet__action xz-sheet__action--danger" value="remove"><i data-xz-icon="trash-2"></i>Remove photo</button>
    </div>
    <button class="xz-sheet__action xz-sheet__action--cancel" value="">Cancel</button>
  </form>
</dialog>
<p class="xz-small xz-text-muted" id="as-said" role="status" style="width: 100%; margin: 0; text-align: center">Nothing chosen yet.</p>
```

| Class or attribute | Use |
| --- | --- |
| `dialog.xz-sheet.xz-sheet--actions` | Opened with `data-xz-open="#id"` or `Xsenze.sheet.open('#id')`. Holds a `form method="dialog"`. |
| `xz-sheet__lead` | Optional title (`strong`) and a line saying what the choices are about. |
| `xz-sheet__action` | Each choice, a button with a `value` and an icon. `--danger` for one that removes something, `--cancel` for Cancel (its value is empty). |
| `xz:action` | Event on the sheet with `{ action }`, the chosen value. Cancel, Escape and a tap outside choose nothing. |
| `Xsenze.actions(options)` | Builds one from a script: `{ title, message, actions: [{ label, value, icon, danger }], cancel }`. Resolves with the chosen value, or `null`. |

Focus moves to the first choice and comes back to the button that opened the sheet. Keep it to a handful of choices; for settings or a longer form use a bottom sheet.
