# Closing section

Effects › Page parts. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/closing.html

> See also: see also the [footer](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--footer) and the [footer block](https://xsenze-ui.vercel.app/docs/blocks.html#footer-block).

The last screen of a page: a full-height photo that boils into beads under the pointer and drifts with it, water at the bottom, a big title in corner marks that glitches now and then, a short line, links whose letters scramble on hover, and small print. It is built from the parts above with one class, `xz-closing`, which sets the height and lays out the middle and the bottom.

```html
<section class="xz-closing xz-crt xz-crt--cover" data-xz-ripple="0.3" data-xz-beads data-xz-sway style="--xz-closing-height: 34rem; width: 100%" aria-labelledby="cl-title">
  <img src="assets/photos/lantern-alley.jpg" alt="">
  <div class="xz-crt__over">
    <div class="xz-closing__body">
      <div class="xz-corners"><h3 class="xz-closing__title" id="cl-title" data-xz-glitch="auto">Let's talk about<br>your next project</h3></div>
      <p class="xz-closing__lead">Fill in a short form and hear back within a day</p>
      <ul class="xz-prompts" aria-label="Contact">
        <li><a class="xz-link--prompt" href="#closing" data-xz-scramble>Mail</a></li>
        <li><a class="xz-link--prompt" href="#closing" data-xz-scramble>LinkedIn</a></li>
        <li><a class="xz-link--prompt" href="#closing" data-xz-scramble>Instagram</a></li>
      </ul>
    </div>
    <div class="xz-fineprint">
      <a href="#closing">Privacy</a>
      <span>Xsenze Studio</span>
      <span>© 2026</span>
    </div>
  </div>
</section>
```

| Class | Use |
| --- | --- |
| `xz-closing` | With `xz-crt xz-crt--cover` on a `section`. Full screen height; `--xz-closing-height` changes it. |
| `xz-closing__body`, `__title`, `__lead` | The middle: title, a short line, then prompt links. |
| `xz-fineprint` inside `xz-crt__over` | Sits at the bottom. |

Photos on this page: public domain (CC0), from Wikimedia Commons. Sources are listed in `docs/assets/photos/CREDITS.md`.
