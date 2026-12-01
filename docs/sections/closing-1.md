# Closing 1

Sections › Call to action and closing. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/closing-1.html

The last screen of a studio site: the whole photo in depth behind a glitching question, contact links that shuffle their letters, and the small print.

```html
<section class="xz-closing xz-crt xz-crt--cover xz-crt--tape" id="contact" data-xz-voxels style="--xz-crt-shade: 0.15" aria-labelledby="pf-contact">
  <img src="../docs/assets/photos/lantern-alley.jpg" alt="">
  <div class="xz-crt__over">
    <div class="xz-closing__body">
      <div class="xz-corners"><h2 class="xz-closing__title" id="pf-contact" data-xz-glitch="auto">Let's talk about<br>your next project</h2></div>
      <p class="xz-closing__lead">Write a few lines about it and hear back within a day</p>
      <ul class="xz-prompts" aria-label="Contact">
        <li><a class="xz-link--prompt" href="mailto:hello@example.com" data-xz-scramble>Mail</a></li>
        <li><a class="xz-link--prompt" href="#contact" data-xz-scramble>LinkedIn</a></li>
        <li><a class="xz-link--prompt" href="#contact" data-xz-scramble>Instagram</a></li>
      </ul>
    </div>
    <footer class="xz-fineprint">
      <a href="#contact">Privacy</a>
      <span>Xsenze Studio. All rights reserved</span>
      <span>© 2026</span>
    </footer>
  </div>
</section>
```

**Built from** [closing section](https://xsenze-ui.vercel.app/docs/effects/closing.html), [voxel relief](https://xsenze-ui.vercel.app/docs/effects/voxels.html), [text scramble](https://xsenze-ui.vercel.app/docs/effects/scramble.html), [small print](https://xsenze-ui.vercel.app/docs/effects/small-print.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio). It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files, and the page's own few lines of layout in its `<style>`.
