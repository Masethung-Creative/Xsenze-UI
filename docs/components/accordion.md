# Accordion and collapsible

Components › Panels. Page with live previews: https://xsenze-ui.vercel.app/docs/components/accordion.html

Use an accordion for content people scan and open selectively, such as FAQs, and a collapsible for one section that shows and hides, such as "Show 4 more lessons". Both are built on the native `details` element, so they work without script and browser find-in-page can open them. Where the browser can, they open and close with a smooth change of height.

## Independent items

```html
<div class="xz-accordion">
  <details class="xz-accordion__item" open>
    <summary class="xz-accordion__trigger">How do I pay the course fee?</summary>
    <div class="xz-accordion__content">Pay by UPI, card or net banking from the Fees page. You get a GST invoice by email within a few minutes.</div>
  </details>
  <details class="xz-accordion__item">
    <summary class="xz-accordion__trigger">Can I pay in instalments?</summary>
    <div class="xz-accordion__content">Yes. Courses above ₹10,000 can be paid in 3 or 6 monthly instalments at no extra cost.</div>
  </details>
  <details class="xz-accordion__item">
    <summary class="xz-accordion__trigger">What if I miss a live class?</summary>
    <div class="xz-accordion__content">Every class is recorded. The recording appears under Lessons within 24 hours.</div>
  </details>
</div>
```

## One open at a time

Give the items the same `name`. Opening one closes the others.

```html
<div class="xz-accordion">
  <details class="xz-accordion__item" name="acc-refund" open>
    <summary class="xz-accordion__trigger">Refund before the batch starts</summary>
    <div class="xz-accordion__content">Full refund to the original payment method in 5 to 7 working days.</div>
  </details>
  <details class="xz-accordion__item" name="acc-refund">
    <summary class="xz-accordion__trigger">Refund in the first week</summary>
    <div class="xz-accordion__content">80% of the fee is refunded. GST is refunded in full.</div>
  </details>
  <details class="xz-accordion__item" name="acc-refund">
    <summary class="xz-accordion__trigger">Refund after the first week</summary>
    <div class="xz-accordion__content">No refund, but you can move to a later batch once at no cost.</div>
  </details>
</div>
```

## Collapsible

One section on its own. The trigger's words can change with the state: put them in `xz-collapsible__more` and `xz-collapsible__less`. `xz-collapsible--box` frames the section with the trigger as its header.

```html
<div>
  <ul class="xz-list xz-list--sm" aria-label="Lessons this week">
    <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="video" data-size="sm"></i></span><div class="xz-list__body"><div class="xz-list__title">Lookups with XLOOKUP</div></div><span class="xz-list__meta">Mon</span></li>
    <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="video" data-size="sm"></i></span><div class="xz-list__body"><div class="xz-list__title">Pivot tables</div></div><span class="xz-list__meta">Wed</span></li>
  </ul>
  <details class="xz-collapsible">
    <summary class="xz-collapsible__trigger"><span class="xz-collapsible__more">Show 2 more lessons</span><span class="xz-collapsible__less">Show fewer lessons</span></summary>
    <ul class="xz-list xz-list--sm xz-collapsible__content" aria-label="More lessons this week">
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="video" data-size="sm"></i></span><div class="xz-list__body"><div class="xz-list__title">Charts that tell a story</div></div><span class="xz-list__meta">Fri</span></li>
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="list-checks" data-size="sm"></i></span><div class="xz-list__body"><div class="xz-list__title">Quiz 3</div></div><span class="xz-list__meta">Sat</span></li>
    </ul>
  </details>
</div>
<details class="xz-collapsible xz-collapsible--box">
  <summary class="xz-collapsible__trigger">Fee breakdown</summary>
  <div class="xz-collapsible__content">
    <dl class="xz-stack xz-gap-1" style="margin: 0">
      <div class="xz-row xz-row--between"><dt>Course fee</dt><dd style="margin: 0">₹21,185</dd></div>
      <div class="xz-row xz-row--between"><dt>GST at 18%</dt><dd style="margin: 0">₹3,814</dd></div>
      <div class="xz-row xz-row--between"><dt><strong>Total</strong></dt><dd style="margin: 0"><strong>₹24,999</strong></dd></div>
    </dl>
  </div>
</details>
```

| Class or attribute | What it does |
| --- | --- |
| `details.xz-collapsible` | One section that shows and hides: `summary.xz-collapsible__trigger` and `xz-collapsible__content`. `--box` frames it. |
| `xz-collapsible__more` `__less` | Trigger words for the closed and the open state. |
| `xz-accordion` | Bordered wrapper. |
| `details.xz-accordion__item` | One section. Add `open` to start expanded. |
| `summary.xz-accordion__trigger` | The clickable heading. |
| `xz-accordion__content` | The body. |
| `name="group"` | Same name on several items: only one stays open. |
