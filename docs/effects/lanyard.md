# Hanging pass

Effects › Pointer and play. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/lanyard.html

An ID card on a strap that hangs from the top of its box. Drag the card and it swings, and the strap stretches as you pull; let go and it settles on a spring, the card lagging a little behind the strap and light moving across its plastic as it leans. Click it, or press Enter, and it turns over to show its back: the strap twists above it as it spins, then unwinds with a little wobble. For a team page, an event pass or the "about" screen of a studio site.

```html
<div data-xz-lanyard aria-label="Staff pass for Asha Raman" style="width: 100%">
  <div class="xz-lanyard__rig">
    <span class="xz-lanyard__strap" aria-hidden="true">Xsenze Studio · Xsenze Studio · Xsenze Studio</span>
    <span class="xz-lanyard__clip" aria-hidden="true"></span>
    <div class="xz-lanyard__card">
      <div class="xz-lanyard__face xz-lanyard__face--front">
        <div class="xz-lanyard__paper">
          <p class="xz-lanyard__meta"><span>Staff pass</span><span>2026</span></p>
          <div class="xz-lanyard__mark" style="color: #f0a23b"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1b1b1b"/><path d="M21 21l22 22M43 21L21 43" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg></div>
          <p class="xz-lanyard__name">Asha Raman</p>
          <p class="xz-lanyard__role">Head of design</p>
          <p class="xz-lanyard__meta xz-lanyard__foot"><span>Xsenze Studio</span><span>Pune, India</span></p>
        </div>
      </div>
      <div class="xz-lanyard__face xz-lanyard__face--back">
        <div class="xz-lanyard__paper">
          <p class="xz-lanyard__line">Make the web feel alive again.</p>
          <p class="xz-lanyard__meta"><span class="xz-lanyard__code" role="img" aria-label="Barcode"></span><span>XS-0426</span></p>
        </div>
      </div>
    </div>
  </div>
</div>
```

## With the dot trail

Inside a [dot trail](https://xsenze-ui.vercel.app/docs/effects/dot-trail.html), a press anywhere around the pass sends a wave of dots out to the edges, and the pass swings away from it.

```html
<div data-xz-dottrail style="width: 100%; border-radius: var(--xz-radius-lg)">
  <div data-xz-lanyard aria-label="Event pass for Rohan Mehta" style="--xz-lanyard-width: 13rem; --xz-lanyard-height: 30rem; --xz-lanyard-strap: 6rem">
    <div class="xz-lanyard__rig">
      <span class="xz-lanyard__strap" aria-hidden="true">Design week · Design week · Design week</span>
      <span class="xz-lanyard__clip" aria-hidden="true"></span>
      <div class="xz-lanyard__card">
        <div class="xz-lanyard__face xz-lanyard__face--front">
          <div class="xz-lanyard__paper">
            <p class="xz-lanyard__meta"><span>Speaker</span><span>Day 2</span></p>
            <div class="xz-lanyard__mark" style="color: #f0a23b"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1b1b1b"/><circle cx="32" cy="32" r="13" fill="none" stroke="currentColor" stroke-width="7"/></svg></div>
            <p class="xz-lanyard__name">Rohan Mehta</p>
            <p class="xz-lanyard__role">Motion and type</p>
            <p class="xz-lanyard__meta xz-lanyard__foot"><span>Hall B</span><span>Bengaluru</span></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

## How it works

- The strap, clip and card are plain markup, so the pass reads as text and shows hanging straight without the script.
- The box is one tab stop. The arrow keys give it a push, and Enter or Space turns it over. Screen readers hear its name, a short hint, and only the side that faces them.
- It drags with a mouse, a pen or a finger; on a phone, scrolling still works anywhere outside the card.
- With less motion it hangs still, and turning it over is instant.

| Class, attribute or property | Use |
| --- | --- |
| `data-xz-lanyard` | On the box. Give it an `aria-label`, such as "Staff pass for Asha Raman". |
| `xz-lanyard__rig`, `__strap`, `__clip`, `__card` | The parts that swing. Text in the strap runs down it. |
| `xz-lanyard__face--front`, `--back` | The two sides. Leave out the back for a card that does not turn. |
| `xz-lanyard__paper`, `__meta`, `__mark`, `__name`, `__role`, `__foot`, `__line`, `__code` | The printed card: small mono lines, a logo or photo, the name and role, a footer, a big line and a barcode. Text grows and shrinks with the card. |
| `--xz-lanyard-width`, `--xz-lanyard-height`, `--xz-lanyard-strap` | Card width (16rem), box height (36rem) and strap length (8rem). |
| `--xz-lanyard-holder`, `--xz-lanyard-card`, `--xz-lanyard-ink`, `--xz-lanyard-band` | The holder, the printed card, its ink and the strap. The card stays light in both themes, like a real one. |
| `el.xzLanyard.turn()`, `.push(2)`; event `xz:turn` | Turn it over or give it a push from a script. `xz:turn` says `{ turned }`. |
