// What an algorithm is. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'algorithm-basics', options: { mode: 'largest', message: '12, 7, 25, 9, 31, 18' } },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: {}, answer: 2,
      real: run => run.read(3, /remember (\d+) instead/),
      en: {
        ask: 'The largest number so far is 12. The next number is 25. Which number does the algorithm remember now?',
        choices: ['7', '12', '25', '37'],
        why: '25 is larger than 12, so it takes the place of 12.',
      },
      ar: {
        ask: 'أكبر عدد حتى الآن هو 12، والعدد التالي 25. أي عدد تتذكره الخوارزمية الآن؟',
        choices: ['7', '12', '25', '37'],
        why: 'العدد 25 أكبر من 12، فيحل محله.',
      },
    },
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 1,
      real: run => run.read(4, /keep (\d+)/),
      en: {
        ask: 'Now the largest number so far is 25, and the next number is 9. Which number does the algorithm remember?',
        choices: ['9', '25', '34', 'Both numbers'],
        why: '9 is smaller than 25, so nothing changes.',
      },
      ar: {
        ask: 'أكبر عدد حتى الآن هو 25، والعدد التالي 9. أي عدد تتذكره الخوارزمية؟',
        choices: ['9', '25', '34', 'العددين معًا'],
        why: 'العدد 9 أصغر من 25، فلا يتغير شيء.',
      },
    },
    {
      kind: 'next', pause: 6, to: 7, focus: {}, answer: 0,
      real: run => run.read(7, /took (\d+) comparisons/),
      en: {
        ask: 'The list has 6 numbers, and the first one needed no comparison. How many comparisons did the algorithm make?',
        choices: ['5', '6', '12', '36'],
        why: 'Every number after the first is compared once, and 6 - 1 = 5.',
      },
      ar: {
        ask: 'في القائمة 6 أعداد، ولم يحتج العدد الأول إلى مقارنة. كم مقارنة أجرت الخوارزمية؟',
        choices: ['5', '6', '12', '36'],
        why: 'يُقارن كل عدد بعد الأول مرة واحدة، أي 6 - 1 = 5.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'What is an algorithm?',
        choices: ['A special language that only computers understand', 'A very fast computer', 'A list of numbers', 'Clear steps that turn an input into an output'],
        why: 'An algorithm is the recipe itself. People and computers can both follow it.',
      },
      ar: {
        ask: 'ما الخوارزمية؟',
        choices: ['لغة خاصة لا تفهمها إلا الحواسيب', 'حاسوب سريع جدًا', 'قائمة أعداد', 'خطوات واضحة تحوّل المُدخل إلى مُخرج'],
        why: 'الخوارزمية هي الوصفة نفسها، ويستطيع الإنسان والحاسوب كلاهما اتباعها.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'You want the smallest number instead of the largest. What has to change?',
        choices: ['The list must be sorted first', 'Only the comparison', 'Every step', 'Nothing'],
        why: 'The steps stay the same. You only ask "is it smaller?" instead of "is it larger?".',
      },
      ar: {
        ask: 'تريد أصغر عدد بدلًا من أكبر عدد. ما الذي يجب تغييره؟',
        choices: ['يجب ترتيب القائمة أولًا', 'المقارنة فقط', 'كل الخطوات', 'لا شيء'],
        why: 'تبقى الخطوات كما هي، لكنك تسأل: «هل هو أصغر؟» بدلًا من «هل هو أكبر؟».',
      },
    },
  ],
};
