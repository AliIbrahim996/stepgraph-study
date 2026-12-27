// The Caesar cipher. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'caesar', options: { mode: 'encrypt', shift: 5, message: 'MAYBE 7' } },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: { cols: [0, 1] }, answer: 2,
      real: run => run.panel(2, 0)[0].slice(-1),
      en: {
        ask: 'Every letter moves 5 places forward in the alphabet, so M became R. What does A become?',
        choices: ['V', 'E', 'F', 'G'],
        why: 'After A come B, C, D, E and then F, which is the fifth place.',
      },
      ar: {
        ask: 'يتحرك كل حرف 5 مواضع إلى الأمام في الأبجدية، فأصبح M الحرف R. ماذا يصبح الحرف A؟',
        choices: ['V', 'E', 'F', 'G'],
        why: 'بعد A تأتي B ثم C ثم D ثم E ثم F، وهو الموضع الخامس.',
      },
    },
    {
      kind: 'next', pause: 2, to: 3, focus: { cols: [1, 2] }, answer: 1,
      real: run => run.panel(3, 0)[0].slice(-1),
      en: {
        ask: 'Next comes Y, close to the end of the alphabet. What does it become with a shift of 5?',
        choices: ['C', 'D', 'E', 'T'],
        why: 'After Z the count goes on at A: Z, A, B, C and then D.',
      },
      ar: {
        ask: 'يأتي الآن Y، وهو قريب من نهاية الأبجدية. ماذا يصبح مع إزاحة 5؟',
        choices: ['C', 'D', 'E', 'T'],
        why: 'بعد Z يستمر العد من A: أي Z ثم A ثم B ثم C ثم D.',
      },
    },
    {
      kind: 'next', pause: 6, to: 7, focus: { cols: [5, 6] }, answer: 0,
      real: run => (run.panel(7, 0)[0].slice(-1) === '7' ? 'It stays 7' : 'It changes'),
      en: {
        ask: 'The last character is the digit 7. What does the cipher do with it?',
        choices: ['It stays 7', 'It becomes 12', 'It becomes 2', 'It is removed'],
        why: 'The cipher only moves the letters A to Z and copies everything else.',
      },
      ar: {
        ask: 'آخر رمز في الرسالة هو الرقم 7. ماذا تفعل به الشيفرة؟',
        choices: ['يبقى 7', 'يصبح 12', 'يصبح 2', 'يُحذف'],
        why: 'لا تحرّك الشيفرة إلا الحروف من A إلى Z، وتنسخ كل ما سواها كما هو.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'A message was encrypted with shift 5. Your machine can only shift forward. Which shift gives the message back?',
        choices: ['5', '13', '21', '26'],
        why: 'The alphabet has 26 letters, and 5 + 21 = 26 brings every letter back to where it started.',
      },
      ar: {
        ask: 'شُفّرت رسالة بإزاحة 5، وجهازك لا يُزيح إلا إلى الأمام. أي إزاحة تعيد الرسالة؟',
        choices: ['5', '13', '21', '26'],
        why: 'في الأبجدية 26 حرفًا، ومجموع الإزاحتين 5 + 21 = 26 يعيد كل حرف إلى مكانه الأول.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Why is the Caesar cipher easy to break?',
        choices: ['The message gets shorter', 'Computers cannot store the key', 'Every letter gets its own shift', 'There are only 25 shifts to try'],
        why: 'Anyone can try all 25 shifts in a moment and keep the one that reads as words.',
      },
      ar: {
        ask: 'لماذا يسهل كسر شيفرة قيصر؟',
        choices: ['لأن الرسالة تصبح أقصر', 'لأن الحواسيب لا تستطيع حفظ المفتاح', 'لأن لكل حرف إزاحة خاصة به', 'لأن هناك 25 إزاحة فقط لتجربتها'],
        why: 'يستطيع أي شخص تجربة الإزاحات كلها في لحظات واختيار التي تعطي كلمات مفهومة.',
      },
    },
  ],
};
