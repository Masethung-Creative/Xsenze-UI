# FAQ 1

Sections › Questions. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/faq-1.html

Five questions and answers in an accordion, centred under a heading, the first one open.

```html
<section class="xz-band" aria-labelledby="faq-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Questions</p>
      <h2 class="xz-band__title" id="faq-1-title">Good to know <em>before you start.</em></h2>
    </header>
    <div class="xz-accordion" style="max-width: 46rem; margin-inline: auto">
      <details class="xz-accordion__item" open>
        <summary class="xz-accordion__trigger">How do parents pay the fees?</summary>
        <div class="xz-accordion__content">By UPI, card or net banking from a link in the SMS or the parent app. The receipt and GST invoice arrive by email within a few minutes.</div>
      </details>
      <details class="xz-accordion__item">
        <summary class="xz-accordion__trigger">Can a family pay in instalments?</summary>
        <div class="xz-accordion__content">Yes. Set the number of instalments per course, and reminders go out three days before each one is due.</div>
      </details>
      <details class="xz-accordion__item">
        <summary class="xz-accordion__trigger">Where is our data kept?</summary>
        <div class="xz-accordion__content">On servers in Mumbai and Hyderabad, backed up every night. You can download everything as a spreadsheet at any time.</div>
      </details>
      <details class="xz-accordion__item">
        <summary class="xz-accordion__trigger">Do you move our old records across?</summary>
        <div class="xz-accordion__content">Yes, for free. Send us your spreadsheets and we will have your students, batches and fees in place within a week.</div>
      </details>
      <details class="xz-accordion__item">
        <summary class="xz-accordion__trigger">Is there a contract?</summary>
        <div class="xz-accordion__content">No. Pay month by month or for a year, and stop when you like. Yearly plans are refunded for the months you have not used.</div>
      </details>
    </div>
  </div>
</section>
```

**Built from** [accordion](https://xsenze-ui.vercel.app/docs/components/accordion.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/faq.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
