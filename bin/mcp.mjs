// xsenze mcp: a Model Context Protocol server on stdin and stdout, so an AI coding tool can look up the kit's parts,
// read their markup and settings, find icons and tokens, and check a page before it hands it back.
// It reads dist/registry, dist/tokens and dist/icons from this package: it works offline and needs nothing else.
// Messages are JSON-RPC 2.0, one per line. Only the answers go to stdout; anything else goes to stderr.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const TYPES = ['component', 'section', 'screen', 'page'];

export function serve({ cat, check, dist }) {
  const json = (file) => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
  const index = json('registry/index.json');
  const byName = new Map(index.items.map((i) => [i.name, i]));
  let iconTags = null;
  let tokens = null;

  const head = (files) => [...files.css.map((f) => `<link rel="stylesheet" href="${f}">`), ...files.js.map((f) => `<script src="${f}" defer></script>`)].join('\n');
  const words = (q) => String(q || '').toLowerCase().split(/[^a-z0-9₹]+/).filter(Boolean);
  const closest = (name) => {
    const stem = name.split('-')[0];
    return index.items.filter((i) => i.name.startsWith(stem) || (name.length > 2 && i.name.includes(name))).slice(0, 8).map((i) => i.name);
  };

  const tools = [
    {
      name: 'get_setup',
      title: 'Set up the Xsenze UI Kit',
      description: 'Start here. How to build pages with the Xsenze UI Kit: the files to load (CDN links for this version), the optional packs, how classes, data attributes, tokens and themes work, and the checks to run. Call it once before writing markup.',
      inputSchema: { type: 'object', properties: {} },
      run: () =>
        [
          `Xsenze UI Kit ${index.version}`,
          '',
          'Every page loads these in <head>:',
          '```html',
          head(index.setup),
          '```',
          '',
          'Optional packs, only on pages that use them (each part says which it needs):',
          ...Object.entries(index.files)
            .filter(([k]) => k !== 'core')
            .map(([k, f]) => `- ${k}: ${f.join(', ')}`),
          '',
          'How to work: search_parts to find a part, get_part for its markup and settings, then copy the markup and change the words. find_icons and get_tokens for icon names and CSS variables. check_page on the finished HTML.',
          '',
          index.guide,
        ].join('\n'),
    },
    {
      name: 'search_parts',
      title: 'Search the kit',
      description: 'Search the components, sections, app screens and whole pages of the Xsenze UI Kit by words (such as "pricing", "date picker", "chat", "dashboard"). Returns names to pass to get_part, with a line about each and the optional files it needs.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Words to look for. Leave empty to list everything of the type.' },
          type: { type: 'string', enum: TYPES, description: 'Only this kind of part.' },
          limit: { type: 'integer', minimum: 1, maximum: 100, description: 'How many to return (20 when not given).' },
        },
      },
      run: ({ query = '', type, limit = 20 }) => {
        const ws = words(query);
        const score = (i) => {
          const name = i.name.toLowerCase();
          const title = i.title.toLowerCase();
          const rest = `${i.family} ${i.description} ${i.type}`.toLowerCase();
          let s = 0;
          let hits = 0;
          for (const w of ws) {
            const at = name === w ? 12 : name.includes(w) ? 6 : title.includes(w) ? 4 : rest.includes(w) ? 1 : 0;
            if (at) hits++;
            s += at;
          }
          return { s, hits };
        };
        let found = index.items.filter((i) => !type || i.type === type).map((i) => ({ i, ...score(i) }));
        if (ws.length) {
          const all = found.filter((f) => f.hits === ws.length);
          found = (all.length ? all : found.filter((f) => f.hits)).sort((a, b) => b.hits - a.hits || b.s - a.s);
        }
        const n = Math.min(Math.max(1, Number(limit) || 20), 100);
        if (!found.length) return `Nothing matches "${query}". Try fewer or other words, or search without a type.`;
        const lines = found.slice(0, n).map(({ i }) => `- ${i.name} (${i.type}, ${i.family}): ${i.description}${i.needs.length ? ` [needs ${i.needs.join(', ')}]` : ''}`);
        return `${found.length} found${found.length > n ? `, the first ${n} shown` : ''}. Pass a name to get_part.\n\n${lines.join('\n')}`;
      },
    },
    {
      name: 'get_part',
      title: 'Get a part',
      description: 'The markup of one component, section, app screen or whole page, by the name search_parts gives (such as "accordion", "hero-3", "pricing-1" or "school"): the files to load, and for components every example with its settings, attributes, events and keyboard notes.',
      inputSchema: { type: 'object', properties: { name: { type: 'string', description: 'The part\'s name.' } }, required: ['name'] },
      run: ({ name = '' }) => {
        const key = String(name).trim().toLowerCase();
        if (!byName.has(key)) {
          const near = closest(key);
          throw new Error(`There is no part called ${key}.${near.length ? ` Did you mean ${near.join(', ')}?` : ' Use search_parts to find one.'}`);
        }
        const p = json(`registry/${key}.json`);
        const top = [`# ${p.title} (${p.name})`, '', `${p.type}, ${p.family}. ${p.description}`, '', `Load in <head>${p.needs.length ? ` (it needs ${p.needs.join(', ')} as well as the main files)` : ''}:`, '```html', head(p.files), '```', '', `Page with live previews: ${p.docs}`, ''];
        if (p.guide) return [...top, p.guide.replace(/^# .*\n+(?:.*Page with live previews: \S+\n+)?/, '')].join('\n');
        return [...top, p.type === 'page' ? 'The whole page:' : 'Markup (put it inside <main>, or where the page needs it):', '```html', p.html, '```', '', 'Change the words and pictures to your own before you publish.'].join('\n');
      },
    },
    {
      name: 'find_icons',
      title: 'Find icons',
      description: 'Find icon names by what they show or mean (such as "money", "calendar", "warning"). Icons are drawn with <i data-xz-icon="name"></i>. Says which are built into the main script and which need the icons file.',
      inputSchema: {
        type: 'object',
        properties: { query: { type: 'string', description: 'Words for what the icon shows or means.' }, limit: { type: 'integer', minimum: 1, maximum: 200, description: 'How many to return (40 when not given).' } },
        required: ['query'],
      },
      run: ({ query = '', limit = 40 }) => {
        if (!iconTags) {
          const file = path.join(dist, 'icons', 'tags.json');
          iconTags = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
        }
        const built = new Set(cat.icons);
        const ws = words(query);
        const names = [...new Set([...cat.icons, ...(cat.iconsAll || [])])];
        const found = names
          .map((n) => {
            const tags = (iconTags[n] || []).join(' ').toLowerCase();
            let s = 0;
            for (const w of ws) s += n === w ? 10 : n.includes(w) ? 4 : tags.includes(w) ? 1 : -100;
            return { n, s: s + (built.has(n) ? 2 : 0) };
          })
          .filter((x) => x.s > 0)
          .sort((a, b) => b.s - a.s);
        if (!found.length) return `No icon matches "${query}". Try a plainer word, such as "user", "arrow" or "file".`;
        const n = Math.min(Math.max(1, Number(limit) || 40), 200);
        const inMain = found.slice(0, n).filter((x) => built.has(x.n));
        const extra = found.slice(0, n).filter((x) => !built.has(x.n));
        return [
          `Draw one with <i data-xz-icon="name"></i>; add data-size="sm" or "lg" for other sizes.`,
          inMain.length ? `\nBuilt into the main script: ${inMain.map((x) => x.n).join(', ')}` : '',
          extra.length ? `\nIn the full set (load ${index.cdn}/xsenze-icons.min.js on the page): ${extra.map((x) => x.n).join(', ')}` : '',
        ].join('');
      },
    },
    {
      name: 'get_tokens',
      title: 'Get design tokens',
      description: 'The CSS variables (tokens) for colour, type, space, corners, shadows and motion, with their light and dark values. Use these in your own CSS instead of typing colours or sizes.',
      inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Only tokens whose name has these words (such as "text", "space", "radius", "brand").' } } },
      run: ({ query = '' }) => {
        if (!tokens) tokens = json('tokens/tokens.json');
        const ws = words(query);
        const hit = (n) => ws.every((w) => n.includes(w));
        const theme = Object.keys(tokens.light || {}).filter(hit).map((n) => `--xz-${n}: ${tokens.light[n]}${tokens.dark && tokens.dark[n] !== tokens.light[n] ? `  (dark: ${tokens.dark[n]})` : ''}`);
        const core = Object.keys(tokens.core || {}).filter(hit).map((n) => `--xz-${n}: ${tokens.core[n]}`);
        if (!theme.length && !core.length) return `No token has "${query}" in its name. Try text, surface, accent, space, radius, font or shadow.`;
        return [
          'Use them as var(--xz-name). Theme tokens change with data-theme="light" or "dark"; prefer them for colour.',
          theme.length ? `\nTheme tokens:\n${theme.join('\n')}` : '',
          core.length ? `\nCore tokens:\n${core.join('\n')}` : '',
          `\nAll tokens in the Design Tokens format: ${index.tokens.dtcg}`,
        ]
          .filter(Boolean)
          .join('\n');
      },
    },
    {
      name: 'check_page',
      title: 'Check a page',
      description: 'Check HTML written with the kit: class names the kit does not have (with the right one), unknown icons, pictures without alt text, fields without labels, buttons and links without words, repeated or missing ids, inline colours below AA contrast, and kit files the page uses but does not load. Give the HTML, or the path of a file.',
      inputSchema: {
        type: 'object',
        properties: { html: { type: 'string', description: 'The HTML to check: a whole page or a part.' }, path: { type: 'string', description: 'Or the path of an HTML file to check.' } },
      },
      run: ({ html, path: file }) => {
        let text = html;
        if (!text && file) {
          if (!fs.existsSync(file)) throw new Error(`${file} does not exist.`);
          text = fs.readFileSync(file, 'utf8');
        }
        if (!text) throw new Error('Give the HTML to check, or the path of a file.');
        const found = check(text);
        if (!found.length) return 'No problems found.';
        const errors = found.filter((f) => f.level === 'error').length;
        return `${found.length} to look at (${errors} error${errors === 1 ? '' : 's'}):\n${found.map((f) => `line ${f.line} ${f.level}: ${f.text}`).join('\n')}`;
      },
    },
  ];
  const byTool = new Map(tools.map((t) => [t.name, t]));

  const send = (msg) => process.stdout.write(`${JSON.stringify(msg)}\n`);
  const handle = (msg) => {
    if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') return msg && msg.id != null ? { jsonrpc: '2.0', id: msg.id, error: { code: -32600, message: 'Invalid request' } } : null;
    const { id, method, params = {} } = msg;
    if (id === undefined || id === null) return null; // a notification, such as notifications/initialized
    const ok = (result) => ({ jsonrpc: '2.0', id, result });
    const bad = (code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
    switch (method) {
      case 'initialize':
        return ok({
          protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: 'xsenze', title: 'Xsenze UI Kit', version: index.version },
          instructions: `The Xsenze UI Kit ${index.version}: plain HTML parts with xz- classes and data-xz- attributes, no build step. Call get_setup once, then search_parts and get_part for each part you need, copy its markup, and run check_page on the result.`,
        });
      case 'ping':
        return ok({});
      case 'tools/list':
        return ok({ tools: tools.map(({ run, ...t }) => ({ ...t, annotations: { readOnlyHint: true, openWorldHint: false } })) });
      case 'tools/call': {
        const tool = byTool.get(params.name);
        if (!tool) return bad(-32602, `Unknown tool: ${params.name}`);
        try {
          return ok({ content: [{ type: 'text', text: tool.run(params.arguments || {}) }] });
        } catch (e) {
          return ok({ content: [{ type: 'text', text: e.message }], isError: true });
        }
      }
      default:
        return bad(-32601, `Method not found: ${method}`);
    }
  };

  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', (line) => {
    if (!line.trim()) return;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
      return;
    }
    if (Array.isArray(msg)) {
      const out = msg.map(handle).filter(Boolean);
      if (out.length) send(out);
    } else {
      const out = handle(msg);
      if (out) send(out);
    }
  });
  rl.on('close', () => process.exit(0));
  process.stderr.write(`Xsenze UI Kit ${index.version} MCP server: ${index.items.length} parts, waiting on stdin.\n`);
}
