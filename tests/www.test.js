// Checks www/ as it goes into the app. Run `npm run build` first.
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const WWW = path.join(__dirname, '..', 'www');
const read = file => fs.readFileSync(path.join(WWW, file), 'utf8');
const pages = fs.readdirSync(WWW, { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.html'));
const catalog = require(path.join(WWW, 'wasm', 'stepgraph.js'))()
  .then(core => JSON.parse(core.ccall('stepgraph_catalog', 'string', [], [])));

test('every file a page links to is in the app', () => {
  for (const page of pages) {
    const links = [...read(page).matchAll(/\b(?:src|href|data-src|data-href)="([^"]+)"/g)].map(m => m[1]);
    const next = /"next":\{"href":"([^"]+)"/.exec(read(page));
    for (const link of next ? [...links, next[1]] : links) {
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
    if (!['index.html', 'start.html'].includes(page)) assert.match(html, /Content-Security-Policy" content="default-src 'self'/, page);
  }
  for (const css of fs.readdirSync(WWW).filter(f => f.endsWith('.css'))) {
    assert.doesNotMatch(read(css), /url\(["']?(?:https?:)?\/\/|@import/, css);
  }
});

test('every algorithm has a lesson on the home screen, in both languages', async () => {
  const ids = (await catalog).map(a => a.id).sort();
  assert.strictEqual(ids.length, 31);
  for (const home of ['home.html', 'ar/home.html']) {
    assert.deepStrictEqual([...read(home).matchAll(/data-lesson="([^"]+)"/g)].map(m => m[1]).sort(), ids, home);
  }
});

test('Arabic pages are right to left, and every screen has the tabs', () => {
  for (const page of pages.filter(p => !['index.html', 'start.html'].includes(p))) {
    assert.match(read(page), page.startsWith('ar/') ? /<html lang="ar" dir="rtl"/ : /<html lang="en"(?! dir)/, page);
    assert.strictEqual(read(page).split('class="studyTabs"').length, 2, page);
  }
});
