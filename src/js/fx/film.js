// Film: the old-TV screen as warm film instead of a tube. No scan lines; a black frame with rounded, slightly
// bulging corners, a shadow just inside its edge and a soft darkening towards the corners, drawn once into a small
// canvas whenever the box changes size. The grain comes from the old-TV screen's own layer.
import { $$, ready } from '../shared.js';

const LOOK = { curve: 0.04, overscan: 1.02, corner: 0.031, soft: 0.007, edge: 0.06, edgeAmount: 0.58, vignette: 0.42 };
const SIZE = 640;
const smooth = (a, b, v) => {
  const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export function initFilms(root) {
  for (const box of $$('.xz-crt--film', root)) {
    if (ready(box, 'Film')) continue;
    const canvas = document.createElement('canvas');
    canvas.className = 'xz-crt__film';
    canvas.setAttribute('aria-hidden', 'true');
    box.append(canvas);
    let shape = '';
    const draw = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (!W || !H || shape === `${W}x${H}`) return;
      shape = `${W}x${H}`;
      const k = SIZE / Math.max(W, H);
      const w = Math.max(2, Math.round(W * k));
      const h = Math.max(2, Math.round(H * k));
      canvas.width = w;
      canvas.height = h;
      const g = canvas.getContext('2d');
      const image = g.createImageData(w, h);
      const px = image.data;
      const { curve, overscan, corner, soft, edge, edgeAmount, vignette } = LOOK;
      const m = Math.min(w, h);
      const hw = (w / 2) * overscan;
      const hh = (h / 2) * overscan;
      const r = Math.min(corner * m, hw, hh);
      const s = Math.max(soft * m, 0.75);
      const e = Math.max(edge * m, 1);
      for (let y = 0; y < h; y++) {
        const ny = ((y + 0.5) / h) * 2 - 1;
        for (let x = 0; x < w; x++) {
          const nx = ((x + 0.5) / w) * 2 - 1;
          // Distance to a rounded screen whose sides bow outwards a little.
          const ax = Math.abs(nx * (1 + curve * ny * ny) * (w / 2)) - (hw - r);
          const ay = Math.abs(ny * (1 + curve * nx * nx) * (h / 2)) - (hh - r);
          const d = Math.hypot(Math.max(ax, 0), Math.max(ay, 0)) + Math.min(Math.max(ax, ay), 0) - r;
          const outside = smooth(-s, s, d);
          const inner = 1 - smooth(0, e, -d);
          const shade = edgeAmount * inner * inner;
          const corners = vignette * smooth(0.45, 1, (nx * nx + ny * ny) / 2);
          px[(y * w + x) * 4 + 3] = Math.round((1 - (1 - outside) * (1 - shade) * (1 - corners)) * 255);
        }
      }
      g.putImageData(image, 0, 0);
    };
    draw();
    if (typeof ResizeObserver === 'function') new ResizeObserver(draw).observe(box);
  }
}
