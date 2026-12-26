// Checks www/ as it goes into the app. Run `npm run build` first.
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const WWW = path.join(__dirname, '..', 'www');
const pages = ['index.html', 'app.html', 'ar/app.html'];
const read = file => fs.readFileSync(path.join(WWW, file), 'utf8');

test('every file a page links to is in the app', () => {
  for (const page of pages) {
    for (const [, link] of read(page).matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      if (/^(#|https:|data:)/.test(link)) continue;
      const file = path.join(WWW, path.dirname(page), link.split(/[?#]/)[0]);
      assert.ok(fs.existsSync(file) && fs.statSync(file).isFile(), `${page} links to ${link}, which is missing`);
    }
  }
});

test('nothing is loaded from the internet', () => {
  for (const page of pages) {
    const html = read(page);
    assert.doesNotMatch(html, /<(?:script|img|iframe|source)[^>]+src="(?:https?:)?\/\//, page);
    assert.doesNotMatch(html, /<link[^>]+href="(?:https?:)?\/\//, page);
  }
  for (const css of ['style.css', 'shell.css']) assert.doesNotMatch(read(css), /url\(["']?(?:https?:)?\/\/|@import/, css);
});

test('the simulator pages block other hosts', () => {
  for (const page of ['app.html', 'ar/app.html']) assert.match(read(page), /Content-Security-Policy" content="default-src 'self'/);
});

test('the core lists all 27 algorithms', async () => {
  const core = await require(path.join(WWW, 'wasm', 'stepgraph.js'))();
  assert.strictEqual(JSON.parse(core.ccall('stepgraph_catalog', 'string', [], [])).length, 27);
});
