// Status strip: chips of KEY::value. Inside a data-xz-hud strip, a value with data-xz-hud-value="clock" shows the time
// (data-zone="Asia/Kolkata" for another place, data-zone-name="IST" to name it), "fps" the frame rate while the strip is on screen, and any other name is
// set from a script with strip.xzHud.set(name, value); numbers count to their new value. A button chip with aria-pressed
// switches between its data-on and data-off words (On and Off) and sends xz:change { name, on }.
import { $$, ready } from '../shared.js';

export function initHuds(root, H) {
  for (const strip of $$('[data-xz-hud]', root)) {
    if (ready(strip, 'Hud')) continue;
    strip.classList.add('xz-hud');
    if (strip.hasAttribute('aria-label') && !strip.getAttribute('role')) strip.setAttribute('role', 'group');
    const values = {};
    for (const el of $$('[data-xz-hud-value]', strip)) values[el.getAttribute('data-xz-hud-value')] = el;

    const clock = values.clock;
    if (clock) {
      const zone = clock.getAttribute('data-zone') || undefined;
      let fmt;
      try {
        fmt = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: zone, timeZoneName: 'short' });
      } catch {
        fmt = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });
      }
      const tick = () => {
        const now = new Date();
        const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
        clock.textContent = `${p.hour}:${p.minute} ${clock.getAttribute('data-zone-name') ?? p.timeZoneName ?? ''}`.trim();
        if (clock.tagName === 'TIME') clock.dateTime = now.toISOString();
        setTimeout(tick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50);
      };
      tick();
    }

    const fps = values.fps;
    if (fps) {
      let on = false, frames = 0, from = 0, loop = 0;
      const count = (now) => {
        frames++;
        if (now - from >= 500) {
          fps.textContent = String(Math.round((frames * 1000) / (now - from)));
          frames = 0;
          from = now;
        }
        loop = on && document.visibilityState === 'visible' ? requestAnimationFrame(count) : 0;
      };
      const run = () => {
        if (on && !loop && document.visibilityState === 'visible') {
          frames = 0;
          from = performance.now();
          loop = requestAnimationFrame(count);
        }
      };
      H.watch(strip, (seen) => ((on = seen), run()));
      document.addEventListener('visibilitychange', run);
    }

    const set = (name, value) => {
      const el = values[name];
      if (!el) return;
      const to = Number(value);
      const from = Number(el.textContent.replace(/[^\d.-]/g, ''));
      if (!Number.isFinite(to) || !Number.isFinite(from) || !H.motionOn() || String(value).trim() === '' || from === to) {
        el.textContent = value;
        return;
      }
      const start = performance.now();
      const run = (now) => {
        const k = Math.min(1, (now - start) / 400);
        el.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    };

    for (const btn of $$('button[aria-pressed]', strip)) {
      btn.addEventListener('click', () => {
        const on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(on));
        const v = btn.querySelector('.xz-hud__value');
        if (v) v.textContent = on ? btn.getAttribute('data-on') || 'On' : btn.getAttribute('data-off') || 'Off';
        H.fire(btn, 'xz:change', { name: btn.getAttribute('data-name') || '', on });
      });
    }
    strip.xzHud = { set };
  }
}
