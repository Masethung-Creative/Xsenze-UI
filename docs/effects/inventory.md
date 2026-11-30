# Inventory

Effects › Start here. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/inventory.html

Every effect planned for this pack, and where each one is. **New** parts are on this page now. One part is **waiting** for a choice of font. Parts that are **left out** say why, and what to use instead.

## Pictures

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Old-TV screen | Scan lines, dark corners, grain, colour fringing and flicker over a picture, video or section | [`xz-crt`](https://xsenze-ui.vercel.app/docs/effects/crt.html) | New |
| Curved glass | Rounded, shaded edges, like the front of a picture tube | [`xz-crt--curve`](https://xsenze-ui.vercel.app/docs/effects/crt.html#crt--styles) | New |
| Film | A warm film frame with rounded, bulging corners, no scan lines | [`xz-crt--film`](https://xsenze-ui.vercel.app/docs/effects/crt.html#crt--styles) | New |
| Dot-matrix picture | A photo drawn as dots or squares, raised by brightness so it tilts in depth with the pointer | [`data-xz-dotimage`](https://xsenze-ui.vercel.app/docs/effects/dot-picture.html), in the [dot field](https://xsenze-ui.vercel.app/docs/blocks.html#dotfield) family | New |
| Photo and dots | Half a photo, half the same picture in ink dots, split by a line that sweeps in | [`data-xz-split`](https://xsenze-ui.vercel.app/docs/effects/split.html) | New |
| Glitch band | Bands of a picture or title slide sideways for a moment | [`data-xz-glitch`](https://xsenze-ui.vercel.app/docs/effects/glitch.html) | New |
| Water reflection | The bottom of a photo mirrors the part above it and ripples | [`data-xz-ripple`](https://xsenze-ui.vercel.app/docs/effects/water.html) | New |
| Roll-away pictures | Pictures in a page curl back over a fold as it scrolls | [`data-xz-roll`](https://xsenze-ui.vercel.app/docs/effects/roll.html) | New |
| 2.5D scene | Flat photos and cut-outs on layers that move apart with the pointer and scroll | [`data-xz-scene`](https://xsenze-ui.vercel.app/docs/effects/scene.html) | New |
| Real 3D scenes | A camera flying through modelled rooms and streets | Left out: it needs a 3D engine and heavy models. Use the 2.5D scene | Left out |

## Pointer photo

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Bead trail | Pointer photo, bead variant: the photo boils into glossy beads along the pointer's path, then settles | [`data-xz-beads`](https://xsenze-ui.vercel.app/docs/effects/beads.html) | New |
| Voxel relief | Pointer photo, relief variant: the whole photo in depth; the pointer lifts it into swirling dust | [`data-xz-voxels`](https://xsenze-ui.vercel.app/docs/effects/voxels.html) | New |
| Voxel portrait | Pointer photo, portrait variant: rounded cubes in front of a curved grid that the pointer scatters | [`data-xz-voxels="portrait"`](https://xsenze-ui.vercel.app/docs/effects/voxels-portrait.html) | New |
| Ink brush | Pointer photo, ink variant: the photo wears away in a rough ink stroke that fades back | [`data-xz-ink`](https://xsenze-ui.vercel.app/docs/effects/ink.html) | New |
| Sway | The photo drifts a little towards the pointer | [`data-xz-sway`](https://xsenze-ui.vercel.app/docs/effects/beads.html#beads--sway) | New |

## Pointer and play

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Hanging pass | An ID card on a strap that you drag and swing; it settles on a spring and turns over | [`data-xz-lanyard`](https://xsenze-ui.vercel.app/docs/effects/lanyard.html) | New |
| Dot trail | The pointer leaves a ring of halftone dots that thins out and fades | [`data-xz-dottrail`](https://xsenze-ui.vercel.app/docs/effects/dot-trail.html) | New |
| Payment card | A bank card that leans towards the pointer, catches the light, turns over and fills in from a checkout form | [`data-xz-paycard`](https://xsenze-ui.vercel.app/docs/effects/payment-card.html) | New |

## Lists, links and menus

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Index list | Rows numbered [01], [02]… with a dot on the current one | [`xz-index`](https://xsenze-ui.vercel.app/docs/components/index-list.html) | New |
| Prompt link | A link with a ">" that steps forward on hover | [`xz-link--prompt`](https://xsenze-ui.vercel.app/docs/components/prompt-link.html) | New |
| Prompt links row | Several prompt links in a line, such as social links | [`xz-prompts`](https://xsenze-ui.vercel.app/docs/components/prompt-link.html#prompt-link--row) | New |
| Index menu | Big numbered rows; the current row in reverse colours | [`xz-indexmenu`](https://xsenze-ui.vercel.app/docs/components/index-menu.html), `xz-drawer--index` | New |
| Curved-screen showcase | An index list that switches the picture on a curved screen | [`data-xz-showcase`](https://xsenze-ui.vercel.app/docs/effects/showcase.html) | New |
| Project strip | Projects on a band through a wide lens that you drag, flick and filter | [`data-xz-strip`](https://xsenze-ui.vercel.app/docs/effects/strip.html) | New |
| Roll-away grid | The strip's grid view: cards roll back over a fold as they scroll up | [`data-xz-view="grid"`](https://xsenze-ui.vercel.app/docs/effects/strip.html) | New |
| Hover preview | A smaller window with a second picture or video opens on a project card | [`.xz-strip__peek`](https://xsenze-ui.vercel.app/docs/effects/strip.html) | New |

## Text and numbers

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Glowing heading | A thin bright edge and a soft glow in the title's colour | [`xz-glow`](https://xsenze-ui.vercel.app/docs/effects/glow.html) | New |
| Goo reveal | A title melts into view from soft blobs | [`data-xz-goo`](https://xsenze-ui.vercel.app/docs/effects/glow.html) | New |
| Odometer | A number rolls into place digit by digit | [`data-xz-odometer`](https://xsenze-ui.vercel.app/docs/components/odometer.html) | New |
| Text scramble | A link's letters shuffle and settle on hover and focus | [`data-xz-scramble`](https://xsenze-ui.vercel.app/docs/effects/scramble.html) | New |
| Pixel display text | Dot-matrix lettering for big titles | Waiting for a choice: a free pixel font for titles, or the kit's own font | Waiting |

## Notes and marks

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Side note | A short block with a dotted line and an arrow at each end | [`xz-sidenote`](https://xsenze-ui.vercel.app/docs/effects/side-note.html) | New |
| Voice note | A round photo that plays a short recording, with a ring that fills | [`data-xz-talk`](https://xsenze-ui.vercel.app/docs/components/voice-note.html) | New |
| Corner marks | A thin "+" on each corner of a box | [`xz-corners`](https://xsenze-ui.vercel.app/docs/effects/corner-marks.html) | New |
| Live dot | A small blinking light beside a word | [`xz-livedot`](https://xsenze-ui.vercel.app/docs/components/live-dot.html) | New |
| Live toast | A toast with a blinking dot and a line in mono, for "5 people joined · 101 online" | [`variant: 'live'`](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--live-toast) | New |

## Page parts

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Paper colours | Cream paper, dark brown ink and a terracotta accent for a page or a section | [`data-xz-palette="paper"`](https://xsenze-ui.vercel.app/docs/effects/paper.html) | New |
| Paper texture | Grain, fold lines or fine halftone dots behind a box or the whole page, in both themes | [`xz-texture`](https://xsenze-ui.vercel.app/docs/effects/paper-texture.html) | New |
| Page cover | A line runs along the bottom and a cover wipes over the page between pages; it can count to 100 on the first page | [`data-xz-pagecover`](https://xsenze-ui.vercel.app/docs/effects/page-cover.html) | New |
| Status strip | Small KEY::value chips: the time somewhere, the frame rate, people online, a switch | [`data-xz-hud`](https://xsenze-ui.vercel.app/docs/effects/status-strip.html) | New |
| Pixel preloader | A pixel picture on a grid, the word "Loading" and a thin bar | [`data-xz-preloader`](https://xsenze-ui.vercel.app/docs/components/preloader.html), in the [loaders family](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--family) | New |
| Small print | Three short lines along the bottom: start, centre, end | [`xz-fineprint`](https://xsenze-ui.vercel.app/docs/effects/small-print.html) | New |
| Closing section | A full-height photo with a big title, links and small print | [`xz-closing`](https://xsenze-ui.vercel.app/docs/effects/closing.html) | New |
| Portfolio pages | A home page, an about page, seven project pages and a contact page built from these parts | [Portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio) | New |
