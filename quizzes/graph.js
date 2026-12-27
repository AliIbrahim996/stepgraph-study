// What a graph is. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'graph', sample: 'basic' },
  questions: [
    {
      kind: 'next', pause: 4, to: 5, focus: { labels: ['A', 'B', 'D', 'E'] }, answer: 2,
      real: run => run.read(5, /(\d+) edges touch B/),
      en: {
        ask: 'B is linked to A, D and E. What is the degree of B?',
        choices: ['1', '2', '3', '4'],
        why: 'The degree counts the edges that touch a vertex.',
      },
      ar: {
        ask: 'يرتبط B بالرؤوس A وD وE. ما درجة B؟',
        choices: ['1', '2', '3', '4'],
        why: 'الدرجة هي عدد الحواف التي تلمس الرأس.',
      },
    },
    {
      kind: 'next', pause: 11, to: 12, focus: {}, answer: 3,
      real: run => run.read(12, /you get (\d+)/),
      en: {
        ask: 'This graph has 10 edges. What do you get when you add up the degrees of all vertices?',
        choices: ['8', '10', '18', '20'],
        why: 'Every edge has two ends, so it is counted twice.',
      },
      ar: {
        ask: 'في هذا البيان 10 حواف. على ماذا تحصل إذا جمعت درجات كل الرؤوس؟',
        choices: ['8', '10', '18', '20'],
        why: 'لكل حافة طرفان، فتُحسب مرتين.',
      },
    },
    {
      kind: 'next', pause: 14, to: 15, focus: { labels: ['A', 'B', 'D', 'G'] }, answer: 1,
      real: run => run.read(15, /length is (\d+) edges/),
      en: {
        ask: 'The path goes from A to B, then to D, and now on to G. How long is it?',
        choices: ['2', '3', '4', '7'],
        why: 'The length counts the edges, not the vertices: 4 vertices, 3 edges.',
      },
      ar: {
        ask: 'يمر المسار من A إلى B ثم إلى D، والآن إلى G. ما طوله؟',
        choices: ['2', '3', '4', '7'],
        why: 'الطول يعدّ الحواف لا الرؤوس: 4 رؤوس و3 حواف.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'You move the vertices of a graph to other places on the paper. What changes?',
        choices: ['Nothing, it is the same graph', 'The degrees', 'The neighbours', 'The number of edges'],
        why: 'Only what is linked to what matters, not where things are drawn.',
      },
      ar: {
        ask: 'تنقل رؤوس البيان إلى أماكن أخرى على الورقة. ما الذي يتغير؟',
        choices: ['لا شيء، إنه البيان نفسه', 'الدرجات', 'الجيران', 'عدد الحواف'],
        why: 'المهم هو ما يرتبط بماذا، لا مكان الرسم.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What makes a path a cycle?',
        choices: ['It visits every vertex', 'It is drawn as a circle', 'It comes back to where it started', 'It uses every edge'],
        why: 'B, D, G, E and back to B is a cycle, whatever its shape on the paper.',
      },
      ar: {
        ask: 'ما الذي يجعل المسار دورة؟',
        choices: ['يزور كل الرؤوس', 'يُرسم على شكل دائرة', 'يعود إلى حيث بدأ', 'يستخدم كل الحواف'],
        why: 'المسار من B إلى D ثم G ثم E ثم العودة إلى B دورة، مهما كان شكله على الورقة.',
      },
    },
  ],
};
