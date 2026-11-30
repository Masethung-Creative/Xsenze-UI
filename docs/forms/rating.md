# Rating

Forms › Numbers and ranges. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/rating.html

Five radio buttons drawn as stars, so it works with the keyboard and in a form post. Use the static version to show a rating that cannot be changed.

```html
<fieldset class="xz-rating">
  <legend class="xz-sr-only">Rate this course</legend>
  <label><input type="radio" name="rating" value="1"><span class="xz-sr-only">1 star</span><i data-xz-icon="star"></i></label>
  <label><input type="radio" name="rating" value="2"><span class="xz-sr-only">2 stars</span><i data-xz-icon="star"></i></label>
  <label><input type="radio" name="rating" value="3"><span class="xz-sr-only">3 stars</span><i data-xz-icon="star"></i></label>
  <label><input type="radio" name="rating" value="4" checked><span class="xz-sr-only">4 stars</span><i data-xz-icon="star"></i></label>
  <label><input type="radio" name="rating" value="5"><span class="xz-sr-only">5 stars</span><i data-xz-icon="star"></i></label>
</fieldset>
<div class="xz-row xz-gap-2">
  <span class="xz-rating xz-rating--static" role="img" aria-label="Rated 4 out of 5">
    <i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star" class="is-on"></i><i data-xz-icon="star"></i>
  </span>
  <span class="xz-small xz-text-muted">4.0 from 128 learners</span>
</div>
```
