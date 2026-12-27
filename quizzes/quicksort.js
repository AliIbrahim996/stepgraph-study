// Quicksort. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'quicksort', options: { mode: 'last', message: '8, 3, 7, 1, 9, 2, 5' } },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: {}, answer: 1,
      real: run => run.read(2, /stays on the right side/) && 'The right side',
      en: {
        ask: 'The pivot is 5. The first number is 8. Which side does it belong to?',
        choices: ['The left side', 'The right side', 'The middle', 'It is removed'],
        why: '8 is not smaller than 5, so it stays on the right side.',
      },
      ar: {
        ask: 'المحور هو 5، والعدد الأول 8. إلى أي جانب ينتمي؟',
        choices: ['الجانب الأيسر', 'الجانب الأيمن', 'الوسط', 'يُحذف'],
        why: 'العدد 8 ليس أصغر من 5، فيبقى في الجانب الأيمن.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 2,
      real: run => run.read(8, /final place and never moves again/) && '5 is in its final place',
      en: {
        ask: '3, 1 and 2 are on the left, the others on the right. The pivot 5 goes in between. What is true now?',
        choices: ['The whole list is sorted', 'The left side is sorted', '5 is in its final place', '5 will move again later'],
        why: 'Everything smaller is on its left and the rest is on its right, so 5 never moves again.',
      },
      ar: {
        ask: 'الأعداد 3 و1 و2 على اليسار، والبقية على اليمين، ويوضع المحور 5 بينهما. ما الصحيح الآن؟',
        choices: ['القائمة كلها مرتبة', 'الجانب الأيسر مرتب', 'العدد 5 في مكانه النهائي', 'سيتحرك 5 مرة أخرى لاحقًا'],
        why: 'كل الأصغر على يساره والبقية على يمينه، فلن يتحرك 5 بعد الآن.',
      },
    },
    {
      kind: 'next', pause: 8, to: 9, focus: {}, answer: 3,
      real: run => run.read(9, /The pivot is (\d+)/),
      en: {
        ask: 'Next comes the left part: 3, 1, 2. The pivot is always the last number. Which one is it?',
        choices: ['1', '3', '5', '2'],
        why: '2 is the last number of this part, and here it even lands in the middle.',
      },
      ar: {
        ask: 'يأتي الآن الجزء الأيسر: 3 ثم 1 ثم 2. والمحور هو العدد الأخير دائمًا. أي عدد هو؟',
        choices: ['1', '3', '5', '2'],
        why: 'العدد 2 هو الأخير في هذا الجزء، بل إنه يقع هنا في الوسط.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'The list is already sorted, and the pivot is always the last number. What happens?',
        choices: ['Quicksort becomes slow, O(n²)', 'Quicksort finishes at once', 'The list gets mixed up', 'Quicksort needs a second list'],
        why: 'The pivot is always the largest number, so each round sorts off just one number.',
      },
      ar: {
        ask: 'القائمة مرتبة أصلًا، والمحور هو العدد الأخير دائمًا. ماذا يحدث؟',
        choices: ['يصبح الترتيب السريع بطيئًا، O(n²)', 'ينتهي الترتيب السريع فورًا', 'تختلط القائمة', 'يحتاج الترتيب السريع إلى قائمة ثانية'],
        why: 'المحور هو الأكبر دائمًا، فلا تفصل كل جولة إلا عددًا واحدًا.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Which pivot is the best one?',
        choices: ['The smallest number of the whole list', 'One close to the middle by size', 'The largest number', 'The first number'],
        why: 'It splits the list into two halves of about the same size, so fewer rounds are needed.',
      },
      ar: {
        ask: 'ما أفضل محور؟',
        choices: ['العدد الأصغر في القائمة كلها', 'عدد قريب من الوسط من حيث القيمة', 'العدد الأكبر', 'العدد الأول'],
        why: 'يقسم القائمة إلى نصفين متقاربين في الحجم، فتقل الجولات.',
      },
    },
  ],
};
