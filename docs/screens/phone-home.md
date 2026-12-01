# Phone home

App screens › Phone. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/phone-home.html

A parent app's home screen: a greeting, the fee due with a Pay button, today's list and a tab bar.

```html
<div style="padding-block: var(--xz-space-8)">
  <div style="width: 24rem; max-width: 100%; margin-inline: auto; border: 1px solid var(--xz-border-control); border-radius: 1.5rem; overflow: hidden; background: var(--xz-bg)">
    <div class="xz-stack xz-gap-4" style="padding: var(--xz-space-5)">
      <div class="xz-row xz-row--between"><div><span class="xz-small xz-text-muted">Good morning</span><h1 class="xz-h4" style="margin: 0">Riya's dashboard</h1></div><span class="xz-avatar xz-avatar--round" aria-hidden="true">RN</span></div>
      <div class="xz-card xz-card--raised"><div class="xz-card__body xz-stack xz-gap-2"><span class="xz-overline">Fee due 10 Dec</span><span class="xz-h3" style="margin: 0">₹9,000</span><a class="xz-btn xz-btn--primary xz-btn--block" href="#">Pay by UPI</a></div></div>
      <ul class="xz-list" aria-label="Today">
        <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check" class="xz-text-success"></i></span><div class="xz-list__body"><div class="xz-list__title">Present today</div><div class="xz-list__text">Marked at 8:05 am</div></div></li>
        <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="book-open"></i></span><div class="xz-list__body"><div class="xz-list__title">Homework: Maths</div><div class="xz-list__text">Exercise 4.2, due tomorrow</div></div></li>
        <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="calendar"></i></span><div class="xz-list__body"><div class="xz-list__title">Parent meeting</div><div class="xz-list__text">Saturday 13 Dec, 9:30 am</div></div></li>
      </ul>
    </div>
    <nav class="xz-bottom-nav xz-bottom-nav--static" aria-label="Main">
      <a class="xz-bottom-nav__item" href="#" aria-current="page"><i data-xz-icon="house"></i>Home</a>
      <a class="xz-bottom-nav__item" href="#"><i data-xz-icon="wallet"></i>Fees</a>
      <a class="xz-bottom-nav__item" href="#"><i data-xz-icon="calendar"></i>Diary</a>
      <a class="xz-bottom-nav__item" href="#"><i data-xz-icon="bell"></i>Alerts<span class="xz-notify-count">2</span><span class="xz-sr-only">, 2 new</span></a>
    </nav>
  </div>
</div>
```

**Built from** [bottom navigation](https://xsenze-ui.vercel.app/docs/components/bottom-nav.html), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [card](https://xsenze-ui.vercel.app/docs/components/cards.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/mobile.html). It needs the main files.
