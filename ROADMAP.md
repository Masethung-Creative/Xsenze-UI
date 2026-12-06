# Roadmap

## Phase 1: Foundation and core (versions 0.1.0 to 0.3.0)

Goal: build standard screens such as login, dashboard, forms and tables.

| Item | Status |
| --- | --- |
| Colour, typography, spacing, grid, breakpoints, containers | Done |
| Radius, border widths, elevation, layers, opacity | Done |
| Icon set and sizes, logo rules | Done |
| Buttons, inputs, checkbox, radio, toggle, select, combobox | Done |
| Labels, helper text, error messages, form validation | Done |
| Badges, tags, chips, avatars, links, dividers, tooltips | Done |
| Spinners, progress bars, skeletons | Done |
| Cards, stat cards, tabs, accordion, breadcrumbs, pagination | Done |
| Alerts, banners, empty states | Done |
| Navbar, sidebar, footer, modal, drawer, toast | Done |
| Table with sorting, pagination and row actions | Done |
| Login, signup, forgot password, dashboard, 404, 500 templates | Done |
| Interaction states, AA contrast, focus rings, 44px touch targets | Done |
| Microcopy basics, Indian formats | Done |
| Token export to CSS variables and JSON | Done |
| Browser build for HTML and PHP, quick-start guide | Done |
| Figma team library with variables and styles | Partly done. The Figma file "Xsenze UI Kit" has 191 variables: Primitives (103), Theme (44, light) and Theme (Dark) (44). Still to do: text styles, effect styles, components, and publishing as a team library. Publishing and a single Theme collection with Light and Dark modes both need a paid Figma plan. |

Dark theme mappings and basic motion tokens belong to Phase 2 but shipped early, because the brand is dark first and the components needed transitions.

## Phase 2: Expansion and product patterns

Goal: cover complex workflows, plus LMS, ERP and CRM needs.

- **Done (0.4.0)** Foundations: motion, data-visualisation palette, gradients, blur, aspect ratios, illustration and imagery guidelines
- **Done (0.4.0)** Forms: date, time and date range pickers, file upload, slider, stepper, rating, OTP input, tag input, rich text editor
- **Done (0.4.0)** Create page: build a theme (greys, main colour, fonts, corners, icon weight), preview it and export CSS or JSON
- **Done (0.5.0)** Components: media, profile and pricing cards, context menus, segmented control, search with suggestions, popover, bottom sheet, notification centre, wizard, mega menu, bottom navigation, carousel, lightbox, video and audio player
- **Done (0.6.0)** Blocks for landing pages and a landing page template
- **Done (0.6.0)** Data: table with filters, row selection and bulk actions, a column menu, detail rows, CSV export and a sticky header; charts (bar, line, area, donut, pie) in an optional file; sparklines and progress rings
- **Done (0.6.0)** Command palette, long-text styles, CDN links from GitHub release tags, install guides per platform, docs search, live previews with a toolbar
- **Done (0.7.0)** Calendar month view, hover card, timeline and tree view; chat and AI pieces and a quiz in an optional file; a docs home page built from the kit's blocks
- **Done (0.8.0)** Tools pack in optional files: panels of rows, resizable split view, menu bar, dual list, readouts and timer, lamps, pixel loaders, measure lines and paper sizes, page strip, before and after, colour field, shades, contrast check and colour picker, maths view, answer box and keypad, code block, text tools, rail sidebar; a Tools docs page with an inventory, integration steps and design tokens; settings and certificate maker templates
- **Done (0.9.0)** Docs: a live preview for every part, each with its own light and dark switch and, for wide parts, desktop, tablet and phone widths; parts listed by family, with galleries of every kind of a part; parts that change size (calendar, date picker, wizard, dual list, paper) hold still
- **Done (0.10.0)** An All parts page with the whole kit from A to Z and an inventory against a complete interface kit; toggle button, input box with words and a bar, side-by-side fields, choice cards, keyboard keys, shimmer text, list rows, collapsible, scroll area, a sidebar that folds to icons with groups, alert dialog and `Xsenze.confirm()`, a calendar in the page with several dates, file card, steps; radar and radial charts with step, 100% and fade styles; chat notes, reactions, files, folding and history; a one-time code template
- **Done (0.11.0)** Effects pack in optional files: old-TV screen, dot-matrix picture, glitch band, water reflection, bead trail, sway, text scramble, pixel preloader, showcase, 2.5D scene, closing section, index list and menu, prompt links, side notes, corner marks, live dot, small print; an Effects docs page; a portfolio template; Space Grotesk for all text
- **Done (0.12.0)** More effects: voxel relief and portrait, tape, ink brush, film, glowing heading, goo reveal, odometer, project strip with hover previews and a roll-away grid, roll-away pictures, photo and dots, voice note, paper colours; about, project and contact pages for the portfolio template
- **Done (0.13.0)** One docs page per part, code previews, changelog and theming pages, AI-friendly copies of the docs (llms.txt, Markdown); a Browse page with family guides and Saved lists; Sections (66) and App screens (43), including a kanban board; a page builder with Edit words; Themes (12), an Icons page and a Background builder; effects from 26 to 78; five templates made of sections; an AI kit of 24 files; Customize panels; use cases, roadmap and licence pages; the `xsenze` command (list, add, page, check)
- **Done (0.14.0)** Customize panels on every part where a setting is worth changing (126); chart colours and named styles on the Create page; right-to-left languages (Urdu, Arabic) with a direction switch on every preview; page transitions between pages (`xsenze-transitions.css`)
- **Done (0.15.0)** Room in the main script (calendar month view, tree view and rich text editor moved to the apps file; 47.2 KB to 43.2 KB); learning pieces (course card, lesson player, attendance grid, leaderboard); learning screens (a course page, an attendance day, a class leaderboard); phone gestures (swipe actions, action sheets, pull to refresh) and a phone notices screen; every icon (all 2,055 Lucide icons in an optional file and as SVG files); business charts (bars with a line, funnel, waterfall, gauge, heatmap and cohort, calendar, scatter and bubble, treemap, sankey); product company sections (product tour, use cases, customer story, security and trust, plan table, book a demo, savings calculator) and cookie consent; the app parts' styles in `xsenze-apps.css`; an MCP server (`xsenze mcp`) and a JSON registry of every part for AI coding tools
- Built, in the next version: AI parts (reasoning, tool steps, citations, approval card, AI label and summary) and streamed chat replies that show their reasoning and steps; the India pack (PAN, GSTIN, Aadhaar, IFSC and PIN fields, address with PIN lookup, UPI payment, GST invoice); the data pack (data grid, board and lists in order, Gantt chart, org chart), a multi-select and quick date ranges; browser-native placement for floating panels, a styled select with icons, reveal on scroll, parts that fit the space they are in, and text boxes that grow; a path diagram and a radial map, a pause button for moving parts, a sign-up form, a welcome dialog, a toolbar, an editorial serif heading and big figures; the work pack (task panel, backlog and sprint planning, sprint with burndown, roadmap, goals with key results, milestones), a people picker and project screens; time and people (timesheet, time tracker, permissions, approval chain, shifts and load) and their screens; working together (mentions, activity log, votes, presence) and its screens; data and dashboards (import mapper, widget dashboard, chart forecasts, targets and budgets) and their screens; workflow and process (rule builder, process editor) and their screens; engineering and IT (log viewer, diff view, pipeline, SLA timers) and their screens; finance and operations screens (spend, budget plan, expenses, stock, purchase order, vendors, compliance); marketing screens (campaign plan, list and results, email composer, audience segments, media plan, calendar)
- Next: templates for onboarding, profile, list and detail, search results and inbox; invoices and receipts; CSV import
- Domain: course card, lesson player, quiz (**done in 0.7.0**), progress dashboards, attendance grid, leaderboard, certificates (**certificate maker template in 0.8.0**), approval workflow, role-based views, CSV import and export, invoices and receipts
- Templates: onboarding, settings (**done in 0.8.0**) and profile, list and detail, multi-step forms, search results, inbox
- Responsive: mobile behaviour for every component; swipe actions, action sheets and pull to refresh (**done in 0.15.0**)
- Installation: **done (0.6.0)** CDN and npm install from GitHub release tags; still to do: publish `xsenze-ui` to the npm registry, Tailwind and SCSS token exports, theme provider, component playground

## Phase 3: Scale, localisation and governance

Goal: make the kit enterprise-grade, multilingual and self-sustaining.

- Localisation: Indic script support, bundled Noto Sans fallbacks, text expansion rules, right-to-left support if needed
- Components: command palette (**done in 0.6.0**), chat bubbles (**done in 0.7.0**), comments, colour picker, transfer list and code block (**done in 0.8.0**), floating action button, back to top, scroll areas (**done in 0.10.0**), consent banner (**built, in the next version**), checkout patterns
- Content: voice and tone guide, writing standards, full microcopy library
- Brand assets: email, social, presentation and document templates, favicon and app icons, print stylesheets
- Engineering: framework packages, design-to-code linking, visual regression tests, performance budgets, browser support matrix
- Governance: versioning and changelog, migration guides, contribution rules, deprecation policy, design QA checklist, accessibility audits, ownership and approvals
