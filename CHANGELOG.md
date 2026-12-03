# Changelog

This project follows semantic versioning.

## Unreleased

- **Change to check when you upgrade:** the calendar month view (`data-xz-calendar`), the tree view (`data-xz-tree`) and the rich text editor (`data-xz-editor`) moved from the main script into the optional apps file, with the chat and the quiz. Pages that use them now load `xsenze-apps.min.js` after `xsenze.min.js`. Their markup and stylesheet are unchanged, and without the apps file they still read as a list of events, nested lists and a plain text box. `Xsenze.sanitize` stays in the main script.
- Learning, a new family in Components: a course card (`xz-course`, CSS only) with cover, level, trainer, facts and either progress with Continue or the price with Enrol; a lesson player (`data-xz-lesson`) with the lessons beside the video, Mark as done, lessons ticked when watched to the end, and progress kept per course on the device (event `xz:lesson`); an attendance grid (`data-xz-attendance`) where each cell goes round Present, Absent, Late and not marked, or takes P, A or L, with arrow keys between cells, the share present per student, and hidden fields for a form post (event `xz:attendance`); and a leaderboard (`xz-leaderboard`, CSS only) with the top three ringed, points as bars, the change in words and the learner's own row marked. The lesson player and attendance grid run from the apps file. Use cases links them for learning platforms.
- App screens: a Learning family with a course page (the lesson player with notes and files in tabs), a teacher's attendance day (today's numbers, students not yet marked, the grid, and who to call) and a class leaderboard (week, term or all time, beside the learner's standing and how points are earned). A phone notices screen uses the three phone gestures below.
- Swipe actions (`data-xz-swipe`, apps file): drag a list row sideways to show the buttons behind it (`xz-swipe__actions` with `data-side="start"` or `"end"`); let go past half and they stay open, and a long swipe runs the one marked `data-xz-swipe-full`. Tabbing to an action opens its side and Escape closes it, so every action works without the gesture; right-to-left pages swap the sides. Without the script the actions are buttons at the end of the row. Event `xz:swipe`.
- Pull to refresh (`data-xz-pull`, apps file): pull a scrolling box down from the top, with a finger or the mouse; a status line says "Pull to refresh", "Let go to refresh", "Refreshing…" and "Up to date". The box fires `xz:refresh` with `waitUntil(promise)`, and a button with `data-xz-pull-refresh` does the same without the gesture.
- Action sheet (`xz-sheet--actions`, main files): a bottom sheet of a few choices with Cancel set apart, made with a `form method="dialog"` so each choice closes it with its value (event `xz:action`). `Xsenze.actions({ title, message, actions, cancel })` builds one from a script and resolves with the chosen value or `null`.
- Fix: table header cells were centred since 0.14.0, when the table's alignment became "start"; they line up with the start of the text again, and number and action columns still line up with the end.
- Every icon: the kit now ships all 2,055 Lucide icons. The common 156 stay built into the main script; the optional `xsenze-icons.min.js` (about 94 KB gzipped, exported as `xsenze-ui/icons`) lets `data-xz-icon` and `Xsenze.icon()` draw any of the rest, loaded before or after the main script, and 304 old names that Lucide renamed still draw the new icon (`alert-circle` draws `circle-alert`). `dist/icons/` has every icon as its own SVG file, with `tags.json` and the licence. The Icons page shows them all, searchable by meaning, with a switch for the ones in the main script. More icons that point along the line of text (arrows, corners, reply, move, panels) turn round in right-to-left pages. An unknown icon name is reported only after the page has loaded, so the icons file can arrive later. `xsenze check` knows the full set and says when a page needs the icons file.
- The main stylesheet's limit rises from 31 KB to 32 KB (31.7 KB with the learning pieces and gestures), and the apps file's to 14 KB (13.3 KB).
- The main script is 4 KB smaller: 43.2 KB gzipped, down from 47.2 KB, under its 48 KB limit. The apps file grows to 10.3 KB, and its limit rises from 7 KB to 12 KB.
- The `xsenze` command knows that these three parts need the apps file, and the docs mark them "Apps file". The Forms pages load the apps file for the editor's preview, and the work screens template loads it.

## 0.14.0 (3 Dec 2026)

Right-to-left languages with Urdu and Arabic fonts, page transitions, chart colours and named styles on the Create page, and Customize panels on every part where a setting is worth changing.

- Docs: Customize panels on 69 more examples, 126 in all: every part where a setting is worth changing, across Components, Forms, Effects and Tools, from navigation bars, menus, dialogs, tables, the calendar and the carousel to backgrounds, old-TV screens, picture effects, text in motion, the state map and the split view. The parts left without one (command palette, validation, rating, dot picture, wipe, unveil, sound, paper texture and page cover) have nothing to set that the example does not already show.

- Create page: chart colours, a seventh setting that sets the eight data colours (`--xz-viz-1` to `-8`) in both themes: the kit's own, from the main colour, cool, warm, earth, or greys and one colour. Each colour is darkened or lightened until it reaches 3:1 on the surface, and the contrast report checks them. The preview gains a chart, and the code includes the colours. Preset codes take a seventh part for it, left off when it is the kit's own, so older codes and links still work.
- Create page: named styles. Pick one of the twelve ready themes from a list, or save the theme on screen under a name and pick it again later; saved styles stay in this browser and can be deleted. The Themes page and the Create page now share one list of ready themes, and some of them now set chart colours too.

- Right-to-left languages, such as Urdu and Arabic: set `dir="rtl"` on the page or any part of it and the whole kit turns round. Every left and right in the stylesheets became start and end (spacing, borders, corners, positions and text alignment). Icons that point along the line of text (arrows, chevrons, undo and redo, sign in and out, external link, send, sidebar) mirror themselves (`xz-icon--dir`). The arrow keys in tabs, the lightbox, the date picker, the deck, the project strip and the maths keypad tabs follow the direction, as the calendar and tree already did. Menus and pickers line up with the start edge, the drawer and toasts open from the end side, and the start drawer (`--left`) from the other. One-time codes stay left to right, add-ons such as +91 keep their own direction, and a left-to-right field (a phone number) in a right-to-left input group keeps room for its icon and button.
- Fonts for Urdu and Arabic: Noto Sans Arabic now sits in the kit's font lists after Space Grotesk, and `xz-nastaliq` switches a page or a part of it to Noto Nastaliq Urdu, with more room between lines. Both ship in `dist/fonts` under the SIL Open Font License, carry only Arabic-script letters, and download only on pages that show those letters, so English and Hindi pages fetch nothing new.
- Docs: every preview has a direction switch beside light and dark, and so do the whole-page previews on the Sections, App screens and Templates pages. Theming has a right-to-left section with an Urdu admission form (with a Nastaliq switch), a table of what turns round and what does not, and the fonts. The Licence page lists the two new fonts.

- Page transitions (`dist/xsenze-transitions.min.css`, half a kilobyte gzipped, exported as `xsenze-ui/transitions.css`): load it on the pages of a site and following a link animates the change from one page to the next, with the browser's own view transitions. `<html data-xz-transition>` picks fade, slide (from the end side, the other way on Back and in right-to-left pages), rise or zoom, and an element with the same `view-transition-name` on both pages moves from its place on one to its place on the other. No script is needed; a one-line `pagereveal` listener makes Slide go back on Back. Browsers without view transitions, and anyone who asks for less motion, change page as before. A three-page demo is in `templates/transitions/`, and the Effects page explains it under Page parts.

## 0.13.0 (2 Dec 2026)

The docs become a library: a Browse page, Sections (66) and App screens (43), a page builder, Themes, Icons and a Background builder, Saved lists, an AI kit and the xsenze command. Effects grow from 26 to 78.

- Effects: a hanging pass (`data-xz-lanyard`): an ID card on a strap that you drag and swing, which settles on a spring with the card lagging behind the strap. The strap stretches as you pull it, a ring and clasp hook through a hole in the holder, and light moves across the plastic as it swings. It turns over on a click, Enter or Space to show its back, and the strap twists above it as it spins, then unwinds with a little wobble. The arrow keys give it a push; with less motion it hangs still. A new family, Pointer and play, holds it and the dot trail.
- Effects: a dot trail (`data-xz-dottrail`): the pointer leaves a ring of halftone dots that thins out and fades, on a section or the whole window, and a press or tap sends out a wave that runs out like a ripple on water to the far edges (`xz:burst`), which a hanging pass nearby swings away from. The trail follows a mouse or pen, the burst also a finger; both are off with less motion.
- Effects: a page cover (`data-xz-pagecover`): following a link to another page runs a thin line along the bottom and wipes a cover over the page, and the next page opens covered and lifts it off. `"count"` also opens the first page of a visit with a count from 000 to 100 while it loads. One line in `<head>` stops the new page showing for a moment first.
- Effects: a status strip (`data-xz-hud`): small mono chips of KEY::value with a live clock in any time zone, the frame rate, values set from a script that count to their new number, and chips that are switches.
- Effects: a paper texture (`xz-texture`, with `--folds`, `--halftone` and `--fixed`): grain, fold lines or fine dots behind a box or the page, in the text colour so it suits both themes.
- Effects: a payment card (`data-xz-paycard`): a bank card that leans towards the pointer with a glare that follows it, and turns over on a click, Enter or Space to show the signature strip and security code. The number shows in groups (4-6-5 for 15 digits); buttons hide all but the last four, copy the number and turn it over. Linked to a checkout form (`data-xz-paycard-for`), it fills in as someone types, spaces the number and date in the fields, and turns over while the security code has focus. Graphite, silver and brand finishes.
- Components: a live toast (`variant: 'live'`, with the effects stylesheet), with a blinking dot and a line in mono; and an info link example in Tooltips.
- Effects: 21 more, in five families. Backgrounds drawn in CSS from the theme's colours (aurora `xz-aurora`, grid lines `xz-gridlines` with `--dots` and `--pan`, light beams `xz-beams`, mesh `xz-mesh`, moving stripes `xz-stripes`, rings `xz-rings`, stars `xz-stars`) and a spotlight that follows the pointer (`data-xz-spotlight`). Pictures and cards: hover zoom (`xz-zoom`), wipe (`xz-wipe`), a deck of cards to step through (`data-xz-deck`, event `xz:deck`) and a flip card (`xz-flipcard`). Pointer and play: tilt for any box (`data-xz-tilt`), magnet (`data-xz-magnet`), a ring cursor (`data-xz-cursor`) and keycaps (`xz-keycap`). Text: shine (`xz-shine`), words and letters that arrive in turn (`data-xz-words`, `data-xz-letters` with rise, blur or wave) and a marker that draws itself (`xz-marker`). Mockups: a browser frame (`xz-browser`) and a phone frame (`xz-device`). All hold still with less motion; six have a Customize panel.
- Effects: 7 more, for galleries, cursors and depth. Pictures and cards: a fan of up to five pictures that spreads on hover or focus (`xz-fan`), slices that open wide with a caption and stack on phones (`xz-slices`), columns of pictures that drift up and down (`xz-drift`), an orbit of cards on a 3D ring turned by arrow keys, buttons, a drag or a click (`data-xz-orbit`, event `xz:orbit`), and boxes that rise out of the page as they scroll into view, with no script (`xz-rise3d`). Pointer and play: a picture trail behind the pointer (`data-xz-trail`) and a cursor label such as View or Play (`data-xz-cursor-label`). Each has a Customize panel except Rise in depth.
- Effects: 7 more in a new family, Scroll and sound: a reading line that fills as the page or a box scrolls (`xz-progress-line`, `--box`), read along, where a paragraph's lines brighten as it moves up the screen (`xz-readalong`), unveil, where a picture opens out from a smaller window (`xz-unveil`), stacked cards that stick one below another (`xz-stackcards`), a scroll story with steps beside a picture that stays and changes (`data-xz-story`, event `xz:story`), a side scroll that moves a row sideways while the section stays on screen (`data-xz-hscroll`), and short sounds on press made in the browser (`data-xz-sound`), off until someone turns them on with a sound button (`data-xz-sound-toggle`). `data-xz-scroller` marks a box that scrolls in place of the page. The CSS ones need no script; all hold still or show whole with less motion.
- Docs: Customize panels on 9 more examples: tabs, timeline, list rows, pagination, profile card, segmented control, file upload, date picker and time picker.
- Effects: 6 new parts in two families. Parts for pages: an announcement pill for above a hero title (`xz-announce`, `--glow`), a link preview on the hover card (`xz-linkpreview`), a dock of icon links that grow as the pointer passes (`data-xz-dock`) and a ring timeline with steps around a circle that work as tabs and fall back to a list (`data-xz-ringline`). Maps and globes: a dotted globe with pins for places, drawn on a canvas and turned by dragging (`data-xz-globe`), and a state map of India's states and union territories as tiles shaded from a table, which stays for screen readers and can be shown (`data-xz-statemap`).
- Effects: 11 more. Buttons and fields, a new family: special buttons (`xz-btn--shimmer`, `--glow`, `--fill`, `--slide`), hold to confirm (`data-xz-hold`, event `xz:hold`, by pointer, Enter or Space), a border light for cards and fields (`xz-borderlight`, `--focus`), a glowing search that types out examples while empty (`xz-searchglow`, `data-xz-hints`), voice input that writes speech into a field where the browser can listen (`data-xz-voice`, event `xz:voice`) and a thinking line for assistants (`xz-thinking`). Text: gradient text (`xz-gradtext`, `--move`), a highlight that sweeps in on hover (`xz-hilite`), letters that grow heavier near the pointer (`data-xz-weight`) and a count-up in Indian grouping with the real number read once (`data-xz-countup`). Backgrounds: canvas waves, flowing lines and a dotted surface (`data-xz-canvasbg`). The globe and canvas backgrounds follow a theme switch on the part of the page around them.
- The effects file limits are now 46 KB for the script and 18 KB for the stylesheet, gzipped.
- Templates: five pages made of sections: a school website, a product site, a school shop, a careers page and a blog. The Templates page now lists 19.
- The xsenze command (`bin/xsenze.mjs`, run with `npx xsenze`): `list` and search the sections, screens and pages; `add` prints a section or screen, or puts it into a page with any kit files it needs; `page` writes a whole template as a new file (never over one without `--force`); `check` finds unknown classes with a suggestion, unknown icons, missing alt text and labels, buttons and links without words, repeated or missing ids, inline colours below AA, and kit files a page uses without loading, and exits with an error code for CI. It reads `dist/catalog.json`, written by the build from the templates, so it works offline. Get started explains it.
- Fixes found by the checker: a gap class that does not exist in the work screens and on the home page, and a button style that does not exist on the odometer example. The Licence page now lists the public-domain photos and their credits file.
- Docs: Saved now has named lists. Make a list, put any saved part in one or more lists from its Lists menu, rename or delete a list (the parts stay saved), and share a list as a link (`saved.html#name=…&parts=…`) that carries only the list. Opening a shared link shows its parts with Keep as my list. The Saved page's code moved to `docs/saved.js`.
- Docs: choosing a family on the Browse page shows what the family is for, three answers (which one to pick, which files it needs, how to add one) and the families near it, for all 82 families (`docs/families.js`).
- Docs: a Background builder (`docs/backgrounds.html`): pick one of ten backgrounds (aurora, grid lines or dots, beams, mesh, rings, stars, and canvas waves, flowing lines or a dotted surface), set its colours, glow, pace and grid size, see it behind a hero in light or dark, and copy the whole section. Settings are kept in the browser. The moving backgrounds take `--xz-bg-pace` to slow down or speed up.
- Home page: Picks, four rows chosen by hand (New this release, For schools and colleges, Effects that move, App screens) that scroll sideways.
- Docs: a Themes page (`docs/themes.html`) with 12 ready themes (Xsenze, Ember, Friendly school, Calm campus, Clinic, Ledger, Night launch, Terminal, Paper and ink, Bright retail, Studio, Coral pop), each drawn live in light or dark, checked for AA contrast in both, with Copy CSS, a download and Open in Create. The Create page now shares its theme maths as `window.XZ_THEME`.
- Docs: an Icons page (`docs/icons.html`) with every icon, found by name or by meaning (money finds the rupee, wallet and card; exam finds the cap and timer), a size switch and Copy markup or Copy SVG. The search stays in the address.
- Docs: three new guide pages, each with a Markdown copy: Use cases (`docs/use-cases.html`) lists what to start from for schools, colleges, learning platforms, office apps, product sites, shops, studios and clinics, with the templates, sections, app screens, parts and AI kit files that suit each; Roadmap (`docs/roadmap.html`) shows what is built, next and later; Licence (`docs/license.html`) explains the MIT licence and the licences of the fonts and icons. The footer of every docs page links to them.
- Docs: Edit words in the page builder: with it on, any heading, paragraph, link or button in the preview can be typed over, and the copied and downloaded page carries the new words. Each section in the list shows how many edits it has, with a button that puts its words back; edits move with their section and are kept in the browser.
- Docs: Customize panels on 13 more examples: card, empty state, accordion, progress bar, shimmer text, tooltip, text input, select, slider, stepper, tag input, switch and one-time code.
- Docs: nine more AI kit files: four looks (night launch, ledger clean, friendly school, studio paper), three briefs (school website, event page, app launch) and two recipes (product site, help desk app).
- Docs: 48 more website sections, in a section library (`templates/sections/`): 21 new groups (pricing, questions, numbers, logos, testimonials, team, careers, timeline, waitlist, newsletter, banners, comparison, how it works, integrations, changelog, download, blog, shop, gallery, profile and bento grids) with two of each, and a third hero, two more features, a second contact, call to action and footer. Sections now holds 66.
- Docs: 27 more app screens, in a screen library (`templates/screens/`): AI and assistant (chat, prompt bar, agent activity, tool calls, approval, task plan, usage), app basics (notifications, onboarding, upgrade prompt, empty states, feedback), workflows (kanban board, wizard, comments, scheduling, billing, help centre, file manager), admin (profile, staff and roles, API keys, system status), a report and a filter builder, and two phone screens. App screens now holds 43.
- Docs: a Page builder (`docs/builder.html`): add sections, move them up and down or remove them, see the whole page live at desktop, tablet or phone width in light or dark, then copy it or download it as one HTML file that links the kit from the CDN. A sample page starts it in one click, and the page is kept in the browser.
- Docs: Save on every part's page keeps it on a Saved page (`docs/saved.html`) in this browser, with a count in the side menu.
- Docs: a Sections area (`docs/sections.html`): 18 whole website sections grouped by job (navigation, hero, social proof and numbers, features, work and projects, about, call to action and closing, contact, footer, error pages), each with its own page, a live preview with code, light and dark and every width, and a "Built from" line linking the parts it uses. They are cut from the templates between `<!-- section:NAME -->` comments, so they always match the live pages. Blocks now points its section templates there.
- Docs: an App screens area (`docs/screens.html`): 16 screens and pieces for an app in five groups (sign in and accounts, app shell, data, settings, tool screens), from the dashboard, settings, sign-in and certificate templates.
- Docs: tiles for sections, screens and templates show the section itself, drawn small by `docs/section-frame.html`; their Markdown copies hold the section's full code.
- Docs: the Templates page opens with a catalog of all 14 templates with a filter by kind (sites, apps, sign in, errors) and a sort, and each template now lists the files it needs and the sections it is made of, each linked to its page.
- Docs: an AI kit (`docs/ai.html`): a setup file that teaches a coding tool to use the kit, four looks, six page briefs and four recipes that list a whole page's sections in order, each a Markdown file with Copy for AI. `llms.txt` lists them.
- Docs: a Browse page (`docs/browse.html`, written by the build): all 107 parts in one grid with live previews, a search box, area and family filters with counts, a New filter and a sort (by kind, A to Z or new first). The choices stay in the address, previews draw as they scroll near, and a part opened from it offers "Back to results" and steps through those results with Previous and Next.
- Docs: a Library menu in the header with every area and family and its count, each opening the Browse page filtered; the side menu now has two groups, Guides and Browse, with counts, areas that open and close, and a New tag on parts added since the last release (`fresh` in scripts/docs/site.config.mjs).
- Docs: a Customize panel beside the preview of buttons, badges, avatars, alerts, pixel loaders, the payment card, the hanging pass, the glowing heading and the text scramble: change the words, style, size and switches, and the preview and its code change with them, so the code you copy matches what you see. Any example can have one through `data-doc-custom`.
- Docs: each part's page has Copy for AI (its Markdown copy, to paste into a chat) and a Markdown link beside the breadcrumb, which now starts at Browse.
- Home page: Browse all and Effects tiles with counts from the build, every family as a link into Browse, a For AI tools section and three steps (find it, make it yours, use it again).
- Docs: each overview tile has a code button that shows the part's markup in a dialog, with Copy and a link to its page.
- Docs: a Theming page: how theme tokens work, choosing and switching the theme (with a line that shows a saved theme from the first frame), theming one part of a page, your own brand colours in both themes, corners and fonts, paper colours, and every theme token with its light and dark value. Get started links to it.
- Docs: a Changelog page in the docs, written by the build from CHANGELOG.md (scripts/docs/extras.mjs); the home page footer links to it.
- Docs: copies for AI tools. Every part page and the Get started, Theming and Guidelines pages have a Markdown copy beside them (such as docs/forms/date.md), with each example's markup, the settings tables and the token values. docs/llms.txt lists them all with a line each, and docs/llms-full.txt has every copy in one file. The website also serves llms.txt at its root.
- Docs: one page per part. Foundations, Components, Forms, Tools and Effects are now overviews: each family's parts as tiles, each with a small live preview, its one-line use and its file badge. Every part has its own page (such as docs/components/table.html or docs/forms/date.html) with its family above the name, every example with light, dark and screen-width controls, its code and settings, the other parts in its family, and the parts before and after it. The side menu lists every part, and search opens the part's page. Each long page is written once, as docs/<page>.src.html, and the build makes the overview and the part pages from it (scripts/docs/parts.mjs). Foundations is grouped into four families, and its swatches, scales and tables are drawn by docs/foundations.js on each page. Old addresses such as components.html#table--filters or foundations.html#effects--blur open the part's page at that heading

- Docs: one home per part, by what it is. Components gathers every loader (with the pixel loaders and pixel preloader), every number (readouts, timer and odometer), every navigation and menu (rail sidebar, index menu, menu bar), lists (list rows, index list), media (voice note, before and after), the prompt link and the live dot. Forms becomes every form field: inputs, select, search, validation, choices and segmented control join dates, numbers, text, files and the dual list. A badge beside a name says when a part needs the tools, effects, charts or apps file. Foundations moves gradients to Colour, blur to Shape and depth and aspect ratios to Spacing and layout. Old addresses still work: they open the part on its new page

- Docs: related parts grouped together. Effects: Pictures, Pointer photo (bead trail, voxel relief, voxel portrait, ink brush), Lists, links and menus, Text and numbers, Notes and marks (with the voice note) and Page parts (paper colours, preloader, small print, closing section), with the inventory in the same groups and a new title. Components: Messages and Loading are separate families, and tabs, accordion and scroll area form Panels. Blocks: Start here, Pieces of a section, Whole sections and Reference. Tools: Whole pages. Every section keeps its address, and related parts on different pages now link to each other: players, lists, showcases, footers, text in motion, fields, dates and colour

## 0.12.0 (29 Nov 2026)

More of the effects pack: four pointer photos in all, film and tape, a Text and numbers family, a project strip, photo and dots, a voice note and paper colours, and a portfolio of four pages.

- Effects: a hover preview for the project strip (`.xz-strip__peek`): a second picture or a muted video opens in a smaller rounded window on the middle card or the grid card under the pointer, which dims round it and gains corner marks. Roll-away pictures (`data-xz-roll`): pictures in a page curl back over a fold near the top as it scrolls. The photo and dots now gather into a darker patch that follows the pointer (`data-xz-no-push` turns it off). Odometer digits get a little more room, so neighbouring digits never peek in
- Templates: the portfolio gets an about page (`templates/about.html`) with a fixed portrait in photo and dots and numbered sections; the project page now covers seven projects (`?p=1` to `7`) with arrows and a "Next project" block, and its pictures roll away as it scrolls; the hero gets a scroll hint; the menu and links reach the new pages
- Effects: an ink brush, the pointer photo's fourth variant (`data-xz-ink`): the pointer wears the photo away in a rough ink stroke that shows the picture as grey dust underneath and fades back in two seconds, over a fine moving film grain. A film style for the old-TV screen (`xz-crt--film`): no scan lines, finer grain, a warmer picture and a black frame with rounded, bulging corners and soft dark edges
- Effects: a new Text and numbers family. A glowing heading (`xz-glow`) with a thin edge and a soft glow in the title's colour, and a goo reveal (`data-xz-goo`) that melts a title into view from soft blobs. An odometer (`data-xz-odometer`) that rolls a number into place digit by digit, with `el.xzOdometer`. The text scramble moves here from the bead trail section
- Effects: a project strip (`data-xz-strip`) in Lists, links and menus. Projects sit on a band seen through a wide lens that bulges, fringes and blurs its sides; it glides on a spring when dragged, flicked, scrolled sideways or moved with the arrow keys, loops round, and frames the middle card with corner marks that spread with speed. A grid view scrolls inside the box and rolls its cards back over a fold near the top. Filters (`data-xz-filter`) and view buttons (`data-xz-view`); without WebGL 2, on touch screens or without the script, the list shows as a plain row or grid. The portfolio template gets an All projects section
- Effects: photo and dots (`data-xz-split`): half a photo, half the same picture in fine ink dots on paper, split by a line that sweeps in ragged and settles straight; `0` gives all dots. A voice note (`data-xz-talk`): a round photo that plays a recording, with a ring that fills and the time. Paper colours (`data-xz-palette="paper"`): cream paper, dark brown ink and a terracotta accent that the kit's colour tokens follow
- Templates: the portfolio gets a project page (`templates/project.html`), opened from its project strip, and a contact page (`templates/contact.html`) on paper colours in a film frame, with a live clock, a face in dots, big links and a short form
- Effects: the pointer photo gets two more variants beside the bead trail, both drawn with WebGL. The voxel relief (`data-xz-voxels`) shows the photo as a fine grid of cells set at a depth in front of a camera; the pointer casts a cone into it, and the cells inside lift into dust that is pulled towards the middle of the view, carried with the pointer and curled by a 3D swirl, turning into soft round blobs that glow brighter with speed, bloom once they pass white and grow as they come near, then fade out and come back home. A resting pointer keeps lifting dust, the picture pans against the pointer (`data-xz-pan`), and a finger stirs it while it is down. The voxel portrait (`data-xz-voxels="portrait"`) builds a subject cut from a dark background out of rounded cubes, lit from its depth, in front of a curved grid that splits into smaller squares around its outline; it builds itself from the front the first time it shows, taking no notice of the pointer until it is half built and sending a gentle ring outwards when the pointer comes in, drifts on its own, and a moving pointer carries a shimmering disc of cubes with rainbow edges or throws a burst of streaks. The portfolio template uses the portrait for its hero and the relief for its closing screen
- Old-TV screen: a tape style (`xz-crt--tape`) with white dropouts, a rolling hum bar and tracking slips; over a voxel picture the rows under the bar shake

- Size limits for the effects pack, gzipped: stylesheet 7 KB (5.9 KB today), script 30 KB (28.1 KB). The main stylesheet (30.0 KB of 31) and script (47.0 KB of 48) are unchanged

## 0.11.0 (29 Nov 2026)

An optional effects pack for portfolio and showcase pages, a portfolio template that uses it, and one font for all text.

- Effects, a new optional pair of files (`xsenze-fx.css` and `xsenze-fx.js`, about 4 and 7 KB gzipped) and a new Effects docs page: an old-TV screen for pictures and sections (`xz-crt`, with soft, strong, curved, fringed and flickering styles), a dot-matrix picture that redraws a photo in dots or squares and tilts in depth with the pointer (`data-xz-dotimage`), a glitch band (`data-xz-glitch`), a water reflection that ripples (`data-xz-ripple`), a pixel preloader for pages and panels (`data-xz-preloader`), a showcase that switches slides on a curved screen from an index list (`data-xz-showcase`), a 2.5D scene of layered photos that turns with the pointer and moves forward as the page scrolls (`data-xz-scene`), a bead trail that boils a photo into glossy beads along the pointer's path and lets them settle back (`data-xz-beads`), a photo sway towards the pointer (`data-xz-sway`), a text scramble for links on hover and focus (`data-xz-scramble`), a closing section (`xz-closing`), a portfolio template that uses all of them, an index list numbered [01], [02]… (`xz-index`), prompt links with a ">" that steps forward (`xz-link--prompt`, `xz-prompts`), an index menu with a drawer to open it in (`xz-indexmenu`, `xz-drawer--index`, `xz-closeword`), side notes (`xz-sidenote`), corner marks (`xz-corners`), a live dot (`xz-livedot`) and a line of small print (`xz-fineprint`). Grain, flicker, glitches, ripples, the dot tilt and the live dot stand still with less motion. The docs photos are public domain
- One font for text: headings, buttons, labels and numbers now use **Space Grotesk**, like body text. `--xz-font-display` and `--xz-font-sans` both start with Space Grotesk, and Plus Jakarta Sans is no longer in `dist/fonts`, so pages load one font file fewer. Code stays in JetBrains Mono. Old Create presets that name `jakarta` open with Space Grotesk
- Size limits, gzipped: effects stylesheet 5 KB (4.3 KB today), effects script 8 KB (7.2 KB). The main stylesheet (30.0 KB of 31) and script (47.0 KB of 48) are unchanged

## 0.10.0 (18 Nov 2026)

Every part a complete interface kit needs, checked off: a new All parts page lists the whole kit from A to Z, and 20 new parts and options fill the gaps it found.

- All parts: a new docs page, first in the Docs menu. Its first section is the inventory: every part from A to Z with the page it is on, then every part a complete kit needs, grouped by kind, each marked New, Extended, In the kit, Left out or Planned, with where it lives in Xsenze. Then how to add a part to a page, the design token roles with live swatches in both themes, and the styling patterns every part follows
- Toggle button: `aria-pressed` and `data-xz-toggle` on a button keep it pressed until it is pressed again, and fire `xz:press`. Button groups get square inner corners and a stacked style (`xz-btn-group--vertical`)
- Input box (`xz-input-group--box`): the group draws the border, so words such as ₹ or https://, an icon, a button or a bar of tools (`--area` with `__bar`) sit inside the box with the field, which shows focus and errors as a whole
- Side-by-side fields (`xz-field--row`, `xz-field__text`): the label and its help beside the control from 640px up, for settings pages
- Choice cards (`xz-choice-card`): a radio or checkbox with a title and a line of detail, in a box people can click anywhere
- Keyboard keys: `xz-kbd` is documented, and `xz-kbd-group` shows keys pressed together
- Shimmer text (`xz-shimmer`): a line of status while work goes on. It stands still with less motion
- List rows: `xz-list` gains a picture or icon (`__media`), actions (`__actions`), rows that open as a whole (`__link`), and the boxed, framed, muted and small styles
- Collapsible (`details.xz-collapsible`): one section that shows and hides, with words that change with the state and a framed style. Collapsibles, accordion sections and sidebar groups now open and close with a smooth change of height in browsers that can animate it
- Scroll area (`xz-scroll`): a box with its own thin scrollbar, named for screen readers and reachable with Tab when it scrolls. `--fade` softens the edges with more to scroll to, `--x` scrolls sideways
- Sidebar: a button with `data-xz-sidebar-toggle` folds it to a rail of icons and back, with the names as tooltips; `data-xz-sidebar` keeps the choice; `xz:sidebar` fires. Groups of sub-pages (`details.xz-sidebar__group`, `xz-sidebar__sub`) open in place, and widen a folded sidebar first. The rail moves from the tools pack into the main stylesheet; the tools pack keeps the lit rows. Tooltips can sit at the end side (`data-xz-tooltip-place="end"`)
- Alert dialog: `role="alertdialog"` with `xz-modal--alert` and a warning sign (`xz-modal__icon`), and `Xsenze.confirm()`, which builds one and answers `true` or `false`. Cancel has the focus and Escape answers Cancel
- Calendar in the page: `data-xz-inline` draws the date picker's calendar in the page, always open, with or without a text box, and `data-xz-datepicker="multiple"` picks any number of dates, kept as a comma list. `xz:date` gives `dates` for them
- File card (`xz-file`): one file with its type, size and actions, a thumbnail for pictures, a progress line while sending (`is-uploading`) and an error state
- Steps (`xz-timeline--steps`): what a job or an assistant did, step by step, done, running or waiting, each opening to its detail
- Charts: radar (`data-xz-chart="radar"`) and radial bars (`"radial"`), lines and areas in steps (`data-xz-chart-curve="step"`), stacks to 100% (`data-xz-chart-expand`, the tooltip still gives the amounts) and areas that fade towards the axis (`data-xz-chart-gradient`, `--xz-chart-fade`). The same options work from `Xsenze.chart()`
- Chat: a bubbles style for chats between people (`xz-chat--bubbles`, `xz-message__author`); notes for days, status and system messages (`xz-chat__note`, `xzChat.note()`); files on a message; reactions that toggle, count and fire `xz:react`; long messages that fold behind "Show more" (`data-xz-fold`); earlier messages added above without moving the reader (`xzChat.prepend()`); `xzChat.jumpTo()` to scroll to a message and mark it; and `typing(true, 'status')` for a line of status in place of the dots. Several messages in a row from one side share one avatar
- Templates: a one-time code screen (`templates/verify.html`), and the dashboard's sidebar now folds to icons and opens a group of sub-pages
- Fixed: the hidden "said:" lines for screen readers in a chat no longer stretch a scrolling page around the chat
- Docs: live results for Quick start and Tokens only on Get started, the colours the tools use as live swatches on Tools, and a replay of the reveal duration on Blocks. Colour swatches share their borders, so a short last row no longer leaves a grey gap. The home page's Explore tiles start with All parts
- Size limits, gzipped: main script 48 KB (47.0 KB today), charts 12 KB (10.6 KB), apps 7 KB (6.0 KB). The stylesheet is 30.0 KB of its 31 KB

## 0.9.0 (18 Nov 2026)

Every part of the docs has a live preview with its own light and dark switch, parts are listed by family, and parts that used to change size now hold still.

- Docs previews: every example has a light and dark switch at the end of its "Show code" row, so a part can be seen in either theme without changing the page. Wide parts, such as tables, panels, cards, navigation and charts, also get Desktop, Tablet and Phone, which draw the example in a frame of that width so the kit's small-screen layouts show. The live previews on Blocks and Templates get the same switch, and the area around a frame takes the chosen theme too
- Docs alignment: small parts sit centred, wide parts fill the width, and fields keep a readable width
- Families: Components, Forms and Tools are grouped into families, such as Actions, Inputs, Choices, Messages and loading, Navigation, Menus and Overlays, and each family shows in the side menu. Galleries show every kind of a part together with where it is documented: every loader (spinner, progress bar, moving bar, progress ring, skeleton, typing dots and pixel loader), every input, choice, badge, card, alert, navigation, menu and overlay, and every slider, stepper and way to add a file. Short notes point to related parts on other pages
- Blocks: live previews for Sequence, Depth and Curtain, and the landing page template in a preview for the overlay navbar and scroll progress
- Calendar month view: every month shows six weeks, each day has room for three events and "+n more", and the chosen day's box is always there, with a hint until a day is picked. Moving between months or days no longer moves the page
- Date picker: always shows six weeks, so it keeps its size from month to month
- Wizard: once the script runs, every step takes the room of the tallest step, so the buttons stay in place
- Dual list (tools): both lists keep one height (`--xz-duallist-height`, now 13.75rem) and scroll inside it, and the summary stays on one line
- Paper (tools): the stage keeps one size (`--xz-paper-stage`, 21rem) and the page is fitted inside it, changing shape smoothly when the size or orientation changes. `--xz-paper-scale` draws the page smaller, for a zoom control, and `element.xzPaper` has `fit()` and `update()`. These replace `--xz-paper-width` and `--xz-paper-width-landscape`
- Maths answer box (tools): the preview has room for a fraction, so it no longer grows as you type one
- Certificate maker template: the canvas keeps its size, and the zoom choices are Fit, 75% and 50%

## 0.8.1 (17 Nov 2026)

- The npm package is now called `xsenze-ui`, after the kit and its repository. Imports are `xsenze-ui`, `xsenze-ui/css`, `xsenze-ui/charts`, `xsenze-ui/apps`, `xsenze-ui/tools` and `xsenze-ui/tools.css`. The files, class names and CDN addresses do not change

## 0.8.0 (17 Nov 2026)

A tools pack for settings pages, editors, print set-ups, colour and maths, and a docs page that lists every part with its integration steps.

- New optional pair of files, `xsenze-tools.min.css` and `xsenze-tools.min.js` (`xsenze-ui/tools.css` and `xsenze-ui/tools`). Load them after the main files, on the pages that use them. Every part draws on the kit's tokens, so themes change the tools too
- Panel (`xz-panel`): rows with hairlines between them, a title bar, group labels, cells side by side, stages, empty rows and action strips. With it: option cells (`xz-segmented--cells`), a fader (`xz-slider--fader`), a number field with a unit (`xz-numfield`, `--big`), status dots (`xz-status`), copyable value lines (`xz-valueline`) and a compact file field (`data-xz-filefield`). CSS only, apart from the file name
- Split view (`data-xz-split`): two panes with a handle to drag or move with the arrow keys; Enter folds the first pane away. Sizes are remembered by name, rows work too, and phones stack the panes. Event `xz:resize`; `element.xzSplit`
- Menu bar (`data-xz-menubar`): File, Edit and View menus with tick items, dot items, submenus and key labels (`data-xz-shortcut`), and the keys of the WAI-ARIA menu bar. Event `xz:action`
- Dual list (`data-xz-duallist`): pick items into a second list and order them, such as table columns. It starts as checkboxes, so forms work without the script. Event `xz:change`
- Readouts: digits drawn as lit segments (`data-xz-readout`), a countdown and stopwatch (`data-xz-timer`) that warns once and says when time is up, lamps for live states, readings with level bars, change bars and a styled `meter`
- Pixel loaders (`xz-loader`): nine cells in five patterns, still with less motion
- Measure lines (`xz-measure`), a paper size picker for A3, A4, A5, Letter, Legal and ID cards (`data-xz-paper`), a page strip built on radio buttons, and a preview stage
- Before and after (`data-xz-beforeafter`): two pictures with a line to drag or move with the keys
- Colour: a field that takes any CSS colour with an eyedropper (`data-xz-color`), swatches that copy, eleven shades worked out in OKLCH (`data-xz-shades`), a WCAG contrast check (`data-xz-contrast`) and a colour picker with RGB, HSL and OKLCH faders (`data-xz-colorpicker`). `Xsenze.tools.color` reads, converts and compares colours
- Maths: plain text such as `sqrt(x^2+1)/(2x)` shown as MathML (`data-xz-math`), a maths answer box with live notation (`data-xz-mathfield`) and a keypad in four tabs (`data-xz-mathpad`). `Xsenze.tools.math.toMathML()`
- Text: a code block with a copy button and line numbers, a text box with paste, clear, share and a live count, and letter tiles that keep Hindi and Tamil letters whole
- Rail sidebar (`xz-sidebar--rail`) and lit rows (`data-tone`)
- Templates: Settings, and Certificate maker (menu bar, split view, paper, colours with a contrast check, page strip and an export job)
- Docs: a Tools page. It starts with an inventory of every part a full tool kit needs and where each one lives in Xsenze (new, already in the kit, or left out and why), then the integration steps and the design tokens, then a live demo and a reference table for each part. The Guidelines keyboard table, Getting started and the home page list the tools
- Core: 11 icons (mic, video, radio, circle-dot, contrast, sigma, ruler, clipboard-paste, keyboard, rotate-ccw, award), and optional parts can call `Xsenze.init` on markup they build. The main script's size limit is now 47 KB gzipped (45.7 KB today); the tools files have limits of 10 KB and 20 KB

## 0.7.0 (17 Nov 2026)

A new docs home page built from the kit's own blocks, and six components for school, college and learning-platform screens.

- Docs home page: rebuilt from kit blocks. A hero with a live mini dashboard; numbers from the last build; five live demos (command palette, data table, charts, themes and Indian formats); tiles to every part of the docs; the dashboard template in the live preview; file sizes; questions; and a closing band. Docs pages with parts that move by themselves get the motion button in the header
- Calendar month view (`section[data-xz-calendar]`): events written as a list become a month grid with coloured chips and "+n more", the chosen day's events show under the grid, and phones get an agenda. Arrow keys, Home, End, Page Up and Page Down move through days and months. Events can also load month by month from your server (`data-xz-calendar-url`). Events `xz:day` and `xz:month`; `element.xzCalendar`
- Hover card (`data-xz-hovercard`): a preview that opens when the pointer rests on a link or the link gets keyboard focus, and stays open while the pointer is on it. One `template` can serve every row of a table. It never opens on touch screens, where a tap follows the link
- Timeline (`ol.xz-timeline`): events with a marker, a title, a line of detail and actions, coloured markers, day headings and a compact size. CSS only
- Tree view (`ul[data-xz-tree]`): nested lists that open and close with the keys people know from file managers, plus type-ahead and `*` to open a whole level. The way to the current page opens by itself, and open folders are remembered. Events `xz:toggle` and `xz:select`; `element.xzTree`
- New optional file `xsenze-apps.min.js` (`xsenze-ui/apps`), added with `Xsenze.use()` like the charts file:
  - Chat and AI pieces (`[data-xz-chat]`, `form[data-xz-prompt]`): message bubbles with avatar, time, sources, and copy, retry and feedback buttons; typing dots; replies written as they arrive (`xzChat.stream()`); "Jump to latest"; suggestion chips. The prompt box grows as you type and sends on Enter, while Shift+Enter adds a line. Enter never sends while an input method is still building a word, as when typing Hindi or Tamil. Send turns into Stop while a reply is being written, and attachments use the file upload. Screen readers hear each finished reply once. Without the script the prompt posts as a plain form. Events `xz:send`, `xz:stop`, `xz:retry` and `xz:feedback`
  - Quiz and questionnaire (`form[data-xz-quiz]`): one question at a time, with a count, progress, Flag for review, a review grid and a check before submitting with questions left. Practice mode scores in the browser and shows why each answer is right. Exam mode sends the answers to your server, so the right answers are never in the page. Survey mode has no right answers. A countdown that a reload does not reset, with warnings at 5 minutes and 1 minute, and answers saved as people go. Events `xz:quiz`, `xz:step` and `xz:timeup`
- The date picker and the calendar share one set of date helpers (`src/js/dates.js`). File upload gains `element.xzDropzone.clear()`
- Marquee: when it stands still (before the script, with motion off, or with less motion) its rows are centred and closer together, and no longer fade at the edges
- 10 more icons: bot, send, thumbs-up, thumbs-down, flag, timer, list-checks, folder-open, file and square
- Docs: Components has a section for each new part, the Guidelines keyboard table lists their keys, and Getting started shows the apps file. Lists inside examples no longer pick up the docs page's list spacing
- The main script's size limit is now 46 KB gzipped (45.2 KB today), for the new components and icons

## 0.6.1 (17 Nov 2026)

A heading font that can be shared, and the docs online.

- Headings, buttons, labels and numbers now use **Plus Jakarta Sans**, which ships with the kit under the SIL Open Font License, so pages look the same from the CDN, npm, the docs and your own server. Satoshi's licence does not allow passing the font file on, so the kit no longer depends on it. `xsenze-satoshi.css` is now optional: link it after the main stylesheet, with your own `Satoshi-Variable.woff2` in `fonts/`, to switch headings back to Satoshi. Create page presets that name Satoshi open with Plus Jakarta Sans
- The docs are published at <https://xsenze-ui.vercel.app/docs/>. `vercel.json` and `npm run site` publish a `site` folder with the docs, the kit files and the templates

## 0.6.0 (17 Nov 2026)

High-priority work: install links, search, live previews, charts, a stronger data table and long-text styles, plus the blocks for landing pages.

- Install from a CDN: each version tag is served by jsDelivr straight from the GitHub repository, and `npm install github:Masethung-Creative/Xsenze-UI#v0.6.0` works without the npm registry. Getting started has guides for plain HTML, PHP, Laravel, WordPress, React and Next.js, and Vue. The docs are ready for GitHub Pages
- Command palette (`dialog[data-xz-command]`, `Xsenze.command`): finds pages and runs actions as people type, ranks the best matches first ("new inv" finds "New invoice"), remembers recent picks, can ask your server, and opens with Ctrl+K (⌘K on Apple devices). Event `xz:command`
- Docs search: Ctrl+K or the Search button finds any page, section, component, token and icon
- Data table: row selection with Shift ranges and "select all results", a bulk bar (`data-xz-bulk`, `xz:bulk`), filters by column (`data-xz-filter`) that combine with search, a Columns menu remembered on each device, detail rows (`tr.xz-table__detail`), CSV export with ₹ and Indian names intact, a sticky header that stays in view (`xz-table-wrap--scroll`) and a sticky first column. `table.xzTable` adds `refresh()` and `replace()` for rows added later. Selected rows are now clearly marked in the light theme
- Charts in an optional file, `xsenze-charts.min.js`: bar (grouped, stacked, horizontal), line, area, donut and pie, drawn from a table that stays for screen readers. Indian number formats on axes and tooltips, a legend that hides series, keyboard reading with the arrow keys, patterns for colour-blind readers, and a one-time entrance that respects reduced motion. `Xsenze.chart(el, options)`. In the main file: a sparkline (`data-xz-sparkline`) and a progress ring (`xz-ring`)
- Long text: `xz-prose` styles headings, lists, quotes, code, tables and images in articles and in rich text editor output. The editor gains quote and code block buttons, and `Xsenze.sanitize` now keeps `blockquote`, `pre` and `code`. If your server cleans editor HTML with its own list of tags, add these three
- Live previews on the Blocks and Templates pages have a toolbar: Preview or Code, desktop, tablet or phone width, reload, open in a new tab and copy
- `Xsenze.use(plugin)` lets optional files add themselves to the kit
- Search suggestions rank the best matches first within each group
- Fixed: a table's own `data-xz-search` no longer starts a suggestion box; table search ignores the text of row menus; number sorting reads "−", ₹, commas and L/Cr; running `Xsenze.init()` twice no longer turns formatted values into "₹NaN"; focus rings show on toasts; warning, danger and info progress bars have enough contrast against the track
- 9 more icons
- Blocks for landing pages, in `src/blocks/` and inside the same two files: hero, band, eyebrow, feature row, window, tiles, checklist, command with copy button, marquee, facts, flow diagram, compare, ledger, footer brand and wordmark, overlay navbar that follows the band beneath it, scroll progress and expanding tabs. Motion: reveal, rolling words, typewriter, scripted demos, border beam, dot field, layered stack, depth scroll and an opening band. Everything stops for reduced motion and with the new motion button (`data-xz-motion-toggle`, `Xsenze.motion`), and reads fully without the script. New Blocks page in the docs and a landing page template
- New token `--xz-duration-reveal` (640ms) for text and sections rising into place. New `Xsenze.copy(text)`
- Docs site: the header has five links (Get started, Docs, Blocks, Templates, Create). Foundations, Components, Forms and Guidelines sit under Docs, with a side menu on those pages to move between them. The side menu is a tree: the current page opens to its sections, the section you are reading opens to its sub-headings, and the menu keeps it in view as you scroll
- Footer: sets its own text colour, so a footer with its own `data-theme` reads correctly on any page
- Create page: every option is now a row of picture tiles (grey stripes, colour dots, "Aa" in each font, corner shapes, icon weights), picked with one click or the arrow keys. Lock a setting so Shuffle keeps it, and undo or redo any change (Ctrl+Z, Ctrl+Y). Get code stays on screen on laptops, and on phones the options open from a bar at the bottom so the preview stays visible. The exported theme is unchanged
- Satoshi's `@font-face` moves from `xsenze.css` to a new `xsenze-satoshi.css`, and the npm package no longer includes the Satoshi font file, because its licence does not allow passing it on. Add `xsenze-satoshi.css` after the main stylesheet and put your own `Satoshi-Variable.woff2` in `fonts/`. Without them, headings fall back to Space Grotesk
- Removed the unused DIN font files from `dist/fonts/`. The package is now about 280 KB instead of 5.9 MB

## 0.5.0 (16 Nov 2026)

Phase 2, second part: components.

- Media, profile and pricing cards, with a monthly and yearly price switch (`data-xz-pricing`)
- Segmented control (`xz-segmented`), built from radio buttons
- Popover (`data-xz-popover`) and a notification centre with unread count (`data-xz-notifications`)
- Context menu on right click, long press or Shift+F10 (`data-xz-context-menu`)
- Search with grouped suggestions, recent searches and optional server results (`data-xz-search`)
- Mega menu for the navbar (`data-xz-megamenu`)
- Bottom sheet that closes with a downward drag (`dialog.xz-sheet`, `Xsenze.sheet`)
- Bottom navigation for phones (`xz-bottom-nav`)
- Wizard that checks each step before moving on (`data-xz-wizard`)
- Carousel with arrows and dots (`data-xz-carousel`), gallery and lightbox (`data-xz-lightbox`)
- Video and audio player with kit controls, captions, speed, full screen and resume (`data-xz-player`)
- New `xz-badge--highlight` (orange)
- 10 more icons
- The docs dev server now serves video, audio and captions, and supports seeking

## 0.4.0 (16 Nov 2026)

Phase 2, first part.

- Foundations: motion tokens and entrance classes, an eight-colour chart palette (`viz-1` to `viz-8`), gradients, blur (`xz-glass`), aspect ratio classes, and imagery guidelines
- Advanced form controls: date picker, date range, time picker, file upload with drag and drop, slider, number stepper, rating, one-time code, tag input and a rich text editor
- `Xsenze.sanitize(html)` cleans editor HTML in the browser
- New Forms page in the docs
- New landing page for the docs site, built from kit components, with a live theme demo and template previews
- 12 more icons

## 0.3.0 (16 Nov 2026)

Mono look.

- The main colour is now near-black in the light theme and near-white in the dark theme (`accent`, buttons, links, focus, ticked controls)
- Neutrals are pure greys with no tint
- The brand orange `#ff6300` moves to the second accent (`accent-2`) and the logo. The `sun` ramp is removed
- The checkbox tick now follows `on-accent`, so it stays readable on any main colour
- New Create page in the docs: pick greys, main colour, fonts, corners and icon weight, preview the result live, and export it as CSS or JSON. It replaces the foundation preview page
- The X mark is removed until the final logo is ready. The logo is the name as text, and `xz-logo__mark` is now a slot for a logo image
- `xz-btn--solid` now looks the same as `xz-btn--primary`; it is kept for existing pages
- Breaking: `--xz-sun-*` variables are removed

## 0.2.0 (16 Nov 2026)

New foundation. Same components and class names, new look.

- Satoshi is now the primary font (headings, buttons, labels, numbers). Space Grotesk is the secondary font (body text, form content). New tokens: `font-display`, `letter-spacing-label`
- The brand orange moves from `#ff3800` to `#ff6300`, with a new `brand` ramp
- Warm charcoal neutrals replace the stone greys
- New second accent: the `sun` ramp and the `accent-2` theme tokens
- Corners are 4px (`radius-control`, `radius-surface`); every component now follows these two tokens
- Toasts, the logo mark and the sign-in side panel now follow the theme tokens
- Breaking: `--xz-stone-*` variables are renamed to `--xz-neutral-*`

## 0.1.0 (15 Nov 2026)

First release. Phase 1: foundation and core.

- Design tokens with CSS variable and JSON exports
- Light and dark themes
- Core components, navigation, overlays and a sortable table
- Login, signup, forgot password, dashboard, 404 and 500 templates
- Form validation, Indian number, currency and date formats
- Contrast check for WCAG 2.2 AA
- Documentation site
