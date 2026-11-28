// Bead trail: a photo that boils into glossy beads where the pointer moves, like dust stirred up from the picture.
// The photo is split into a grid of cells, each with the photo's colour. The pointer is smoothed, and its speed
// pushes the cells near it along its path; pushed cells are drawn as shaded beads stretched along their motion,
// drift, slow down and settle back home. A cell pushed too far starts again at home and fades back in, so the
// picture never tears. A resting pointer keeps a swelling of beads under it, and entering the photo sends one
// ring outwards. Mouse and pen only; nothing moves with less motion.
import { $$, ready, finePointer } from '../shared.js';

const TAU = Math.PI * 2;
let sprite = null;
// One shaded sphere, drawn once and laid over every bead: a light top-left, a dark rim.
function shade() {
  if (sprite) return sprite;
  sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const g = sprite.getContext('2d');
  const r = g.createRadialGradient(22, 20, 2, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,0.75)');
  r.addColorStop(0.25, 'rgba(255,255,255,0.18)');
  r.addColorStop(0.7, 'rgba(0,0,0,0)');
  r.addColorStop(1, 'rgba(0,0,0,0.45)');
  g.fillStyle = r;
  g.beginPath();
  g.arc(32, 32, 32, 0, TAU);
  g.fill();
  return sprite;
}

export function initBeads(root, H) {
  for (const box of $$('[data-xz-beads]', root)) {
    if (ready(box, 'Beads')) continue;
    const img = box.querySelector('img');
    if (!img) continue;
    box.classList.add('xz-beads');
    const canvas = document.createElement('canvas');
    canvas.className = 'xz-beads__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    img.after(canvas);
    const ctx = canvas.getContext('2d');
    const num = (name, fallback) => {
      const v = parseFloat(box.getAttribute(name));
      return Number.isFinite(v) ? v : fallback;
    };

    let W = 0;
    let Hh = 0;
    let dpr = 1;
    let cell = 9;
    let cols = 0;
    let rows = 0;
    let cells = [];
    const active = new Set();
    // Pointer: target, smoothed position, last position and velocity, in CSS pixels.
    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    let lx = 0;
    let ly = 0;
    let vx = 0;
    let vy = 0;
    let inside = false;
    let seeded = false;
    let wave = null;
    let frame = 0;
    let last = 0;

    const sample = () => {
      W = box.clientWidth;
      Hh = box.clientHeight;
      if (!W || !Hh || !img.naturalWidth) return false;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(Hh * dpr);
      cell = Math.max(4, num('data-xz-cell', 9));
      cols = Math.ceil(W / cell);
      rows = Math.ceil(Hh / cell);
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true });
      // Cropped like object-fit: cover, centred, so each cell matches the photo under it.
      const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const sw = cols / s;
      const sh = rows / s;
      o.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, cols, rows);
      let data;
      try {
        data = o.getImageData(0, 0, cols, rows).data;
      } catch {
        return false; // A photo from another site without CORS: leave it plain.
      }
      cells = new Array(cols * rows);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
          cells[y * cols + x] = { hx: (x + 0.5) * cell, hy: (y + 0.5) * cell, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, l, ox: 0, oy: 0, vx: 0, vy: 0, a: 1 };
        }
      }
      active.clear();
      return true;
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const near = (x, y, r, fn) => {
      const x0 = Math.max(0, Math.floor((x - r) / cell));
      const x1 = Math.min(cols - 1, Math.floor((x + r) / cell));
      const y0 = Math.max(0, Math.floor((y - r) / cell));
      const y1 = Math.min(rows - 1, Math.floor((y + r) / cell));
      for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) fn(cells[j * cols + i]);
    };
    const smooth = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    function step(now) {
      frame = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const R = num('data-xz-radius', 110);
      const push = num('data-xz-push', 1);
      const limit = R * 1.4;

      // The pointer glides towards where it is; its speed decays when it stops.
      if (inside) {
        const k = 1 - Math.exp(-60 * dt);
        px += (tx - px) * k;
        py += (ty - py) * k;
        const dx = px - lx;
        const dy = py - ly;
        if (dx * dx + dy * dy > 1e-4) {
          vx = dx / dt;
          vy = dy / dt;
        } else {
          vx *= Math.exp(-15 * dt);
          vy *= Math.exp(-15 * dt);
        }
        lx = px;
        ly = py;
        const speed = Math.hypot(vx, vy);
        // Push the cells near the pointer along its path, harder the faster it moves.
        if (speed > 1) {
          const gain = smooth(0, 60, speed) * Math.min(speed, 2400) * 1.6 * push;
          const ux = vx / speed;
          const uy = vy / speed;
          near(px, py, R, (c) => {
            const f = smooth(R, 0, Math.hypot(c.hx + c.ox - px, c.hy + c.oy - py));
            if (f <= 0) return;
            c.vx += ux * f * gain * dt * 6;
            c.vy += uy * f * gain * dt * 6;
            active.add(c);
          });
        }
        // Cells under a resting pointer swell into beads too.
        near(px, py, R, (c) => active.add(c));
      }
      // One ring that runs outwards from where the pointer came in.
      if (wave) {
        wave.t += dt / 1.5;
        if (wave.t >= 1) wave = null;
        else {
          const e = 1 - (1 - wave.t) * (1 - wave.t);
          const front = e * Math.max(W, Hh) * 0.9;
          near(wave.x, wave.y, front + cell * 2, (c) => {
            const dx = c.hx - wave.x;
            const dy = c.hy - wave.y;
            const d = Math.hypot(dx, dy) || 1;
            const f = smooth(cell * 2, 0, Math.abs(d - front)) * (1 - wave.t);
            if (f <= 0) return;
            c.vx += (dx / d) * f * 70 * dt * 6;
            c.vy += (dy / d) * f * 70 * dt * 6;
            active.add(c);
          });
        }
      }

      // Move, slow and settle every stirred cell; one pushed too far starts again at home and fades in.
      const damp = Math.exp(-7 * dt);
      const spring = 30 * dt;
      for (const c of active) {
        c.vx = (c.vx - c.ox * spring) * damp;
        c.vy = (c.vy - c.oy * spring) * damp;
        c.ox += c.vx * dt;
        c.oy += c.vy * dt;
        if (Math.hypot(c.ox, c.oy) > limit) {
          c.ox = c.oy = c.vx = c.vy = 0;
          c.a = 0;
        }
        if (c.a < 1) c.a = Math.min(1, c.a + dt * 1.6);
        const still = Math.abs(c.ox) + Math.abs(c.oy) < 0.15 && Math.abs(c.vx) + Math.abs(c.vy) < 2 && c.a >= 1;
        const under = inside && Math.hypot(c.hx - px, c.hy - py) < R;
        if (still && !under) {
          c.ox = c.oy = c.vx = c.vy = 0;
          active.delete(c);
        }
      }
      draw();
      if (active.size || wave || (inside && Math.hypot(vx, vy) > 1)) request();
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, Hh);
      if (!active.size) return;
      const R = num('data-xz-radius', 110);
      const ball = shade();
      // Where a bead has left, the photo behind it shows darker, as if seen through a gap.
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      for (const c of active) {
        if (Math.abs(c.ox) + Math.abs(c.oy) > cell * 0.5) ctx.fillRect(c.hx - cell / 2, c.hy - cell / 2, cell, cell);
      }
      for (const c of active) {
        // Only cells that moved, or sit in the swell under the pointer, show as beads; the rest stay photo.
        const swell = inside ? Math.max(0, 1 - Math.hypot(c.hx - px, c.hy - py) / (R * 0.6)) : 0;
        const moved = Math.hypot(c.ox, c.oy);
        if (moved < cell * 0.2 && swell <= 0 && c.a >= 1) continue;
        // A bead that has nearly settled fades into the photo instead of leaving dots behind.
        const show = Math.max(swell > 0 ? 1 : 0, Math.min(1, moved / (cell * 1.5)));
        const speed = Math.hypot(c.vx, c.vy);
        const r = cell * (0.55 + 1.1 * swell * swell + Math.min(0.5, moved / (cell * 6))) * (0.55 + 0.45 * c.a);
        const stretch = 1 + Math.min(1.4, speed / 260);
        const x = c.hx + c.ox;
        const y = c.hy + c.oy;
        ctx.save();
        ctx.globalAlpha = 0.95 * c.a * show;
        ctx.translate(x, y);
        ctx.rotate(Math.atan2(c.vy, c.vx));
        ctx.scale(stretch, 1);
        ctx.fillStyle = c.c;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.fill();
        ctx.drawImage(ball, -r, -r, r * 2, r * 2);
        ctx.restore();
      }
    }

    const build = () => {
      if (sample()) box.classList.add('is-ready');
    };
    const begin = () => {
      build();
      if (typeof ResizeObserver === 'function') {
        let size = '';
        new ResizeObserver(() => {
          const s = `${box.clientWidth}x${box.clientHeight}`;
          if (s !== size) {
            size = s;
            build();
          }
        }).observe(box);
      }
    };
    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener('load', begin, { once: true });

    const where = (e) => {
      const r = box.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    box.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn() || !cells.length) return;
      [tx, ty] = where(e);
      if (!seeded) {
        px = lx = tx;
        py = ly = ty;
        seeded = true;
      }
      inside = true;
      if (!box.hasAttribute('data-xz-no-wave')) wave = { x: tx, y: ty, t: 0 };
      request();
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn() || !cells.length) return;
      [tx, ty] = where(e);
      if (!inside) {
        inside = true;
        px = lx = tx;
        py = ly = ty;
      }
      request();
    });
    box.addEventListener('pointerleave', () => {
      inside = false;
      seeded = false;
      vx = vy = 0;
      request();
    });
    H.onMotion((on) => {
      if (on) return;
      inside = false;
      wave = null;
      for (const c of active) c.ox = c.oy = c.vx = c.vy = 0;
      active.clear();
      draw();
    });
  }
}
