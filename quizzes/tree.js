// What a tree is. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'tree', sample: 'tree' },
  questions: [
    {
      kind: 'next', pause: 0, to: 1, focus: {}, answer: 1,
      real: run => run.read(1, /always has exactly (\d+) edges/),
      en: {
        ask: 'This tree has 9 vertices. How many edges must it have?',
        choices: ['7', '8', '9', '10'],
        why: 'A tree always has one edge fewer than it has vertices.',
      },
      ar: {
        ask: 'في هذه الشجرة 9 رؤوس. كم حافة يجب أن تكون فيها؟',
        choices: ['7', '8', '9', '10'],
        why: 'عدد حواف الشجرة أقل دائمًا بواحد من عدد رؤوسها.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: { labels: ['A', 'B', 'F', 'I'] }, answer: 2,
      real: run => run.read(8, /at depth (\d+)/),
      en: {
        ask: 'The root A is at depth 0 and F is at depth 2. I is a child of F. What is the depth of I?',
        choices: ['1', '2', '3', '4'],
        why: 'A child is always one level deeper than its parent.',
      },
      ar: {
        ask: 'الجذر A في العمق 0، وF في العمق 2، وI ابن F. ما عمق I؟',
        choices: ['1', '2', '3', '4'],
        why: 'الابن أعمق من أبيه دائمًا بمستوى واحد.',
      },
    },
    {
      kind: 'next', pause: 8, to: 9, focus: {}, answer: 3,
      real: run => run.read(9, /(\d+) vertices have no children/),
      en: {
        ask: 'How many leaves does this tree have?',
        choices: ['3', '4', '9', '5'],
        why: 'C, E, G, H and I have no children, so they are the leaves.',
      },
      ar: {
        ask: 'كم ورقة في هذه الشجرة؟',
        choices: ['3', '4', '9', '5'],
        why: 'ليس للرؤوس C وE وG وH وI أبناء، فهي الأوراق.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'You add one more edge between two vertices of a tree. What do you get?',
        choices: ['A cycle', 'A larger tree', 'Two trees', 'A new root'],
        why: 'The two vertices already had one path between them, and the new edge makes a second one.',
      },
      ar: {
        ask: 'تضيف حافة أخرى بين رأسين في شجرة. على ماذا تحصل؟',
        choices: ['دورة', 'شجرة أكبر', 'شجرتان', 'جذر جديد'],
        why: 'كان بين الرأسين مسار واحد، والحافة الجديدة تصنع مسارًا ثانيًا.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'How many paths are there between two vertices of a tree?',
        choices: ['None or one', 'Exactly one', 'At least two', 'As many as there are leaves'],
        why: 'A tree is connected, so there is a path, and it has no cycle, so there is no second one.',
      },
      ar: {
        ask: 'كم مسارًا يوجد بين أي رأسين في الشجرة؟',
        choices: ['لا شيء أو واحد', 'واحد بالضبط', 'اثنان على الأقل', 'بعدد الأوراق'],
        why: 'الشجرة متصلة فيوجد مسار، وليس فيها دورة فلا يوجد مسار ثانٍ.',
      },
    },
  ],
};
