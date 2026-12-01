# Shop 2

Sections › Shop. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/shop-2.html

One product with its picture, rating, price with GST, a choice of class, how many, and an add button.

```html
<section class="xz-band" aria-labelledby="shop-2-title">
  <div class="xz-container">
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-7"><img src="../../docs/media/cover-design.svg" alt="The 2026 school diary, open on a week of homework" width="800" height="450" style="width: 100%; height: auto; border-radius: var(--xz-radius-surface); border: 1px solid var(--xz-border)"></div>
      <form class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-4" action="#" method="post">
        <p class="xz-overline">Stationery</p>
        <h2 class="xz-h2" id="shop-2-title" style="margin: 0">School diary 2026</h2>
        <div class="xz-row"><span class="xz-rating xz-rating--static" role="img" aria-label="Rated 4 out of 5"><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star"></i></span><span class="xz-small xz-text-muted">4.0 from 86 parents</span></div>
        <p class="xz-h3" style="margin: 0">₹180 <span class="xz-small xz-text-muted">incl. GST</span></p>
        <fieldset class="xz-fieldset" style="border: 0; padding: 0; margin: 0">
          <legend class="xz-label">Class</legend>
          <div class="xz-segmented" role="radiogroup" aria-label="Class">
            <label><input type="radio" name="sh2-class" value="1-5" checked><span>1 to 5</span></label>
            <label><input type="radio" name="sh2-class" value="6-8"><span>6 to 8</span></label>
            <label><input type="radio" name="sh2-class" value="9-12"><span>9 to 12</span></label>
          </div>
        </fieldset>
        <div class="xz-field"><label class="xz-label" for="sh2-qty">How many</label><div class="xz-stepper" data-xz-stepper><button class="xz-stepper__btn" type="button" data-xz-step="-1" aria-label="One fewer"><i data-xz-icon="minus" data-size="sm"></i></button><input class="xz-input" id="sh2-qty" name="qty" type="number" min="1" max="5" value="1" inputmode="numeric"><button class="xz-stepper__btn" type="button" data-xz-step="1" aria-label="One more"><i data-xz-icon="plus" data-size="sm"></i></button></div></div>
        <button class="xz-btn xz-btn--primary xz-btn--lg xz-btn--block" type="submit">Add to order</button>
        <p class="xz-help" style="margin: 0"><i data-xz-icon="package" data-size="sm"></i> Delivered to the classroom on Monday.</p>
      </form>
    </div>
  </div>
</section>
```

**Built from** [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html), [number stepper](https://xsenze-ui.vercel.app/docs/forms/stepper.html), [rating](https://xsenze-ui.vercel.app/docs/forms/rating.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/shop.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
