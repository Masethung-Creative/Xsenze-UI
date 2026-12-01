# Formats panel

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/formats.html

Number and date formats chosen in cells: Indian lakh grouping or international, and day-first dates.

```html
<section class="xz-panel" aria-labelledby="st-formats">
  <header class="xz-panel__head"><i data-xz-icon="indian-rupee" data-size="sm"></i><h2 class="xz-panel__title" id="st-formats">Formats</h2></header>
  <p class="xz-panel__label" id="st-number-label">Numbers</p>
  <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-labelledby="st-number-label">
    <label><input type="radio" name="numbers" value="indian" checked><span>12,34,567</span></label>
    <label><input type="radio" name="numbers" value="international"><span>1,234,567</span></label>
  </div>
  <p class="xz-panel__label" id="st-date-label">Dates</p>
  <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-labelledby="st-date-label">
    <label><input type="radio" name="dates" value="dmy" checked><span>17/11/2026</span></label>
    <label><input type="radio" name="dates" value="iso"><span>2026-11-17</span></label>
  </div>
  <div class="xz-panel__cells">
    <div class="xz-panel__row"><label for="st-currency">Currency</label><select class="xz-select xz-select--sm" id="st-currency" name="currency"><option>₹ INR</option><option>$ USD</option><option>د.إ AED</option></select></div>
    <div class="xz-panel__row"><label for="st-week">Week starts</label><select class="xz-select xz-select--sm" id="st-week" name="week_start"><option>Monday</option><option>Sunday</option></select></div>
  </div>
</section>
```

**Built from** [panel](https://xsenze-ui.vercel.app/docs/tools/panel.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [settings template](https://xsenze-ui.vercel.app/docs/templates.html#tool-screens). It needs the [tools files](https://xsenze-ui.vercel.app/docs/tools/add-tools.html) as well as the main files.
