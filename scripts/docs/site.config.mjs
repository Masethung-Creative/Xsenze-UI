// The docs site, page by page. scripts/docs/build.mjs reads this and each page's HTML
// and writes docs/site.generated.js (on every page) and docs/search.generated.js (loaded by the search box).
export default {
  pages: [
    { file: 'index.html', label: 'Home', kind: 'page' },
    // markdown: the build also writes a Markdown copy of the page for docs/llms.txt (scripts/docs/extras.mjs).
    { file: 'getting-started.html', label: 'Get started', kind: 'guide', markdown: true },
    { file: 'parts.html', label: 'All parts', kind: 'guide' },
    // Written by scripts/docs/parts.mjs: every part of the split pages as one grid, with search and filters.
    { file: 'browse.html', label: 'Browse', kind: 'page' },
    // split: written once as <page>.src.html; the build makes an overview and one page per part (scripts/docs/parts.mjs).
    { file: 'foundations.html', label: 'Foundations', kind: 'guide', split: { lead: 'Each value is a token in <code class="xz-code">tokens/tokens.json</code> and a CSS variable with the <code class="xz-code">--xz-</code> prefix. Each topic has its own page, and every page reads the built tokens, so it always matches the code.' } },
    { file: 'theming.html', label: 'Theming', kind: 'guide', markdown: true },
    { file: 'components.html', label: 'Components', kind: 'components', split: { lead: 'Every part has its own page: a live preview in light and dark and at each screen width, the code to copy and its settings. Parts are grouped by kind, and a badge says when a part needs one of the optional files as well.' } },
    { file: 'forms.html', label: 'Forms', kind: 'components', split: { lead: 'Inputs, choices, dates, numbers, codes, tags, rich text, files and lists to move items between. Each one keeps a normal form field up to date, so a plain HTML or PHP form post receives the value without any extra script. Every field has its own page: a live preview, the code to copy and its settings.' } },
    { file: 'tools.html', label: 'Tools', kind: 'components', split: { lead: 'Settings pages, editors, print set-ups, colour and maths. They live in an optional pair of files, so pages that do not use them stay light. Each part has its own page. Parts from this pack that are kinds of something else (the menu bar, rail sidebar, readouts, pixel loaders, before and after, and the dual list) live with their kind in Components and Forms, marked "Tools file".' } },
    { file: 'effects.html', label: 'Effects', kind: 'components', split: { lead: 'Pictures that move or answer the pointer, showcases, text in motion, notes and marks, and the parts that frame a page. They live in an optional pair of files, so pages that do not use them stay light. Each effect has its own page. Parts from this pack that are kinds of something else (the prompt link, live dot, pixel preloader, odometer, index list, index menu and voice note) live with their kind in Components, marked "Effects file".' } },
    { file: 'sections.html', label: 'Sections', kind: 'components', split: { lead: 'Whole sections for a website, grouped by the job they do: navigation, hero, proof, features, work, about, closing, contact, footer and error pages. Each one is live from a working template, so you can check it in light and dark and at every width before you copy it.' } },
    { file: 'screens.html', label: 'App screens', kind: 'components', split: { lead: 'Screens and pieces for an app: sign-in, the app shell, numbers, charts, tables and settings panels. Each one is live from a working template; use a whole screen, or take one piece into your own app.' } },
    { file: 'patterns.html', label: 'Guidelines', kind: 'guide', markdown: true },
    { file: 'blocks.html', label: 'Blocks', kind: 'components' },
    { file: 'templates.html', label: 'Templates', kind: 'guide' },
    // What to start from for each kind of site or app, the plan, and the licence.
    { file: 'use-cases.html', label: 'Use cases', kind: 'guide', markdown: true },
    { file: 'roadmap.html', label: 'Roadmap', kind: 'guide', markdown: true },
    { file: 'license.html', label: 'Licence', kind: 'guide', markdown: true },
    { file: 'create.html', label: 'Create a theme', kind: 'page' },
    // Ready themes drawn with the Create page's maths, and every icon with search by meaning.
    { file: 'themes.html', label: 'Themes', kind: 'page' },
    { file: 'icons.html', label: 'Icons', kind: 'page' },
    { file: 'backgrounds.html', label: 'Background builder', kind: 'page' },
    // The AI kit: a setup file, looks, briefs and recipes, written by hand in docs/ai/*.md.
    { file: 'ai.html', label: 'For AI tools', kind: 'guide' },
    // Tools: a page builder made of the Sections, and the parts saved in this browser.
    { file: 'builder.html', label: 'Page builder', kind: 'page' },
    { file: 'saved.html', label: 'Saved', kind: 'page' },
    // Written by scripts/docs/extras.mjs from CHANGELOG.md.
    { file: 'changelog.html', label: 'Changelog', kind: 'guide' },
  ],
  // The order of the areas on the Browse page and in the Library menu.
  browse: ['components', 'forms', 'sections', 'screens', 'effects', 'tools', 'foundations'],
  // Parts added since the last release, by area/part. They carry a "New" tag on the Browse page, in the side menu and on their page.
  fresh: ['effects/lanyard', 'effects/dot-trail', 'effects/payment-card', 'effects/page-cover', 'effects/status-strip', 'effects/paper-texture',
    'effects/aurora', 'effects/gridlines', 'effects/beams', 'effects/mesh', 'effects/stripes', 'effects/rings', 'effects/stars', 'effects/spotlight', 'effects/zoom', 'effects/wipe', 'effects/deck', 'effects/flip-card', 'effects/tilt', 'effects/magnet', 'effects/ring-cursor', 'effects/keycap', 'effects/shine', 'effects/words-letters', 'effects/marker', 'effects/browser', 'effects/phone',
    'effects/fan', 'effects/slices', 'effects/drift', 'effects/orbit', 'effects/rise-depth', 'effects/picture-trail', 'effects/cursor-label',
    'effects/progress-line', 'effects/read-along', 'effects/unveil', 'effects/stacked-cards', 'effects/scroll-story', 'effects/side-scroll', 'effects/sound',
    'effects/announce', 'effects/link-preview', 'effects/dock', 'effects/ring-timeline', 'effects/globe', 'effects/state-map',
    'screens/spend-overview', 'screens/budget-plan', 'screens/expenses', 'screens/inventory', 'screens/purchase-order', 'screens/vendors', 'screens/vendor-profile', 'screens/compliance',
    'screens/campaign-planner', 'screens/campaign-list', 'screens/campaign-results', 'screens/email-composer', 'screens/audience-segments', 'screens/media-plan', 'screens/marketing-calendar',
    'components/log-viewer', 'components/diff-view', 'components/pipeline', 'components/sla-timer', 'screens/ticket-queue', 'screens/ticket-detail', 'screens/incident', 'screens/test-run', 'screens/code-workspace', 'screens/release-notes',
    'components/rule-builder', 'components/process-editor', 'screens/workflow-settings', 'screens/template-picker', 'screens/change-request',
    'components/import-mapper', 'components/widget-dashboard', 'screens/data-connectors', 'screens/custom-dashboard', 'screens/report-builder',
    'components/mentions', 'components/activity-log', 'components/votes', 'components/presence', 'screens/idea-board', 'screens/share-dialog', 'screens/team-feed', 'screens/audit-log',
    'components/timesheet', 'components/time-tracker', 'components/permissions', 'components/approval-chain', 'components/shifts', 'screens/my-time', 'screens/timesheet-week', 'screens/shift-roster', 'screens/team-capacity', 'screens/people-directory', 'screens/person-profile', 'screens/expense-claim', 'screens/access-roles',
    'components/task-panel', 'components/backlog', 'components/sprint', 'components/roadmap', 'components/goals', 'components/milestones', 'forms/select', 'screens/project-overview', 'screens/portfolio', 'screens/company-goals', 'screens/sprint-planning', 'screens/product-roadmap', 'screens/task-page',
    'components/path', 'components/radial-map', 'components/toolbar', 'components/data-grid', 'components/board', 'components/gantt', 'components/org-chart', 'forms/india-ids', 'forms/address', 'components/upi', 'components/invoice', 'components/reasoning', 'components/tool-steps', 'components/citations', 'components/approval', 'components/ai-summary', 'components/course-card', 'components/lesson-player', 'components/attendance', 'components/leaderboard', 'components/swipe-actions', 'components/pull-to-refresh', 'components/action-sheet', 'components/cookie-consent', 'sections/product-tour-1', 'sections/use-cases-1', 'sections/case-study-1', 'sections/trust-1', 'sections/plan-table-1', 'sections/demo-1', 'sections/roi-1', 'screens/course-page', 'screens/attendance-day', 'screens/class-leaderboard', 'screens/phone-notices', 'effects/page-transitions', 'effects/canvas-backgrounds', 'effects/special-buttons', 'effects/hold-confirm', 'effects/border-light', 'effects/glow-search', 'effects/voice-input', 'effects/thinking', 'effects/gradient-text', 'effects/highlight', 'effects/weight', 'effects/count-up'],
  // Which Foundations section documents each token, by name.
  tokens: [
    [/^(viz)-/, 'foundations.html#data-colours'],
    [/^(font|line-height|letter-spacing)/, 'foundations.html#typography'],
    [/^(space|container|breakpoint|gutter|grid)/, 'foundations.html#spacing'],
    [/^(radius|border-width|shadow|z-|opacity|blur|aspect)/, 'foundations.html#shape'],
    [/^(duration|ease)/, 'foundations.html#motion'],
    [/^(icon)/, 'foundations.html#icons'],
    [/./, 'foundations.html#colour'],
  ],
};
