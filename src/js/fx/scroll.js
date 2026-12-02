// Scroll stories and sound:
//   xz-progress-line: drawn by CSS scroll timing; where that is missing, the script sets how far the page has scrolled.
//   data-xz-story: marks the step in the middle of the screen, and the picture with the same number, as is-active.
//     Event: xz:story { index }.
//   data-xz-hscroll: pins the section while scrolling down moves its row of cards sideways. Not with less motion.
//   data-xz-scroller: on a box that scrolls, when the effect sits in one instead of the page.
//   data-xz-sound="tick | pop | chime": a short sound on press, made in the browser, only after someone turns sound
//     on with a data-xz-sound-toggle button. The choice is kept on this device.
import { $$, ready, clamp, store } from '../shared.js';

// The box that scrolls around an element: a scrolling ancestor, or null for the page.
// A box marked data-xz-scroller wins, for a box that only starts to scroll once the effect has laid itself out.
const scroller = (el) => {
  const marked = el.parentElement?.closest('[data-xz-scroller]');
  if (marked) return marked;
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
};
const view = (box) => (box ? { top: box.getBoundingClientRect().top, h: box.clientHeight } : { top: 0, h: innerHeight });
const onScroll = (box, fn) => {
  let frame = 0;
  const run = () => {
    if (!frame) frame = requestAnimationFrame(() => ((frame = 0), fn()));
  };
  (box || window).addEventListener('scroll', run, { passive: true });
  addEventListener('resize', run);
  fn();
};

let audio = null;
const TONES = { tick: [1400, 0.03, 'square'], pop: [520, 0.08, 'sine'], chime: [880, 0.35, 'triangle'] };
const play = (kind) => {
  if (store.get('xz-sound') !== 'on') return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const [hz, len, type] = TONES[kind] || TONES.tick;
    const t = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, t);
    if (kind === 'pop') osc.frequency.exponentialRampToValueAtTime(hz * 1.8, t + len);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + len + 0.02);
  } catch {}
};

export function initScrollFx(root, H) {
  if (!CSS.supports?.('animation-timeline: scroll()')) {
    for (const line of $$('.xz-progress-line', root)) {
      if (ready(line, 'ProgressLine')) continue;
      const box = scroller(line);
      onScroll(box, () => {
        const el = box || document.documentElement;
        line.style.setProperty('--_p', clamp(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
      });
    }
  }

  for (const story of $$('[data-xz-story]', root)) {
    if (ready(story, 'Story')) continue;
    story.classList.add('xz-story', 'is-live');
    const steps = $$('.xz-story__step', story);
    const frames = $$('.xz-story__frame', story);
    let at = -1;
    const set = (i) => {
      if (i === at) return;
      at = i;
      steps.forEach((s, n) => s.classList.toggle('is-active', n === i));
      frames.forEach((f, n) => {
        f.classList.toggle('is-active', n === Math.min(i, frames.length - 1));
        f.setAttribute('aria-hidden', String(n !== Math.min(i, frames.length - 1)));
      });
      H.fire(story, 'xz:story', { index: i });
    };
    const box = scroller(story);
    onScroll(box, () => {
      const { top, h } = view(box);
      const mid = top + h / 2;
      let best = 0;
      steps.forEach((s, n) => {
        if (s.getBoundingClientRect().top < mid) best = n;
      });
      set(best);
    });
  }

  for (const sec of $$('[data-xz-hscroll]', root)) {
    if (ready(sec, 'HScroll')) continue;
    const pin = sec.querySelector('.xz-hscroll__pin');
    const track = sec.querySelector('.xz-hscroll__track');
    if (!pin || !track) continue;
    sec.classList.add('xz-hscroll');
    const box = scroller(sec);
    let span = 0;
    const measure = () => {
      const on = H.motionOn();
      sec.classList.toggle('is-pinned', on);
      if (!on) return;
      const { h } = view(box);
      span = Math.max(0, track.scrollWidth - pin.clientWidth);
      sec.style.setProperty('--_vh', `${h}px`);
      sec.style.setProperty('--_h', `${h + span}px`);
    };
    measure();
    new ResizeObserver(measure).observe(pin);
    H.onMotion(measure);
    onScroll(box, () => {
      if (!sec.classList.contains('is-pinned')) return;
      const { top } = view(box);
      const p = clamp((top - sec.getBoundingClientRect().top) / Math.max(1, span));
      sec.style.setProperty('--_x', `${(getComputedStyle(sec).direction === 'rtl' ? 1 : -1) * p * span}px`);
    });
  }

  for (const t of $$('[data-xz-sound-toggle]', root)) {
    if (ready(t, 'SoundToggle')) continue;
    const show = () => t.setAttribute('aria-pressed', String(store.get('xz-sound') === 'on'));
    show();
    t.addEventListener('click', () => {
      store.set('xz-sound', store.get('xz-sound') === 'on' ? 'off' : 'on');
      for (const other of document.querySelectorAll('[data-xz-sound-toggle]')) other.setAttribute('aria-pressed', String(store.get('xz-sound') === 'on'));
      play('pop');
    });
    show();
  }
  for (const el of $$('[data-xz-sound]', root)) {
    if (ready(el, 'Sound')) continue;
    el.addEventListener('click', () => play(el.getAttribute('data-xz-sound')));
  }
}
