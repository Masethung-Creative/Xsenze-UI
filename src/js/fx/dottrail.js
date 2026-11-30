// Dot trail: the pointer leaves a ring of halftone dots behind it that thins out and fades. data-xz-dottrail on any box,
// or on <body> for the whole window; a number sets the gap between dots in pixels (default 7), and data-xz-dottrail-size
// the ring's radius (default 64). A press or tap sends out a wave: a ring of dots that runs out like a ripple on water to the
// far edges of the box, thinning as it goes (data-xz-dottrail-burst caps how far in pixels; 0 turns it off). It fires
// xz:burst { x, y }, which a hanging pass nearby feels as a push. The dots
// take --xz-dottrail-color. The trail follows a mouse or pen; the burst also answers touch. Off with less motion.
import { $$, ready, finePointer } from '../shared.js';

export function initDotTrails(root, H) {
  for (const box of $$('[data-xz-dottrail]', root)) {
    if (ready(box, 'Dottrail')) continue;
    const whole = box === document.body;
    box.classList.add('xz-dottrail');
    const canvas = document.createElement('canvas');
    canvas.className = 'xz-dottrail__canvas' + (whole ? ' xz-dottrail__canvas--fixed' : '');
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    box.prepend(canvas);
    const gap = parseFloat(box.getAttribute('data-xz-dottrail')) || 7;
    const radius = parseFloat(box.getAttribute('data-xz-dottrail-size')) || 64;
    const burstAttr = box.getAttribute('data-xz-dottrail-burst');
    const reach = burstAttr === null || burstAttr === '' ? Infinity : parseFloat(burstAttr) || 0;
    const bursts = [];
    let cols = 0, rows = 0, w = 0, h = 0, dpr = 1, frame = 0, last = 0, colour = '', px = null, py = null;
    let heat = new Float32Array(0), flash = new Float32Array(0), seed = new Float32Array(0);
    const size = () => {
      const r = whole ? { width: innerWidth, height: innerHeight } : box.getBoundingClientRect();
      if (r.width === w && r.height === h) return;
      w = r.width;
      h = r.height;
      dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / gap) + 1;
      heat = new Float32Array(cols * rows);
      flash = new Float32Array(cols * rows);
      seed = Float32Array.from({ length: cols * rows }, Math.random);
    };
    // Heat a ring around (x, y): strongest at peak from the centre, width wide, nothing at the very centre.
    const stamp = (x, y, peak = radius * 0.7, width = radius * 0.42, amount = 0.3, into = heat) => {
      const far = peak + width * 2.2;
      const c0 = Math.max(0, Math.floor((x - far) / gap)), c1 = Math.min(cols - 1, Math.ceil((x + far) / gap));
      const r0 = Math.max(0, Math.floor((y - far) / gap)), r1 = Math.min(rows - 1, Math.ceil((y + far) / gap));
      for (let j = r0; j <= r1; j++) {
        for (let i = c0; i <= c1; i++) {
          const d = (Math.hypot(i * gap - x, j * gap - y) - peak) / width;
          const n = j * cols + i;
          into[n] = Math.min(1, into[n] + Math.exp(-d * d) * amount);
        }
      }
    };
    const draw = (now) => {
      frame = 0;
      const fade = Math.pow(0.93, Math.min(4, (now - last) / 16.7 || 1));
      last = now;
      // Each wave is a ring that runs out at about 1.2 pixels a millisecond to the far edges, widening and thinning as it goes.
      // It is drawn fresh each frame, so the middle stays empty behind it.
      if (bursts.length) flash.fill(0);
      for (let b = bursts.length - 1; b >= 0; b--) {
        const wave = bursts[b];
        const age = (now - wave.at) / wave.life;
        if (age >= 1) bursts.splice(b, 1);
        else {
          const peak = 16 + (wave.max - 16) * (1 - Math.pow(1 - age, 1.5));
          stamp(wave.x, wave.y, peak, 24 + peak * 0.1, 1.3 * (1 - Math.pow(age, 4)) * (1 - 0.25 * age), flash);
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colour;
      ctx.beginPath();
      let warm = false;
      const dot = gap * 0.3;
      for (let n = 0; n < heat.length; n++) {
        const hot = heat[n];
        const v = hot + flash[n];
        if (v < 0.01) continue;
        if (hot >= 0.01) {
          warm = true;
          heat[n] = hot * fade;
        }
        if (v < seed[n] * 0.85) continue;
        const x = (n % cols) * gap;
        const y = Math.floor(n / cols) * gap;
        const s = dot * Math.min(1, 0.45 + v);
        ctx.moveTo(x + s, y);
        ctx.arc(x, y, s, 0, Math.PI * 2);
      }
      ctx.fill();
      if (warm || bursts.length) frame = requestAnimationFrame(draw);
      else flash.fill(0);
    };
    const go = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const prep = () => {
      if (frame) return;
      size();
      px = py = null;
      colour = getComputedStyle(box).getPropertyValue('--xz-dottrail-color').trim() || getComputedStyle(box).color;
    };
    const target = whole ? window : box;
    target.addEventListener('pointerdown', (e) => {
      if (!reach || !H.motionOn()) return;
      prep();
      const r = whole ? { left: 0, top: 0 } : box.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const max = Math.min(reach, Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)) + 80);
      bursts.push({ x, y, max, life: Math.max(450, max / 1.2), at: performance.now() });
      H.fire(box, 'xz:burst', { x: e.clientX, y: e.clientY });
      go();
    });
    target.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      prep();
      const r = whole ? { left: 0, top: 0 } : box.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      // Fill the path between two moves, so a fast flick still leaves an even trail.
      const steps = px === null ? 1 : Math.min(12, Math.ceil(Math.hypot(x - px, y - py) / (gap * 3)));
      for (let k = 1; k <= steps; k++) stamp(px === null ? x : px + ((x - px) * k) / steps, py === null ? y : py + ((y - py) * k) / steps);
      px = x;
      py = y;
      go();
    });
    (whole ? document.documentElement : box).addEventListener('pointerleave', () => (px = py = null));
    H.onMotion((on) => {
      if (on) return;
      bursts.length = 0;
      heat.fill(0);
      flash.fill(0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  }
}
