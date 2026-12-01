# Features 1

Sections › Features. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/features-1.html

Feature rows that alternate sides, each with a working demo: a command palette, a comparison and a ledger that play when they come on screen.

```html
<section class="xz-band" id="why" aria-labelledby="why-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Why Xsenze</p>
      <h2 class="xz-band__title" id="why-title">Less software to buy. <em>More time to teach.</em></h2>
    </header>

    <article class="xz-feature" data-xz-stagger="160">
      <div class="xz-feature__text" data-xz-reveal>
        <span class="xz-feature__index">01</span>
        <h3 class="xz-feature__title">One login for <em>every module.</em></h3>
        <p class="xz-feature__body">Teachers, parents and the accounts team sign in once and reach every module your campus uses. <strong>No separate passwords</strong>, no spreadsheets passed around.</p>
        <ul class="xz-facts xz-facts--marker"><li>one sign-in, 40 modules</li><li>remove access in one place</li><li>works on any phone</li></ul>
      </div>
      <div class="xz-feature__visual" data-xz-reveal>
        <div class="xz-card xz-card--muted">
          <div class="xz-card__body xz-stack xz-gap-6">
            <div class="xz-command"><span class="xz-command__prompt"><i data-xz-icon="key-round" data-size="sm"></i></span><span class="xz-command__text">priya@sunrise.example.com</span><span class="xz-command__status">✓ 40 modules</span></div>
            <div class="xz-marquees">
              <div class="xz-marquee" data-speed="28">
                <ul class="xz-marquee__track" aria-label="Academic modules">
                  <li class="xz-marquee__item"><i data-xz-icon="book-open" data-size="sm"></i>Courses</li>
                  <li class="xz-marquee__item"><i data-xz-icon="calendar-range" data-size="sm"></i>Timetable</li>
                  <li class="xz-marquee__item"><i data-xz-icon="file-text" data-size="sm"></i>Exams</li>
                  <li class="xz-marquee__item"><i data-xz-icon="clipboard-list" data-size="sm"></i>Report cards</li>
                  <li class="xz-marquee__item"><i data-xz-icon="badge-check" data-size="sm"></i>Certificates</li>
                </ul>
              </div>
              <div class="xz-marquee xz-marquee--reverse" data-speed="24">
                <ul class="xz-marquee__track" aria-label="Finance modules">
                  <li class="xz-marquee__item"><i data-xz-icon="wallet" data-size="sm"></i>Fees</li>
                  <li class="xz-marquee__item"><i data-xz-icon="indian-rupee" data-size="sm"></i>Payroll</li>
                  <li class="xz-marquee__item"><i data-xz-icon="receipt" data-size="sm"></i>Receipts and GST</li>
                  <li class="xz-marquee__item"><i data-xz-icon="graduation-cap" data-size="sm"></i>Scholarships</li>
                  <li class="xz-marquee__item"><i data-xz-icon="credit-card" data-size="sm"></i>Online payments</li>
                </ul>
              </div>
              <div class="xz-marquee" data-speed="32">
                <ul class="xz-marquee__track" aria-label="Campus modules">
                  <li class="xz-marquee__item"><i data-xz-icon="user" data-size="sm"></i>Admissions</li>
                  <li class="xz-marquee__item"><i data-xz-icon="calendar" data-size="sm"></i>Attendance</li>
                  <li class="xz-marquee__item"><i data-xz-icon="smartphone" data-size="sm"></i>Parents' app</li>
                  <li class="xz-marquee__item"><i data-xz-icon="map-pin" data-size="sm"></i>Transport</li>
                  <li class="xz-marquee__item"><i data-xz-icon="house" data-size="sm"></i>Hostel</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>

    <article class="xz-feature xz-feature--flip" data-xz-stagger="160">
      <div class="xz-feature__text" data-xz-reveal>
        <span class="xz-feature__index">02</span>
        <h3 class="xz-feature__title">The best route for <em>every message.</em></h3>
        <p class="xz-feature__body">Ask for the job, not the vendor. Xsenze checks what each channel costs and how fast it delivers, then <strong>picks the best one for every reminder</strong>.</p>
        <ul class="xz-facts xz-facts--marker"><li>priced per message</li><li>delivery speed measured daily</li><li>choose a channel yourself any time</li></ul>
      </div>
      <div class="xz-feature__visual" data-xz-reveal>
        <div class="xz-window" data-xz-sequence="220" data-xz-loop="5000">
          <div class="xz-window__bar">messages · <strong>compare channels</strong></div>
          <div class="xz-window__body xz-stack xz-gap-4">
            <div class="xz-command xz-command--sm" data-xz-step><span class="xz-command__prompt">ask</span><span class="xz-command__text">remind 2,400 parents about term fees</span></div>
            <div class="xz-compare">
              <div class="xz-compare__head" data-xz-step><span class="xz-compare__title">Fee reminder · 2,400 parents</span><span class="xz-compare__count">4 channels</span></div>
              <ol class="xz-compare__list">
                <li class="xz-compare__row is-pick" data-xz-step><span class="xz-avatar xz-avatar--sm" aria-hidden="true"><i data-xz-icon="message-square" data-size="sm"></i></span><span><span class="xz-compare__name">WhatsApp</span><span class="xz-compare__price">₹0.11 a message</span></span><span class="xz-badge xz-badge--highlight">Best</span></li>
                <li class="xz-compare__row" data-xz-step><span class="xz-avatar xz-avatar--sm" aria-hidden="true"><i data-xz-icon="smartphone" data-size="sm"></i></span><span><span class="xz-compare__name">SMS</span><span class="xz-compare__price">₹0.18 a message</span></span><span class="xz-compare__note">delivered in 2 min</span></li>
                <li class="xz-compare__row" data-xz-step><span class="xz-avatar xz-avatar--sm" aria-hidden="true"><i data-xz-icon="mail" data-size="sm"></i></span><span><span class="xz-compare__name">Email</span><span class="xz-compare__price">₹0.00 a message</span></span><span class="xz-compare__note">opened by 31%</span></li>
                <li class="xz-compare__row" data-xz-step><span class="xz-avatar xz-avatar--sm" aria-hidden="true"><i data-xz-icon="phone" data-size="sm"></i></span><span><span class="xz-compare__name">Voice call</span><span class="xz-compare__price">₹0.90 a call</span></span><span class="xz-compare__note xz-compare__note--warn">costs most</span></li>
              </ol>
              <p class="xz-compare__result" data-xz-step><i data-xz-icon="check" data-size="sm"></i>2,400 sent · <strong>₹264 by WhatsApp</strong></p>
            </div>
          </div>
          <div class="xz-window__status" data-xz-step>✓ picked on price and delivery speed</div>
        </div>
      </div>
    </article>

    <article class="xz-feature" data-xz-stagger="160">
      <div class="xz-feature__text" data-xz-reveal>
        <span class="xz-feature__index">03</span>
        <h3 class="xz-feature__title">No yearly licences. <em>Pay per use.</em></h3>
        <p class="xz-feature__body">Software you would never buy for one term costs <strong>a few rupees a use</strong>, with the price shown before you start. Already pay for a tool? Bring your own account and keep using it.</p>
        <ul class="xz-facts xz-facts--marker"><li>no setup fee</li><li>price shown up front</li><li>your own account always comes first</li></ul>
      </div>
      <div class="xz-feature__visual" data-xz-reveal>
        <div class="xz-window" data-xz-sequence="180" data-xz-loop="5000">
          <div class="xz-window__bar">billing · <strong>this term</strong></div>
          <div class="xz-window__body">
            <ul class="xz-ledger">
              <li class="xz-ledger__row" data-xz-step><span class="xz-ledger__label"><i data-xz-icon="calendar" data-size="sm"></i><span>Attendance app</span></span><span class="xz-ledger__value"><s class="xz-ledger__was"><span class="xz-sr-only">was </span>₹1,20,000 a year</s><strong class="xz-ledger__now"><span class="xz-sr-only">now </span>₹9 a student</strong></span></li>
              <li class="xz-ledger__row" data-xz-step><span class="xz-ledger__label"><i data-xz-icon="file-text" data-size="sm"></i><span>Exam engine</span></span><span class="xz-ledger__value"><s class="xz-ledger__was"><span class="xz-sr-only">was </span>₹80,000 a year</s><strong class="xz-ledger__now"><span class="xz-sr-only">now </span>₹4 a paper</strong></span></li>
              <li class="xz-ledger__row" data-xz-step><span class="xz-ledger__label"><i data-xz-icon="message-square" data-size="sm"></i><span>SMS gateway</span></span><span class="xz-ledger__value"><s class="xz-ledger__was"><span class="xz-sr-only">was </span>₹30,000 a year</s><strong class="xz-ledger__now"><span class="xz-sr-only">now </span>₹0.18 a message</strong></span></li>
              <li class="xz-ledger__row" data-xz-step><span class="xz-ledger__label"><i data-xz-icon="credit-card" data-size="sm"></i><span>Online fee desk</span></span><span class="xz-ledger__value"><s class="xz-ledger__was"><span class="xz-sr-only">was </span>₹60,000 a year</s><strong class="xz-ledger__now"><span class="xz-sr-only">now </span>0.4% a payment</strong></span></li>
            </ul>
          </div>
          <div class="xz-window__status" data-xz-step>✓ ₹2,90,000 a year in licences, now paid per use</div>
        </div>
      </div>
    </article>
  </div>
</section>
```

**Built from** [feature row](https://xsenze-ui.vercel.app/docs/blocks.html#feature), [window](https://xsenze-ui.vercel.app/docs/blocks.html#window), [compare](https://xsenze-ui.vercel.app/docs/blocks.html#compare), [ledger](https://xsenze-ui.vercel.app/docs/blocks.html#ledger), [sequence](https://xsenze-ui.vercel.app/docs/blocks.html#sequence).

From the [landing page template](https://xsenze-ui.vercel.app/docs/templates.html#landing). Copy it from the Code view and paste it into your page; it needs only the main files.
