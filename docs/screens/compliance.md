# Compliance checklist

App screens › Finance and operations. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/compliance.html

A spice unit's controls for food safety, labour and tax: each with its status, owner, due date and the evidence on file, and a place to drop new evidence.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Compliance</h1><p class="xz-page-header__text">Spice processing unit, Kochi · FY 2026-27 · 18 of 24 controls in order</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Pack for the auditor</button></div>
    </div>
    <div class="xz-grid" style="gap: var(--xz-space-3)">
      <div class="xz-card xz-col-12 xz-col-md-4"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between xz-small"><strong>Food safety</strong><span>7 of 8</span></div><div class="xz-progress xz-progress--success xz-progress--sm" style="--xz-progress: 88%" role="img" aria-label="Food safety: 7 of 8 in order"><div class="xz-progress__bar"></div></div></div></div>
      <div class="xz-card xz-col-12 xz-col-md-4"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between xz-small"><strong>Tax and filings</strong><span>6 of 8</span></div><div class="xz-progress xz-progress--warning xz-progress--sm" style="--xz-progress: 75%" role="img" aria-label="Tax and filings: 6 of 8 in order"><div class="xz-progress__bar"></div></div></div></div>
      <div class="xz-card xz-col-12 xz-col-md-4"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between xz-small"><strong>Factory and staff</strong><span>5 of 8</span></div><div class="xz-progress xz-progress--danger xz-progress--sm" style="--xz-progress: 62%" role="img" aria-label="Factory and staff: 5 of 8 in order"><div class="xz-progress__bar"></div></div></div></div>
    </div>
    <div class="xz-table-wrap">
      <table class="xz-table">
        <caption class="xz-sr-only">Controls, who owns each, when it is due and its evidence</caption>
        <thead><tr><th scope="col">Control</th><th scope="col">Owner</th><th scope="col">Due</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead>
        <tbody>
          <tr><td class="xz-table__primary">FSSAI licence renewed<div class="xz-small xz-text-muted">Food safety · central licence</div></td><td>Lekha Menon</td><td>15 Jan 2027</td><td><span class="xz-badge xz-badge--success">In order</span></td><td><span class="xz-chip"><i data-xz-icon="file-text" data-size="sm"></i>licence-2026.pdf</span></td></tr>
          <tr><td class="xz-table__primary">Pesticide residue test, each export lot<div class="xz-small xz-text-muted">Food safety · NABL lab</div></td><td>Dr. Thomas Kurian</td><td>Every lot</td><td><span class="xz-badge xz-badge--success">In order</span></td><td><span class="xz-chip"><i data-xz-icon="file-text" data-size="sm"></i>12 reports</span></td></tr>
          <tr><td class="xz-table__primary">GST returns for November<div class="xz-small xz-text-muted">Tax and filings · GSTR-1 and 3B</div></td><td>Accounts</td><td>20 Dec 2026</td><td><span class="xz-badge xz-badge--warning">Due in 14 days</span></td><td><label class="xz-btn xz-btn--sm xz-btn--soft"><i data-xz-icon="upload" data-size="sm"></i>Add evidence<input class="xz-sr-only" type="file" name="evidence[gst-nov]"></label></td></tr>
          <tr><td class="xz-table__primary">Consent to operate, pollution board<div class="xz-small xz-text-muted">Factory and staff · renewal filed</div></td><td>Anil Varghese</td><td>30 Nov 2026</td><td><span class="xz-badge xz-badge--danger">Overdue</span></td><td><label class="xz-btn xz-btn--sm xz-btn--soft"><i data-xz-icon="upload" data-size="sm"></i>Add evidence<input class="xz-sr-only" type="file" name="evidence[pcb]"></label></td></tr>
          <tr><td class="xz-table__primary">Fire safety drill, every quarter<div class="xz-small xz-text-muted">Factory and staff</div></td><td>Anil Varghese</td><td>31 Dec 2026</td><td><span class="xz-badge xz-badge--warning">Not done this quarter</span></td><td><label class="xz-btn xz-btn--sm xz-btn--soft"><i data-xz-icon="upload" data-size="sm"></i>Add evidence<input class="xz-sr-only" type="file" name="evidence[fire]"></label></td></tr>
          <tr><td class="xz-table__primary">PF and ESI paid for November<div class="xz-small xz-text-muted">Factory and staff · 86 workers</div></td><td>Accounts</td><td>15 Dec 2026</td><td><span class="xz-badge xz-badge--success">In order</span></td><td><span class="xz-chip"><i data-xz-icon="file-text" data-size="sm"></i>challans.pdf</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="xz-field">
      <span class="xz-label" id="cp-files-label">Drop evidence for several controls at once</span>
      <div class="xz-dropzone" data-xz-dropzone data-xz-max-size="20" data-xz-max-files="20">
        <input class="xz-sr-only" id="cp-files" name="evidence[]" type="file" multiple accept=".pdf,image/*" aria-labelledby="cp-files-label">
        <label class="xz-dropzone__area" for="cp-files"><i data-xz-icon="cloud-upload" data-size="lg"></i><span class="xz-dropzone__title">Drag files here or <u>choose them</u></span><span class="xz-dropzone__hint">PDF or photos, up to 20 MB each. Name them by control and the auditor can find them.</span></label>
        <ul class="xz-dropzone__list"></ul>
      </div>
    </div>
  </form>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html), [upload](https://xsenze-ui.vercel.app/docs/forms/upload.html), [progress bar](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--progress-bar).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/finance.html). It needs the main file only.
