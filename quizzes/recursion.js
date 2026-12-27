// Recursion. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'recursion', options: { mode: 'factorial', item: '4' } },
  questions: [
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 1,
      real: run => run.read(5, /2 × 1 = (\d+)/),
      en: {
        ask: 'fact(1) has just answered 1. What does fact(2) answer?',
        choices: ['1', '2', '3', '4'],
        why: 'fact(2) was waiting for fact(1), and now it works out 2 × 1 = 2.',
      },
      ar: {
        ask: 'أجاب fact(1) للتو بالعدد 1. بماذا يجيب fact(2)؟',
        choices: ['1', '2', '3', '4'],
        why: 'كان fact(2) ينتظر fact(1)، والآن يحسب 2 × 1 = 2.',
      },
    },
    {
      kind: 'next', pause: 6, to: 7, focus: {}, answer: 3,
      real: run => run.read(7, /4 × 6 = (\d+)/),
      en: {
        ask: 'fact(3) answered 6. What is fact(4)?',
        choices: ['10', '12', '18', '24'],
        why: 'fact(4) = 4 × fact(3) = 4 × 6 = 24.',
      },
      ar: {
        ask: 'أجاب fact(3) بالعدد 6. ما قيمة fact(4)؟',
        choices: ['10', '12', '18', '24'],
        why: 'القيمة هي fact(4) = 4 × fact(3) = 4 × 6 = 24.',
      },
    },
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 2,
      real: run => String(run.panel(4, 0).length),
      en: {
        ask: 'fact(4), fact(3) and fact(2) are all waiting. fact(1) is called next. How many calls are open then?',
        choices: ['1', '2', '4', '24'],
        why: 'None of the earlier calls is finished, so all four are on the stack.',
      },
      ar: {
        ask: 'ينتظر كل من fact(4) وfact(3) وfact(2)، ثم يُستدعى fact(1). كم استدعاءً يكون مفتوحًا عندئذ؟',
        choices: ['1', '2', '4', '24'],
        why: 'لم ينتهِ أي من الاستدعاءات السابقة، فالأربعة كلها في المكدس.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What happens if a recursive function has no simplest case?',
        choices: ['It answers 0', 'It runs once', 'It keeps calling itself until memory runs out', 'It turns into a loop that stops after one round'],
        why: 'Only the simplest case stops the calls.',
      },
      ar: {
        ask: 'ماذا يحدث إذا لم تكن للدالة ذاتية الاستدعاء حالة أساسية؟',
        choices: ['تجيب بصفر', 'تعمل مرة واحدة', 'تستمر في استدعاء نفسها حتى تنفد الذاكرة', 'تتحول إلى حلقة تتوقف بعد دورة واحدة'],
        why: 'لا يوقف الاستدعاءات إلا الحالة الأساسية.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'In which order do the open calls finish?',
        choices: ['The last one called finishes first', 'The first one called finishes first', 'All at the same time', 'In random order'],
        why: 'The calls form a stack, so the last one in is the first one out.',
      },
      ar: {
        ask: 'بأي ترتيب تنتهي الاستدعاءات المفتوحة؟',
        choices: ['آخر استدعاء ينتهي أولًا', 'أول استدعاء ينتهي أولًا', 'كلها في الوقت نفسه', 'بترتيب عشوائي'],
        why: 'تشكّل الاستدعاءات مكدسًا، فآخر داخل هو أول خارج.',
      },
    },
  ],
};
