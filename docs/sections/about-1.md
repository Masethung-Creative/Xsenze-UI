# About 1

Sections › About. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/about-1.html

A side note beside a photo drawn in ink dots: a label, a lead line, a short paragraph and a link.

```html
<section class="pf-section" id="about" aria-labelledby="pf-about">
  <div class="pf-about">
    <aside class="xz-sidenote">
      <h2 class="xz-sidenote__label" id="pf-about">About the studio</h2>
      <p class="xz-sidenote__lead">We design and build websites people remember.</p>
      <p>Most sites either look striking or work well. Ours do both: motion and depth where they help, plain fast pages where they do not, and every page smooth on a five-year-old phone.</p>
      <p>We work with schools, colleges, studios and small companies, in English and in Indian languages.</p>
      <dl class="pf-numbers">
        <div><dt class="xz-overline">Projects delivered</dt><dd class="xz-glow"><span data-xz-odometer>47+</span></dd></div>
        <div><dt class="xz-overline">Languages</dt><dd class="xz-glow"><span data-xz-odometer>6</span></dd></div>
        <div><dt class="xz-overline">Years</dt><dd class="xz-glow"><span data-xz-odometer>7+</span></dd></div>
      </dl>
      <ul class="xz-prompts" aria-label="Next">
        <li><a class="xz-link--prompt" href="about.html">More about the studio</a></li>
        <li><a class="xz-link--prompt" href="contact.html">Start a project</a></li>
      </ul>
    </aside>
    <div data-xz-dotimage data-xz-cell="7" style="aspect-ratio: 4 / 3">
      <img src="../docs/assets/photos/night-street.jpg" alt="A city street at night under neon signs, drawn in coloured dots">
    </div>
  </div>
</section>
```

**Built from** [side note](https://xsenze-ui.vercel.app/docs/effects/side-note.html), [photo and dots](https://xsenze-ui.vercel.app/docs/effects/split.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio). It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files, and the page's own few lines of layout in its `<style>`.
