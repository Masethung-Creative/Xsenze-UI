// Text scramble: when the pointer or focus arrives, the letters shuffle for a moment and settle back from the
// start, like a terminal decoding a word. Screen readers always get the real words. Still with less motion.
import { $$, ready } from '../shared.js';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_%#/<>';

export function initScrambles(root, H) {
  for (const el of $$('[data-xz-scramble]', root)) {
    if (ready(el, 'Scramble')) continue;
    // Scramble the deepest text: the element itself, or its only text-bearing child.
    const target = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) ? el : el.querySelector(':scope > :not(i):not(svg):not(.xz-sr-only)') || el;
    const textNode = [...target.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!textNode) continue;
    const word = textNode.textContent;
    if (!el.hasAttribute('aria-label') && el.matches('a, button')) el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' '));
    let timer = 0;
    const run = () => {
      if (!H.motionOn()) return;
      clearInterval(timer);
      const set = parseFloat(el.getAttribute('data-xz-scramble'));
      const frames = set > 0 ? Math.round(set) : word.length + 4;
      let n = 0;
      timer = setInterval(() => {
        n += 1;
        const settled = Math.floor((n / frames) * word.length);
        textNode.textContent = [...word].map((ch, i) => (i < settled || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');
        if (n >= frames) {
          clearInterval(timer);
          textNode.textContent = word;
        }
      }, 32);
    };
    el.addEventListener('pointerenter', run);
    el.addEventListener('focus', run);
  }
}
