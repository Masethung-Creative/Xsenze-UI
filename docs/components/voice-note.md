# Voice note

Components › Media. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/voice-note.html

> See also: the full [video and audio player](https://xsenze-ui.vercel.app/docs/components/player.html) is in Components.

A round photo of the person speaking that plays a short recording: a play button sits on its edge, a ring round the photo fills as it plays, and the time shows beside it. For a project page or a hello on a contact page. The button names what it plays and says whether it is playing.

```html
<div class="xz-talk" data-xz-talk>
  <button class="xz-talk__face" type="button" aria-label="Play the project presentation">
    <img src="assets/photos/bust.jpg" alt="">
    <span class="xz-talk__play"><i data-xz-icon="play" data-size="sm"></i><i data-xz-icon="pause" data-size="sm"></i></span>
  </button>
  <p class="xz-talk__label">Project presentation <span class="xz-talk__time">0:00 / 0:12</span></p>
  <audio src="assets/audio/sample-note.wav" preload="metadata"></audio>
</div>
```

| Part | Use |
| --- | --- |
| `data-xz-talk` | On the box: a `.xz-talk__face` button with the photo and a `.xz-talk__play` holding a play and a pause icon, a `.xz-talk__label` with a `.xz-talk__time`, and an `audio` element. |
| `--xz-talk-size` | The photo's size (7.5rem). |

The sample is a short chord made for the kit; use your own recording, and give a written version nearby for people who cannot listen.
