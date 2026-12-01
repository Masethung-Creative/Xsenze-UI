# Phone payment

App screens › Phone. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/phone-pay.html

A payment screen on a phone: what the fee is made of, the total, UPI or card as choice cards, and one big button.

```html
<div style="padding-block: var(--xz-space-8)">
  <div style="width: 24rem; max-width: 100%; margin-inline: auto; border: 1px solid var(--xz-border-control); border-radius: 1.5rem; overflow: hidden; background: var(--xz-bg)">
    <div class="xz-stack xz-gap-4" style="padding: var(--xz-space-5)">
      <div class="xz-row xz-row--nowrap"><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#" aria-label="Back"><i data-xz-icon="arrow-left" data-size="sm"></i></a><h1 class="xz-h5" style="margin: 0">Pay December fee</h1></div>
      <dl class="xz-stack xz-gap-2" style="margin: 0">
        <div class="xz-row xz-row--between"><dt class="xz-text-muted">Tuition</dt><dd class="xz-num" style="margin: 0">₹7,200</dd></div>
        <div class="xz-row xz-row--between"><dt class="xz-text-muted">School bus</dt><dd class="xz-num" style="margin: 0">₹1,800</dd></div>
        <div class="xz-row xz-row--between" style="padding-top: var(--xz-space-2); border-top: 1px solid var(--xz-border)"><dt><strong>Total</strong></dt><dd class="xz-num" style="margin: 0"><strong>₹9,000</strong></dd></div>
      </dl>
      <fieldset class="xz-fieldset xz-stack xz-gap-2" style="border: 0; padding: 0; margin: 0"><legend class="xz-label">Pay with</legend>
        <label class="xz-radio xz-choice-card"><input type="radio" name="pp-method" value="upi" checked><span class="xz-choice-card__body"><span class="xz-choice-card__title">UPI app</span><span class="xz-choice-card__text">GPay, PhonePe, Paytm or BHIM</span></span></label>
        <label class="xz-radio xz-choice-card"><input type="radio" name="pp-method" value="card"><span class="xz-choice-card__body"><span class="xz-choice-card__title">Card</span><span class="xz-choice-card__text">Debit or credit</span></span></label>
      </fieldset>
      <button class="xz-btn xz-btn--primary xz-btn--lg xz-btn--block" type="button">Pay ₹9,000</button>
      <p class="xz-help xz-text-center" style="margin: 0"><i data-xz-icon="lock" data-size="sm"></i> Receipt and GST invoice by SMS</p>
    </div>
  </div>
</div>
```

**Built from** [choice cards](https://xsenze-ui.vercel.app/docs/forms/choices.html), [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/mobile.html). It needs the main files.
