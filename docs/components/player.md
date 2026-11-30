# Video and audio player

Components › Media. Page with live previews: https://xsenze-ui.vercel.app/docs/components/player.html

> See also: for a short spoken hello on a round photo, see the [voice note](https://xsenze-ui.vercel.app/docs/components/voice-note.html) in the effects pack.

Kit controls over the browser's own player: play, time, seek, volume, speed, captions and full screen. Write a normal `video` or `audio` element with `controls`; the script swaps in the kit controls, and without it the browser's controls still work.

Keyboard, with focus anywhere in the player: Space or K plays and pauses, Left and Right jump 5 seconds, M mutes, F goes full screen.

## Video

```html
<div data-xz-player data-xz-title="Lesson 1, Reading a sales chart" data-xz-resume="docs-lesson-1" style="max-width: 40rem">
  <video controls preload="metadata" playsinline>
    <source src="media/sample-video.webm" type="video/webm">
    <track kind="captions" src="media/sample-video.vtt" srclang="en" label="English">
  </video>
</div>
```

## Audio

```html
<div data-xz-player data-xz-title="Podcast, Episode 12" style="max-width: 32rem">
  <div class="xz-player__meta">
    <img class="xz-player__cover" src="media/cover-finance.svg" alt="">
    <div><p class="xz-player__title">Episode 12: Budgeting for a new batch</p><p class="xz-player__subtitle">Xsenze Academy podcast · 12 seconds</p></div>
  </div>
  <audio controls preload="metadata" src="media/sample-audio.wav"></audio>
</div>
```

| Attribute | What it does |
| --- | --- |
| `data-xz-player` | On a wrapper around one `video` or `audio`. |
| `data-xz-title` | Names the player for screen readers. |
| `data-xz-resume="key"` | Remembers where the person stopped, on this device, and starts there next time. |
| `track kind="captions"` | Adds a CC button. Give every lesson video captions. |
| `xz-player__meta` | Audio only: cover, `__title` and `__subtitle` above the controls. |
