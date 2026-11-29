// Roll-away pictures: as the page scrolls, each picture curls back over a fold line near the top of the window, like
// paper going round a drum, darkening and fading as it turns, instead of sliding out of sight. The fold sits
// data-xz-fold pixels from the top (64), the drum is data-xz-radius pixels across (9/192 of the window's width,
// 40 to 110). Each picture is drawn into its own canvas only while it crosses the fold. Still with less motion;
// without the script the pictures simply scroll.
import { $$, ready } from '../shared.js';

const FADE = [0.45, 1.45];
const SHADE = 0.45;
const smooth = (a, b, v) => {
  const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export function initRolls(root, H) {
  for (const box of $$('[data-xz-roll]', root)) {
    if (ready(box, 'Roll')) continue;
    // The pictures are the box's own figures (or images directly inside it), not pictures in links or captions.
    const items = $$(':scope > figure > img, :scope > img', box).map((img) => {
      const host = img.parentElement;
      const canvas = document.createElement('canvas');
      canvas.className = 'xz-roll__canvas';
      canvas.setAttribute('aria-hidden', 'true');
      host.classList.add('xz-roll__item');
      img.after(canvas);
      return { img, host, canvas, g: canvas.getContext('2d'), on: false };
    });
    if (!items.length) continue;
    box.classList.add('xz-roll');
    const num = (name, fallback) => {
      const v = parseFloat(box.getAttribute(name));
      return Number.isFinite(v) ? v : fallback;
    };
    let frame = 0;

    const off = (it) => {
      if (!it.on) return;
      it.on = false;
      it.img.style.opacity = '';
      it.canvas.style.display = '';
    };
    const draw = () => {
      frame = 0;
      const F = num('data-xz-fold', 64);
      const R = num('data-xz-radius', Math.min(110, Math.max(40, (9 * innerWidth) / 192)));
      const dpr = Math.min(2, devicePixelRatio || 1);
      for (const it of items) {
        const r = it.host.getBoundingClientRect();
        const { img } = it;
        if (!H.motionOn() || r.top >= F || r.bottom <= F - R || !img.complete || !img.naturalWidth) {
          off(it);
          continue;
        }
        const w = r.width;
        const h = r.height;
        if (it.canvas.width !== Math.round(w * dpr) || it.canvas.height !== Math.round(h * dpr)) {
          it.canvas.width = Math.round(w * dpr);
          it.canvas.height = Math.round(h * dpr);
        }
        const g = it.g;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);
        // The picture's own crop, as object-fit: cover centred.
        const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const sw = w / s;
        const sx = (img.naturalWidth - sw) / 2;
        const sy0 = (img.naturalHeight - h / s) / 2;
        const src = (y) => sy0 + y / s;
        // Below the fold: as it is.
        const f = Math.min(F - r.top, h);
        if (f < h) g.drawImage(img, sx, src(f), sw, src(h) - src(f), 0, f, w, h - f);
        // Above it: row by row round the drum, the furthest first, so nearer rows cover them.
        const last = Math.min(f, R * FADE[1]);
        for (let d = Math.ceil(last); d > 0; d--) {
          const t1 = (d - 1) / R;
          const t2 = d / R;
          const alpha = 1 - smooth(FADE[0], FADE[1], t2);
          if (alpha <= 0.003) continue;
          const yTop = f - R * Math.sin(Math.min(t2, Math.PI / 2));
          const yBot = f - R * Math.sin(Math.min(t1, Math.PI / 2));
          const row = f - d;
          if (row < 0) continue;
          const hgt = Math.max(yBot - yTop, 0.5);
          g.globalAlpha = alpha;
          g.drawImage(img, sx, src(row), sw, 1 / s, 0, yTop, w, hgt + 0.5);
          const dark = SHADE * (1 - Math.cos(Math.min(t2, Math.PI / 2)));
          if (dark > 0.002) {
            g.globalAlpha = alpha * dark;
            g.fillStyle = '#000';
            g.fillRect(0, yTop, w, hgt + 0.5);
          }
        }
        g.globalAlpha = 1;
        if (!it.on) {
          it.on = true;
          it.img.style.opacity = '0';
          it.canvas.style.display = 'block';
        }
      }
    };
    const request = () => frame || (frame = requestAnimationFrame(draw));
    addEventListener('scroll', request, { passive: true, capture: true });
    addEventListener('resize', request, { passive: true });
    for (const it of items) if (!it.img.complete) it.img.addEventListener('load', request, { once: true });
    H.onMotion(request);
    request();
  }
}
