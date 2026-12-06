# Change request

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/change-request.html

A planned change at a co-operative bank: what changes and why, its risk and the services it touches, the window it runs in, how to undo it, who approves in order and what must be true before it can go.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-6" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">Change request CR-2291</h1><p class="xz-page-header__text">Co-operative bank · update the branch servers at 42 branches</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">Save draft</button><button class="xz-btn xz-btn--primary" type="submit">Send for approval</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-5 xz-col-12 xz-col-lg-8">
        <section class="xz-card" aria-labelledby="chg-what"><div class="xz-card__body xz-stack xz-gap-4">
          <h2 id="chg-what" style="margin: 0; font-size: var(--xz-font-size-md)">What and why</h2>
          <div class="xz-field"><label class="xz-label" for="chg-title">What changes</label><input class="xz-input" id="chg-title" name="title" value="Install the December security update on branch servers"></div>
          <div class="xz-grid" style="gap: var(--xz-space-4)">
            <div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="chg-kind">Kind of change</label><select class="xz-select" id="chg-kind" name="kind"><option>Standard, done before</option><option selected>Normal, needs approval</option><option>Emergency</option></select></div>
            <div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="chg-why">Reason</label><select class="xz-select" id="chg-why" name="why"><option selected>Security</option><option>Fix a fault</option><option>New feature</option><option>Rules from the regulator</option></select></div>
          </div>
          <div class="xz-field"><label class="xz-label" for="chg-detail">Details</label><textarea class="xz-textarea xz-textarea--grow" id="chg-detail" name="detail" rows="3">The vendor's update closes two flaws in remote login. Branches stay on the old version until their own window; the head office server goes first as a test.</textarea></div>
        </div></section>
        <section class="xz-card" aria-labelledby="chg-risk"><div class="xz-card__body xz-stack xz-gap-4">
          <h2 id="chg-risk" style="margin: 0; font-size: var(--xz-font-size-md)">Risk and timing</h2>
          <fieldset class="xz-field" style="border: 0; margin: 0; padding: 0"><legend class="xz-label">Risk</legend>
            <div class="xz-segmented"><label><input type="radio" name="risk" value="low"><span>Low</span></label><label><input type="radio" name="risk" value="medium" checked><span>Medium</span></label><label><input type="radio" name="risk" value="high"><span>High</span></label></div>
            <p class="xz-small xz-text-muted" style="margin: var(--xz-space-2) 0 0">Medium: customers could notice for up to an hour. Needs the IT head and a branch operations head.</p>
          </fieldset>
          <div class="xz-field"><span class="xz-label" id="chg-svc">Services touched</span>
            <div class="xz-row xz-gap-2" role="group" aria-labelledby="chg-svc" style="flex-wrap: wrap"><span class="xz-chip">Cash counter</span><span class="xz-chip">Passbook printing</span><span class="xz-chip">Branch UPI QR</span><span class="xz-chip">Locker register</span></div>
          </div>
          <div class="xz-grid" style="gap: var(--xz-space-4)">
            <div class="xz-field xz-col-12 xz-col-md-4"><label class="xz-label" for="chg-date">Date</label><input class="xz-input" id="chg-date" type="date" name="date" value="2026-12-13"></div>
            <div class="xz-field xz-col-6 xz-col-md-4"><label class="xz-label" for="chg-from">From</label><input class="xz-input" id="chg-from" type="time" name="from" value="20:00"></div>
            <div class="xz-field xz-col-6 xz-col-md-4"><label class="xz-label" for="chg-to">To</label><input class="xz-input" id="chg-to" type="time" name="to" value="23:00"></div>
          </div>
          <div class="xz-alert xz-alert--info"><i data-xz-icon="info"></i><div class="xz-alert__body"><p>Saturday night, after branches close. Nothing else is planned for that window.</p></div></div>
        </div></section>
        <section class="xz-card" aria-labelledby="chg-back"><div class="xz-card__body xz-stack xz-gap-4">
          <h2 id="chg-back" style="margin: 0; font-size: var(--xz-font-size-md)">If it goes wrong</h2>
          <div class="xz-field"><label class="xz-label" for="chg-rollback">How to undo it</label><textarea class="xz-textarea xz-textarea--grow" id="chg-rollback" name="rollback" rows="3">Restore the snapshot taken at 7:45 pm. Takes 20 minutes a branch; four people can do 12 branches an hour.</textarea></div>
          <div class="xz-field"><label class="xz-label" for="chg-test">Tested on</label><select class="xz-select" id="chg-test" name="tested"><option selected>Head office test server, 2 December</option><option>Not tested yet</option></select></div>
        </div></section>
      </div>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <section class="xz-card" aria-labelledby="chg-who"><div class="xz-card__body xz-stack xz-gap-4">
          <div class="xz-row xz-row--between"><h2 id="chg-who" style="margin: 0; font-size: var(--xz-font-size-md)">Who approves</h2><span class="xz-chain__status"></span></div>
          <ol class="xz-chain" data-xz-chain aria-labelledby="chg-who">
            <li data-state="approved"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">RS</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Ritu Saxena</span> <span class="xz-chain__role">IT head</span></span><span class="xz-chain__when">Thu</span></div><blockquote class="xz-chain__note"><p>Fine for Saturday. Keep one engineer at the Pune branch.</p></blockquote></div></li>
            <li data-state="current"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">MD</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Mahesh Desai</span> <span class="xz-chain__role">Branch operations</span></span><span class="xz-chain__when">Since Fri</span></div>
              <div class="xz-chain__act"><label class="xz-sr-only" for="chg-note">Note</label><textarea class="xz-textarea" id="chg-note" rows="2" placeholder="Add a note (needed to send back)"></textarea><div><button class="xz-btn xz-btn--primary xz-btn--sm" type="button" data-xz-chain-do="approve"><i data-xz-icon="check" data-size="sm"></i>Approve</button><button class="xz-btn xz-btn--sm" type="button" data-xz-chain-do="return">Send back</button></div></div>
            </div></li>
            <li data-state="waiting"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">CB</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Change board</span> <span class="xz-chain__role">Meets Thursday</span></span></div></div></li>
          </ol>
        </div></section>
        <section class="xz-card" aria-labelledby="chg-check"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 id="chg-check" style="margin: 0; font-size: var(--xz-font-size-md)">Before it can go</h2>
          <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
            <li class="xz-row xz-gap-2"><span style="display: inline-flex; color: var(--xz-success-text)"><i data-xz-icon="circle-check" data-size="sm"></i></span><span class="xz-sr-only">Done: </span>Rollback written</li>
            <li class="xz-row xz-gap-2"><span style="display: inline-flex; color: var(--xz-success-text)"><i data-xz-icon="circle-check" data-size="sm"></i></span><span class="xz-sr-only">Done: </span>Tested on a copy</li>
            <li class="xz-row xz-gap-2"><span style="display: inline-flex; color: var(--xz-warning-text)"><i data-xz-icon="circle-alert" data-size="sm"></i></span><span class="xz-sr-only">Still to do: </span>Branches told by Wednesday</li>
          </ul>
        </div></section>
      </aside>
    </div>
  </form>
</div>
```

**Built from** [approval chain](https://xsenze-ui.vercel.app/docs/components/approval-chain.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html), [alerts](https://xsenze-ui.vercel.app/docs/components/alerts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/process.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/approval-chain.html).
