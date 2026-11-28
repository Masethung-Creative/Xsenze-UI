// Dot-matrix picture: redraws a photo as dots or squares on a canvas. Brighter dots stand higher, so when the
// pointer moves over it the picture tilts and the bright dots shift further: a 2.5D look from a flat photo.
// The <img> stays in the page for its alt text and as the fallback; the canvas is decoration.
import { $$, ready, finePointer } from '../shared.js';

const TAU = Math.PI * 2;

export function initDotImages(root, H) {
  for (const box of $$('[data-xz-dotimage]', root)) {
    if (ready(box, 'DotImage')) continue;
    const img = box.querySelector('img');
    if (!img) continue;
    box.classList.add('xz-dotimage');
    const canvas = document.createElement('canvas');
    canvas.className = 'xz-dotimage__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    box.append(canvas);
    const ctx = canvas.getContext('2d');
    const square = box.getAttribute('data-xz-dotimage') === 'square';
    const num = (name, fallback) => {
      const v = parseFloat(box.getAttribute(name));
      return Number.isFinite(v) ? v : fallback;
    };
    let cells = [];
    let W = 0;
    let H2 = 0;
    let dpr = 1;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let grow = 1;
    let start = 0;
    let frame = 0;
    let mono = false;
    let ink = '';

    // Read the photo into one cell per dot: colour and brightness, cropped like object-fit: cover.
    const sample = () => {
      W = box.clientWidth;
      H2 = box.clientHeight;
      if (!W || !H2 || !img.naturalWidth) return false;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H2 * dpr);
      const cell = Math.max(3, num('data-xz-cell', 8));
      const cols = Math.ceil(W / cell);
      const rows = Math.ceil(H2 / cell);
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true });
      const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const sw = cols / s;
      const sh = rows / s;
      o.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, cols, rows);
      let data;
      try {
        data = o.getImageData(0, 0, cols, rows).data;
      } catch {
        return false; // A picture from another site without CORS: keep the plain photo.
      }
      mono = box.hasAttribute('data-xz-mono');
      ink = getComputedStyle(box).color;
      // Dark ink on a light page draws the shadows instead of the lights, so the picture still reads.
      const rgb = (ink.match(/\d+(\.\d+)?/g) || [255, 255, 255]).map(Number);
      const invert = mono && (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 < 0.5;
      const floor = num('data-xz-floor', 0.06);
      cells = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
          const l = invert ? 1 - lum : lum;
          if (l < floor) continue;
          cells.push({ x: (x + 0.5) * cell, y: (y + 0.5) * cell, l, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, d: Math.hypot(x / cols - 0.5, y / rows - 0.5) });
        }
      }
      box._xzCell = cell;
      return true;
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    function draw(now) {
      frame = 0;
      const cell = box._xzCell || 8;
      const depth = num('data-xz-lift', 1);
      if (grow < 1) grow = Math.min(1, (now - start) / 1400);
      px += (tx - px) * 0.12;
      py += (ty - py) * 0.12;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H2);
      if (mono) {
        ctx.fillStyle = ink;
        ctx.beginPath();
      }
      for (const p of cells) {
        // On first sight the dots grow outwards from the middle.
        const g = grow >= 1 ? 1 : Math.max(0, Math.min(1, grow * 1.8 - p.d * 1.4));
        const r = cell * 0.48 * Math.sqrt(p.l) * g;
        if (r < 0.35) continue;
        const lift = p.l * depth * cell * 1.6;
        const x = p.x + px * lift;
        const y = p.y + py * lift;
        if (!mono) {
          ctx.fillStyle = p.c;
          ctx.beginPath();
        } else ctx.moveTo(x + r, y);
        if (square) ctx.rect(x - r, y - r, r * 2, r * 2);
        else ctx.arc(x, y, r, 0, TAU);
        if (!mono) ctx.fill();
      }
      if (mono) ctx.fill();
      box.style.setProperty('--xz-tilt-x', (py * -6).toFixed(2) + 'deg');
      box.style.setProperty('--xz-tilt-y', (px * 6).toFixed(2) + 'deg');
      if (grow < 1 || Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) request();
    }

    const build = () => {
      if (!sample()) return;
      box.classList.add('is-drawn');
      request();
    };
    let shown = false;
    const first = () => {
      if (shown || !cells.length) return;
      shown = true;
      if (H.motionOn()) {
        grow = 0;
        start = performance.now();
      }
      request();
    };
    const begin = () => {
      build();
      H.watch(box, (visible) => visible && first(), { threshold: 0.2 });
      // One-colour pictures follow the theme: draw again when a theme changes anywhere above.
      if (box.hasAttribute('data-xz-mono') && typeof MutationObserver === 'function') {
        new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'], subtree: true });
      }
      if (typeof ResizeObserver === 'function') {
        let last = '';
        new ResizeObserver(() => {
          const size = `${box.clientWidth}x${box.clientHeight}`;
          if (size !== last) {
            last = size;
            build();
          }
        }).observe(box);
      }
    };
    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener('load', begin, { once: true });

    box.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      const r = box.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      request();
    });
    box.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
      request();
    });
    H.onMotion((on) => {
      if (!on) {
        tx = ty = px = py = 0;
        grow = 1;
      }
      request();
    });
    box.xzDotImage = { redraw: build };
  }
}
