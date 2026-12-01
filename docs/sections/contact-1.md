# Contact 1

Sections › Contact. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/contact-1.html

A whole contact screen on paper colours in a film frame: the city and its live time, a face drawn in dots, big links and a short form.

```html
<div class="ct xz-crt xz-crt--film" data-xz-palette="paper">
  <header class="ct-bar">
    <a class="ct-name" href="portfolio.html">Xsenze Studio</a>
    <a href="portfolio.html#projects">Projects</a>
  </header>
  <main class="ct__col" id="main" aria-labelledby="ct-title">
    <h1 class="xz-sr-only" id="ct-title">Contact</h1>
    <div>
      <p class="ct__where"><span>Chennai, India</span><span class="ct__clock"><span class="xz-livedot xz-livedot--danger" aria-hidden="true"></span><time id="ct-time" aria-label="Time in Chennai">--:--</time></span></p>
      <div class="ct__face xz-corners" data-xz-split="0" data-xz-dots="light" data-xz-focus="0.5 0.36">
        <img src="../docs/assets/photos/bust.jpg" alt="A marble head, drawn in ink dots">
      </div>
    </div>
    <ul class="ct__links" aria-label="Write to us">
      <li><a class="xz-glow" href="#main" data-xz-scramble>WhatsApp</a></li>
      <li><a class="xz-glow" href="#main" data-xz-scramble>Instagram</a></li>
      <li><a class="xz-glow" href="#main" data-xz-scramble>LinkedIn</a></li>
      <li><a class="xz-glow" href="mailto:hello@example.com" data-xz-scramble>Email</a></li>
    </ul>
    <form class="ct__form" action="#" method="post">
      <div class="ct__row">
        <div class="xz-field"><label class="xz-label" for="ct-name">Name</label><input class="xz-input xz-input--lg" id="ct-name" name="name" autocomplete="name" required></div>
        <div class="xz-field"><label class="xz-label" for="ct-reply">Reply to</label><input class="xz-input xz-input--lg" id="ct-reply" name="reply" placeholder="Email or phone" autocomplete="email" required></div>
      </div>
      <div class="xz-field">
        <label class="xz-label" for="ct-note">Tell us about your project</label>
        <textarea class="xz-textarea" id="ct-note" name="message" rows="6" aria-describedby="ct-note-help" required></textarea>
        <p class="xz-help" id="ct-note-help">A few lines are enough: what it is, who it is for, and when you need it.</p>
      </div>
      <button class="xz-btn xz-btn--lg ct__send" type="submit">Get in touch</button>
      <p class="xz-help" style="margin: 0">By sending, you agree to the <a class="xz-link" href="#main">privacy policy</a>.</p>
    </form>
    <footer class="ct__foot"><span>© 2026 Xsenze Studio</span><a class="xz-link" href="#main">Privacy and cookies</a></footer>
  </main>
</div>
```

**Built from** [paper colours](https://xsenze-ui.vercel.app/docs/effects/paper.html), [dot-matrix picture](https://xsenze-ui.vercel.app/docs/effects/dot-picture.html), [glowing links](https://xsenze-ui.vercel.app/docs/effects/glow.html), [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio)'s contact page. It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files. The live time comes from a few lines of script at the end of that page.
