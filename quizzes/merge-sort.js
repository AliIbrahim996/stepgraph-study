// Merge sort. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'merge-sort', options: { message: '38, 27, 43, 3, 9, 82, 10' } },
  questions: [
    {
      kind: 'next', pause: 6, to: 7, focus: {}, answer: 0,
      real: run => run.read(7, /so take (\d+)/),
      en: {
        ask: '43 and 3 are single numbers. Now they are merged. Which one is taken first?',
        choices: ['3', '43', 'Both together', 'The left one'],
        why: 'Merging always takes the smaller of the two front numbers.',
      },
      ar: {
        ask: 'العددان 43 و3 منفردان، ويُدمجان الآن. أيهما يؤخذ أولًا؟',
        choices: ['3', '43', 'كلاهما معًا', 'العدد الأيسر'],
        why: 'يأخذ الدمج دائمًا الأصغر من العددين الأماميين.',
      },
    },
    {
      kind: 'next', pause: 9, to: 10, focus: {}, answer: 2,
      real: run => run.read(10, /so take (\d+)/),
      en: {
        ask: 'The halves 27, 38 and 3, 43 are being merged. 3 is already taken. Which number comes next?',
        choices: ['38', '43', '27', '9'],
        why: 'The front numbers are 27 and 43, and 27 is smaller.',
      },
      ar: {
        ask: 'يُدمج النصفان 27 و38 مع 3 و43، وقد أُخذ 3. أي عدد يأتي الآن؟',
        choices: ['38', '43', '27', '9'],
        why: 'العددان الأماميان هما 27 و43، والأصغر هو 27.',
      },
    },
    {
      kind: 'next', pause: 21, to: 22, focus: {}, answer: 1,
      real: run => run.read(22, /so take (\d+)/),
      en: {
        ask: 'In the last merge 3 and 9 are taken. The front numbers are now 27 and 10. Which one is taken?',
        choices: ['27', '10', '38', '82'],
        why: '10 is smaller than 27. One comparison is enough, because both halves are sorted.',
      },
      ar: {
        ask: 'في الدمج الأخير أُخذ 3 و9، والعددان الأماميان الآن 27 و10. أيهما يؤخذ؟',
        choices: ['27', '10', '38', '82'],
        why: 'العدد 10 أصغر من 27، وتكفي مقارنة واحدة لأن النصفين مرتبان.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'When does merge sort stop splitting?',
        choices: ['When the list is sorted', 'After three rounds', 'When two numbers are equal', 'When only single numbers are left'],
        why: 'A single number is always sorted, so there is nothing left to split.',
      },
      ar: {
        ask: 'متى يتوقف الترتيب بالدمج عن التقسيم؟',
        choices: ['عندما تصبح القائمة مرتبة', 'بعد ثلاث جولات', 'عندما يتساوى عددان', 'عندما لا تبقى إلا أعداد منفردة'],
        why: 'العدد المنفرد مرتب دائمًا، فلا يبقى ما يُقسم.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'What does merge sort need that insertion sort does not?',
        choices: ['Extra room for the merged pieces', 'A list that is almost sorted', 'An even number of items', 'A chosen pivot'],
        why: 'The merged numbers are written into a separate place first.',
      },
      ar: {
        ask: 'ما الذي يحتاجه الترتيب بالدمج ولا يحتاجه الترتيب بالإدراج؟',
        choices: ['مكان إضافي للقطع المدموجة', 'قائمة شبه مرتبة', 'عدد زوجي من العناصر', 'محور مختار'],
        why: 'تُكتب الأعداد المدموجة أولًا في مكان منفصل.',
      },
    },
  ],
};
