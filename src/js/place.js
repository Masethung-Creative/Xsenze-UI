// Pins a floating panel next to its anchor, so a scrolling parent (a table, a dialog, a docs example) cannot clip it.
// Where the browser has anchor positioning, the browser keeps the panel beside its anchor while the page scrolls
// and flips it above or to the other side when there is no room. Elsewhere the script works out where it goes.

const viewport = () => ({ vw: document.documentElement.clientWidth, vh: document.documentElement.clientHeight });
const ANCHOR = typeof CSS !== 'undefined' && CSS.supports?.('anchor-name: --a') && CSS.supports('position-try-fallbacks: flip-block');
const PROPS = ['position-anchor', 'position-try-fallbacks', 'position-visibility', 'inset-inline-start', 'inset-inline-end'];
let count = 0;

function reset(panel) {
  for (const p of PROPS) panel.style.removeProperty(p);
  delete panel.dataset.xzAnchored;
  panel.style.position = 'fixed';
  panel.style.right = 'auto';
  panel.style.bottom = 'auto';
  panel.style.left = '0px';
  panel.style.top = '0px';
  return panel.getBoundingClientRect();
}

/** True when the browser placed the panel beside its anchor itself. Such panels follow the page as it scrolls. */
export const anchored = (panel) => panel?.dataset.xzAnchored !== undefined;

// The browser's anchor positioning. Returns false when it could not use the anchor, so the script takes over.
function byBrowser(panel, anchor, align, gap) {
  let name = anchor.style.getPropertyValue('anchor-name');
  if (!name) anchor.style.setProperty('anchor-name', (name = `--xz-anchor-${++count}`));
  const s = panel.style;
  for (const p of ['left', 'right', 'bottom', 'inset-inline-start', 'inset-inline-end']) s.removeProperty(p);
  s.position = 'fixed';
  s.setProperty('position-anchor', name);
  s.top = `calc(anchor(bottom) + ${gap}px)`;
  if (align === 'end') s.setProperty('inset-inline-end', 'anchor(end)');
  else s.setProperty('inset-inline-start', 'anchor(start)');
  s.setProperty('position-try-fallbacks', 'flip-block, flip-inline, flip-block flip-inline');
  s.setProperty('position-visibility', CSS.supports('position-visibility: anchor-visible') ? 'anchor-visible' : 'anchors-visible');
  panel.dataset.xzAnchored = '';
  // An anchor the browser cannot use (one inside another fixed layer, say) leaves the panel at the corner.
  // The computed insets are checked, not the panel's box, which margins and opening animations move.
  const a = anchor.getBoundingClientRect();
  const cs = getComputedStyle(panel);
  const ok = Math.abs(parseFloat(cs.top) - a.bottom - gap) < 2 || Math.abs(parseFloat(cs.bottom) - (viewport().vh - a.top + gap)) < 2;
  if (!ok) reset(panel);
  return ok;
}

/**
 * Places a panel under its anchor, or above it when there is no room below.
 * `align: 'start'` lines up the start edges (left, or right in right-to-left text); `'end'` the end edges.
 */
export function place(panel, anchor, { align = 'start', gap = 4 } = {}) {
  if (ANCHOR && !panel.hasAttribute('data-xz-no-anchor') && byBrowser(panel, anchor, align, gap)) return;
  const a = anchor.getBoundingClientRect();
  const { vw, vh } = viewport();
  const p = reset(panel);
  const below = a.bottom + gap;
  const top = below + p.height <= vh - 8 || a.top - gap - p.height < 8 ? below : a.top - gap - p.height;
  const rtl = getComputedStyle(anchor).direction === 'rtl';
  const left = (align === 'end') !== rtl ? a.right - p.width : a.left;
  panel.style.left = `${Math.max(8, Math.min(left, vw - p.width - 8))}px`;
  panel.style.top = `${Math.max(8, top)}px`;
}

/** Places a panel at a point, such as where a right click happened. It stays inside the viewport. */
export function placeAt(panel, x, y) {
  const { vw, vh } = viewport();
  const p = reset(panel);
  panel.style.left = `${Math.max(8, Math.min(x, vw - p.width - 8))}px`;
  const top = y + p.height > vh - 8 ? y - p.height : y;
  panel.style.top = `${Math.max(8, Math.min(top, vh - p.height - 8))}px`;
}
