# Payment card

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/payment-card.html

A bank card that leans towards the pointer, with a soft glare that follows it, and turns over on a click, Enter or Space to show the signature strip and security code. The number is spaced in groups of four, or 4-6-5 for a 15-digit card. Buttons under it hide all but the last four digits, each digit rolling over, copy the number and turn the card over. For a wallet screen, saved cards in settings, or the top of a checkout.

```html
<div style="display: grid; place-items: center; width: 100%; padding-block: var(--xz-space-6)">
  <div data-xz-paycard>
    <div class="xz-paycard__card" aria-label="Payment card ending 1881">
      <div class="xz-paycard__face xz-paycard__face--front">
        <div class="xz-paycard__top"><span class="xz-paycard__chip" aria-hidden="true"></span><span class="xz-paycard__brand">Xsenze</span></div>
        <p class="xz-paycard__number" data-xz-paycard-field="number">4012 8888 8888 1881</p>
        <div class="xz-paycard__row">
          <span><span class="xz-paycard__label">Card holder</span><span class="xz-paycard__value" data-xz-paycard-field="name">Asha Raman</span></span>
          <span><span class="xz-paycard__label">Valid thru</span><span class="xz-paycard__value" data-xz-paycard-field="expiry">08/29</span></span>
        </div>
      </div>
      <div class="xz-paycard__face xz-paycard__face--back">
        <span class="xz-paycard__band" aria-hidden="true"></span>
        <p class="xz-paycard__sign"><span class="xz-paycard__label">CVV</span><span data-xz-paycard-field="cvv">123</span></p>
        <p class="xz-paycard__note">For show only. Not a real card.</p>
      </div>
    </div>
    <div class="xz-paycard__actions">
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-paycard-action="hide"><i data-xz-icon="eye-off" class="xz-paycard__shown"></i><i data-xz-icon="eye" class="xz-paycard__hidden"></i><span>Hide number</span></button>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-paycard-action="copy"><i data-xz-icon="copy"></i><span>Copy</span></button>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-paycard-action="turn"><i data-xz-icon="refresh-cw"></i><span>Turn over</span></button>
    </div>
  </div>
</div>
```

## Finishes

Graphite is the default. `xz-paycard--silver` is a light metal card, and `xz-paycard--brand` takes the theme's accent colour. Any other look, like the deep sea card here, is two properties: `--xz-paycard-bg` and `--xz-paycard-ink`.

```html
<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: var(--xz-space-6); width: 100%; padding-block: var(--xz-space-4)">
  <div class="xz-paycard--silver" data-xz-paycard style="--xz-paycard-width: 19rem">
    <div class="xz-paycard__card" aria-label="Payment card ending 4444">
      <div class="xz-paycard__face xz-paycard__face--front">
        <div class="xz-paycard__top"><span class="xz-paycard__chip" aria-hidden="true"></span><span class="xz-paycard__brand">Xsenze</span></div>
        <p class="xz-paycard__number" data-xz-paycard-field="number">5555 5555 5555 4444</p>
        <div class="xz-paycard__row">
          <span><span class="xz-paycard__label">Card holder</span><span class="xz-paycard__value" data-xz-paycard-field="name">Rohan Mehta</span></span>
          <span><span class="xz-paycard__label">Valid thru</span><span class="xz-paycard__value" data-xz-paycard-field="expiry">11/28</span></span>
        </div>
      </div>
      <div class="xz-paycard__face xz-paycard__face--back">
        <span class="xz-paycard__band" aria-hidden="true"></span>
        <p class="xz-paycard__sign"><span class="xz-paycard__label">CVV</span><span data-xz-paycard-field="cvv">482</span></p>
        <p class="xz-paycard__note">For show only. Not a real card.</p>
      </div>
    </div>
  </div>
  <div class="xz-paycard--brand" data-xz-paycard style="--xz-paycard-width: 19rem">
    <div class="xz-paycard__card" aria-label="Payment card ending 0005">
      <div class="xz-paycard__face xz-paycard__face--front">
        <div class="xz-paycard__top"><span class="xz-paycard__chip" aria-hidden="true"></span><span class="xz-paycard__brand">Xsenze</span></div>
        <p class="xz-paycard__number" data-xz-paycard-field="number">3782 822463 10005</p>
        <div class="xz-paycard__row">
          <span><span class="xz-paycard__label">Card holder</span><span class="xz-paycard__value" data-xz-paycard-field="name">Meera Iyer</span></span>
          <span><span class="xz-paycard__label">Valid thru</span><span class="xz-paycard__value" data-xz-paycard-field="expiry">04/30</span></span>
        </div>
      </div>
      <div class="xz-paycard__face xz-paycard__face--back">
        <span class="xz-paycard__band" aria-hidden="true"></span>
        <p class="xz-paycard__sign"><span class="xz-paycard__label">CVV</span><span data-xz-paycard-field="cvv">7316</span></p>
        <p class="xz-paycard__note">For show only. Not a real card.</p>
      </div>
    </div>
  </div>
  <div data-xz-paycard style="--xz-paycard-width: 19rem; --xz-paycard-bg: radial-gradient(120% 90% at 0% 0%, #3d6f8f, transparent 60%), linear-gradient(135deg, #18425c, #0b2233 60%, #1d4e66); --xz-paycard-ink: #eef6f8">
    <div class="xz-paycard__card" aria-label="Payment card ending 0004">
      <div class="xz-paycard__face xz-paycard__face--front">
        <div class="xz-paycard__top"><span class="xz-paycard__chip" aria-hidden="true"></span><span class="xz-paycard__brand">Xsenze</span></div>
        <p class="xz-paycard__number" data-xz-paycard-field="number">6070 0000 0000 0004</p>
        <div class="xz-paycard__row">
          <span><span class="xz-paycard__label">Card holder</span><span class="xz-paycard__value" data-xz-paycard-field="name">Kabir Shah</span></span>
          <span><span class="xz-paycard__label">Valid thru</span><span class="xz-paycard__value" data-xz-paycard-field="expiry">02/31</span></span>
        </div>
      </div>
      <div class="xz-paycard__face xz-paycard__face--back">
        <span class="xz-paycard__band" aria-hidden="true"></span>
        <p class="xz-paycard__sign"><span class="xz-paycard__label">CVV</span><span data-xz-paycard-field="cvv">905</span></p>
        <p class="xz-paycard__note">For show only. Not a real card.</p>
      </div>
    </div>
  </div>
</div>
```

## With a checkout form

Give the card `data-xz-paycard-for` with the form's id. It finds the form's card fields by their `autocomplete` names, fills in as someone types, spaces the number and the date in the fields themselves, and turns over while the security code has focus.

```html
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--xz-space-6); width: 100%">
  <div class="xz-paycard--brand" data-xz-paycard data-xz-paycard-for="pay-form" style="--xz-paycard-width: 20rem">
    <div class="xz-paycard__card" aria-label="Your card">
      <div class="xz-paycard__face xz-paycard__face--front">
        <div class="xz-paycard__top"><span class="xz-paycard__chip" aria-hidden="true"></span><span class="xz-paycard__brand">Xsenze</span></div>
        <p class="xz-paycard__number" data-xz-paycard-field="number"></p>
        <div class="xz-paycard__row">
          <span><span class="xz-paycard__label">Card holder</span><span class="xz-paycard__value" data-xz-paycard-field="name" data-empty="Your name">Your name</span></span>
          <span><span class="xz-paycard__label">Valid thru</span><span class="xz-paycard__value" data-xz-paycard-field="expiry" data-empty="MM/YY">MM/YY</span></span>
        </div>
      </div>
      <div class="xz-paycard__face xz-paycard__face--back">
        <span class="xz-paycard__band" aria-hidden="true"></span>
        <p class="xz-paycard__sign"><span class="xz-paycard__label">CVV</span><span data-xz-paycard-field="cvv">•••</span></p>
        <p class="xz-paycard__note">For show only. Not a real card.</p>
      </div>
    </div>
  </div>
  <form id="pay-form" style="display: grid; flex: 1 1 18rem; gap: var(--xz-space-3); max-width: 24rem" onsubmit="event.preventDefault()">
    <div class="xz-field">
      <label class="xz-label" for="pay-number">Card number</label>
      <input class="xz-input" id="pay-number" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456">
    </div>
    <div class="xz-field">
      <label class="xz-label" for="pay-name">Name on card</label>
      <input class="xz-input" id="pay-name" type="text" autocomplete="cc-name" placeholder="As printed on the card">
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--xz-space-3)">
      <div class="xz-field">
        <label class="xz-label" for="pay-exp">Expiry</label>
        <input class="xz-input" id="pay-exp" type="text" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY">
      </div>
      <div class="xz-field">
        <label class="xz-label" for="pay-cvc">CVV</label>
        <input class="xz-input" id="pay-cvc" type="text" inputmode="numeric" autocomplete="cc-csc" maxlength="4" placeholder="123">
      </div>
    </div>
    <button class="xz-btn xz-btn--primary" type="submit"><i data-xz-icon="lock"></i>Pay ₹2,499</button>
  </form>
</div>
```

## How it works

- The card is plain markup, so without the script it shows flat, with its number and name as text.
- A card with a back is one tab stop: Enter or Space turns it over, and screen readers hear only the side that faces them. A hidden number is read as "Card number ending 1881".
- The lean follows a mouse or pen; a tap on a phone turns the card over. With less motion it stays flat and turns over at once.
- Use test numbers in demos, never a real card. The copy button copies the digits only.

| Class, attribute or property | Use | Default |
| --- | --- | --- |
| `data-xz-paycard` | On the box that holds the card and its buttons. |   |
| `xz-paycard__card` | The card that leans and turns. Give it an `aria-label`, such as "Payment card ending 1881". |   |
| `xz-paycard__face--front`, `--back` | The two sides. Leave out the back for a card that does not turn. |   |
| `xz-paycard__top`, `__chip`, `__brand`, `__number`, `__row`, `__label`, `__value` | The front: the chip and a name or logo, the number, then the holder and date. Text grows and shrinks with the card. |   |
| `xz-paycard__band`, `__sign`, `__note` | The back: the dark band, the signature strip with the code, and small print. |   |
| `data-xz-paycard-field` | `number`, `name`, `expiry` or `cvv`: what a form or `set()` fills. `data-empty` shows while its form field is empty. |   |
| `data-xz-paycard-action` | On a button in the box: `hide`, `copy` or `turn`. Hide and turn are switches with `aria-pressed`; put `xz-paycard__shown` and `__hidden` on two icons to swap them. `data-done` sets the copy button's "Copied". |   |
| `data-xz-paycard-hidden` | Starts with all but the last four digits hidden. | Off |
| `data-xz-paycard-for` | The id of a form whose `cc-number`, `cc-name`, `cc-exp` and `cc-csc` fields fill the card. |   |
| `data-xz-paycard-tilt` | How far it leans, in degrees. `0` keeps it flat. | 14 |
| `xz-paycard--silver`, `--brand` | Light metal, or the theme's accent colour. | Graphite |
| `--xz-paycard-width`, `--xz-paycard-radius`, `--xz-paycard-bg`, `--xz-paycard-ink` | Width, corners, the card's colour and its print. | 24rem, 1rem |
| `el.xzPayCard.turn()`, `.hide()`, `.set({ number, name, expiry, cvv })`; event `xz:turn` | From a script. `xz:turn` says `{ turned }`. |   |
