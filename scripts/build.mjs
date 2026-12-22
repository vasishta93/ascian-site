// Builds the deployable static site from src/:
//   /<page>.html  from src/pages/*.js (through the page shell)
//   /styles.css   from the CSS partials listed in scripts/css-order.js
//   /script.js    from src/scripts/site.js
// `--check` builds in memory and fails if any committed output differs (drift guard).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { cssOrder } from './css-order.js';
import { pages } from '../src/pages/index.pages.js';
import { pageDocument } from '../src/shells/page/page.js';
import { generated as storyFiles } from './gen-stories.mjs';
import { renderGraph } from './graph.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (p) => join(root, 'src', p);
const check = process.argv.includes('--check');
const outputs = {};

// Pages
for (const p of Object.values(pages)) {
  outputs[p.meta.file] = pageDocument({ ...p.meta, main: p.main() });
}

// CSS
const banner = '/* Generated from src/ by `npm run build`. Edit the partials in src/, not this file. */\n';
outputs['styles.css'] = banner + cssOrder
  .map((f) => `\n/* ===== ${f}.css ===== */\n` + readFileSync(src(`${f}.css`), 'utf8').trim() + '\n')
  .join('');

// Storybook stylesheet entry mirrors the same order
const sbEntry = readFileSync(src('styles/index.css'), 'utf8').split('*/')[0] + '*/\n' +
  cssOrder.map((f) => `@import '../${f}.css';`).join('\n').replaceAll("'../styles/", "'./") + '\n';
outputs['src/styles/index.css'] = sbEntry;

// JS
const siteJs = readFileSync(src('scripts/site.js'), 'utf8').replace('export function', 'function');
outputs['script.js'] = `// Generated from src/scripts/site.js by \`npm run build\`. Do not edit directly.\n(function () {\n  'use strict';\n${siteJs}\n  initSite(document);\n})();\n`;

// Generated section/page stories
Object.assign(outputs, storyFiles);

// Generated inventory block inside DESIGN-SYSTEM.md
if (existsSync(join(root, 'DESIGN-SYSTEM.md'))) outputs['DESIGN-SYSTEM.md'] = renderGraph(readFileSync(join(root, 'DESIGN-SYSTEM.md'), 'utf8'));

let drift = 0;
for (const [file, content] of Object.entries(outputs)) {
  const path = join(root, file);
  const current = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (check) {
    if (current !== content) { drift++; console.error(`✗ ${file} is out of date — run npm run build`); }
  } else if (current !== content) {
    writeFileSync(path, content);
    console.log(`wrote ${file}`);
  }
}
if (check) {
  if (drift) process.exit(1);
  console.log(`✓ ${Object.keys(outputs).length} generated files match src/`);
}
