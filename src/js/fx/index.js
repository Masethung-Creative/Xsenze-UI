// Optional effects: dot-matrix picture, glitch band, water reflection, pixel preloader, showcase, 2.5D scene,
// bead trail, voxel pictures, ink brush, tape and film, sway, text scramble, odometer, goo reveal, project strip, photo and dots, roll-away pictures, voice note, hanging pass, dot trail, page cover, status strip, payment card,
// backgrounds and mockups (CSS), words and letters in motion, marker, wipe, deck, spotlight, tilt, magnet and ring cursor,
// fan, slices, drift and rise in depth (CSS), orbit, picture trail and cursor label,
// reading line, read along, unveil and stacked cards (CSS), scroll story, side scroll and sound,
// announcement pill and link preview (CSS), dock, globe, state map and ring timeline,
// special buttons, border light, glowing search, thinking, gradient text and highlight (CSS), hold to confirm,
// typing hints, voice input, weight near the pointer, count-up and canvas backgrounds.
// Browser: load dist/xsenze-fx.min.css after the kit's stylesheet and dist/xsenze-fx.min.js after its script.
// Bundlers: import Xsenze from 'xsenze-ui'; import 'xsenze-ui/fx.css'; import fx from 'xsenze-ui/fx'; Xsenze.use(fx);
import { initDotImages } from './dotimage.js';
import { initGlitches } from './glitch.js';
import { initRipples } from './ripple.js';
import { initPreloaders } from './preloader.js';
import { initShowcases } from './showcase.js';
import { initScenes } from './scene.js';
import { initBeads } from './beads.js';
import { initVoxels } from './voxels.js';
import { initTapes } from './tape.js';
import { initInks } from './ink.js';
import { initFilms } from './film.js';
import { initOdometers } from './odometer.js';
import { initGoo } from './goo.js';
import { initStrips } from './strip.js';
import { initSplits } from './split.js';
import { initTalks } from './talk.js';
import { initRolls } from './roll.js';
import { initSways } from './sway.js';
import { initScrambles } from './scramble.js';
import { initLanyards } from './lanyard.js';
import { initDotTrails } from './dottrail.js';
import { initPageCovers } from './pagecover.js';
import { initHuds } from './hud.js';
import { initPayCards } from './paycard.js';
import { initSplitText } from './splittext.js';
import { initPointerFx } from './pointerfx.js';
import { initDecks } from './deck.js';
import { initGalleries } from './gallery.js';
import { initScrollFx } from './scroll.js';
import { initParts } from './parts.js';
import { initMore } from './more.js';

const plugin = {
  name: 'fx',
  init(root, helpers) {
    initPreloaders(root, helpers);
    initDotImages(root, helpers);
    initGlitches(root, helpers);
    initRipples(root, helpers);
    // The showcase runs after the glitch, so its screen can glitch on change.
    initShowcases(root, helpers);
    initScenes(root, helpers);
    initBeads(root, helpers);
    initVoxels(root, helpers);
    initTapes(root, helpers);
    initInks(root, helpers);
    initFilms(root, helpers);
    initOdometers(root, helpers);
    initGoo(root, helpers);
    initStrips(root, helpers);
    initSplits(root, helpers);
    initTalks(root, helpers);
    initRolls(root, helpers);
    initSways(root, helpers);
    initScrambles(root, helpers);
    initLanyards(root, helpers);
    initDotTrails(root, helpers);
    initPageCovers(root, helpers);
    initHuds(root, helpers);
    initPayCards(root, helpers);
    initSplitText(root, helpers);
    initPointerFx(root, helpers);
    initDecks(root, helpers);
    initGalleries(root, helpers);
    initScrollFx(root, helpers);
    initParts(root, helpers);
    initMore(root, helpers);
  },
};

export default plugin;
export { plugin as fx };

if (typeof window !== 'undefined') {
  if (window.Xsenze && typeof window.Xsenze.use === 'function') window.Xsenze.use(plugin);
  else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
}
