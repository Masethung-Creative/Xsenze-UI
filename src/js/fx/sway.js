// Sway: the photo in a box drifts a little towards the pointer, as if seen through a window.
// data-xz-sway="12" sets how far, in pixels. Mouse and pen only; still with less motion.
import { $$, ready, finePointer } from '../shared.js';

export function initSways(root, H) {
  for (const box of $$('[data-xz-sway]', root)) {
    if (ready(box, 'Sway')) continue;
    const media = box.querySelector(':scope > img, :scope > video, :scope > picture');
    if (!media) continue;
    box.classList.add('xz-sway');
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    const tick = () => {
      frame = 0;
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      media.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(1.06)`;
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) frame = requestAnimationFrame(tick);
    };
    const go = () => frame || (frame = requestAnimationFrame(tick));
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      const r = box.getBoundingClientRect();
      const far = parseFloat(box.getAttribute('data-xz-sway')) || 12;
      tx = -(((e.clientX - r.left) / r.width) * 2 - 1) * far;
      ty = -(((e.clientY - r.top) / r.height) * 2 - 1) * far;
      go();
    });
    box.addEventListener('pointerleave', () => ((tx = ty = 0), go()));
    H.onMotion((on) => on || ((tx = ty = x = y = 0), (media.style.transform = '')));
  }
}
