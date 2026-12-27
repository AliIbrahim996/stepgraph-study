// Checks the quizzes against real runs of the core, and that the checker itself finds mistakes.
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { load, loadCore, problems, pageData } = require('../tools/quizzes.js');

const quizzes = load();
const core = loadCore();

test('every quiz is complete, and its answers match the real runs', async () => {
  assert.deepStrictEqual((await core).ids.filter(id => !quizzes[id]), [], 'every algorithm has a quiz');
  for (const [id, quiz] of Object.entries(quizzes)) assert.deepStrictEqual(problems(id, quiz, await core), []);
});

test('the checker finds mistakes', async () => {
  // A copy of the BFS quiz with question 3 (a "what happens next?" question) changed.
  const broken = change => {
    const questions = quizzes.bfs.questions.map(q => ({ ...q, en: { ...q.en }, ar: { ...q.ar } }));
    change(questions[2], questions);
    return { ...quizzes.bfs, questions };
  };
  const cases = [
    [q => { q.answer = 1; }, /the marked answer is "E", but in the real run it is "D"/],
    [q => { q.answer = 4; }, /not one of the choices/],
    [q => { q.to = 23; }, /outside the run, which has 23 steps/],
    [q => { q.pause = 10; }, /outside the run/],
    [q => { q.focus = { labels: ['Z'] }; }, /there is no "Z"/],
    [q => { delete q.ar; }, /the ar text is incomplete/],
    [q => { q.ar.why = q.en.why; }, /not Arabic/],
    [q => { q.ar.choices = q.ar.choices.slice(1); }, /different numbers of choices/],
    [q => { q.en.choices = ['D', 'D', 'E']; }, /different en choices/],
    [(q, all) => { all[1].ar.choices[2] = 'It is skipped'; }, /question 2: choice 3 is not translated/],
    [(q, all) => { all.pop(); }, /has 4/],
  ];
  for (const [change, expected] of cases) {
    assert.match(problems('bfs', broken(change), await core).join('\n'), expected);
  }
  assert.match(problems('nothing', quizzes.bfs, await core).join('\n'), /must be the id/);
});

test('formulas in Arabic questions stay left to right', () => {
  assert.match(pageData('dijkstra', quizzes.dijkstra, 'ar').questions[1].why, /\u20665 \+ 5 = 10\u2069/);
  assert.match(pageData('kmeans', quizzes.kmeans, 'ar').questions[0].ask, /\u2066\(41\.6, 39\.6\)\u2069/);
  assert.deepStrictEqual(pageData('minimax', quizzes.minimax, 'ar').questions[0].choices, ['\u2066-1\u2069', '0', '\u2066+1\u2069', '\u2066+9\u2069']);
});
