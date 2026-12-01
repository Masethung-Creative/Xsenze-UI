# Feedback

App screens › App basics. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/feedback.html

A short feedback card: stars, chips for what stood out, an optional note and Send.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 32rem">
    <form class="xz-card" action="#" method="post">
      <div class="xz-card__body xz-stack xz-gap-4">
        <h1 class="xz-h4" style="margin: 0">How was the fee run this month?</h1>
        <fieldset class="xz-rating"><legend class="xz-label">Your rating</legend>
          <label><input type="radio" name="fb-rating" value="1"><span class="xz-sr-only">1 star</span><i data-xz-icon="star"></i></label>
          <label><input type="radio" name="fb-rating" value="2"><span class="xz-sr-only">2 stars</span><i data-xz-icon="star"></i></label>
          <label><input type="radio" name="fb-rating" value="3"><span class="xz-sr-only">3 stars</span><i data-xz-icon="star"></i></label>
          <label><input type="radio" name="fb-rating" value="4" checked><span class="xz-sr-only">4 stars</span><i data-xz-icon="star"></i></label>
          <label><input type="radio" name="fb-rating" value="5"><span class="xz-sr-only">5 stars</span><i data-xz-icon="star"></i></label>
        </fieldset>
        <div class="xz-field"><span class="xz-label" id="fb-what">What stood out?</span><div class="xz-row" role="group" aria-labelledby="fb-what"><button class="xz-chip" type="button" aria-pressed="true">Fast</button><button class="xz-chip" type="button" aria-pressed="false">Easy to check</button><button class="xz-chip" type="button" aria-pressed="true">Fewer calls</button><button class="xz-chip" type="button" aria-pressed="false">Confusing</button></div></div>
        <div class="xz-field"><label class="xz-label" for="fb-note">Anything else? <span class="xz-label__optional">(optional)</span></label><textarea class="xz-textarea" id="fb-note" name="note" rows="3"></textarea></div>
        <div class="xz-row xz-row--end"><button class="xz-btn xz-btn--ghost" type="button">Not now</button><button class="xz-btn xz-btn--primary" type="submit">Send</button></div>
      </div>
    </form>
  </div>
</div>
```

**Built from** [rating](https://xsenze-ui.vercel.app/docs/forms/rating.html), [chips](https://xsenze-ui.vercel.app/docs/components/badges.html), [text area](https://xsenze-ui.vercel.app/docs/forms/inputs.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/basics.html). It needs the main files.
