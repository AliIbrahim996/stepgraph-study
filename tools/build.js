// Builds www/, the web part of the app, from the pinned Stepgraph in vendor/stepgraph and app/.
//
//   node tools/build.js            the app
//   node tools/build.js --device   the app, starting with the test in tests/device/
//
// The simulator and the lessons are Stepgraph's own pages. This script takes out what only a
// website needs (search tags, header, breadcrumbs) and puts the app's bar and tabs around the
// rest. It stops if the markup it expects has changed, so a new Stepgraph version cannot silently
// break the app.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const TEXT = require('../app/text.js');
const { version } = require('../package.json');

const ROOT = path.join(__dirname, '..');
const SITE = path.join(ROOT, 'vendor', 'stepgraph', 'web');
const APP = path.join(ROOT, 'app');
const OUT = path.join(ROOT, 'www');
const LANGUAGES = [{ code: 'en', dir: '' }, { code: 'ar', dir: 'ar/' }];

// Nothing may be loaded from, or sent to, another host. The core is inlined in stepgraph.js as a
// data: address.
const POLICY = "default-src 'self' data: blob: 'unsafe-inline' 'wasm-unsafe-eval'; connect-src 'self' data: blob:; object-src 'none'; form-action 'none'";
const HEAD_TAGS = `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${POLICY}">`;

function stop(message) {
  console.error(message);
  process.exit(1);
}

const read = file => fs.readFileSync(path.join(SITE, file), 'utf8');
function write(file, text) {
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), text);
}
// The way from a page back to www/: '' for home.html, '../../' for learn/x/index.html.
const baseOf = page => '../'.repeat(page.split('/').length - 1);

function find(html, pattern, what, page) {
  const found = [...html.matchAll(new RegExp(pattern.source, pattern.flags.replace('g', '') + 'g'))];
  if (found.length !== 1) stop(`${page}: expected ${what} once, found it ${found.length} times. Did Stepgraph's markup change?`);
  return found[0];
}
function replaceOnce(html, pattern, replacement, what, page) {
  const found = find(html, pattern, what, page);
  return html.slice(0, found.index) + replacement + html.slice(found.index + found[0].length);
}

// Phones open files, not folders: learn/x/ becomes learn/x/index.html. The ?v= stamps are for
// browser caches, which the app does not have.
const localLinks = html => html
  .replace(/(learn\/[a-z0-9-]+\/)(?=["#])/g, '$1index.html')
  .replace(/((?:src|href)="[^"?]+)\?v=[0-9a-f]+"/g, '$1"');

// ---- The bar and the tabs around every screen

const ICONS = {
  home: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z M4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3" />',
  simulator: '<circle cx="5" cy="6" r="2.4" /><circle cx="19" cy="9" r="2.4" /><circle cx="9" cy="19" r="2.4" /><path d="M7.4 6.5l9.2 2M5.7 8.3l2.6 8.4M17.4 10.8l-6.7 6.6" />',
  uses: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />',
  settings: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9" /><circle cx="16" cy="7" r="2.6" /><circle cx="8" cy="17" r="2.6" />',
};
const bar = (L, title) => `<button type="button" class="barBack" aria-label="${L.back}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
    <p class="barTitle">${title}</p>`;

function tabs(L, home) {
  const tab = (id, href, label) => `<a href="${href}" data-tab="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[id]}</svg>${label}</a>`;
  return `<nav class="studyTabs" aria-label="${L.screens}">
    ${tab('home', `${home}home.html`, L.learn)}
    ${tab('simulator', `${home}app.html#simulator`, L.simulator)}
    ${tab('uses', `${home}app.html#uses`, L.uses)}
    ${tab('settings', `${home}settings.html`, L.settings)}
  </nav>`;
}
// What every screen ends with.
const ending = (L, page, dir, scripts = []) => `  ${tabs(L, `${baseOf(page)}${dir}`)}
${['capacitor.js', 'shell.js', ...scripts].map(s => `  <script src="${baseOf(page)}${s}"></script>`).join('\n')}
</body>`;

// ---- The app's own pages

// Stepgraph's script that applies the saved theme before the page paints.
const themeScript = page => find(read(page), /<script>\s*\/\/ Apply the theme[\s\S]*?<\/script>/, 'the theme script', page)[0];

function appPage({ page, lang, dir, screen, title, styles = [], main, scripts }) {
  const base = baseOf(page);
  return `<!doctype html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''} data-theme="dark">
<head>
  <meta charset="utf-8">
  ${HEAD_TAGS}
  <title>Stepgraph Study</title>
  ${themeScript('app.html')}
${['style.css', ...styles, 'shell.css'].map(s => `  <link rel="stylesheet" href="${base}${s}">`).join('\n')}
</head>
<body class="${screen === 'lesson' ? 'landing learn studyLesson' : screen === 'quiz' ? 'landing learn studyLesson studyQuiz' : `study${screen[0].toUpperCase()}${screen.slice(1)}`}" data-screen="${screen}">
  <header class="top">
    ${bar(TEXT[lang], title)}
  </header>
${main}
${ending(TEXT[lang], page, dir, scripts)}
</html>
`;
}

// The chapters and lessons, from the course drawer of a lesson page.
function readCourse(dir) {
  const page = `${dir}learn/breadth-first-search/index.html`;
  const list = find(read(page), /<ol class="courseList">([\s\S]*?)<\/ol>\s*<div class="courseFoot">/, 'the course list', page)[1];
  return list.split('<li class="courseChapter">').slice(1).map(chapter => ({
    number: find(chapter, /<p class="courseChapterName"><span>(\d+)<\/span>/, 'the chapter number', page)[1],
    name: find(chapter, /<p class="courseChapterName"><span>\d+<\/span> ([^<]+)<\/p>/, 'the chapter name', page)[1],
    lessons: [...chapter.matchAll(/<a href="[^"]*learn\/([a-z0-9-]+)\/" data-lesson="([^"]+)" data-steps="(\d+)"[^>]*><span class="courseName">(.*?)<\/span><span class="courseCount">([^<]*)</g)]
      .map(([, slug, id, steps, name, count]) => ({ slug, id, steps, name, count })),
  }));
}

// Where the home screen and a lesson show the last score of a quiz. shell.js fills it in.
const scorePlace = (L, id) => `<span class="studyScore" data-quiz-score="${id}" data-label="${L.quiz}" hidden></span>`;

function homePage({ code, dir }, course) {
  const L = TEXT[code], page = `${dir}home.html`;
  const chapters = course.map(c => `    <section class="studyChapter">
      <h2><span>${c.number}</span> ${c.name}</h2>
      <ol>
${c.lessons.map(l => `        <li><a href="learn/${l.slug}/index.html" data-lesson="${l.id}" data-steps="${l.steps}"><span class="studyName">${l.name}</span>${scorePlace(L, l.id)}<span class="studyCount">${l.count}</span></a></li>`).join('\n')}
      </ol>
    </section>`).join('\n');
  write(page, appPage({
    page, lang: code, dir, screen: 'home', title: 'Stepgraph Study',
    main: `  <main class="studyMain">
    <div class="studyIntro">
      <h1>${L.tagline}</h1>
      <p>${L.offline}</p>
    </div>
${chapters}
  </main>`,
    scripts: [...(code === 'ar' ? ['js/ar.js'] : []), 'js/i18n.js', 'home.js'],
  }));
}

function settingsPage({ code, dir }) {
  const L = TEXT[code], page = `${dir}settings.html`;
  const language = (id, name, href) => `<button type="button" lang="${id}" data-language="${id}" data-href="${href}" aria-pressed="${id === code}">${name}</button>`;
  const theme = (id, name) => `<button type="button" data-theme-choice="${id}" aria-pressed="false">${name}</button>`;
  write(page, appPage({
    page, lang: code, dir, screen: 'settings', title: L.settings,
    main: `  <main class="studyMain">
    <section class="studySetting">
      <h2>${L.language}</h2>
      <div class="studyChoice">${language('en', 'English', `${baseOf(page)}settings.html`)}${language('ar', 'العربية', `${baseOf(page)}ar/settings.html`)}</div>
    </section>
    <section class="studySetting">
      <h2>${L.theme}</h2>
      <div class="studyChoice">${theme('system', L.themeSystem)}${theme('light', L.themeLight)}${theme('dark', L.themeDark)}</div>
    </section>
    <section class="studySetting">
      <h2>${L.progress}</h2>
      <p>${L.progressNote}</p>
      <button type="button" id="reset" data-label="${L.reset}" data-sure="${L.resetSure}" data-done="${L.resetDone}">${L.reset}</button>
    </section>
    <section class="studySetting">
      <h2>${L.about}</h2>
      <p>${L.aboutText}</p>
      <p>${L.version} <span dir="ltr">${version}</span></p>
      <p><a href="https://github.com/AliIbrahim996/stepgraph-study/issues/new" target="_blank" rel="noopener">${L.bug}</a></p>
    </section>
  </main>`,
    scripts: ['settings.js'],
  }));
}

// ---- Stepgraph's pages

// A Learn page: the lesson first, then its article as further reading.
function lessonPage({ code, dir }, lesson) {
  const L = TEXT[code];
  const page = `${dir}learn/${lesson.slug}/index.html`;
  let article = find(read(page), /<article class="learnPage">[\s\S]*<\/article>/, 'the article', page)[0];
  const cut = (pattern, what) => { article = replaceOnce(article, pattern, '', what, page); };
  cut(/\s*<p class="eyebrow">[^<]*<\/p>/, 'the category');
  cut(/\s*<h1>[\s\S]*?<\/h1>/, 'the page heading');
  const answer = find(article, /\s*<p class="answer">[\s\S]*?<\/p>/, 'the short answer', page)[0];
  cut(/\s*<p class="answer">[\s\S]*?<\/p>/, 'the short answer');
  const invite = `<a class="quizInvite" href="quiz.html"><span><b>${L.quizInvite}</b><small>${L.quizLength}</small> ${scorePlace(L, lesson.id)}</span><span class="button primary">${L.quizStart}</span></a>\n      `;
  article = replaceOnce(article, /<div class="ctas">/, `${invite}${answer.trim()}\n      <div class="ctas">`, 'the buttons', page);
  write(page, localLinks(appPage({
    page, lang: code, dir, screen: 'lesson', title: lesson.name, styles: ['landing.css', 'lesson.css'],
    main: `  <main>\n    ${article}\n  </main>`,
  })));
}

// The quiz of a lesson. Its scene sits in the same stage as the lesson's, styled by lesson.css.
function quizPage({ code, dir }, lesson, quiz) {
  const L = TEXT[code], page = `${dir}learn/${lesson.slug}/quiz.html`;
  const data = {
    quiz: quizTools.pageData(lesson.id, quiz, code),
    text: {
      count: L.quizCount, kindConcept: L.quizConcept, kindNext: L.quizNext, right: L.quizRight, wrong: L.quizWrong,
      next: L.quizNextButton, finish: L.quizFinish, score: L.quizScore, allRight: L.quizAllRight, good: L.quizGood, again: L.quizAgain,
    },
  };
  write(page, appPage({
    page, lang: code, dir, screen: 'quiz', title: L.quizTitle.replace('{name}', lesson.name), styles: ['landing.css', 'lesson.css'],
    main: `  <main>
    <div class="learnPage"><section class="lesson">
      <div class="lessonStage" id="quizStage" hidden>
        <iframe class="lessonScene" id="quizScene" title="${L.quizNext}" tabindex="-1" data-src="${baseOf(page)}${dir}app.html?embed=lesson"></iframe>
        <p class="lessonFallback" id="quizFallback">${L.quizFallback}</p>
        <button type="button" class="lessonReplay" id="quizReplay" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" /></svg>${L.quizReplay}</button>
      </div>
      <div class="quizBar" aria-hidden="true"><span id="quizBar"></span></div>
      <div class="lessonCard" id="quizCard">
        <p class="lessonMeta"><span class="lessonCount" id="quizCount"></span> <span class="lessonTag" id="quizKind"></span></p>
        <h2 id="quizAsk" tabindex="-1"></h2>
        <ol class="quizChoices" id="quizChoices"></ol>
        <p class="quizWhy" id="quizWhy" role="status"></p>
        <button type="button" class="button primary" id="quizNext" hidden></button>
      </div>
      <div class="lessonCard" id="quizResult" hidden>
        <h2 id="quizScore" tabindex="-1"></h2>
        <p id="quizNote"></p>
        <button type="button" class="button primary" id="quizRetry">${L.quizRetry}</button>
        <a class="button" href="index.html">${L.quizLesson}</a>
      </div>
    </section></div>
  </main>
  <script type="application/json" id="quizData">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`,
    scripts: ['quiz.js'],
  }));
}

function simulatorPage({ code, dir }) {
  const L = TEXT[code], page = `${dir}app.html`;
  let html = read(page);
  const change = (pattern, replacement, what) => { html = replaceOnce(html, pattern, replacement, what, page); };
  change(/<!-- seo:[\s\S]*?<!-- \/seo -->/, '', 'the search tags');
  change(/<meta name="viewport"[^>]*>/, HEAD_TAGS, 'the viewport tag');
  change(/<title>[^<]*<\/title>/, '<title>Stepgraph Study</title>', 'the title');
  change(/\s*<meta name="description"[^>]*>/, '', 'the description');
  change(/<a class="brand" href="[^"]*"/, '<a class="brand" href="#"', 'the logo link');
  change(/\s*<a href="learn\/"[^>]*>[^<]*<\/a>/, '', 'the Learn tab');
  change(/\s*<footer class="foot" id="footer">[\s\S]*?<\/footer>/, '\n  <footer id="footer" hidden></footer>', 'the footer');
  change(/<header class="top">/, `<header class="top">\n    ${bar(L, L.simulator)}`, 'the header');
  change(/<body>/, '<body class="studySimulator" data-screen="simulator">', 'the body tag');
  change(/<\/head>/, `  <link rel="stylesheet" href="${baseOf(page)}shell.css">\n</head>`, 'the end of the head');
  change(/<\/body>/, ending(L, page, dir), 'the end of the body');
  write(page, localLinks(html));
}

// ---- Build

if (!fs.existsSync(path.join(SITE, 'app.html'))) stop('vendor/stepgraph is empty. Run: git submodule update --init');
if (!fs.existsSync(path.join(SITE, 'wasm', 'stepgraph.js'))) stop('The C++ core is not built. See "Build" in README.md.');
const quizTools = require('./quizzes.js'); // reads the Stepgraph files checked above
for (const key of new Set([...Object.keys(TEXT.en), ...Object.keys(TEXT.ar)])) {
  if (!TEXT.en[key] || !TEXT.ar[key]) stop(`app/text.js: "${key}" is missing in one language`);
}

async function build() {
  const quizzes = quizTools.load(), core = await quizTools.loadCore();
  const missing = core.ids.filter(id => !quizzes[id]);
  if (missing.length) stop(`These algorithms have no quiz: ${missing.join(', ')}. See quizzes/README.md.`);
  const wrong = Object.entries(quizzes).flatMap(([id, quiz]) => quizTools.problems(id, quiz, core));
  if (wrong.length) stop(`The quizzes have problems:\n  ${wrong.join('\n  ')}`);

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);

  const algorithms = fs.readdirSync(path.join(SITE, 'learn'), { withFileTypes: true }).filter(f => f.isDirectory()).length;
  for (const language of LANGUAGES) {
    const course = readCourse(language.dir);
    const lessons = course.flatMap(c => c.lessons);
    if (lessons.length !== algorithms) stop(`${language.code}: the course lists ${lessons.length} lessons, but Stepgraph has ${algorithms} Learn pages`);
    homePage(language, course);
    settingsPage(language);
    simulatorPage(language);
    for (const lesson of lessons) {
      lessonPage(language, lesson);
      quizPage(language, lesson, quizzes[lesson.id]);
    }
  }

  const files = () => fs.readdirSync(OUT, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => path.join(f.parentPath, f.name));

  for (const item of ['style.css', 'landing.css', 'lesson.css', 'fonts', 'wasm/stepgraph.js']) {
    fs.cpSync(path.join(SITE, item), path.join(OUT, item), { recursive: true });
  }
  // Copy exactly the scripts the pages load.
  const scripts = new Set(files().filter(f => f.endsWith('.html'))
    .flatMap(f => [...fs.readFileSync(f, 'utf8').matchAll(/<script src="(?:\.\.\/)*(js\/[^"]+)"/g)].map(m => m[1])));
  for (const script of scripts) fs.cpSync(path.join(SITE, script), path.join(OUT, script));
  for (const file of fs.readdirSync(APP)) if (file !== 'text.js') fs.cpSync(path.join(APP, file), path.join(OUT, file));
  fs.cpSync(path.join(ROOT, 'node_modules/@capacitor/core/dist/capacitor.js'), path.join(OUT, 'capacitor.js'));

  if (process.argv.includes('--device')) {
    fs.renameSync(path.join(OUT, 'index.html'), path.join(OUT, 'start.html'));
    fs.cpSync(path.join(ROOT, 'tests', 'device', 'index.html'), path.join(OUT, 'index.html'));
  }

  const size = files().reduce((sum, f) => sum + fs.statSync(f).size, 0);
  console.log(`www/ is ready${process.argv.includes('--device') ? ' with the device test' : ''}: ${(size / 1024 / 1024).toFixed(1)} MB`);
}

build().catch(error => stop(error.stack));
