// Odometer: a number that rolls into place like a meter, digit by digit from the last one, each wheel spinning
// past zero twice before it stops. Signs and letters (+, %, k) rise into place. It plays once when it comes into
// view; data-xz-odometer="manual" waits for el.xzOdometer.play(). Screen readers hear the number itself. With less
// motion it shows the number at once.
import { $$, ready } from '../shared.js';

const TURNS = 2;
const STAGGER = 0.08;

export function initOdometers(root, H) {
  const queue = [];
  for (const el of $$('[data-xz-odometer]', root)) {
    if (ready(el, 'Odometer')) continue;
    const text = el.textContent.trim();
    if (!text) continue;
    el.classList.add('xz-odometer');
    el.setAttribute('aria-label', text);
    el.textContent = '';
    const wheels = [];
    const marks = [];
    for (const ch of text) {
      const slot = document.createElement('span');
      slot.className = 'xz-odometer__slot';
      slot.setAttribute('aria-hidden', 'true');
      const sizer = document.createElement('span');
      sizer.className = 'xz-odometer__size';
      sizer.textContent = ch;
      slot.append(sizer);
      if (/\d/.test(ch)) {
        const lines = (TURNS + 1) * 10;
        const reel = document.createElement('span');
        reel.className = 'xz-odometer__reel';
        for (let i = 0; i < lines; i++) {
          const d = document.createElement('span');
          d.textContent = String(i % 10);
          reel.append(d);
        }
        slot.append(reel);
        wheels.push({ reel, stop: TURNS * 10 + Number(ch), lines });
      } else {
        sizer.classList.add('xz-odometer__mark');
        marks.push(sizer);
      }
      el.append(slot);
    }
    const set = (shown, instant) => {
      el.classList.toggle('is-instant', Boolean(instant));
      el.classList.toggle('is-in', shown);
      wheels.forEach((w, i) => {
        w.reel.style.transitionDelay = instant ? '' : `${((wheels.length - 1 - i) * STAGGER).toFixed(2)}s`;
        w.reel.style.transform = shown ? `translateY(${((-w.stop / w.lines) * 100).toFixed(4)}%)` : '';
      });
    };
    el.xzOdometer = {
      play: () => {
        set(false, true);
        void el.offsetWidth; // Start from zero, then roll.
        set(true, !H.motionOn());
      },
      show: () => set(true, true),
      reset: () => set(false, true),
    };
    if (el.getAttribute('data-xz-odometer') === 'manual') continue;
    if (!H.motionOn() || typeof IntersectionObserver !== 'function') set(true, true);
    else queue.push(el);
  }
  if (!queue.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.xzOdometer.play();
      }
    },
    { threshold: 0.6 },
  );
  for (const el of queue) io.observe(el);
}
