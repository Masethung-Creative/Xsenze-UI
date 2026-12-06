# Workflow settings

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/workflow-settings.html

The stages a car service job card moves through, in an order people drag to change, who may move a card into each stage, and what happens when a card moves: the customer gets a WhatsApp message with a UPI link when the car is ready and not yet paid.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-6" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Job card workflow</h1><p class="xz-page-header__text">Car service centre · the stages a job card moves through, and who may move it</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">Discard</button><button class="xz-btn xz-btn--primary" type="submit">Save workflow</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-card xz-col-12 xz-col-lg-5" aria-labelledby="wfs-stages">
        <header class="xz-card__header"><h2 class="xz-card__title" id="wfs-stages">Stages</h2><span class="xz-small xz-text-muted">Drag to reorder</span></header>
        <div class="xz-card__body xz-stack xz-gap-3">
          <ol class="xz-sortable--rows" data-xz-sortable="wfs-stages" aria-labelledby="wfs-stages">
            <li><button type="button" data-xz-handle aria-label="Move Received"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-row xz-gap-2" style="flex: 1"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; flex: none; border-radius: 50%; background: var(--xz-viz-1)"></span>Received</span><span class="xz-small xz-text-muted">Same day</span><input type="hidden" name="stages[]" value="received"></li>
            <li><button type="button" data-xz-handle aria-label="Move Inspection"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-row xz-gap-2" style="flex: 1"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; flex: none; border-radius: 50%; background: var(--xz-viz-2)"></span>Inspection</span><span class="xz-small xz-text-muted">2 hours</span><input type="hidden" name="stages[]" value="inspection"></li>
            <li><button type="button" data-xz-handle aria-label="Move Waiting for parts"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-row xz-gap-2" style="flex: 1"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; flex: none; border-radius: 50%; background: var(--xz-viz-3)"></span>Waiting for parts</span><span class="xz-small xz-text-muted">3 days</span><input type="hidden" name="stages[]" value="parts"></li>
            <li><button type="button" data-xz-handle aria-label="Move In repair"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-row xz-gap-2" style="flex: 1"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; flex: none; border-radius: 50%; background: var(--xz-viz-4)"></span>In repair</span><span class="xz-small xz-text-muted">1 day</span><input type="hidden" name="stages[]" value="repair"></li>
            <li><button type="button" data-xz-handle aria-label="Move Washing"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-row xz-gap-2" style="flex: 1"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; flex: none; border-radius: 50%; background: var(--xz-viz-5)"></span>Washing</span><span class="xz-small xz-text-muted">1 hour</span><input type="hidden" name="stages[]" value="washing"></li>
            <li><button type="button" data-xz-handle aria-label="Move Ready for delivery"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-row xz-gap-2" style="flex: 1"><span aria-hidden="true" style="width: 0.625rem; height: 0.625rem; flex: none; border-radius: 50%; background: var(--xz-viz-6)"></span>Ready for delivery</span><span class="xz-badge xz-badge--success">Done stage</span><input type="hidden" name="stages[]" value="ready"></li>
          </ol>
          <button class="xz-btn xz-btn--soft xz-btn--sm" type="button" style="align-self: flex-start"><i data-xz-icon="plus" data-size="sm"></i>Add a stage</button>
          <p class="xz-small xz-text-muted" style="margin: 0">A card past its time in a stage turns amber on the board. Cards in a done stage leave the board after 7 days.</p>
        </div>
      </section>
      <section class="xz-card xz-col-12 xz-col-lg-7" aria-labelledby="wfs-who">
        <header class="xz-card__header"><h2 class="xz-card__title" id="wfs-who">Who may move a card into each stage</h2></header>
        <div class="xz-card__body">
          <div class="xz-table-wrap"><table class="xz-table xz-permissions" data-xz-permissions aria-labelledby="wfs-who">
            <thead><tr>
              <th scope="col">Move into</th>
              <th scope="col"><span class="xz-permissions__role">Advisor<small>4 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
              <th scope="col"><span class="xz-permissions__role">Technician<small>12 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
              <th scope="col"><span class="xz-permissions__role">Parts desk<small>2 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
              <th scope="col"><span class="xz-permissions__role">Manager<small>1 person</small></span></th>
            </tr></thead>
            <tbody>
              <tr data-key="inspection"><th scope="row"><span class="xz-permissions__name">Inspection</span></th><td><label class="xz-check"><input type="checkbox" name="move[advisor][]" value="inspection" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[tech][]" value="inspection" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[parts][]" value="inspection"></label></td><td><label class="xz-check"><input type="checkbox" name="move[manager][]" value="inspection" checked disabled></label></td></tr>
              <tr data-key="parts"><th scope="row"><span class="xz-permissions__name">Waiting for parts</span><span class="xz-permissions__about">Only after the customer agrees the estimate</span></th><td><label class="xz-check"><input type="checkbox" name="move[advisor][]" value="parts" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[tech][]" value="parts"></label></td><td><label class="xz-check"><input type="checkbox" name="move[parts][]" value="parts" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[manager][]" value="parts" checked disabled></label></td></tr>
              <tr data-key="repair"><th scope="row"><span class="xz-permissions__name">In repair</span></th><td><label class="xz-check"><input type="checkbox" name="move[advisor][]" value="repair"></label></td><td><label class="xz-check"><input type="checkbox" name="move[tech][]" value="repair" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[parts][]" value="repair" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[manager][]" value="repair" checked disabled></label></td></tr>
              <tr data-key="washing"><th scope="row"><span class="xz-permissions__name">Washing</span></th><td><label class="xz-check"><input type="checkbox" name="move[advisor][]" value="washing"></label></td><td><label class="xz-check"><input type="checkbox" name="move[tech][]" value="washing" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[parts][]" value="washing"></label></td><td><label class="xz-check"><input type="checkbox" name="move[manager][]" value="washing" checked disabled></label></td></tr>
              <tr data-key="ready"><th scope="row"><span class="xz-permissions__name">Ready for delivery</span><span class="xz-permissions__about">Sends the bill to the customer</span></th><td><label class="xz-check"><input type="checkbox" name="move[advisor][]" value="ready" checked></label></td><td><label class="xz-check"><input type="checkbox" name="move[tech][]" value="ready"></label></td><td><label class="xz-check"><input type="checkbox" name="move[parts][]" value="ready"></label></td><td><label class="xz-check"><input type="checkbox" name="move[manager][]" value="ready" checked disabled></label></td></tr>
            </tbody>
          </table></div>
        </div>
      </section>
    </div>
    <section class="xz-stack xz-gap-3" aria-labelledby="wfs-auto">
      <div class="xz-row xz-row--between"><h2 id="wfs-auto" style="margin: 0; font-size: var(--xz-font-size-lg)">When a card moves</h2><span class="xz-small xz-text-muted">Runs for every job card in this workflow</span></div>
      <div class="xz-rules" data-xz-rules aria-labelledby="wfs-auto">
        <article class="xz-rule" data-id="ready-message" aria-labelledby="wfs-r1">
          <header class="xz-rule__head">
            <h3 class="xz-rule__title" id="wfs-r1">Tell the customer the car is ready</h3>
            <label class="xz-toggle"><input type="checkbox" role="switch" checked data-xz-rule-on aria-labelledby="wfs-r1"><span class="xz-rule__state">On</span></label>
          </header>
          <p class="xz-rule__summary"></p>
          <fieldset class="xz-rule__when"><legend>When</legend>
            <select class="xz-select" name="trigger" aria-label="Trigger"><option value="moved.ready" selected>A card moves to Ready for delivery</option><option value="moved.parts">A card moves to Waiting for parts</option><option value="late">A card is late in its stage</option></select>
          </fieldset>
          <fieldset class="xz-rule__if"><legend>If</legend>
            <ol class="xz-rule__rows">
              <li><select class="xz-select" name="field"><option value="paid" data-values="Not paid|Paid in advance" selected>Payment</option><option value="bill" data-type="number">Bill in rupees</option></select><select class="xz-select" name="op"><option value="is" selected>is</option><option value="not">is not</option><option value="gt" data-types="number">is more than</option></select><select class="xz-select xz-rule__value" name="value"><option>Not paid</option><option>Paid in advance</option></select><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
            </ol>
            <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add a condition</button>
          </fieldset>
          <fieldset class="xz-rule__then"><legend>Then</legend>
            <ol class="xz-rule__rows">
              <li><select class="xz-select" name="action"><option value="whatsapp" selected>Send the WhatsApp message</option><option value="sms">Send the SMS</option><option value="assign">Assign it to</option></select><input class="xz-input" name="detail" value="Car ready, with a UPI link"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
            </ol>
            <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add an action</button>
          </fieldset>
        </article>
      </div>
    </section>
  </form>
</div>
```

**Built from** [rows in order](https://xsenze-ui.vercel.app/docs/components/board.html#board--rows), [permissions](https://xsenze-ui.vercel.app/docs/components/permissions.html), [rule builder](https://xsenze-ui.vercel.app/docs/components/rule-builder.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/process.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/rule-builder.html) and the data file.
