// Types of trees. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'tree-types', sample: 'numbers', options: { mode: 'tour' } },
  questions: [
    {
      kind: 'next', pause: 14, to: 15, focus: {}, answer: 1,
      real: run => run.read(15, /60 is larger than 50, so go right/) && 'Right',
      en: {
        ask: 'In this search tree we look for 60. The root is 50. Where do we go?',
        choices: ['Left', 'Right', 'We check both sides', 'We stop here'],
        why: 'Everything larger than 50 is on the right, so the whole left side can be ignored.',
      },
      ar: {
        ask: 'نبحث عن 60 في شجرة البحث هذه، والجذر 50. إلى أين نذهب؟',
        choices: ['إلى اليسار', 'إلى اليمين', 'نفحص الجانبين', 'نتوقف هنا'],
        why: 'كل ما هو أكبر من 50 على اليمين، فيمكن تجاهل الجانب الأيسر كله.',
      },
    },
    {
      kind: 'next', pause: 15, to: 16, focus: {}, answer: 2,
      real: run => run.read(16, /60 is smaller than 70, so go left/) && 'Left',
      en: {
        ask: 'Now we are at 70 and still look for 60. Where next?',
        choices: ['Right', 'Back to the root', 'Left', '60 is not in the tree'],
        why: '60 is smaller than 70, and smaller numbers are on the left.',
      },
      ar: {
        ask: 'نحن الآن عند 70 وما زلنا نبحث عن 60. إلى أين نذهب؟',
        choices: ['إلى اليمين', 'نعود إلى الجذر', 'إلى اليسار', 'العدد 60 ليس في الشجرة'],
        why: 'العدد 60 أصغر من 70، والأعداد الأصغر على اليسار.',
      },
    },
    {
      kind: 'next', pause: 18, to: 19, focus: {}, answer: 3,
      real: run => run.read(19, /the largest number is always at the top/) && 'At the top',
      en: {
        ask: 'In this heap no parent is smaller than its children. Where is the largest number?',
        choices: ['At the far right', 'In the last level', 'It can be anywhere', 'At the top'],
        why: 'Every step up leads to a number that is at least as large, so the largest is the root.',
      },
      ar: {
        ask: 'في هذه الكومة لا يكون أي أب أصغر من أبنائه. أين العدد الأكبر؟',
        choices: ['في أقصى اليمين', 'في المستوى الأخير', 'يمكن أن يكون في أي مكان', 'في القمة'],
        why: 'كل خطوة إلى أعلى تقود إلى عدد أكبر أو مساوٍ، فالأكبر هو الجذر.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'What does "binary tree" mean?',
        choices: ['Every vertex has at most two children', 'Every vertex has exactly two children', 'The tree has two levels', 'The tree stores only 0 and 1'],
        why: 'Zero, one or two children are allowed. With only zero or two it is called full.',
      },
      ar: {
        ask: 'ماذا تعني «الشجرة الثنائية»؟',
        choices: ['لكل رأس ابنان على الأكثر', 'لكل رأس ابنان بالضبط', 'للشجرة مستويان', 'لا تخزّن الشجرة إلا 0 و1'],
        why: 'يُسمح بصفر أو ابن أو ابنين، وإذا اقتصر الأمر على صفر أو اثنين سُميت ممتلئة.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Why do we want a search tree to be balanced?',
        choices: ['It looks nicer', 'It needs fewer numbers than other trees do', 'It stays low, so searching takes few steps', 'It never has leaves'],
        why: 'A chain of a million vertices could need almost a million steps, a balanced tree about 20.',
      },
      ar: {
        ask: 'لماذا نريد أن تكون شجرة البحث متوازنة؟',
        choices: ['لأن شكلها أجمل', 'لأنها تحتاج إلى أعداد أقل من الأشجار الأخرى', 'لأنها تبقى منخفضة فيحتاج البحث إلى خطوات قليلة', 'لأنها بلا أوراق'],
        why: 'قد تحتاج سلسلة من مليون رأس إلى نحو مليون خطوة، وتحتاج الشجرة المتوازنة إلى نحو 20.',
      },
    },
  ],
};
