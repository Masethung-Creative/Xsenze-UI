# Status strip

Effects › Page parts. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/status-strip.html

> See also: see also the [readouts](https://xsenze-ui.vercel.app/docs/components/readouts.html), the [live dot](https://xsenze-ui.vercel.app/docs/components/live-dot.html) and the [live toast](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--live-toast).

A row of small mono chips in `KEY::value` form along the top of a page: the time where you are, the frame rate, how many people are on the site, what is playing, when you are next free. A chip can also be a switch. On a narrow screen the chips wrap.

```html
<div data-xz-hud aria-label="Studio status" id="hud-demo">
  <span class="xz-hud__chip"><span class="xz-hud__key">Pune</span> <time class="xz-hud__value" data-xz-hud-value="clock" data-zone="Asia/Kolkata" data-zone-name="IST">10:30 IST</time></span>
  <span class="xz-hud__chip" aria-hidden="true"><span class="xz-hud__key">FPS</span><span class="xz-hud__value" data-xz-hud-value="fps">60</span></span>
  <span class="xz-hud__chip"><span class="xz-hud__key">Online</span> <span class="xz-hud__value" data-xz-hud-value="online">128</span></span>
  <button class="xz-hud__chip" type="button" aria-pressed="true" data-name="cursors"><span class="xz-hud__key">Cursors</span> <span class="xz-hud__value">On</span></button>
  <span class="xz-hud__chip"><span class="xz-hud__key">Playing</span> <span class="xz-hud__value xz-hud__value--trunc">Raag Yaman, evening</span></span>
  <span class="xz-hud__chip"><span class="xz-hud__key">Booking</span> <span class="xz-hud__value">Q2 2027</span></span>
</div>
<p style="margin-block: var(--xz-space-4) 0"><button class="xz-btn xz-btn--sm" type="button" id="hud-join">Someone joins</button></p>
```

## Without chips

```html
<div class="xz-hud xz-hud--plain" data-xz-hud aria-label="Office hours">
  <span class="xz-hud__chip"><span class="xz-hud__key">Delhi</span> <time class="xz-hud__value" data-xz-hud-value="clock" data-zone="Asia/Kolkata" data-zone-name="IST">10:30 IST</time></span>
  <span class="xz-hud__chip"><span class="xz-hud__key">London</span> <time class="xz-hud__value" data-xz-hud-value="clock" data-zone="Europe/London">05:00 GMT</time></span>
  <span class="xz-hud__chip"><span class="xz-hud__key">Replies</span> <span class="xz-hud__value">Within a day</span></span>
</div>
```

```html
const strip = document.querySelector('#hud-demo');
strip.xzHud.set('online', 131);   // numbers count to the new value
strip.addEventListener('xz:change', (e) => console.log(e.detail)); // { name: 'cursors', on: false }
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-hud` with `aria-label` | The strip. `xz-hud--plain` drops the chip backgrounds. |
| `xz-hud__chip`, `__key`, `__value` | One chip: the key in capitals, then `::`, then the value. Leave a space between key and value in the markup, so screen readers hear two words. A `button` chip with `aria-pressed` is a switch; `data-on` and `data-off` set its words. |
| `xz-hud__value--trunc` | Cuts a long value with "…". |
| `data-xz-hud-value="clock"` | The time, kept up to date. `data-zone` takes a time zone, such as `Asia/Kolkata`, and `data-zone-name` the short name to show, such as `IST`; otherwise the browser names it. |
| `data-xz-hud-value="fps"` | The frame rate, measured only while the strip is on screen. Hide that chip from screen readers with `aria-hidden="true"`. |
| `data-xz-hud-value="name"` | Any other value, set with `strip.xzHud.set(name, value)`. |
