# Audit log

App screens › Working together. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/audit-log.html

Every change to accounts, keys and money, by day: who, from where, the old and new values, and filters for who, what and when.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Audit log</h1><p class="xz-page-header__text">Payments company · every change to accounts, keys and money, kept for 7 years</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export CSV</button></div>
    </div>
    <section class="xz-activity" data-xz-activity aria-label="Changes">
      <div class="xz-activity__bar">
        <select class="xz-select" style="width: auto" data-xz-activity-filter="person" aria-label="Who"><option value="">Anyone</option><option value="deepak">Deepak Saxena</option><option value="harini">Harini V.</option><option value="system">System</option></select>
        <select class="xz-select" style="width: auto" data-xz-activity-filter="kind" aria-label="What"><option value="">Any change</option><option value="access">Access</option><option value="keys">Keys</option><option value="money">Money</option><option value="settings">Settings</option></select>
        <select class="xz-select" style="width: auto" data-xz-activity-filter="since" aria-label="When"><option value="" selected>Any time</option><option value="1">Last day</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select>
        <span class="xz-activity__count"></span>
      </div>
      <div class="xz-card"><div class="xz-card__body">
        <ol class="xz-activity__days">
          <li>
            <h2 class="xz-activity__day">Saturday, 6 December</h2>
            <ol class="xz-activity__items">
              <li data-person="harini" data-kind="keys"><span class="xz-activity__icon xz-activity__icon--warning"><i data-xz-icon="key-round"></i></span><p class="xz-activity__text"><b>Harini V.</b> made a new live API key <code class="xz-code">pk_live_…9c2f</code> from <b>103.21.58.14</b>, Chennai</p><time datetime="2026-12-06T09:12">9:12 am</time></li>
              <li data-person="system" data-kind="access"><span class="xz-activity__icon xz-activity__icon--danger"><i data-xz-icon="lock"></i></span><p class="xz-activity__text"><b>System</b> locked <b>ops-bot@</b> after 5 wrong passwords</p><time datetime="2026-12-06T03:47">3:47 am</time></li>
            </ol>
          </li>
          <li>
            <h2 class="xz-activity__day">Thursday, 4 December</h2>
            <ol class="xz-activity__items">
              <li data-person="deepak" data-kind="money settings"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">DS</span><p class="xz-activity__text"><b>Deepak Saxena</b> changed the daily payout limit <span class="xz-activity__change"><del>₹5,00,000</del><i data-xz-icon="arrow-right"></i><ins>₹10,00,000</ins></span></p><time datetime="2026-12-04T15:30">3:30 pm</time></li>
              <li data-person="deepak" data-kind="access"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">DS</span><p class="xz-activity__text"><b>Deepak Saxena</b> changed <b>Harini V.</b>'s role <span class="xz-activity__change"><del>Developer</del><i data-xz-icon="arrow-right"></i><ins>Admin</ins></span></p><time datetime="2026-12-04T15:22">3:22 pm</time></li>
            </ol>
          </li>
          <li>
            <h2 class="xz-activity__day">Monday, 1 December</h2>
            <ol class="xz-activity__items">
              <li data-person="harini" data-kind="settings"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">HV</span><p class="xz-activity__text"><b>Harini V.</b> turned on two-step sign-in for everyone</p><time datetime="2026-12-01T11:00">11:00 am</time></li>
            </ol>
          </li>
          <li>
            <h2 class="xz-activity__day">Thursday, 20 November</h2>
            <ol class="xz-activity__items">
              <li data-person="system" data-kind="keys"><span class="xz-activity__icon xz-activity__icon--info"><i data-xz-icon="refresh-cw"></i></span><p class="xz-activity__text"><b>System</b> rotated the webhook signing secret, as planned every 90 days</p><time datetime="2026-11-20T00:00">12:00 am</time></li>
            </ol>
          </li>
        </ol>
        <p class="xz-activity__empty" hidden>Nothing changed that matches. Try a longer time.</p>
      </div></div>
    </section>
  </div>
</div>
```

**Built from** [activity log](https://xsenze-ui.vercel.app/docs/components/activity-log.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/together.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/mentions.html).
