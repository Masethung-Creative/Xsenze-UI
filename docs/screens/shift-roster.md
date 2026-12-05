# Shift roster

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/shift-roster.html

Who works which shift through the week, today shaded, gaps boxed in amber, and a foot that counts who is on against who is needed.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Kitchen roster</h1><p class="xz-page-header__text">Cloud kitchen, HSR Layout · Week of 8 December</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="copy" data-size="sm"></i>Copy last week</button><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="send" data-size="sm"></i>Publish</button></div>
    </div>
    <div class="xz-alert xz-alert--warning" role="status"><i data-xz-icon="triangle-alert"></i><div><strong>Two shifts are short.</strong> Tuesday evening needs one more cook and Friday night prep has nobody.</div></div>
    <div class="xz-row" style="gap: var(--xz-space-4)" aria-hidden="true"><span class="xz-shift xz-shift--morning" style="display: inline-grid"><b>Morning</b></span><span class="xz-shift xz-shift--evening" style="display: inline-grid"><b>Evening</b></span><span class="xz-shift xz-shift--night" style="display: inline-grid"><b>Night prep</b></span><span class="xz-shift xz-shift--leave" style="display: inline-grid"><b>Leave</b></span></div>
    <div class="xz-table-wrap"><table class="xz-table xz-roster" aria-label="Kitchen roster, 8 to 14 December">
      <thead><tr><th scope="col">Cook</th><th scope="col">Mon <small>8</small></th><th scope="col" class="is-today">Tue <small>9 · today</small></th><th scope="col">Wed <small>10</small></th><th scope="col">Thu <small>11</small></th><th scope="col">Fri <small>12</small></th><th scope="col">Sat <small>13</small></th><th scope="col">Sun <small>14</small></th></tr></thead>
      <tbody>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">IQ</span>Imran Qureshi</span></th><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td class="is-today"><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">LS</span>Lalitha S.</span></th><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td><td class="is-today"><span class="xz-shift xz-shift--leave"><b>Leave</b><small>Wedding</small></span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">DM</span>Dev Malhotra</span></th><td><span class="xz-shift xz-shift--night"><b>Night prep</b><small>10 to 4</small></span></td><td class="is-today is-gap"><span class="xz-shift xz-shift--off">Off</span><span class="xz-sr-only">, evening is one cook short</span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td><td><span class="xz-shift xz-shift--night"><b>Night prep</b><small>10 to 4</small></span></td><td class="is-gap"><span class="xz-shift xz-shift--off">Off</span><span class="xz-sr-only">, night prep has nobody</span></td><td><span class="xz-shift xz-shift--off">Off</span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td></tr>
        <tr><th scope="row"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">RB</span>Ritu Bhatia</span></th><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td class="is-today"><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10</small></span></td><td><span class="xz-shift xz-shift--night"><b>Night prep</b><small>10 to 4</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 to 2</small></span></td><td><span class="xz-shift xz-shift--night"><b>Night prep</b><small>10 to 4</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td></tr>
      </tbody>
      <tfoot>
        <tr><th scope="row">Evening, need 2</th><td><span class="xz-cover">2 of 2</span></td><td class="is-today"><span class="xz-cover is-short">1 of 2</span></td><td><span class="xz-cover">2 of 2</span></td><td><span class="xz-cover">2 of 2</span></td><td><span class="xz-cover">2 of 2</span></td><td><span class="xz-cover">2 of 2</span></td><td><span class="xz-cover">2 of 2</span></td></tr>
        <tr><th scope="row">Night, need 1</th><td><span class="xz-cover">1 of 1</span></td><td class="is-today"><span class="xz-cover">1 of 1</span></td><td><span class="xz-cover">1 of 1</span></td><td><span class="xz-cover">1 of 1</span></td><td><span class="xz-cover is-short">0 of 1</span></td><td><span class="xz-cover">1 of 1</span></td><td><span class="xz-cover">1 of 1</span></td></tr>
      </tfoot>
    </table></div>
  </div>
</div>
```

**Built from** [shifts and roster](https://xsenze-ui.vercel.app/docs/components/shifts.html), [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html), [avatars](https://xsenze-ui.vercel.app/docs/components/avatars.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
