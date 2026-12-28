// Reads the quizzes in quizzes/ and checks them, "what happens next?" answers included, against
// real runs of the core. The format is described in quizzes/README.md.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'quizzes');
const SITE = path.join(__dirname, '..', 'vendor', 'stepgraph', 'web');

// Stepgraph's own request builder and samples, so a quiz is checked on the run its scene shows.
global.window = global.window || {};
for (const script of ['i18n', 'request', 'samples']) require(path.join(SITE, 'js', `${script}.js`));
const { STEPGRAPH_REQUEST: REQUEST, STEPGRAPH_SAMPLES: SAMPLES, STEPGRAPH_I18N: I18N } = global.window;

const load = () => Object.fromEntries(fs.readdirSync(DIR).filter(f => f.endsWith('.js')).sort()
  .map(f => [path.basename(f, '.js'), require(path.join(DIR, f))]));

async function loadCore() {
  const core = await require(path.join(SITE, 'wasm', 'stepgraph.js'))();
  const catalog = JSON.parse(core.ccall('stepgraph_catalog', 'string', [], []));
  return { ids: catalog.map(a => a.id), run: text => JSON.parse(core.ccall('stepgraph_run', 'string', ['string'], [text])) };
}

function start(core, { algo, sample, source, target, options }) {
  const found = SAMPLES.find(s => s.id === (sample || 'basic'));
  if (!found) return { error: `there is no sample "${sample}"` };
  return core.run(REQUEST.requestText({
    algorithm: algo, graph: REQUEST.graphFromSample(found), options, usesGraph: Boolean(sample),
    source: source ?? found.source, target: target ?? found.target,
  }));
}

// What a question's real() can ask of a run.
function helpers(trace) {
  const nodes = step => trace.views[trace.steps[step].view || 0].nodes;
  const only = (places, what) => {
    if (places.length !== 1) throw new Error(`there is not one ${what}, but ${places.length}`);
    return places[0];
  };
  const CURRENT = trace.nodeStates.indexOf('current');
  return {
    // The part of a step's message that the pattern captures.
    read: (step, pattern) => {
      const match = trace.steps[step].msg.match(pattern);
      if (!match) throw new Error(`step ${step} does not say ${pattern}: "${trace.steps[step].msg}"`);
      return match[1] ?? match[0];
    },
    label: (step, vertex) => trace.steps[step].nl[only(nodes(step).flatMap((n, i) => (n.label === vertex ? [i] : [])), `vertex ${vertex}`)],
    panel: (step, i) => trace.steps[step].panels[i].items,
    current: step => nodes(step)[only(trace.steps[step].ns.flatMap((s, i) => (s === CURRENT ? [i] : [])), 'current vertex')].label,
  };
}

const ARABIC = /[\u0600-\u06ff]/;

// Everything wrong with one quiz, as a list of sentences.
function problems(id, quiz, core) {
  if (!core.ids.includes(id) || quiz.run.algo !== id) return [`${id}: the file name and run.algo must be the id of an algorithm`];
  const trace = start(core, quiz.run);
  if (trace.error) return [`${id}: the run fails: ${trace.error}`];
  const found = [];
  if (quiz.questions.length !== 5) found.push(`${id}: a quiz has 5 questions, this one has ${quiz.questions.length}`);
  if (!quiz.questions.some(q => q.kind === 'next')) found.push(`${id}: no "what happens next?" question`);
  quiz.questions.forEach((q, i) => found.push(...questionProblems(q, trace).map(what => `${id}, question ${i + 1}: ${what}`)));
  return found;
}

function questionProblems(q, trace) {
  const found = [];
  for (const language of ['en', 'ar']) {
    const { ask, choices = [], why } = q[language] || {};
    if (!ask || !why) return [`the ${language} text is incomplete`];
    if (choices.length < 3 || choices.some(c => !c) || new Set(choices).size !== choices.length) found.push(`needs 3 or more different ${language} choices`);
  }
  if (!ARABIC.test(q.ar.ask) || !ARABIC.test(q.ar.why)) found.push('the Arabic text is not Arabic');
  if (q.en.choices.length !== q.ar.choices.length) found.push('the languages have different numbers of choices');
  // Letters, numbers, O(log n) and words written in the picture are the same in both languages; other words are not.
  const at = trace.steps[q.kind === 'next' && trace.steps[q.pause] ? q.pause : 0];
  const inPicture = new Set([...trace.views[at.view || 0].nodes.map(n => n.label), ...at.nl]);
  q.en.choices.forEach((c, n) => { if (/[a-z]{2}/.test(c.replace(/O\([^)]*\)/g, '')) && !inPicture.has(c) && !ARABIC.test(q.ar.choices[n] || '')) found.push(`choice ${n + 1} is not translated`); });
  const marked = q.en.choices[q.answer];
  if (!marked) found.push('the answer is not one of the choices');

  if (q.kind === 'concept') return found;
  if (q.kind !== 'next') return [...found, `unknown kind "${q.kind}"`];
  if (!(Number.isInteger(q.pause) && Number.isInteger(q.to) && q.pause >= 0 && q.pause < q.to && q.to < trace.steps.length)) {
    return [...found, `steps ${q.pause} to ${q.to} are outside the run, which has ${trace.steps.length} steps`];
  }
  const { nodes } = trace.views[trace.steps[q.pause].view || 0], { labels = [], cols = [] } = q.focus || {};
  if (!q.focus) found.push('focus is missing; {} shows the whole picture');
  for (const label of labels) if (!nodes.some(n => n.label === label)) found.push(`focus: there is no "${label}" in the picture`);
  for (const col of cols) if (!nodes.some(n => n.x === col)) found.push(`focus: there is no column ${col} in the picture`);
  try {
    const real = q.real(helpers(trace));
    if (real !== marked) found.push(`the marked answer is "${marked}", but in the real run it is "${real}"`);
  } catch (error) {
    found.push(`real() fails: ${error.message}`);
  }
  return found;
}

// What the quiz page needs, in one language. Formulas in Arabic text are kept left to right.
// Stepgraph isolates formulas in Arabic text; numbers with a sign and points such as (45, 37.5) flip too.
const SIGNED = /\u2066[^\u2069]*\u2069|\([+-]?\d+(?:\.\d+)?, [+-]?\d+(?:\.\d+)?\)|(?<![\w)])[+-]\d+(?:\.\d+)?/g;
const leftToRight = text => I18N.isolate(text).replace(SIGNED, run => (run[0] === '\u2066' ? run : `\u2066${run}\u2069`));

function pageData(id, quiz, language) {
  const text = language === 'ar' ? leftToRight : String;
  return {
    id,
    run: quiz.run,
    questions: quiz.questions.map(q => ({
      kind: q.kind, answer: q.answer, pause: q.pause, to: q.to, focus: q.focus,
      ask: text(q[language].ask), choices: q[language].choices.map(text), why: text(q[language].why),
    })),
  };
}

module.exports = { load, loadCore, problems, pageData };
