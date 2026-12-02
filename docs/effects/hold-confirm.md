# Hold to confirm

Effects › Buttons and fields. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/hold-confirm.html

A button that acts only after it is held down, for something hard to undo, such as cancelling a batch. The fill shows how long is left. Enter or Space can be held the same way.

```html
<button class="xz-btn xz-btn--danger" type="button" data-xz-hold="1500"><i data-xz-icon="trash-2" data-size="sm"></i>Hold to cancel the batch</button>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-hold` | On a button: how long to hold, in milliseconds (1200). |
| `xz:hold` | Event when the hold is done; a normal click follows. |

Say "Hold to …" in the words, so people know what to do. A short press does nothing. For a choice that also needs words, use a confirm dialog instead.
