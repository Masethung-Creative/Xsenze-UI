# Side scroll

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/side-scroll.html

Scrolling down moves a row of cards sideways while the section stays on screen, for a set of projects or courses.

```html
<div data-xz-scroller style="width: 100%; height: 24rem; overflow-y: auto; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div style="padding: var(--xz-space-6)"><p class="xz-h4">Courses this term</p></div>
  <section data-xz-hscroll aria-label="Courses">
    <div class="xz-hscroll__pin" style="padding-inline: var(--xz-space-6)">
      <div class="xz-hscroll__track">
        <article class="xz-card" style="width: 15rem"><div class="xz-card__body"><p class="xz-overline">Class 6</p><strong class="xz-h5">Clay and colour</strong></div></article>
        <article class="xz-card" style="width: 15rem"><div class="xz-card__body"><p class="xz-overline">Class 7</p><strong class="xz-h5">Robots with Scratch</strong></div></article>
        <article class="xz-card" style="width: 15rem"><div class="xz-card__body"><p class="xz-overline">Class 8</p><strong class="xz-h5">Kitchen science</strong></div></article>
        <article class="xz-card" style="width: 15rem"><div class="xz-card__body"><p class="xz-overline">Class 9</p><strong class="xz-h5">Public speaking</strong></div></article>
        <article class="xz-card" style="width: 15rem"><div class="xz-card__body"><p class="xz-overline">Class 10</p><strong class="xz-h5">Money basics</strong></div></article>
        <article class="xz-card" style="width: 15rem"><div class="xz-card__body"><p class="xz-overline">Class 11</p><strong class="xz-h5">Data stories</strong></div></article>
      </div>
    </div>
  </section>
  <div style="padding: var(--xz-space-6) var(--xz-space-6) 10rem"><p class="xz-text-muted">The rest of the page.</p></div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-hscroll` | On the section, with an `aria-label`. |
| `xz-hscroll__pin` | Inside it, the part that stays on screen. |
| `xz-hscroll__track` | Inside that, the row of cards. |
| `data-xz-scroller` | On a box that scrolls around the section, when it is not the page, as in this example. |

Without the script, or with less motion, the row scrolls sideways on its own and the page scrolls as usual.
