# Expense claim

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/expense-claim.html

A claim as lines with a running total against the trip limit, which lines need a bill, an upload for bills and photos, and who will approve it.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-6" action="#" method="post">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">New expense claim</h1><p class="xz-page-header__text">Solar sales · Field visits in Kolhapur and Sangli</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">Save draft</button><button class="xz-btn xz-btn--primary" type="submit">Send for approval</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-8">
        <div class="xz-table-wrap"><table class="xz-table" aria-label="Expense lines" style="min-width: 44rem">
          <thead><tr><th scope="col">Date</th><th scope="col">Kind</th><th scope="col">What for</th><th scope="col" style="text-align: end">Amount</th><th scope="col"><span class="xz-sr-only">Receipt</span></th></tr></thead>
          <tbody id="ec-lines">
            <tr><td><input class="xz-input xz-input--sm" type="date" name="date[]" value="2026-12-02" aria-label="Date, line 1"></td><td><select class="xz-select xz-select--sm" style="min-width: 7rem" name="kind[]" aria-label="Kind, line 1"><option selected>Travel</option><option>Stay</option><option>Meals</option><option>Other</option></select></td><td><input class="xz-input xz-input--sm" name="what[]" value="Bus, Pune to Kolhapur" aria-label="What for, line 1"></td><td><input class="xz-input xz-input--sm" name="amount[]" inputmode="decimal" value="1150" aria-label="Amount in rupees, line 1" style="text-align: end; width: 7rem"></td><td><span class="xz-badge xz-badge--success"><i data-xz-icon="paperclip" data-size="xs"></i>Ticket</span></td></tr>
            <tr><td><input class="xz-input xz-input--sm" type="date" name="date[]" value="2026-12-02" aria-label="Date, line 2"></td><td><select class="xz-select xz-select--sm" style="min-width: 7rem" name="kind[]" aria-label="Kind, line 2"><option>Travel</option><option selected>Stay</option><option>Meals</option><option>Other</option></select></td><td><input class="xz-input xz-input--sm" name="what[]" value="Hotel, 2 nights" aria-label="What for, line 2"></td><td><input class="xz-input xz-input--sm" name="amount[]" inputmode="decimal" value="4800" aria-label="Amount in rupees, line 2" style="text-align: end; width: 7rem"></td><td><span class="xz-badge xz-badge--success"><i data-xz-icon="paperclip" data-size="xs"></i>Bill</span></td></tr>
            <tr><td><input class="xz-input xz-input--sm" type="date" name="date[]" value="2026-12-03" aria-label="Date, line 3"></td><td><select class="xz-select xz-select--sm" style="min-width: 7rem" name="kind[]" aria-label="Kind, line 3"><option>Travel</option><option>Stay</option><option selected>Meals</option><option>Other</option></select></td><td><input class="xz-input xz-input--sm" name="what[]" value="Lunch with the dairy co-operative" aria-label="What for, line 3"></td><td><input class="xz-input xz-input--sm" name="amount[]" inputmode="decimal" value="1860" aria-label="Amount in rupees, line 3" aria-describedby="ec-meal-note" style="text-align: end; width: 7rem"></td><td><span class="xz-badge xz-badge--warning"><i data-xz-icon="triangle-alert" data-size="xs"></i>Needs bill</span></td></tr>
            <tr><td><input class="xz-input xz-input--sm" type="date" name="date[]" value="2026-12-03" aria-label="Date, line 4"></td><td><select class="xz-select xz-select--sm" style="min-width: 7rem" name="kind[]" aria-label="Kind, line 4"><option selected>Travel</option><option>Stay</option><option>Meals</option><option>Other</option></select></td><td><input class="xz-input xz-input--sm" name="what[]" value="Taxi to Sangli sites" aria-label="What for, line 4"></td><td><input class="xz-input xz-input--sm" name="amount[]" inputmode="decimal" value="2400" aria-label="Amount in rupees, line 4" style="text-align: end; width: 7rem"></td><td><span class="xz-text-muted xz-small">None</span></td></tr>
          </tbody>
        </table></div>
        <p class="xz-small xz-text-muted" id="ec-meal-note" style="margin: 0">Meals over ₹1,500 need a bill. Taxis under ₹3,000 do not.</p>
        <button class="xz-btn xz-btn--soft" type="button" style="align-self: flex-start"><i data-xz-icon="plus" data-size="sm"></i>Add a line</button>
        <div class="xz-field">
          <span class="xz-label" id="ec-files-label">Bills and tickets</span>
          <div class="xz-dropzone" data-xz-dropzone data-xz-max-size="10" data-xz-max-files="10">
            <input class="xz-sr-only" id="ec-files" name="receipts[]" type="file" multiple accept=".pdf,image/*" aria-labelledby="ec-files-label">
            <label class="xz-dropzone__area" for="ec-files"><i data-xz-icon="cloud-upload" data-size="lg"></i><span class="xz-dropzone__title">Drag bills here or <u>take a photo</u></span><span class="xz-dropzone__hint">PDF or a photo, up to 10 MB each.</span></label>
            <ul class="xz-dropzone__list"></ul>
          </div>
        </div>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
          <div class="xz-capacity" data-xz-sum="#ec-lines" data-xz-sum-key="amount" data-xz-sum-max="15000" data-xz-sum-format="inr"><span class="xz-capacity__label">Claim total</span><span class="xz-capacity__value"></span><span class="xz-capacity__bar"></span></div>
          <p class="xz-small xz-text-muted" style="margin: 0">Your trip limit is ₹15,000. Past it, your regional head approves as well.</p>
        </div></div>
        <section class="xz-card" aria-labelledby="ec-chain"><div class="xz-card__body xz-stack xz-gap-4">
          <div class="xz-row xz-row--between"><h2 id="ec-chain" style="margin: 0; font-size: var(--xz-font-size-md)">Who approves</h2></div>
          <ol class="xz-chain" aria-labelledby="ec-chain">
            <li data-state="waiting"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">PS</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Pooja Shinde</span> <span class="xz-chain__role">Sales manager</span></span></div></div></li>
            <li data-state="waiting"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">AN</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Accounts</span> <span class="xz-chain__role">Pays in 5 working days</span></span></div></div></li>
          </ol>
        </div></section>
      </aside>
    </div>
  </form>
</div>
```

**Built from** [approval chain](https://xsenze-ui.vercel.app/docs/components/approval-chain.html), [running total](https://xsenze-ui.vercel.app/docs/components/backlog.html), [upload](https://xsenze-ui.vercel.app/docs/forms/upload.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
