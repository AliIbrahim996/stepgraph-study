// How fast an algorithm is. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'big-o', options: { size: '1000' } },
  questions: [
    {
      kind: 'next', pause: 6, to: 7, focus: {}, answer: 3,
      real: run => run.read(7, /and (\d+) steps/),
      en: {
        ask: 'With 4 items the O(n²) algorithm needs 16 steps. How many does it need with 8 items?',
        choices: ['20', '24', '32', '64'],
        why: 'Twice the input means four times the work: 8 × 8 = 64.',
      },
      ar: {
        ask: 'تحتاج خوارزمية O(n²) إلى 16 خطوة مع 4 عناصر. كم خطوة تحتاج مع 8 عناصر؟',
        choices: ['20', '24', '32', '64'],
        why: 'مضاعفة المُدخل تعني أربعة أضعاف العمل: 8 × 8 = 64.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 0,
      real: run => run.read(8, /items: 1, (\d+),/),
      en: {
        ask: 'The O(log n) algorithm needs 3 steps for 8 items. How many does it need for 16 items?',
        choices: ['4', '6', '8', '16'],
        why: 'Doubling the input adds only one step to O(log n).',
      },
      ar: {
        ask: 'تحتاج خوارزمية O(log n) إلى 3 خطوات مع 8 عناصر. كم خطوة تحتاج مع 16 عنصرًا؟',
        choices: ['4', '6', '8', '16'],
        why: 'مضاعفة المُدخل تضيف خطوة واحدة فقط إلى O(log n).',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Why do we count steps instead of seconds?',
        choices: ['Seconds are too short to measure', 'Steps are always fewer than seconds', 'Seconds depend on the computer', 'Computers have no clock'],
        why: 'A new computer is faster than an old one, but both follow the same number of steps.',
      },
      ar: {
        ask: 'لماذا نعدّ الخطوات بدلًا من الثواني؟',
        choices: ['لأن الثواني أقصر من أن تُقاس', 'لأن الخطوات أقل دائمًا من الثواني', 'لأن الثواني تعتمد على الحاسوب', 'لأن الحواسيب بلا ساعة'],
        why: 'الحاسوب الجديد أسرع من القديم، لكن كليهما ينفذ العدد نفسه من الخطوات.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'An algorithm needs 3n + 5 steps. What is its Big-O?',
        choices: ['O(1)', 'O(n)', 'O(3n + 5)', 'O(n²)'],
        why: 'Big-O keeps only the part that grows fastest and drops the 3 and the 5.',
      },
      ar: {
        ask: 'تحتاج خوارزمية إلى 3n + 5 خطوات. ما تعقيدها بصيغة Big-O؟',
        choices: ['O(1)', 'O(n)', 'O(3n + 5)', 'O(n²)'],
        why: 'يحتفظ Big-O بالجزء الأسرع نموًا فقط، ويُسقط 3 و5.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Which of these is the fastest for a very large input?',
        choices: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'],
        why: 'For a million items O(log n) needs about 20 steps, while O(n) needs a million.',
      },
      ar: {
        ask: 'أي من هذه هو الأسرع مع مُدخل كبير جدًا؟',
        choices: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'],
        why: 'مع مليون عنصر يحتاج O(log n) إلى نحو 20 خطوة، ويحتاج O(n) إلى مليون.',
      },
    },
  ],
};
