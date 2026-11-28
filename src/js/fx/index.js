// Optional effects: dot-matrix picture, glitch band, water reflection and pixel preloader.
// Browser: load dist/xsenze-fx.min.css after the kit's stylesheet and dist/xsenze-fx.min.js after its script.
// Bundlers: import Xsenze from 'xsenze-ui'; import 'xsenze-ui/fx.css'; import fx from 'xsenze-ui/fx'; Xsenze.use(fx);
import { initDotImages } from './dotimage.js';
import { initGlitches } from './glitch.js';
import { initRipples } from './ripple.js';
import { initPreloaders } from './preloader.js';

const plugin = {
  name: 'fx',
  init(root, helpers) {
    initPreloaders(root, helpers);
    initDotImages(root, helpers);
    initGlitches(root, helpers);
    initRipples(root, helpers);
  },
};

export default plugin;
export { plugin as fx };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}
