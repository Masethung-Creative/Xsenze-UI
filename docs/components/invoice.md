# GST invoice

Components › India. Needs xsenze-india.min.css and xsenze-india.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/invoice.html

A tax invoice with the seller and buyer and their GSTINs, the items with HSN or SAC codes, the taxable value and GST of each, CGST and SGST within a state or IGST between states, rounding, and the total in figures and in words. The script works out every amount from each row's rate, quantity and GST, and it prints on one A4 page.

```html
<div class="xz-stack xz-gap-3" style="width: 100%">
  <div class="xz-field" style="max-width: 18rem">
    <label class="xz-label" for="inv-buyer-state">Buyer's state</label>
    <select class="xz-select" id="inv-buyer-state" data-xz-states data-value="Karnataka"><option value="">Choose a state</option></select>
  </div>
  <article class="xz-invoice" id="invoice-demo" aria-labelledby="invoice-demo-title" data-xz-invoice data-seller-state="29" data-buyer-state="29">
    <header class="xz-invoice__head">
      <div>
        <h3 class="xz-invoice__title" id="invoice-demo-title">Tax invoice</h3>
        <p class="xz-small" style="margin: 0">Original for recipient</p>
      </div>
      <dl class="xz-invoice__meta">
        <dt>Invoice no.</dt><dd>INV-2026-0142</dd>
        <dt>Date</dt><dd>4 Dec 2026</dd>
        <dt>Place of supply</dt><dd data-place>Karnataka (29)</dd>
      </dl>
    </header>
    <div class="xz-invoice__parties">
      <section class="xz-invoice__party">
        <h4>From</h4>
        <strong>Xsenze Academy LLP</strong>
        <span>4th Floor, 80 Feet Road, Koramangala, Bengaluru 560034</span>
        <dl><dt>GSTIN</dt><dd class="xz-invoice__gstin">29AABCX1234M1Z3</dd><dt>State</dt><dd>Karnataka (29)</dd></dl>
      </section>
      <section class="xz-invoice__party">
        <h4>Bill to</h4>
        <strong data-buyer>Sharma Traders</strong>
        <span data-buyer-address>12 Residency Road, Bengaluru 560025</span>
        <dl><dt>GSTIN</dt><dd class="xz-invoice__gstin" data-buyer-gstin>29ABCPS4321R1Z2</dd><dt>State</dt><dd data-buyer-state-name>Karnataka (29)</dd></dl>
      </section>
    </div>
    <div class="xz-invoice__scroll">
      <table class="xz-invoice__items">
        <thead><tr><th scope="col">#</th><th scope="col">Item</th><th scope="col">HSN/SAC</th><th class="xz-num" scope="col">Qty</th><th class="xz-num" scope="col">Rate</th><th class="xz-num" scope="col">Taxable value</th><th class="xz-num" scope="col">GST</th><th class="xz-num" scope="col">Amount</th></tr></thead>
        <tbody>
          <tr data-rate="12000" data-qty="3" data-gst="18"><td>1</td><td>Excel for business, 6-week batch</td><td>999293</td><td class="xz-num">3</td><td class="xz-num">12,000.00</td><td class="xz-num" data-out="taxable">36,000.00</td><td class="xz-num">18%</td><td class="xz-num" data-out="amount">42,480.00</td></tr>
          <tr data-rate="450" data-qty="3" data-gst="12"><td>2</td><td>Printed course book</td><td>4901</td><td class="xz-num">3</td><td class="xz-num">450.00</td><td class="xz-num" data-out="taxable">1,350.00</td><td class="xz-num">12%</td><td class="xz-num" data-out="amount">1,512.00</td></tr>
          <tr data-rate="2500" data-qty="1" data-gst="18" data-discount="250"><td>3</td><td>Certificate exam fee <span class="xz-small">(less ₹250)</span></td><td>999293</td><td class="xz-num">1</td><td class="xz-num">2,500.00</td><td class="xz-num" data-out="taxable">2,250.00</td><td class="xz-num">18%</td><td class="xz-num" data-out="amount">2,655.00</td></tr>
        </tbody>
      </table>
    </div>
    <div class="xz-invoice__foot">
      <div class="xz-stack xz-gap-3">
        <p class="xz-invoice__words" data-out="words">Rupees Forty-Six Thousand Six Hundred Forty-Seven Only</p>
        <div class="xz-invoice__pay">
          <div class="xz-upi__qr" data-invoice-qr></div>
          <dl class="xz-invoice__meta" style="text-align: start">
            <dt>UPI</dt><dd>fees@xsenzebank</dd>
            <dt>Bank</dt><dd>A/c 0123 4567 8901</dd>
            <dt>IFSC</dt><dd>ABCD0123456</dd>
          </dl>
        </div>
      </div>
      <dl class="xz-invoice__totals">
        <dt>Taxable value</dt><dd data-out="total-taxable">39,600.00</dd>
        <dt data-tax="intra">CGST</dt><dd data-tax="intra" data-out="cgst">3,523.50</dd>
        <dt data-tax="intra">SGST</dt><dd data-tax="intra" data-out="sgst">3,523.50</dd>
        <dt data-tax="inter" hidden>IGST</dt><dd data-tax="inter" data-out="igst" hidden>0.00</dd>
        <dt>Rounding</dt><dd data-out="round">0.00</dd>
        <dt class="xz-invoice__total">Total</dt><dd class="xz-invoice__total">₹<span data-out="total">46,647.00</span></dd>
      </dl>
    </div>
    <footer class="xz-stack xz-gap-3">
      <div class="xz-invoice__sign"><strong>For Xsenze Academy LLP</strong><span>Authorised signatory</span></div>
      <p class="xz-invoice__note">Tax is not payable on reverse charge. This is a computer-made invoice.</p>
    </footer>
  </article>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-invoice` + `data-xz-invoice` | The invoice. `data-seller-state` and `data-buyer-state` are GST state codes: the same state charges CGST and SGST, different states charge IGST. |
| `tr[data-rate][data-qty][data-gst]` | An item: the rate in rupees, the quantity and the GST rate. `data-discount` takes rupees off the row. Cells with `data-out="taxable"`, `"tax"` and `"amount"` get the row's figures. |
| `data-out` in the totals | `total-taxable`, `cgst`, `sgst`, `igst`, `total-tax`, `round` (to the nearest rupee), `total` and `words`: "Rupees … Only". |
| `data-tax="intra"` and `"inter"` | Lines shown only for a sale within a state, or between states. The invoice gets `data-supply` to match. |
| `__head`, `__meta`, `__parties`, `__party`, `__gstin`, `__items`, `__foot`, `__totals`, `__total`, `__words`, `__pay`, `__sign`, `__note` | The parts. Wrap the table in `__scroll` so it scrolls on phones. Put an `xz-upi__qr` in `__pay` for a QR code to pay by. |
| `element.xzInvoice.update()` | Works the figures out again after you change rows or states. Returns the totals and fires `xz:invoice` with them. |
| `Xsenze.india.rupees(46647)` | "Rupees Forty-Six Thousand Six Hundred Forty-Seven Only", in lakhs and crores. `.words(n)` gives the number alone. |

Without the script the figures as written stay, so write them in the page as your server worked them out; the script then checks they add up the same way. Keep the invoice number, date and figures from your server: an invoice is a record, not a calculator.
