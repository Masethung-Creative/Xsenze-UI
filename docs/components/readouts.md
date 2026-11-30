# Readouts and timer

Components › Cards and numbers. Needs xsenze-tools.min.css and xsenze-tools.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/readouts.html

Numbers and states that people read at a glance: a countdown, live class lights, a week's figures, a file before and after compression.

## Readout

> See also: Part of the [numbers family](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--family): every way to show a number.

Numbers drawn as lit segments, like a clock. Screen readers, and the page without the script, get the text itself. It shows digits, the colon, the point, the minus sign and spaces.

```html
<span class="xz-readout" data-xz-readout>01:23.40</span>
<span class="xz-readout xz-readout--accent" data-xz-readout>18:30</span>
<span class="xz-readout xz-readout--sm xz-readout--success" data-xz-readout>098</span>
```

## Timer

> See also: see [Quiz](https://xsenze-ui.vercel.app/docs/components/quiz.html).

A countdown for an activity or a test, or a stopwatch. It warns once when time is short and says "Time is up" at the end; it does not read out every second.

```html
<div class="xz-timer" data-xz-timer="300" data-xz-warn="60" role="group" aria-label="Activity timer">
  <span class="xz-readout xz-readout--lg" data-xz-readout role="timer" aria-label="Time left">05:00</span>
  <div class="xz-timer__controls">
    <button class="xz-btn xz-btn--primary" type="button" data-xz-timer-start><span>Start</span></button>
    <button class="xz-btn" type="button" data-xz-timer-reset><i data-xz-icon="rotate-ccw" data-size="sm"></i>Reset</button>
  </div>
</div>
<section class="xz-panel" aria-labelledby="tm-speak" style="flex: 0 1 18rem">
  <header class="xz-panel__head"><i data-xz-icon="mic" data-size="sm"></i><h4 class="xz-panel__title" id="tm-speak">Speaking practice</h4></header>
  <div class="xz-timer" data-xz-timer="0" data-xz-tenths>
    <span class="xz-readout" data-xz-readout role="timer" aria-label="Time spoken">00:00.00</span>
    <div class="xz-panel__actions">
      <button class="xz-panel__action xz-panel__action--primary" type="button" data-xz-timer-start><span>Start</span></button>
      <button class="xz-panel__action" type="button" data-xz-timer-reset>Reset</button>
    </div>
  </div>
</section>
```

## Lamps

> See also: Part of the [status family](https://xsenze-ui.vercel.app/docs/components/badges.html#badges--family): every status mark side by side.

Lights for live states. Each lamp also says its state in words, here hidden for screen readers, so colour and glow are never the only signal.

```html
<ul class="xz-lamps" aria-label="Live class">
  <li class="xz-lamp xz-lamp--success is-on"><i data-xz-icon="radio"></i>Live<span class="xz-sr-only">: on</span></li>
  <li class="xz-lamp xz-lamp--danger is-on is-blinking"><i data-xz-icon="circle-dot"></i>Recording<span class="xz-sr-only">: on</span></li>
  <li class="xz-lamp is-on"><i data-xz-icon="video"></i>Camera<span class="xz-sr-only">: on</span></li>
  <li class="xz-lamp"><i data-xz-icon="mic"></i>Microphone<span class="xz-sr-only">: off</span></li>
  <li class="xz-lamp"><i data-xz-icon="monitor"></i>Screen<span class="xz-sr-only">: off</span></li>
</ul>
```

## Readings

> See also: Part of the [numbers family](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--family): every way to show a number.

Small labelled figures in a grid. A bar along the bottom shows a level when you set `--xz-level`.

```html
<dl class="xz-readings" style="max-width: 40rem">
  <div class="xz-readings__item xz-readings__item--success" style="--xz-level: 92%"><dt>Attendance</dt><dd>92%</dd></div>
  <div class="xz-readings__item" style="--xz-level: 71%"><dt>Average score</dt><dd>71 / 100</dd></div>
  <div class="xz-readings__item" style="--xz-level: 95%"><dt>Assignments in</dt><dd>38 of 40</dd></div>
  <div class="xz-readings__item xz-readings__item--warning" style="--xz-level: 30%"><dt>Doubts open</dt><dd>6</dd></div>
</dl>
```

## Change bars

> See also: Part of the [numbers family](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--family): every way to show a number.

An amount before and after, with the change in large type. Set each bar's length with `--xz-value`.

```html
<div class="xz-delta" style="flex: 0 1 22rem">
  <p class="xz-delta__change xz-delta__change--down">−66<small>%</small></p>
  <div class="xz-delta__bar" style="--xz-value: 100%"><span>Lecture 7, original</span><strong>1.2 GB</strong></div>
  <div class="xz-delta__bar xz-delta__bar--after" style="--xz-value: 34%"><span>Compressed</span><strong>410 MB</strong></div>
</div>
```

## Meter

> See also: Part of the [numbers family](https://xsenze-ui.vercel.app/docs/components/cards.html#cards--family): every way to show a number.

The browser's own `meter`, coloured by its `low`, `high` and `optimum` values: green when the value is good, amber when it is getting worse, red when it is bad.

```html
<div class="xz-panel" style="max-width: 28rem">
  <div class="xz-panel__row"><span><span class="xz-panel__key" id="mt-storage">Storage</span><span class="xz-panel__hint">3.2 GB of 10 GB</span></span><meter class="xz-meter" min="0" max="10" low="7" high="9" optimum="0" value="3.2" aria-labelledby="mt-storage">3.2 GB</meter></div>
  <div class="xz-panel__row"><span><span class="xz-panel__key" id="mt-attend">Attendance</span><span class="xz-panel__hint">64%, the rule is 75%</span></span><meter class="xz-meter" min="0" max="100" low="75" high="90" optimum="100" value="64" aria-labelledby="mt-attend">64%</meter></div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-readout` + `data-xz-readout` | Draws its text as segments. `--sm`, `--lg` or `--xz-readout-size` for the size; `--accent`, `--success`, `--danger` for the colour. Change it with `element.xzReadout.set('12:00')`. |
| `xz-timer` + `data-xz-timer="300"` | Counts down from 300 seconds. `0` makes a stopwatch. Inside: an `xz-readout`, a `data-xz-timer-start` button (Start, Pause, Resume) and a `data-xz-timer-reset` button. |
| `data-xz-warn="60"` | Turns the readout red and says "1 minute left" once, 60 seconds from the end. |
| `data-xz-tenths`, `data-xz-autostart` | Shows hundredths of a second; starts on page load. |
| `data-xz-labels="Start\|Pause\|Resume"`, `data-xz-done` | The button's words, and what is said at the end ("Time is up"). |
| `xz:timer`, `xz:timeup` | Fire on start, pause and reset (`event.detail.state`), and when a countdown ends. |
| `element.xzTimer` | `start()`, `pause()`, `reset()` and `seconds()`. |
| `xz-lamps`, `xz-lamp` | A list of lamps: an icon and a name. `is-on` lights one; `--success`, `--danger`, `--warning`, `--accent` colour it; `is-blinking` blinks it (never with less motion); `--row` puts the name beside the icon. |
| `xz-readings`, `__item` | On a `dl`, with a `div` per reading holding `dt` and `dd`. `--xz-level` draws the bar; `--success`, `--warning` and `--danger` colour it. |
| `xz-delta` | `__change` (`--down` green, `--up` red), then `__bar` and `__bar--after` with `--xz-value`. |
| `meter.xz-meter` | Name it with `aria-labelledby`. `--neutral` uses the accent colour for a plain level. |
