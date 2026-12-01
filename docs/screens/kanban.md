# Kanban board

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/kanban.html

Applications in three columns by stage, each card with a tag, a person and a date, and an Add button per column.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Admissions 2026</h1><p class="xz-page-header__text">Applications by stage</p></div><div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>New application</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-card xz-card--muted xz-col-12 xz-col-md-4" aria-label="New">
        <div class="xz-card__body xz-stack xz-gap-3">
          <h2 class="xz-row xz-row--between xz-h6" style="margin: 0"><span>New</span><span class="xz-badge xz-badge--count">3</span></h2>
          <ul class="xz-stack xz-gap-3" style="list-style: none; margin: 0; padding: 0">
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between"><span class="xz-badge xz-badge--info">Nursery to 1</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">NP</span></div><strong>Aarav Kulkarni</strong><span class="xz-small xz-text-muted">Class 1 · applied 30 Nov</span></div></li>
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between"><span class="xz-badge xz-badge--accent">Transfer</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">NP</span></div><strong>Diya Sharma</strong><span class="xz-small xz-text-muted">Class 6 · applied 29 Nov</span></div></li>
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between"><span class="xz-badge xz-badge--success">Sibling</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">FA</span></div><strong>Vihaan Joshi</strong><span class="xz-small xz-text-muted">Class 9 · applied 28 Nov</span></div></li>
          </ul>
          <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add</button>
        </div>
      </section>
      <section class="xz-card xz-card--muted xz-col-12 xz-col-md-4" aria-label="Test booked">
        <div class="xz-card__body xz-stack xz-gap-3">
          <h2 class="xz-row xz-row--between xz-h6" style="margin: 0"><span>Test booked</span><span class="xz-badge xz-badge--count">2</span></h2>
          <ul class="xz-stack xz-gap-3" style="list-style: none; margin: 0; padding: 0">
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between"><span class="xz-badge xz-badge--warning">Test</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">FA</span></div><strong>Anika Reddy</strong><span class="xz-small xz-text-muted">Class 6 · test 13 Dec, 10 am</span></div></li>
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between"><span class="xz-badge xz-badge--warning">Test</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">NP</span></div><strong>Reyansh Gupta</strong><span class="xz-small xz-text-muted">Class 11 Science · test 13 Dec</span></div></li>
          </ul>
          <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add</button>
        </div>
      </section>
      <section class="xz-card xz-card--muted xz-col-12 xz-col-md-4" aria-label="Offer sent">
        <div class="xz-card__body xz-stack xz-gap-3">
          <h2 class="xz-row xz-row--between xz-h6" style="margin: 0"><span>Offer sent</span><span class="xz-badge xz-badge--count">1</span></h2>
          <ul class="xz-stack xz-gap-3" style="list-style: none; margin: 0; padding: 0">
          <li class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><div class="xz-row xz-row--between"><span class="xz-badge xz-badge--highlight">Awaiting fee</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">FA</span></div><strong>Myra Pillai</strong><span class="xz-small xz-text-muted">Class 2 · fee due 10 Dec</span></div></li>
          </ul>
          <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add</button>
        </div>
      </section>
    </div>
  </div>
</div>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html), [avatars](https://xsenze-ui.vercel.app/docs/components/avatars.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
