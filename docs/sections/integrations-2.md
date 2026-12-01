# Integrations 2

Sections › Integrations. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/integrations-2.html

Connections as a list with switches and a Connected badge on the ones in use.

```html
<section class="xz-band xz-band--muted" aria-labelledby="integrations-2-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Connections</p>
      <h2 class="xz-band__title" id="integrations-2-title">Switch on <em>what you need.</em></h2>
    </header>
    <ul class="xz-list xz-list--boxed" aria-label="Connections" style="max-width: 46rem; margin-inline: auto">
      <li class="xz-list__item">
        <span class="xz-list__media"><i data-xz-icon="indian-rupee"></i></span>
        <div class="xz-list__body"><div class="xz-list__title">UPI payments <span class="xz-badge xz-badge--success">Connected</span></div><div class="xz-list__text">Fees go to your bank account the next working day.</div></div>
        <div class="xz-list__actions"><label class="xz-toggle"><input type="checkbox" role="switch" checked><span class="xz-sr-only">UPI payments</span></label></div>
      </li>
      <li class="xz-list__item">
        <span class="xz-list__media"><i data-xz-icon="send"></i></span>
        <div class="xz-list__body"><div class="xz-list__title">WhatsApp messages <span class="xz-badge xz-badge--success">Connected</span></div><div class="xz-list__text">Reminders and receipts from your school's number.</div></div>
        <div class="xz-list__actions"><label class="xz-toggle"><input type="checkbox" role="switch" checked><span class="xz-sr-only">WhatsApp messages</span></label></div>
      </li>
      <li class="xz-list__item">
        <span class="xz-list__media"><i data-xz-icon="receipt"></i></span>
        <div class="xz-list__body"><div class="xz-list__title">Tally export </div><div class="xz-list__text">Every receipt as a voucher, once a day.</div></div>
        <div class="xz-list__actions"><label class="xz-toggle"><input type="checkbox" role="switch"><span class="xz-sr-only">Tally export</span></label></div>
      </li>
      <li class="xz-list__item">
        <span class="xz-list__media"><i data-xz-icon="table-2"></i></span>
        <div class="xz-list__body"><div class="xz-list__title">Google Sheets </div><div class="xz-list__text">A live copy of dues for your accountant.</div></div>
        <div class="xz-list__actions"><label class="xz-toggle"><input type="checkbox" role="switch"><span class="xz-sr-only">Google Sheets</span></label></div>
      </li>
    </ul>
  </div>
</section>
```

**Built from** [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [switches](https://xsenze-ui.vercel.app/docs/forms/choices.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/integrations.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
