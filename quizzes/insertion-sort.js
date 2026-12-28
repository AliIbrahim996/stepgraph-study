// Insertion sort. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'insertion-sort', options: { message: '7, 3, 9, 4, 6' } },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: {}, answer: 1,
      real: run => run.read(3, /7 is larger than 3, so it moves one place right/) && 'It moves one place right',
      en: {
        ask: '3 was taken out of the list. To its left is 7. What happens to 7?',
        choices: ['It stays where it is', 'It moves one place right', 'It moves to the end', 'It is taken out too'],
        why: '7 is larger than 3, so it makes room for it.',
      },
      ar: {
        ask: 'أُخذ 3 من القائمة، وعلى يساره 7. ماذا يحدث للعدد 7؟',
        choices: ['يبقى مكانه', 'يتحرك مكانًا واحدًا إلى اليمين', 'ينتقل إلى النهاية', 'يؤخذ من القائمة أيضًا'],
        why: 'العدد 7 أكبر من 3، فيفسح له المكان.',
      },
    },
    {
      kind: 'next', pause: 10, to: 11, focus: {}, answer: 3,
      real: run => run.read(11, /3 is not larger than 4, so the gap is in the right place/) && '3 stays, and the gap is right for 4',
      en: {
        ask: '4 is in your hand. 9 and 7 have moved right, and the next number is 3. What happens now?',
        choices: ['3 moves right too', '4 goes to the front of the whole list', '3 and 4 swap places', '3 stays, and the gap is right for 4'],
        why: '3 is smaller than 4, so 4 belongs right after it.',
      },
      ar: {
        ask: 'العدد 4 في يدك. تحرك 9 و7 إلى اليمين، والعدد التالي هو 3. ماذا يحدث الآن؟',
        choices: ['يتحرك 3 إلى اليمين أيضًا', 'يذهب 4 إلى مقدمة القائمة كلها', 'يتبادل 3 و4 مكانيهما', 'يبقى 3، والفراغ مناسب للعدد 4'],
        why: 'العدد 3 أصغر من 4، فمكان 4 بعده مباشرة.',
      },
    },
    {
      kind: 'next', pause: 13, to: 15, focus: {}, answer: 1,
      real: run => String([14, 15].filter(step => run.read(step, /moves one place right/)).length),
      en: {
        ask: 'The sorted part is 3, 4, 7, 9, and 6 is in your hand. How many numbers have to move right?',
        choices: ['1', '2', '3', '4'],
        why: 'Only 9 and 7 are larger than 6.',
      },
      ar: {
        ask: 'الجزء المرتب هو 3 و4 و7 و9، والعدد 6 في يدك. كم عددًا يجب أن يتحرك إلى اليمين؟',
        choices: ['1', '2', '3', '4'],
        why: 'العددان 9 و7 فقط أكبر من 6.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'For which list is insertion sort quickest?',
        choices: ['One that is almost sorted', 'One in reverse order', 'One in random order', 'It always takes the same time'],
        why: 'Then almost no number has to move, and one pass is enough.',
      },
      ar: {
        ask: 'مع أي قائمة يكون الترتيب بالإدراج أسرع؟',
        choices: ['قائمة شبه مرتبة', 'قائمة بترتيب معكوس', 'قائمة بترتيب عشوائي', 'يستغرق الوقت نفسه دائمًا'],
        why: 'عندها لا يكاد يتحرك أي عدد، وتكفي جولة واحدة.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What is true about the numbers to the left of the one in your hand?',
        choices: ['They never move again', 'They are the smallest of the whole list', 'They are already sorted', 'They are all smaller than it'],
        why: 'The left part is always sorted, and each round adds one number to it.',
      },
      ar: {
        ask: 'ما الصحيح عن الأعداد الواقعة على يسار العدد الذي في يدك؟',
        choices: ['لن تتحرك مرة أخرى', 'هي الأصغر في القائمة كلها', 'مرتبة بالفعل', 'كلها أصغر منه'],
        why: 'الجزء الأيسر مرتب دائمًا، وتضيف إليه كل جولة عددًا واحدًا.',
      },
    },
  ],
};
