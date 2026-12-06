# Ticket detail

App screens › Engineering and IT. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/ticket-detail.html

One ticket: the conversation with the person who raised it, an internal note only the team sees, a reply box that can switch to a note, the ticket's details at the side, and its history.

```html
<div class="xz-container" id="eng-ticket" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <nav aria-label="Breadcrumb"><ol class="xz-breadcrumbs"><li><a href="#eng-queue">IT helpdesk</a></li><li><span aria-current="page">HD-4821</span></li></ol></nav>
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Lab printer not printing barcodes</h1><p class="xz-page-header__text">HD-4821 · Gachibowli hospital, lab · opened today at 8:42 am by Swathi K.</p></div>
      <div class="xz-page-header__actions"><span data-xz-sla data-minutes="-12">Over by 12 m</span><button class="xz-btn" type="button">Merge</button><button class="xz-btn xz-btn--primary" type="button">Mark solved</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-5 xz-col-12 xz-col-lg-8">
        <ol class="xz-stack xz-gap-4" aria-label="Conversation" style="margin: 0; padding: 0; list-style: none">
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2">
            <div class="xz-row xz-gap-2"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">SK</span><strong>Swathi K.</strong><span class="xz-small xz-text-muted">Lab technician · 8:42 am</span></div>
            <p style="margin: 0">The barcode printer at the sample desk prints blank labels since this morning. We are writing patient numbers on tubes by hand. About 60 samples are waiting.</p>
            <div class="xz-row xz-gap-2"><span class="xz-chip"><i data-xz-icon="image" data-size="sm"></i>blank-label.jpg</span></div>
          </div></li>
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2">
            <div class="xz-row xz-gap-2"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">KR</span><strong>Kiran Reddy</strong><span class="xz-small xz-text-muted">IT support · 9:01 am</span></div>
            <p style="margin: 0">Thanks, Swathi. Could you switch it off for ten seconds and send one test label? Meanwhile please use the printer at the collection room; I have sent it the same queue.</p>
          </div></li>
          <li class="xz-card" style="background: var(--xz-warning-soft); border-color: var(--xz-warning-border)"><div class="xz-card__body xz-stack xz-gap-2">
            <div class="xz-row xz-gap-2"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">KR</span><strong>Kiran Reddy</strong><span class="xz-badge xz-badge--warning">Internal note</span><span class="xz-small xz-text-muted">9:20 am</span></div>
            <p style="margin: 0">Driver updated overnight by the patch job. Same model at Kondapur is fine on the old driver. Rolling back here; asking <a class="xz-mention" href="#eng-ticket">@Pradeep Nair</a> to hold the patch for the other lab printers.</p>
          </div></li>
        </ol>
        <form class="xz-card" action="#" method="post"><div class="xz-card__body xz-stack xz-gap-3">
          <div class="xz-segmented" role="radiogroup" aria-label="Kind of reply"><label><input type="radio" name="kind" value="reply" checked><span>Reply to Swathi</span></label><label><input type="radio" name="kind" value="note"><span>Internal note</span></label></div>
          <div class="xz-field"><label class="xz-sr-only" for="td-reply">Your reply</label><textarea class="xz-textarea xz-textarea--grow" id="td-reply" name="reply" rows="3" placeholder="Write a reply. Type @ to mention a colleague."></textarea></div>
          <div class="xz-row xz-row--between"><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="paperclip" data-size="sm"></i>Attach</button><div class="xz-row xz-gap-2"><label class="xz-sr-only" for="td-then">Then</label><select class="xz-select xz-select--sm" id="td-then" name="then" style="width: auto"><option>Keep open</option><option>Waiting on the reporter</option><option>Solved</option></select><button class="xz-btn xz-btn--primary" type="submit">Send</button></div></div>
        </div></form>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <section class="xz-card" aria-labelledby="td-props"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="td-props" style="margin: 0; font-size: var(--xz-font-size-md)">Details</h2>
          <div class="xz-field"><label class="xz-label" for="td-status">Status</label><select class="xz-select xz-select--sm" id="td-status"><option>New</option><option selected>Working on it</option><option>Waiting on the reporter</option><option>Waiting on a vendor</option><option>Solved</option></select></div>
          <div class="xz-field"><label class="xz-label" for="td-priority">Priority</label><select class="xz-select xz-select--sm" id="td-priority"><option selected>Urgent</option><option>High</option><option>Normal</option><option>Low</option></select></div>
          <div class="xz-field"><label class="xz-label" for="td-who">Assigned to</label><select class="xz-select xz-select--sm" id="td-who"><option selected>Kiran Reddy</option><option>Nazia Begum</option><option>Pradeep Nair</option></select></div>
          <dl class="xz-stack xz-gap-2 xz-small" style="margin: 0">
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Kind</dt><dd style="margin: 0">Hardware, printer</dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Device</dt><dd style="margin: 0"><code class="xz-code">LAB-PRN-07</code></dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">First reply</dt><dd style="margin: 0">19 minutes</dd></div>
            <div class="xz-row xz-row--between"><dt class="xz-text-muted">Fix by</dt><dd style="margin: 0">12:42 pm, 4 hours</dd></div>
          </dl>
        </div></section>
        <section class="xz-card" aria-labelledby="td-hist"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="td-hist" style="margin: 0; font-size: var(--xz-font-size-md)">History</h2>
          <ol class="xz-timeline xz-timeline--compact">
            <li class="xz-timeline__item xz-timeline__item--danger"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">Passed the 3-hour SLA <time class="xz-timeline__time">11:42 am</time></p></div></li>
            <li class="xz-timeline__item"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">Kiran Reddy set priority to Urgent <time class="xz-timeline__time">9:02 am</time></p><p class="xz-timeline__meta">Was High</p></div></li>
            <li class="xz-timeline__item"><span class="xz-timeline__marker"></span><div class="xz-timeline__body"><p class="xz-timeline__title">Assigned to Kiran Reddy by the lab rule <time class="xz-timeline__time">8:42 am</time></p></div></li>
          </ol>
        </div></section>
      </aside>
    </div>
  </div>
</div>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [timeline](https://xsenze-ui.vercel.app/docs/components/timeline.html), [SLA timer](https://xsenze-ui.vercel.app/docs/components/sla-timer.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/engineering.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/sla-timer.html).
