# UPI payment

Components › India. Needs xsenze-india.min.css and xsenze-india.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/upi.html

Take a payment by UPI: the amount, a QR code to scan with any UPI app, a button that opens the app on phones, and the UPI ID to copy. The script writes the payment link, draws its QR code and counts down to when the code expires; your page says when the money arrives. The code stays dark on white in both themes, because phone cameras need that.

```html
<div class="xz-stack xz-gap-3" style="align-items: center">
  <section class="xz-upi" id="upi-demo" data-xz-upi data-upi-id="fees@xsenzebank" data-upi-name="Xsenze Academy" data-upi-amount="9000" data-upi-note="Batch B-14 fees, instalment 2" data-upi-ref="INV-2026-0142" data-upi-expires="5">
    <p class="xz-upi__label">Pay Xsenze Academy</p>
    <p class="xz-upi__amount">₹9,000</p>
    <p class="xz-upi__to">Batch B-14 fees, instalment 2</p>
    <div class="xz-upi__qr"></div>
    <p class="xz-upi__hint">Scan with any UPI app</p>
    <a class="xz-btn xz-btn--primary xz-upi__app" href="#upi">Pay with a UPI app</a>
    <div class="xz-upi__id"><span>fees@xsenzebank</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-copy="fees@xsenzebank" aria-label="Copy UPI ID"><i data-xz-icon="copy" data-size="sm"></i></button></div>
    <button class="xz-btn xz-btn--soft xz-upi__renew" type="button" data-xz-upi-renew>Make a new code</button>
  </section>
  <div class="xz-row" role="group" aria-label="Try the states">
    <button class="xz-btn xz-btn--sm" type="button" data-upi-try="paid">Paid</button>
    <button class="xz-btn xz-btn--sm" type="button" data-upi-try="failed">Failed</button>
    <button class="xz-btn xz-btn--sm" type="button" data-upi-try="expired">Expired</button>
    <button class="xz-btn xz-btn--sm" type="button" data-upi-try="waiting">Start again</button>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-upi` + `data-xz-upi` | The card. `data-upi-id` and `data-upi-name` are the payee; `data-upi-amount` is in rupees; `data-upi-note` and `data-upi-ref` travel with the payment, so you can match it to the bill. |
| `data-upi-expires="5"` | Minutes until the code expires, counted down in the status line. Then the code fades and `xz-upi__renew` shows. |
| `__label`, `__amount`, `__to`, `__qr`, `__hint`, `__id` | The parts. The script writes the amount in rupees and draws the QR code inside `__qr`; without it, put a QR picture of your own there. |
| `xz-upi__app` | A link that gets the `upi://pay` address and opens a UPI app. It shows only on touch screens. |
| `data-xz-copy` | The kit's copy button, for the UPI ID. |
| `element.xzUpi` | `set('paid')`, `set('failed', 'The bank declined it')` or `set('expired')` when your server hears back; `update({ amount: 4500 })` draws a new code; `link` is the payment address. |
| `xz:upi` | Fires with `state`: `paid`, `failed`, `expired` or `renew`. |
| `Xsenze.india.upiLink({...})`, `.qrSvg(text)` | The payment address and a QR code as SVG, for receipts, invoices and your own layouts. |

Only your server knows that money arrived: confirm the payment with your bank or payment provider before you call `set('paid')`, never from the page alone.
