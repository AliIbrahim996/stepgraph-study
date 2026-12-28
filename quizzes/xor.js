// XOR and the one-time pad. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'xor', options: { mode: 'encrypt', message: 'Hi' } },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: { cols: [0, 1, 2, 3] }, answer: 1,
      real: run => run.read(3, /XOR key bit \d = (\d)/),
      en: {
        ask: 'The message bit is 0 and the key bit is 1. What is 0 XOR 1?',
        choices: ['0', '1', '2', '01'],
        why: 'XOR gives 1 when the two bits are different.',
      },
      ar: {
        ask: 'بت الرسالة 0 وبت المفتاح 1. ما ناتج 0 XOR 1؟',
        choices: ['0', '1', '2', '01'],
        why: 'يعطي XOR الناتج 1 عندما يختلف البتان.',
      },
    },
    {
      kind: 'next', pause: 10, to: 11, focus: {}, answer: 0,
      real: run => run.read(11, /XOR key bit \d = (\d)/),
      en: {
        ask: 'Now both bits are 1. What is 1 XOR 1?',
        choices: ['0', '1', '2', '11'],
        why: 'The bits are equal, so the result is 0.',
      },
      ar: {
        ask: 'كلا البتين الآن 1. ما ناتج 1 XOR 1؟',
        choices: ['0', '1', '2', '11'],
        why: 'البتان متساويان، فالناتج 0.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'How does the receiver get the message back?',
        choices: ['By adding the key to the result twice', 'By trying all keys', 'By reading the result backwards', 'By using XOR with the same key again'],
        why: 'The key bits cancel each other out: applying the same bit twice changes nothing.',
      },
      ar: {
        ask: 'كيف يستعيد المستقبِل الرسالة؟',
        choices: ['بإضافة المفتاح إلى الناتج مرتين متتاليتين', 'بتجربة كل المفاتيح', 'بقراءة الناتج بالعكس', 'باستخدام XOR مع المفتاح نفسه مرة أخرى'],
        why: 'تلغي بتات المفتاح بعضها بعضًا، فتطبيق البت نفسه مرتين لا يغير شيئًا.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What must be true for a one-time pad to be unbreakable?',
        choices: ['The key is a word that both sides can easily remember', 'The key is shorter than the message', 'The key is random, as long as the message and used once', 'The message is in a foreign language'],
        why: 'Then every message of that length is equally possible, and the ciphertext tells nothing.',
      },
      ar: {
        ask: 'ما شرط أن تكون لوحة المرة الواحدة غير قابلة للكسر؟',
        choices: ['أن يكون المفتاح كلمة يسهل على الطرفين تذكرها', 'أن يكون المفتاح أقصر من الرسالة', 'أن يكون المفتاح عشوائيًا وبطول الرسالة ويُستخدم مرة واحدة', 'أن تكون الرسالة بلغة أجنبية'],
        why: 'عندها تكون كل رسالة بهذا الطول محتملة بالقدر نفسه، ولا يكشف النص المشفّر شيئًا.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Two messages were encrypted with the same pad. What can an attacker do?',
        choices: ['Nothing, the pad is still safe', 'Combine the two ciphertexts, and the key drops out', 'Read the key directly from the first ciphertext', 'Only find out the date'],
        why: 'What is left is one message XOR the other, and that is often enough to guess both.',
      },
      ar: {
        ask: 'شُفّرت رسالتان باللوحة نفسها. ماذا يستطيع المهاجم أن يفعل؟',
        choices: ['لا شيء، فاللوحة ما زالت آمنة', 'يجمع النصين المشفّرين بعملية XOR فيختفي المفتاح', 'يقرأ المفتاح مباشرة من النص المشفّر الأول', 'لا يعرف إلا التاريخ'],
        why: 'يبقى ناتج XOR بين الرسالتين، وهذا يكفي غالبًا لتخمينهما معًا.',
      },
    },
  ],
};
