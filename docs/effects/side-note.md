# Side note

Effects › Notes and marks. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/side-note.html

A short block of words with a dotted line down its start edge and a small arrow head at each end, for an "about" paragraph beside a picture. A label, a lead line, the text and a prompt link fit inside.

```html
<aside class="xz-sidenote" aria-labelledby="sn-label" style="margin-inline: auto">
  <p class="xz-sidenote__label" id="sn-label">About the studio</p>
  <p class="xz-sidenote__lead">We design and build websites people remember.</p>
  <p>Most sites either look striking or work well. Ours do both, with motion that stays smooth on every phone.</p>
  <a class="xz-link--prompt" href="#side-note">Learn more</a>
</aside>
```

## On a picture

```html
<div class="xz-crt xz-crt--soft" style="aspect-ratio: 16 / 9; max-width: 44rem">
  <img src="assets/photos/night-street.jpg" alt="" loading="lazy">
  <div class="xz-crt__over xz-crt__over--start">
    <aside class="xz-sidenote" aria-label="Who we work with">
      <p class="xz-sidenote__label">Who we work with</p>
      <p>Schools, colleges and the people who teach in them, in every Indian language.</p>
      <a class="xz-link--prompt" href="#side-note--on-a-picture">Learn more</a>
    </aside>
  </div>
</div>
```
