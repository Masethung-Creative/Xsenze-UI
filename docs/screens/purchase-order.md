# Purchase order

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/purchase-order.html

A resort's order for linen from a mill in another state, so the tax is IGST: the order itself, who approves it in turn, and how much of the budget it uses.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header" style="margin: 0">
      <div><p class="xz-row xz-gap-2" style="margin: 0 0 var(--xz-space-2)"><span class="xz-badge xz-badge--warning">Waiting for approval</span><span class="xz-small xz-text-muted">Raised by Joanna Fernandes, 5 Dec</span></p><h1 class="xz-page-header__title">Purchase order PO-1183</h1><p class="xz-page-header__text">Beach resort, Goa · linen for the new wing, from a mill in Tiruppur</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="printer" data-size="sm"></i>Print</button><button class="xz-btn xz-btn--primary" type="button">Send to the vendor</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-8">
        <article class="xz-invoice" aria-labelledby="po-title" data-xz-invoice data-seller-state="33" data-buyer-state="30">
          <header class="xz-invoice__head">
            <div><h2 class="xz-invoice__title" id="po-title">Purchase order</h2><p class="xz-small" style="margin: 0">Deliver by 20 December 2026</p></div>
            <dl class="xz-invoice__meta"><dt>PO no.</dt><dd>PO-1183</dd><dt>Date</dt><dd>5 Dec 2026</dd><dt>Place of supply</dt><dd>Goa (30)</dd></dl>
          </header>
          <div class="xz-invoice__parties">
            <section class="xz-invoice__party"><h3>Vendor</h3><strong>Kaveri Textile Mills</strong><span>SIDCO Estate, Tiruppur 641604</span><dl><dt>GSTIN</dt><dd class="xz-invoice__gstin">33AAKFK2210L1Z8</dd><dt>State</dt><dd>Tamil Nadu (33)</dd></dl></section>
            <section class="xz-invoice__party"><h3>Ship and bill to</h3><strong>Palm Cove Resort</strong><span>Candolim Beach Road, Bardez, Goa 403515</span><dl><dt>GSTIN</dt><dd class="xz-invoice__gstin">30AAEFP7781C1Z4</dd><dt>State</dt><dd>Goa (30)</dd></dl></section>
          </div>
          <div class="xz-invoice__scroll">
            <table class="xz-invoice__items">
              <thead><tr><th scope="col">#</th><th scope="col">Item</th><th scope="col">HSN</th><th class="xz-num" scope="col">Qty</th><th class="xz-num" scope="col">Rate</th><th class="xz-num" scope="col">Taxable value</th><th class="xz-num" scope="col">GST</th><th class="xz-num" scope="col">Amount</th></tr></thead>
              <tbody>
                <tr data-rate="1450" data-qty="120" data-gst="12"><td>1</td><td>Bedsheet, king, 300 thread count, white</td><td>6302</td><td class="xz-num">120</td><td class="xz-num">1,450.00</td><td class="xz-num" data-out="taxable">1,74,000.00</td><td class="xz-num">12%</td><td class="xz-num" data-out="amount">1,94,880.00</td></tr>
                <tr data-rate="380" data-qty="240" data-gst="12"><td>2</td><td>Pillow cover, pair</td><td>6302</td><td class="xz-num">240</td><td class="xz-num">380.00</td><td class="xz-num" data-out="taxable">91,200.00</td><td class="xz-num">12%</td><td class="xz-num" data-out="amount">1,02,144.00</td></tr>
                <tr data-rate="690" data-qty="200" data-gst="12"><td>3</td><td>Bath towel, 600 gsm, with the resort's name woven in</td><td>6302</td><td class="xz-num">200</td><td class="xz-num">690.00</td><td class="xz-num" data-out="taxable">1,38,000.00</td><td class="xz-num">12%</td><td class="xz-num" data-out="amount">1,54,560.00</td></tr>
              </tbody>
            </table>
          </div>
          <div class="xz-invoice__foot">
            <p class="xz-invoice__words" data-out="words">Rupees Four Lakh Fifty-One Thousand Five Hundred Eighty-Four Only</p>
            <dl class="xz-invoice__totals">
              <dt>Taxable value</dt><dd data-out="total-taxable">4,03,200.00</dd>
              <dt data-tax="intra" hidden>CGST</dt><dd data-tax="intra" data-out="cgst" hidden>0.00</dd>
              <dt data-tax="intra" hidden>SGST</dt><dd data-tax="intra" data-out="sgst" hidden>0.00</dd>
              <dt data-tax="inter">IGST</dt><dd data-tax="inter" data-out="igst">48,384.00</dd>
              <dt>Rounding</dt><dd data-out="round">0.00</dd>
              <dt class="xz-invoice__total">Total</dt><dd class="xz-invoice__total">₹<span data-out="total">4,51,584.00</span></dd>
            </dl>
          </div>
          <footer class="xz-stack xz-gap-2"><p class="xz-invoice__note">Payment 30 days after delivery. Goods that do not match the approved sample will be sent back at the vendor's cost.</p></footer>
        </article>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <section class="xz-card" aria-labelledby="po-chain"><div class="xz-card__body xz-stack xz-gap-4">
          <h2 id="po-chain" style="margin: 0; font-size: var(--xz-font-size-md)">Who approves</h2>
          <ol class="xz-chain" aria-labelledby="po-chain">
            <li data-state="approved"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">RN</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Rohan Naik</span> <span class="xz-chain__role">Housekeeping head</span></span><span class="xz-chain__when">Fri</span></div></div></li>
            <li data-state="current"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">MC</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Maria Colaco</span> <span class="xz-chain__role">Finance, above ₹2 lakh</span></span><span class="xz-chain__when">Since Fri</span></div></div></li>
          </ol>
        </div></section>
        <section class="xz-card" aria-labelledby="po-budget"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="po-budget" style="margin: 0; font-size: var(--xz-font-size-md)">Budget</h2>
          <p class="xz-small" style="margin: 0">New wing fit-out, linen and soft furnishing</p>
          <div class="xz-progress xz-progress--sm" style="--xz-progress: 78%" role="img" aria-label="78% of the budget used after this order"><div class="xz-progress__bar"></div></div>
          <p class="xz-small xz-text-muted" style="margin: 0">₹9.4 L of ₹12 L used after this order.</p>
        </div></section>
      </aside>
    </div>
  </div>
</div>
```

**Built from** [GST invoice](https://xsenze-ui.vercel.app/docs/components/invoice.html), [approval chain](https://xsenze-ui.vercel.app/docs/components/approval-chain.html), [progress bar](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--progress-bar).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the [India file](https://xsenze-ui.vercel.app/docs/components/invoice.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/approval-chain.html).
