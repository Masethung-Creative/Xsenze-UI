# Portfolio

App screens › Projects and planning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/portfolio.html

Many projects in one table: each with its health, a progress bar, the budget used against the whole, the opening date and the lead, sorted by any column.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Store openings 2026</h1><p class="xz-page-header__text">8 projects · ₹9.6 Cr budget · 2 need attention</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>New project</button></div>
    </div>
    <div class="xz-row xz-gap-3" style="flex-wrap: wrap">
      <span class="xz-health xz-health--on-track">5 on track</span>
      <span class="xz-health xz-health--at-risk">2 at risk</span>
      <span class="xz-health xz-health--off-track">1 off track</span>
    </div>
    <div class="xz-table-wrap">
      <table class="xz-table" data-xz-table>
        <caption class="xz-sr-only">Store opening projects, with health, progress, budget, opening date and lead</caption>
        <thead><tr><th scope="col" data-xz-sort="text">Store</th><th scope="col" data-xz-sort="text">Health</th><th scope="col" data-xz-sort="number">Progress</th><th scope="col" class="xz-table__num" data-xz-sort="number">Budget used</th><th scope="col" data-xz-sort="date">Opens</th><th scope="col">Lead</th></tr></thead>
        <tbody>
          <tr><td><span class="xz-table__primary">Kochi, Lulu Mall</span><span class="xz-table__secondary">2,400 sq ft</span></td><td><span class="xz-health xz-health--on-track">On track</span></td><td data-value="82"><div class="xz-row xz-gap-2"><div class="xz-progress xz-progress--sm" style="--xz-progress: 82%; width: 6rem" role="progressbar" aria-label="Kochi progress" aria-valuenow="82" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar"></div></div><span class="xz-small xz-num">82%</span></div></td><td class="xz-table__num" data-value="9800000">₹98 L <span class="xz-text-muted">of ₹1.2 Cr</span></td><td data-value="2026-12-20">20 Dec 2026</td><td><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Anil Thomas">AT</span></td></tr>
          <tr><td><span class="xz-table__primary">Indore, Vijay Nagar</span><span class="xz-table__secondary">1,800 sq ft</span></td><td><span class="xz-health xz-health--at-risk">At risk</span></td><td data-value="54"><div class="xz-row xz-gap-2"><div class="xz-progress xz-progress--sm xz-progress--warning" style="--xz-progress: 54%; width: 6rem" role="progressbar" aria-label="Indore progress" aria-valuenow="54" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar"></div></div><span class="xz-small xz-num">54%</span></div></td><td class="xz-table__num" data-value="8700000">₹87 L <span class="xz-text-muted">of ₹1.1 Cr</span></td><td data-value="2027-01-15">15 Jan 2027</td><td><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Ritu Agarwal">RA</span></td></tr>
          <tr><td><span class="xz-table__primary">Guwahati, GS Road</span><span class="xz-table__secondary">2,000 sq ft</span></td><td><span class="xz-health xz-health--off-track">Off track</span></td><td data-value="31"><div class="xz-row xz-gap-2"><div class="xz-progress xz-progress--sm xz-progress--danger" style="--xz-progress: 31%; width: 6rem" role="progressbar" aria-label="Guwahati progress" aria-valuenow="31" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar"></div></div><span class="xz-small xz-num">31%</span></div></td><td class="xz-table__num" data-value="6100000">₹61 L <span class="xz-text-muted">of ₹1 Cr</span></td><td data-value="2027-02-10">10 Feb 2027</td><td><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Bikash Saikia">BS</span></td></tr>
          <tr><td><span class="xz-table__primary">Mysuru, Sayyaji Rao Road</span><span class="xz-table__secondary">1,500 sq ft</span></td><td><span class="xz-health xz-health--on-track">On track</span></td><td data-value="67"><div class="xz-row xz-gap-2"><div class="xz-progress xz-progress--sm" style="--xz-progress: 67%; width: 6rem" role="progressbar" aria-label="Mysuru progress" aria-valuenow="67" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar"></div></div><span class="xz-small xz-num">67%</span></div></td><td class="xz-table__num" data-value="5400000">₹54 L <span class="xz-text-muted">of ₹90 L</span></td><td data-value="2027-01-05">5 Jan 2027</td><td><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Meghana Hegde">MH</span></td></tr>
          <tr><td><span class="xz-table__primary">Surat, Vesu</span><span class="xz-table__secondary">2,200 sq ft</span></td><td><span class="xz-health xz-health--done">Open</span></td><td data-value="100"><div class="xz-row xz-gap-2"><div class="xz-progress xz-progress--sm xz-progress--success" style="--xz-progress: 100%; width: 6rem" role="progressbar" aria-label="Surat progress" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar"></div></div><span class="xz-small xz-num">100%</span></div></td><td class="xz-table__num" data-value="11500000">₹1.15 Cr <span class="xz-text-muted">of ₹1.2 Cr</span></td><td data-value="2026-11-14">14 Nov 2026</td><td><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Jignesh Patel">JP</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [health](https://xsenze-ui.vercel.app/docs/components/backlog.html), [progress bars](https://xsenze-ui.vercel.app/docs/components/loading.html), [avatars](https://xsenze-ui.vercel.app/docs/components/avatars.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/projects.html). It needs the main files, the [data file](https://xsenze-ui.vercel.app/docs/components/board.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/task-panel.html).
