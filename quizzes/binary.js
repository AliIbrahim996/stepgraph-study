// Bits, bytes and hex. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'binary', options: { message: 'M' } },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: {}, answer: 1,
      real: run => run.read(3, /so this bit is (\d)/),
      en: {
        ask: 'We write 77 in bits. The place worth 128 got a 0. Which bit does the place worth 64 get?',
        choices: ['0', '1', '13', '64'],
        why: '64 fits into 77, so the bit is 1, and 13 is left.',
      },
      ar: {
        ask: 'نكتب 77 بالبتات، وأخذت الخانة التي قيمتها 128 الرقم 0. أي بت تأخذ الخانة التي قيمتها 64؟',
        choices: ['0', '1', '13', '64'],
        why: 'العدد 64 يتسع له 77، فالبت 1، ويبقى 13.',
      },
    },
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 0,
      real: run => run.read(4, /so this bit is (\d)/),
      en: {
        ask: 'Now 13 is left. Which bit does the place worth 32 get?',
        choices: ['0', '1', '13', '19'],
        why: '32 is larger than 13, so it does not fit.',
      },
      ar: {
        ask: 'بقي الآن 13. أي بت تأخذ الخانة التي قيمتها 32؟',
        choices: ['0', '1', '13', '19'],
        why: 'العدد 32 أكبر من 13، فلا يتسع له.',
      },
    },
    {
      kind: 'next', pause: 11, to: 12, focus: {}, answer: 3,
      real: run => run.read(12, /13 is written (\w)/),
      en: {
        ask: 'The last four bits are 1101, which is 13. How is 13 written in hex?',
        choices: ['13', 'B', 'C', 'D'],
        why: 'After 9 hex goes on with letters: A is 10, B is 11, C is 12 and D is 13.',
      },
      ar: {
        ask: 'البتات الأربعة الأخيرة هي 1101، أي 13. كيف يُكتب 13 بالنظام الست عشري؟',
        choices: ['13', 'B', 'C', 'D'],
        why: 'بعد 9 يستمر النظام الست عشري بالحروف: A هو 10 وB هو 11 وC هو 12 وD هو 13.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'How many different values can one byte have?',
        choices: ['8', '16', '256', '1,000'],
        why: 'Eight bits with two choices each give 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256.',
      },
      ar: {
        ask: 'كم قيمة مختلفة يمكن أن يأخذها البايت الواحد؟',
        choices: ['8', '16', '256', '1,000'],
        why: 'ثمانية بتات لكل منها خياران تعطي 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Why do people like to write bytes in hex?',
        choices: ['Two signs are enough for a whole byte', 'Computers store hex, not bits', 'Hex keeps the data secret', 'Hex numbers are smaller'],
        why: 'Each hex sign stands for exactly four bits, so 01001101 becomes 4D.',
      },
      ar: {
        ask: 'لماذا يفضّل الناس كتابة البايتات بالنظام الست عشري؟',
        choices: ['لأن رمزين يكفيان لبايت كامل', 'لأن الحواسيب تخزّن الست عشري لا البتات', 'لأنه يحفظ سرية البيانات', 'لأن الأعداد الست عشرية أصغر'],
        why: 'يمثل كل رمز ست عشري أربعة بتات بالضبط، فيصبح 01001101 هو 4D.',
      },
    },
  ],
};
