// The stack. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'stack', options: { message: 'A, B, C, remove, D, remove, remove' } },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 2,
      real: run => run.read(4, /take (\w),/),
      en: {
        ask: 'A, B and C were pushed in that order. Now one item is popped. Which one leaves?',
        choices: ['A', 'B', 'C', 'All of them'],
        why: 'C was added last, so it lies on top and leaves first.',
      },
      ar: {
        ask: 'أُضيفت A ثم B ثم C بهذا الترتيب، والآن يُسحب عنصر واحد. أي عنصر يخرج؟',
        choices: ['A', 'B', 'C', 'كلها'],
        why: 'أُضيف C أخيرًا، فهو في الأعلى ويخرج أولًا.',
      },
    },
    {
      kind: 'next', pause: 5, to: 6, focus: {}, answer: 1,
      real: run => run.read(6, /Now (\w) is the top/),
      en: {
        ask: 'The stack holds A, B and D, with D on top. After one pop, which item is on top?',
        choices: ['A', 'B', 'C', 'D'],
        why: 'D leaves, and B lies right below it.',
      },
      ar: {
        ask: 'في المكدس A وB وD، وD في الأعلى. أي عنصر يصبح في الأعلى بعد سحب عنصر واحد؟',
        choices: ['A', 'B', 'C', 'D'],
        why: 'يخرج D، وتحته مباشرة B.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'What does "last in, first out" mean?',
        choices: ['The newest item leaves first', 'The oldest item leaves first', 'The smallest item leaves first', 'Items leave in random order'],
        why: 'You only ever touch the top, and the newest item is always there.',
      },
      ar: {
        ask: 'ماذا تعني عبارة «الداخل أخيرًا يخرج أولًا»؟',
        choices: ['العنصر الأحدث يخرج أولًا', 'العنصر الأقدم يخرج أولًا', 'العنصر الأصغر يخرج أولًا', 'تخرج العناصر بترتيب عشوائي'],
        why: 'أنت لا تلمس إلا القمة، وفيها دائمًا العنصر الأحدث.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Which of these works like a stack?',
        choices: ['People waiting at a checkout', 'A phone book', 'A traffic light', 'The Undo button'],
        why: 'Undo takes back the newest change first.',
      },
      ar: {
        ask: 'أي من هذه يعمل مثل المكدس؟',
        choices: ['أشخاص ينتظرون عند صندوق الدفع', 'دليل الهاتف', 'إشارة المرور', 'زر التراجع'],
        why: 'يلغي زر التراجع أحدث تغيير أولًا.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'A stack holds a million items. How much longer does a push take than with ten items?',
        choices: ['A million times longer', 'About 20 times longer', 'It takes the same time', 'Twice as long'],
        why: 'A push only touches the top, so it is O(1) however tall the stack is.',
      },
      ar: {
        ask: 'في المكدس مليون عنصر. كم يزيد وقت الإضافة مقارنة بعشرة عناصر؟',
        choices: ['مليون ضعف', 'نحو 20 ضعفًا', 'يستغرق الوقت نفسه', 'الضعف'],
        why: 'لا تلمس الإضافة إلا القمة، فهي O(1) مهما كان ارتفاع المكدس.',
      },
    },
  ],
};
