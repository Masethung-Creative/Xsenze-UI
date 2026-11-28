// 2.5D scene: flat photos and words on layers at different depths. The scene turns a little towards the
// pointer, and with data-xz-scene="scroll" the camera moves forward through the layers as the page scrolls,
// so near layers pass by and far ones come closer. Each layer keeps its size on screen at rest
// (data-xz-z="-400" is 400px back). Mouse and pen only for the turn; still with less motion.
import { $$, ready, finePointer } from '../shared.js';

export function initScenes(root, H) {
  for (const box of $$('[data-xz-scene]', root)) {
    if (ready(box, 'Scene')) continue;
    box.classList.add('xz-scene');
    const stage = box.querySelector('.xz-scene__stage');
    if (!stage) continue;
    const layers = $$('.xz-scene__layer', stage);
    const scroll = box.getAttribute('data-xz-scene') === 'scroll';
    const travel = parseFloat(box.getAttribute('data-xz-travel')) || 600;
    let rx = 0;
    let ry = 0;
    let tx = 0;
    let ty = 0;
    let cam = 0;
    let frame = 0;

    const persp = () => parseFloat(getComputedStyle(box).getPropertyValue('--xz-scene-perspective')) || 1000;
    const place = () => {
      const P = persp();
      for (const l of layers) {
        const z = parseFloat(l.getAttribute('data-xz-z')) || 0;
        const near = z + cam;
        // Scale makes a far layer look the same size at rest; a layer that comes past the camera fades out.
        l.style.transform = `translateZ(${z}px) scale(${((P - z) / P).toFixed(4)})`;
        l.style.opacity = near > P * 0.6 ? String(Math.max(0, 1 - (near - P * 0.6) / (P * 0.25))) : '';
      }
    };
    const draw = () => {
      frame = 0;
      rx += (tx - rx) * 0.1;
      ry += (ty - ry) * 0.1;
      if (scroll && H.motionOn()) {
        const r = box.getBoundingClientRect();
        const run = Math.max(1, r.height - innerHeight);
        cam = Math.max(0, Math.min(1, -r.top / run)) * travel;
      } else cam = 0;
      stage.style.transform = `translateZ(${cam.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      place();
      if (Math.abs(tx - rx) > 0.01 || Math.abs(ty - ry) > 0.01) request();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      const r = box.getBoundingClientRect();
      const vy = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      ty = (((e.clientX - r.left) / r.width) * 2 - 1) * 6;
      tx = -(((e.clientY - Math.max(r.top, 0)) / Math.max(1, vy)) * 2 - 1) * 4;
      request();
    });
    box.addEventListener('pointerleave', () => ((tx = 0), (ty = 0), request()));
    if (scroll) {
      let on = false;
      H.watch(box, (v) => (on = v));
      addEventListener('scroll', () => on && request(), { passive: true });
    }
    H.onMotion((m) => {
      if (!m) tx = ty = rx = ry = 0;
      request();
    });
    addEventListener('resize', request);
    draw();
  }
}
