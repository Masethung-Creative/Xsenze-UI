# Help centre

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/help-centre.html

A help home: a search box, topics as tiles, popular articles and a card to reach a person.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-stack xz-gap-4" style="text-align: center; justify-items: center">
      <h1 class="xz-h2" style="margin: 0">How can we help?</h1>
      <form class="xz-input-group" role="search" action="#" style="width: min(100%, 32rem)"><i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i><label class="xz-sr-only" for="hc-q">Search help</label><input class="xz-input xz-input--lg" id="hc-q" type="search" name="q" placeholder="Search, for example: refund a fee"></form>
    </div>
    <div class="xz-tiles xz-tiles--4">
      <a class="xz-tile" href="#"><i data-xz-icon="wallet"></i>Fees and refunds</a>
      <a class="xz-tile" href="#"><i data-xz-icon="calendar"></i>Attendance</a>
      <a class="xz-tile" href="#"><i data-xz-icon="award"></i>Exams and results</a>
      <a class="xz-tile" href="#"><i data-xz-icon="smartphone"></i>Parent app</a>
    </div>
    <div class="xz-grid" style="align-items: start">
      <ul class="xz-list xz-col-12 xz-col-lg-8" aria-label="Popular articles">
        <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="file-text"></i></span><div class="xz-list__body"><a class="xz-list__title xz-link xz-link--quiet" href="#">Refund a fee paid twice</a><div class="xz-list__text">Fees · 3 min</div></div></li>
        <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="file-text"></i></span><div class="xz-list__body"><a class="xz-list__title xz-link xz-link--quiet" href="#">Change a student's class mid-year</a><div class="xz-list__text">Students · 2 min</div></div></li>
        <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="file-text"></i></span><div class="xz-list__body"><a class="xz-list__title xz-link xz-link--quiet" href="#">Print report cards for one section</a><div class="xz-list__text">Exams · 4 min</div></div></li>
      </ul>
      <div class="xz-card xz-card--muted xz-col-12 xz-col-lg-4"><div class="xz-card__body xz-stack xz-gap-3"><strong>Still stuck?</strong><p class="xz-small xz-text-muted" style="margin: 0">Chat or call, Monday to Saturday, 9 am to 7 pm, in English, Hindi and Tamil.</p><a class="xz-btn xz-btn--primary" href="#"><i data-xz-icon="message-square" data-size="sm"></i>Start a chat</a><a class="xz-btn" href="tel:+919800000000"><i data-xz-icon="phone" data-size="sm"></i>Call support</a></div></div>
    </div>
  </div>
</div>
```

**Built from** [tiles](https://xsenze-ui.vercel.app/docs/blocks.html#tile), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [search](https://xsenze-ui.vercel.app/docs/forms/search.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
