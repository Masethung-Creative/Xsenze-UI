// Water reflection: the bottom of a photo becomes water that mirrors the part above it and ripples.
// data-xz-ripple="0.3" sets the share of the height under water (0.1 to 0.6). It runs while the photo is on
// screen and motion is on; with less motion it shows still water.
import { $$, ready } from '../shared.js';

export function initRipples(root, H) {
  for (const box of $$('[data-xz-ripple]', root)) {
    if (ready(box, 'Ripple')) continue;
    const img = box.querySelector('img');
    if (!img) continue;
    box.classList.add('xz-ripple');
    const share = Math.min(0.6, Math.max(0.1, parseFloat(box.getAttribute('data-xz-ripple')) || 0.3));
    box.style.setProperty('--xz-ripple-share', `${share * 100}%`);
    const canvas = document.createElement('canvas');
    canvas.className = 'xz-ripple__water';
    canvas.setAttribute('aria-hidden', 'true');
    box.append(canvas);
    const ctx = canvas.getContext('2d');
    let frame = 0;
    let visible = false;
    let t0 = performance.now();

    const draw = (now = 0) => {
      frame = 0;
      const W = box.clientWidth;
      const Hh = box.clientHeight;
      const nw = img.naturalWidth;
      const nh = img.naturalHeight;
      if (!W || !Hh || !nw) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const waterH = Math.round(Hh * share);
      const line = Hh - waterH;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(waterH * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(waterH * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // The photo is drawn like object-fit: cover, centred.
      const s = Math.max(W / nw, Hh / nh);
      const ox = (W - nw * s) / 2;
      const oy = (Hh - nh * s) / 2;
      const t = H.motionOn() ? (now - t0) / 1000 : 0;
      for (let j = 0; j < waterH; j++) {
        const d = j / waterH;
        const wave = Math.sin(j * 0.32 - t * 2.4) * (0.8 + d * 5) + Math.sin(j * 0.09 + t * 1.2) * d * 6;
        const mirrorY = Math.max(0, line - 1 - j * 0.92);
        const sy = Math.max(0, Math.min(nh - 1, (mirrorY - oy) / s));
        ctx.drawImage(img, -ox / s, sy, W / s, Math.max(1, 1 / s), wave, j, W, 1.02);
      }
      // Water is darker than what it mirrors, and darker still further down.
      const g = ctx.createLinearGradient(0, 0, 0, waterH);
      g.addColorStop(0, 'rgba(0,0,0,0.25)');
      g.addColorStop(1, 'rgba(0,0,0,0.65)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, waterH);
      if (visible && H.motionOn()) frame = requestAnimationFrame(draw);
    };
    const go = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const begin = () => {
      draw();
      H.watch(box, (v) => {
        visible = v;
        if (v) go();
      });
      if (typeof ResizeObserver === 'function') new ResizeObserver(() => draw()).observe(box);
    };
    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener('load', begin, { once: true });
    H.onMotion((on) => {
      t0 = performance.now();
      if (on) go();
      else draw();
    });
  }
}
