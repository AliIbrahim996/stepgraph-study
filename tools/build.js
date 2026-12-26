// Builds www/, the web part of the app, from the pinned Stepgraph in vendor/stepgraph and app/.
//
//   node tools/build.js
//
// The pages keep Stepgraph's own markup. This script takes out what only a website needs (search
// tags, links to pages the app does not have) and stops if the markup it expects has changed, so
// a new Stepgraph version cannot silently break the app.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const SITE = path.join(ROOT, 'vendor', 'stepgraph', 'web');
const APP = path.join(ROOT, 'app');
const OUT = path.join(ROOT, 'www');

// Nothing may be loaded from, or sent to, another host. The core is inlined in stepgraph.js as a
// data: address.
const POLICY = "default-src 'self' data: blob: 'unsafe-inline' 'wasm-unsafe-eval'; connect-src 'self' data: blob:; object-src 'none'; form-action 'none'";

function stop(message) {
  console.error(message);
  process.exit(1);
}

function replaceOnce(html, pattern, replacement, what, page) {
  const found = html.match(new RegExp(pattern.source, pattern.flags + 'g')) || [];
  if (found.length !== 1) stop(`${page}: expected ${what} once, found it ${found.length} times. Did Stepgraph's markup change?`);
  return html.replace(pattern, () => replacement);
}

// `base` is the way from the page back to www/ ('' or '../').
function appPage(html, page, base) {
  const change = (pattern, replacement, what) => { html = replaceOnce(html, pattern, replacement, what, page); };
  change(/<!-- seo:[\s\S]*?<!-- \/seo -->/, '', 'the search tags');
  change(/<meta name="viewport"[^>]*>/, '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    + `  <meta http-equiv="Content-Security-Policy" content="${POLICY}">`, 'the viewport tag');
  change(/<title>[^<]*<\/title>/, '<title>Stepgraph Study</title>', 'the title');
  change(/\s*<meta name="description"[^>]*>/, '', 'the description');
  change(/<a class="brand" href="[^"]*"/, '<a class="brand" href="#"', 'the logo link');
  change(/\s*<a href="learn\/"[^>]*>[^<]*<\/a>/, '', 'the Learn tab');
  change(/<\/head>/, `  <link rel="stylesheet" href="${base}shell.css">\n</head>`, 'the end of the head');
  change(/<\/body>/, `  <script src="${base}shell.js"></script>\n</body>`, 'the end of the body');
  return html.replace(/((?:src|href)="[^"?]+)\?v=[0-9a-f]+"/g, '$1"');
}

if (!fs.existsSync(path.join(SITE, 'app.html'))) stop('vendor/stepgraph is empty. Run: git submodule update --init');
if (!fs.existsSync(path.join(SITE, 'wasm', 'stepgraph.js'))) stop('The C++ core is not built. See "Build" in README.md.');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'ar'), { recursive: true });

for (const item of ['style.css', 'favicon.svg', 'apple-touch-icon.png', 'fonts', 'wasm/stepgraph.js']) {
  fs.cpSync(path.join(SITE, item), path.join(OUT, item), { recursive: true });
}
const pages = [['app.html', ''], ['ar/app.html', '../']];
for (const [page, base] of pages) {
  const html = appPage(fs.readFileSync(path.join(SITE, page), 'utf8'), page, base);
  fs.writeFileSync(path.join(OUT, page), html);
  // Copy exactly the scripts the page loads.
  for (const [, script] of html.matchAll(/<script src="(?:\.\.\/)?(js\/[^"]+)"/g)) {
    fs.cpSync(path.join(SITE, script), path.join(OUT, script));
  }
}
for (const file of fs.readdirSync(APP)) fs.cpSync(path.join(APP, file), path.join(OUT, file), { recursive: true });

const size = fs.readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter(f => f.isFile()).reduce((sum, f) => sum + fs.statSync(path.join(f.parentPath, f.name)).size, 0);
console.log(`www/ is ready: ${(size / 1024 / 1024).toFixed(1)} MB`);
