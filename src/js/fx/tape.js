// Tape: the old-TV screen played from a worn video tape, on a 12 s loop at 30 pictures a second. A canvas over the
// picture (under the words) draws a dark hum that rolls down three times a loop, a flicker of about 2%, short white
// dropouts, and a tracking band that drifts up and down, thick with dropouts; a voxel picture under it also shakes
// the lines in that band. The picture is zoomed 6% and sways like a hand-held camera. Runs only in view; still with
// less motion.
import { $$, ready } from '../shared.js';
import { tapeClock } from './voxels.js';

const hash = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export function initTapes(root, H) {
  for (const box of $$('.xz-crt--tape', root)) {
    if (ready(box, 'Tape')) continue;
    const canvas = document.createElement('canvas');
    canvas.className = 'xz-crt__tape';
    canvas.setAttribute('aria-hidden', 'true');
    const over = box.querySelector(':scope > .xz-crt__over');
    if (over) over.before(canvas);
    else box.append(canvas);
    const g = canvas.getContext('2d');
    let seen = false;
    let frame = 0;
    let shown = -1;
    const clear = () => {
      g.clearRect(0, 0, canvas.width, canvas.height);
      box.style.removeProperty('--xz-tape-x');
      box.style.removeProperty('--xz-tape-y');
    };
    const tick = (now) => {
      frame = 0;
      if (!seen || !H.motionOn()) return clear();
      frame = requestAnimationFrame(tick);
      const t = tapeClock(now);
      if (t.frame === shown) return;
      shown = t.frame;
      const w = box.clientWidth;
      const h = box.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const a = t.phase * Math.PI * 2;
      // Hand-held sway of the picture, a few pixels on a slow loop.
      box.style.setProperty('--xz-tape-x', `${(w * (0.003 * Math.sin(a * 2 + 0.5) + 0.002 * Math.sin(a * 3))).toFixed(2)}px`);
      box.style.setProperty('--xz-tape-y', `${(h * (0.002 * Math.sin(a * 5 + 2) + 0.0015 * Math.sin(a * 7 + 1) + 0.00075 * Math.sin(a * 13))).toFixed(2)}px`);
      // Hum: a soft dark band, 12% at its darkest, rolling down three times a loop.
      const hum = g.createLinearGradient(0, 0, 0, h);
      for (let k = 0; k <= 8; k++) hum.addColorStop(k / 8, `rgba(0,0,0,${(0.12 * (Math.sin((k / 8) * Math.PI * 2 - a * 3) * 0.5 + 0.5)).toFixed(3)})`);
      g.fillStyle = hum;
      g.fillRect(0, 0, w, h);
      // Flicker: the whole picture a little brighter or darker each frame.
      const fl = (hash(t.frame + 4242) - 0.5) * 0.04;
      g.fillStyle = fl < 0 ? `rgba(0,0,0,${(-fl).toFixed(3)})` : `rgba(255,255,255,${(fl / 2).toFixed(3)})`;
      g.fillRect(0, 0, w, h);
      // Dropouts: thin white streaks a fortieth of the width long, fading along their length. About nine a frame
      // across the picture, and many more inside the tracking band.
      const seg = w / 40;
      const streak = (x, y, alpha) => {
        const s = g.createLinearGradient(x, 0, x + seg, 0);
        s.addColorStop(0, `rgba(255,255,255,${alpha})`);
        s.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = s;
        g.fillRect(x, y, seg, 1);
      };
      const n = Math.round(((w * h) / (1440 * 900)) * 9 * (0.5 + hash(t.frame + 7)));
      for (let i = 0; i < n; i++) streak(hash(t.frame * 31 + i) * w, hash(t.frame * 57 + i + 0.5) * h, 0.7);
      const band = t.band * h;
      const spread = 0.07 * h;
      const m = Math.round((h / 900) * 60);
      for (let i = 0; i < m; i++) {
        const y = band + (hash(t.frame * 13 + i + 0.25) * 2 - 1) * spread;
        const weight = 1 - Math.abs(y - band) / spread;
        if (hash(t.frame * 17 + i + 0.75) < weight) streak(hash(t.frame * 91 + i) * w, y, 0.55);
      }
    };
    const go = () => frame || (frame = requestAnimationFrame(tick));
    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        if (seen) go();
      }).observe(box);
    } else {
      seen = true;
      go();
    }
    H.onMotion((on) => (on ? go() : clear()));
  }
}
