# Team feed

App screens › Working together. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/team-feed.html

News for a team: who is here now, a post box that mentions people with @, a pinned announcement with how many have read it, and posts with thanks and replies.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-grid" style="align-items: start">
    <div class="xz-stack xz-gap-5 xz-col-12 xz-col-lg-8">
      <div class="xz-page-header">
        <div><h1 class="xz-page-header__title">Team news</h1><p class="xz-page-header__text">Hotel, Udaipur · front office, kitchen and housekeeping</p></div>
        <div class="xz-page-header__actions">
          <div class="xz-presence" data-xz-presence data-max="4"><span class="xz-presence__faces"><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Bhavna Rathore">BR</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Imtiaz Ali">IA</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Kailash Meena" data-state="typing">KM</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Chetna Joshi">CJ</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Rohit Paliwal" data-state="idle">RP</span></span><span class="xz-presence__text"></span></div>
        </div>
      </div>
      <datalist id="tf-people">
        <option value="bhavna" data-meta="Front office">Bhavna Rathore</option>
        <option value="imtiaz" data-meta="Kitchen">Imtiaz Ali</option>
        <option value="kailash" data-meta="Housekeeping">Kailash Meena</option>
        <option value="chetna" data-meta="Guest relations">Chetna Joshi</option>
        <option value="rohit" data-meta="Maintenance">Rohit Paliwal</option>
      </datalist>
      <form class="xz-card" action="#" method="post" onsubmit="return false"><div class="xz-card__body xz-stack xz-gap-3">
        <label class="xz-sr-only" for="tf-post">Write a post</label>
        <textarea class="xz-textarea" id="tf-post" rows="2" data-xz-mention="#tf-people" placeholder="Share an update. Type @ to mention someone."></textarea>
        <div class="xz-row xz-row--between"><div class="xz-row"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Add a photo"><i data-xz-icon="image" data-size="sm"></i></button><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Attach a file"><i data-xz-icon="paperclip" data-size="sm"></i></button></div><button class="xz-btn xz-btn--primary xz-btn--sm" type="submit">Post</button></div>
      </div></form>
      <article class="xz-card" style="border-color: var(--xz-warning-border)"><div class="xz-card__body xz-stack xz-gap-3">
        <div class="xz-row xz-row--between"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round xz-avatar--accent" aria-hidden="true">GM</span><span><b>General manager</b><br><small class="xz-text-muted">Pinned · 2 days ago</small></span></span><span class="xz-badge xz-badge--warning"><i data-xz-icon="flag" data-size="xs"></i>Announcement</span></div>
        <h2 style="margin: 0; font-size: var(--xz-font-size-lg)">Wedding season: 3 weddings from 12 to 18 December</h2>
        <p style="margin: 0">All leave in that week is on hold. The banquet team gets two extra hands from the Jaipur property; <a class="xz-mention" href="#">@Bhavna Rathore</a> has the rota.</p>
        <div class="xz-row"><span class="xz-small xz-text-muted">Read by 46 of 52</span><button class="xz-btn xz-btn--sm" type="button"><i data-xz-icon="check" data-size="sm"></i>Got it</button></div>
      </div></article>
      <article class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <div class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round" aria-hidden="true">IA</span><span><b>Imtiaz Ali</b> · Kitchen<br><small class="xz-text-muted">Today, 9:20 am</small></span></div>
        <p style="margin: 0">New breakfast counter for dal baati is ready. Thanks <a class="xz-mention" href="#">@Rohit Paliwal</a> for the gas line over the weekend.</p>
        <div class="xz-row"><button class="xz-vote" type="button" data-xz-vote="screen-tf-1" data-label="Imtiaz's post"><i data-xz-icon="thumbs-up"></i><span class="xz-vote__count">23</span></button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="message-square" data-size="sm"></i>4 replies</button></div>
      </div></article>
      <article class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <div class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round" aria-hidden="true">CJ</span><span><b>Chetna Joshi</b> · Guest relations<br><small class="xz-text-muted">Yesterday, 6:05 pm</small></span></div>
        <p style="margin: 0">A guest from room 214 wrote to say Kailash found her grandmother's ring in the laundry and brought it back the same hour. 🙏</p>
        <div class="xz-row"><button class="xz-vote" type="button" data-xz-vote="screen-tf-2" data-label="Chetna's post" aria-pressed="true"><i data-xz-icon="thumbs-up"></i><span class="xz-vote__count">61</span></button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="message-square" data-size="sm"></i>12 replies</button></div>
      </div></article>
    </div>
    <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
      <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <h2 style="margin: 0; font-size: var(--xz-font-size-md)">This week</h2>
        <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
          <li class="xz-small"><b>Tue</b> · Fire drill, 11 am, all floors</li>
          <li class="xz-small"><b>Thu</b> · Rajasthani cooking class for guests</li>
          <li class="xz-small"><b>Sat</b> · Pay day</li>
        </ul>
      </div></div>
      <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
        <h2 style="margin: 0; font-size: var(--xz-font-size-md)">Birthdays</h2>
        <p class="xz-small" style="margin: 0">Kailash Meena turns 30 on Friday.</p>
      </div></div>
    </aside>
  </div>
</div>
```

**Built from** [mentions](https://xsenze-ui.vercel.app/docs/components/mentions.html), [presence](https://xsenze-ui.vercel.app/docs/components/presence.html), [votes](https://xsenze-ui.vercel.app/docs/components/votes.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/together.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/mentions.html).
