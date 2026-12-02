# Voice input

Effects › Buttons and fields. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/voice-input.html

A microphone button beside a field that writes what is said into it, with a sound wave while it listens. It shows only where the browser can listen, and Indian English is the default.

```html
<div class="xz-field" style="width: min(100%, 28rem)">
  <label class="xz-label" for="vi-q">Ask the help desk</label>
  <div class="xz-row xz-gap-2 xz-voice">
    <input class="xz-input" id="vi-q" type="text" placeholder="Type or speak your question">
    <button class="xz-btn xz-btn--icon" type="button" data-xz-voice="#vi-q" aria-label="Speak your question"><i data-xz-icon="mic"></i></button>
  </div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-voice` | On the row that holds the field and the button. |
| `data-xz-voice` | On the button: a selector for the field to fill. |
| `lang` | On the button, to listen in another language, such as `hi-IN`. |
| `xz:voice` | Event with `{ text }` when a phrase is finished. |

The browser asks before it uses the microphone. Typing always works; the button is an extra.
