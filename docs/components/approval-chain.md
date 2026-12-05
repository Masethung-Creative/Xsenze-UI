# Approval chain

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/approval-chain.html

The people who must agree, in order: who has approved, who is deciding now, who comes later, and who sent it back with their reason. The person whose turn it is gets a note field and two buttons; sending back needs a reason. The line fills as each person approves, and the status above it always says where things stand.

```html
<section class="xz-stack xz-gap-4" style="width: 100%; max-width: 34rem" aria-labelledby="chain-title">
  <div class="xz-row xz-row--between"><div class="xz-stack xz-gap-1"><strong id="chain-title">Travel claim · ₹18,460</strong><span class="xz-text-muted xz-small">Field visit to Nagpur and Wardha · Rakesh Sahu</span></div><span class="xz-chain__status"></span></div>
  <ol class="xz-chain" data-xz-chain aria-label="Who approves this claim">
    <li data-state="approved"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">NJ</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Nisha Joshi</span> <span class="xz-chain__role">Area manager</span></span><span class="xz-chain__when">Mon, 2:10 pm</span></div><blockquote class="xz-chain__note"><p>Visits match the doctors' list for the week.</p></blockquote></div></li>
    <li data-state="current"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">VK</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Vikram Kale</span> <span class="xz-chain__role">Regional head</span></span><span class="xz-chain__when">Since Tue</span></div>
      <form class="xz-chain__act" action="#" method="post"><label class="xz-sr-only" for="chain-note">Note</label><textarea class="xz-textarea" id="chain-note" rows="2" placeholder="Add a note (needed to send back)"></textarea><div><button class="xz-btn xz-btn--primary xz-btn--sm" type="button" data-xz-chain-do="approve"><i data-xz-icon="check" data-size="sm"></i>Approve</button><button class="xz-btn xz-btn--sm" type="button" data-xz-chain-do="return">Send back</button></div></form>
    </div></li>
    <li data-state="waiting"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">FA</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Farah Ali</span> <span class="xz-chain__role">Finance</span></span><span class="xz-chain__when">Pays on Friday</span></div></div></li>
  </ol>
</section>
```

## Every state

Approved, sent back and skipped, as they show once a decision is made. CSS alone draws these from `data-state`.

```html
<ol class="xz-chain" style="width: 100%; max-width: 34rem" aria-label="A purchase that was sent back">
  <li data-state="approved"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">SG</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Sanjay Gupta</span> <span class="xz-chain__role">Kitchen head</span></span><span class="xz-chain__state">Approved</span><span class="xz-chain__when">3 Dec</span></div></div></li>
  <li data-state="skipped"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">PM</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Priya Menon</span> <span class="xz-chain__role">Outlet manager, on leave</span></span><span class="xz-chain__state">Skipped</span><span class="xz-chain__when">3 Dec</span></div></div></li>
  <li data-state="returned"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">AD</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Arun Dutta</span> <span class="xz-chain__role">Purchase</span></span><span class="xz-chain__state">Sent back</span><span class="xz-chain__when">4 Dec</span></div><blockquote class="xz-chain__note"><p>The second quote is ₹6,000 lower for the same oven. Please attach it and send again.</p></blockquote></div></li>
  <li data-state="waiting"><span class="xz-chain__mark"><span class="xz-avatar xz-avatar--round" aria-hidden="true">KR</span></span><div class="xz-chain__body"><div class="xz-chain__head"><span class="xz-chain__who"><span class="xz-chain__name">Kiran Rao</span> <span class="xz-chain__role">Owner</span></span><span class="xz-chain__state">Waiting</span></div></div></li>
</ol>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-chain` (+ `data-xz-chain`) | On an `ol`, one `li` per person. The attribute adds the decision form and the status. |
| `data-state` | On each `li`: `approved`, `current`, `waiting`, `returned` or `skipped`. |
| `__mark`, `__body`, `__head`, `__who`, `__name`, `__role`, `__when`, `__note` | The parts: the avatar with its tick or cross, then the name, role and time, and a note as a quote. The script adds `__state`, the state in words; without it, write it yourself. |
| `.xz-chain__act`, `data-xz-chain-do` | The decision form, placed with the current person: a `textarea` and buttons with `data-xz-chain-do="approve"` or `"return"`. It moves to the next person after an approval. |
| `.xz-chain__status` | Where things stand, coloured by tone: "Waiting for Vikram Kale · 1 of 3 done", "Approved by everyone" or "Sent back by …". `data-xz-chain-status="#id"` on the list points to one elsewhere. |
| `element.xzChain` | `approve(note)`, `back(note)`, `status()`. |
| `xz:approval` | Fires before a decision is shown, with `action`, `step`, `note` and `by`. Cancel it if your server refuses. |

- **Accessibility:** the list is in order; the current step has `aria-current="step"`; each state is written in words, not only shown by colour; a decision is announced with the new status.
