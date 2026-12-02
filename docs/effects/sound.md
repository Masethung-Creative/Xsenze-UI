# Sound

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/sound.html

A short sound when a button is pressed, made in the browser with no audio file. Sound stays off until someone turns it on with a sound button, and the choice is kept on their device.

```html
<div class="xz-row xz-gap-2" style="flex-wrap: wrap">
  <button class="xz-btn xz-btn--icon" type="button" data-xz-sound-toggle aria-pressed="false" aria-label="Sound"><span class="xz-sound-on"><i data-xz-icon="volume-2"></i></span><span class="xz-sound-off"><i data-xz-icon="volume-x"></i></span></button>
  <button class="xz-btn" type="button" data-xz-sound="tick">Tick</button>
  <button class="xz-btn" type="button" data-xz-sound="pop">Pop</button>
  <button class="xz-btn xz-btn--primary" type="button" data-xz-sound="chime">Chime</button>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-sound` | On a button or link: `tick`, `pop` or `chime`. |
| `data-xz-sound-toggle` | On a button that turns sound on and off; it gets `aria-pressed`. |
| `xz-sound-on, xz-sound-off` | Inside the toggle, what shows when sound is on or off. |

Never the only feedback: a sound always goes with something the eye can see. It is quiet and short, and off by default.
