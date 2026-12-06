# Audience segments

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/audience-segments.html

An online bookshop choosing who gets a mailer: conditions joined by all or any, read back as a sentence, with the size of the audience and where they live at the side.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Audience</h1><p class="xz-page-header__text">Online bookshop · who gets the regional fiction mailer</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">Save as a new segment</button><button class="xz-btn xz-btn--primary" type="submit">Use this audience</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-8">
        <div class="xz-rules" data-xz-rules aria-label="Who is in the audience">
          <article class="xz-rule" data-id="regional-readers" data-subject="Customers" aria-labelledby="as-rule">
            <header class="xz-rule__head"><h2 class="xz-rule__title" id="as-rule">Regional fiction readers</h2></header>
            <p class="xz-rule__summary"></p>
            <fieldset class="xz-rule__if"><legend>If</legend>
              <p class="xz-rule__join">Match <select class="xz-select xz-select--sm" data-xz-rule-join aria-label="Match all or any condition"><option value="all">all</option><option value="any">any</option></select> of these</p>
              <ol class="xz-rule__rows">
                <li><select class="xz-select" name="field"><option value="lang" data-values="Marathi|Bengali|Tamil|Malayalam|Kannada">language they read</option><option value="orders" data-type="number">orders this year</option><option value="last" data-type="date">last order</option><option value="city">city</option></select><select class="xz-select" name="op"><option value="is">is</option><option value="not">is not</option><option value="gt" data-types="number date">is more than</option><option value="lt" data-types="number date">is less than</option></select><select class="xz-select xz-rule__value" name="value"><option>Marathi</option><option selected>Bengali</option><option>Tamil</option><option>Malayalam</option><option>Kannada</option></select><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
                <li><select class="xz-select" name="field"><option value="lang" data-values="Marathi|Bengali|Tamil|Malayalam|Kannada">language they read</option><option value="orders" data-type="number" selected>orders this year</option><option value="last" data-type="date">last order</option><option value="city">city</option></select><select class="xz-select" name="op"><option value="is">is</option><option value="not">is not</option><option value="gt" data-types="number date" selected>is more than</option><option value="lt" data-types="number date">is less than</option></select><input class="xz-input xz-rule__value" name="value" type="number" value="2"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
              </ol>
              <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add a condition</button>
            </fieldset>
          </article>
        </div>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <section class="xz-card" aria-labelledby="as-size"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="as-size" style="margin: 0; font-size: var(--xz-font-size-md)">Size</h2>
          <p class="xz-row xz-gap-2" style="margin: 0; align-items: baseline"><span class="xz-h3" style="margin: 0">14,280</span><span class="xz-small xz-text-muted">customers</span></p>
          <div class="xz-progress xz-progress--sm" style="--xz-progress: 9%" role="img" aria-label="9% of all 1,58,600 customers"><div class="xz-progress__bar"></div></div>
          <p class="xz-small xz-text-muted" style="margin: 0">9% of all customers. 11,920 can get email and 9,410 WhatsApp.</p>
        </div></section>
        <section class="xz-card" aria-labelledby="as-where"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="as-where" style="margin: 0; font-size: var(--xz-font-size-md)">Where they are</h2>
          <ul class="xz-stack xz-gap-2 xz-small" style="margin: 0; padding: 0; list-style: none">
            <li class="xz-row xz-row--between"><span>Kolkata</span><span>8,940</span></li>
            <li class="xz-row xz-row--between"><span>Bengaluru</span><span>1,620</span></li>
            <li class="xz-row xz-row--between"><span>Delhi NCR</span><span>1,410</span></li>
            <li class="xz-row xz-row--between"><span>Elsewhere</span><span>2,310</span></li>
          </ul>
        </div></section>
      </aside>
    </div>
  </form>
</div>
```

**Built from** [rule builder](https://xsenze-ui.vercel.app/docs/components/rule-builder.html) used as a filter, [cards](https://xsenze-ui.vercel.app/docs/components/cards.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/rule-builder.html).
