# Pull to refresh

Components › Lists. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/pull-to-refresh.html

Pull a list down from its top to load what is new, as in a phone app. A line at the top says "Pull to refresh", then "Let go to refresh", and shows a spinner while the page fetches; then it slides away. It works with a finger, and with the mouse so it can be tried on a computer.

It lives in the apps files: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script. Without it, the box scrolls as usual and the Refresh button can reload the page.

```html
<div class="xz-card" style="width: min(100%, 24rem); overflow: hidden">
  <div class="xz-row xz-row--between" style="padding: var(--xz-space-3) var(--xz-space-4); border-bottom: 1px solid var(--xz-border)">
    <strong>Notices</strong>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-pull-refresh="#pull-demo"><i data-xz-icon="refresh-cw" data-size="sm"></i>Refresh</button>
  </div>
  <div data-xz-pull id="pull-demo" style="height: 18rem; overflow-y: auto">
    <ul class="xz-list" aria-label="Notices" style="padding-inline: var(--xz-space-4)">
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="graduation-cap"></i></span><div class="xz-list__body"><div class="xz-list__title">Term 2 results are out</div><div class="xz-list__text">See the report card</div></div><span class="xz-list__meta">8:15</span></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="calendar"></i></span><div class="xz-list__body"><div class="xz-list__title">Sports day moved</div><div class="xz-list__text">Now on Friday 19 Dec</div></div><span class="xz-list__meta">Yesterday</span></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="wallet"></i></span><div class="xz-list__body"><div class="xz-list__title">December fee due</div><div class="xz-list__text">₹9,000 by 10 Dec</div></div><span class="xz-list__meta">Mon</span></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="book-open"></i></span><div class="xz-list__body"><div class="xz-list__title">Library books due</div><div class="xz-list__text">Two books, by Thursday</div></div><span class="xz-list__meta">Sun</span></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="bell"></i></span><div class="xz-list__body"><div class="xz-list__title">Bus route 4 change</div><div class="xz-list__text">Pick-up 10 minutes earlier</div></div><span class="xz-list__meta">Sat</span></li>
    </ul>
  </div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-pull` | On the box that scrolls. When the page itself scrolls, put it on the main box and the pull starts at the top of the page. |
| `data-xz-pull-text` | The first words, in place of "Pull to refresh". |
| `xz:refresh` | Event on the box. Call `e.detail.waitUntil(promise)` with your fetch, and the spinner stays until it settles. |
| `data-xz-pull-refresh` | On a button: refreshes the box it is in, or the one its value points to (`"#id"`). `box.xzPull.refresh()` from a script. |

A gesture is never the only way: always give a Refresh button too, for keyboards, screen readers and anyone who cannot drag. The words at the top are a status line, so screen readers hear "Refreshing…" and "Up to date". The box keeps the browser's own pull-to-refresh from reloading the whole page.
