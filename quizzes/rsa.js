// RSA. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'rsa', options: { mode: 'number', exponent: 'auto', p: '61', q: '53', message: '65' } },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: { labels: ['p', 'q', 'n'] }, answer: 2,
      real: run => run.read(2, /n = 61 × 53 = (\d+)/),
      en: {
        ask: 'The two secret primes are p = 61 and q = 53. What is the public number n?',
        choices: ['114', '3120', '3233', '6153'],
        why: 'n = p × q = 61 × 53 = 3233. It is published, but p and q are not.',
      },
      ar: {
        ask: 'العددان الأوليان السريان هما p = 61 وq = 53. ما العدد المعلن n؟',
        choices: ['114', '3120', '3233', '6153'],
        why: 'القيمة n = p × q = 61 × 53 = 3233. تُنشر n، أما p وq فلا.',
      },
    },
    {
      kind: 'next', pause: 30, to: 31, focus: { labels: ['c', 'd', 'decrypted'] }, answer: 0,
      real: run => run.read(31, /Decrypted: (\d+)/),
      en: {
        ask: 'The message 65 was encrypted to 2790. The owner of d has now worked out 2790^d mod n. What comes out?',
        choices: ['65', '17', '2753', '3233'],
        why: 'd undoes e, so the original message comes back.',
      },
      ar: {
        ask: 'شُفّرت الرسالة 65 إلى 2790، وحسب صاحب d الآن 2790^d mod n. ما الناتج؟',
        choices: ['65', '17', '2753', '3233'],
        why: 'المفتاح d يعكس أثر e، فتعود الرسالة الأصلية.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Bob wants to send Alice a secret message with RSA. Which key does he use?',
        choices: ['His own private key', "Alice's private key", 'His own public key', "Alice's public key"],
        why: 'Everyone may know it, but only Alice has the private key that undoes it.',
      },
      ar: {
        ask: 'يريد بوب إرسال رسالة سرية إلى أليس باستخدام RSA. أي مفتاح يستخدم؟',
        choices: ['مفتاحه الخاص', 'مفتاح أليس الخاص', 'مفتاحه العام', 'مفتاح أليس العام'],
        why: 'يجوز أن يعرفه الجميع، لكن أليس وحدها تملك المفتاح الخاص الذي يعكسه.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What makes RSA with large keys safe?',
        choices: ['The public key is hidden from everyone but the owner', 'Nobody knows a fast way to split n into p and q', 'The message is sent twice', 'The primes change every day'],
        why: 'Multiplying two primes is easy, but going back from n takes far too long when they are huge.',
      },
      ar: {
        ask: 'ما الذي يجعل RSA آمنًا مع المفاتيح الكبيرة؟',
        choices: ['إخفاء المفتاح العام عن الجميع ما عدا صاحبه', 'لا أحد يعرف طريقة سريعة لتحليل n إلى p وq', 'إرسال الرسالة مرتين', 'تغيّر الأعداد الأولية كل يوم'],
        why: 'ضرب عددين أوليين سهل، لكن الرجوع من n يستغرق وقتًا هائلًا عندما يكونان ضخمين.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Why does RSA use "square and multiply"?',
        choices: ['To keep d secret', 'To find primes', 'To work out huge powers in a few steps', 'To make the message shorter'],
        why: 'The power 2753 needs only 12 rounds, one for each of its bits.',
      },
      ar: {
        ask: 'لماذا يستخدم RSA طريقة «التربيع والضرب»؟',
        choices: ['لإبقاء d سريًا', 'لإيجاد الأعداد الأولية', 'لحساب قوى ضخمة في خطوات قليلة', 'لتقصير الرسالة'],
        why: 'يحتاج الأس 2753 إلى 12 جولة فقط، واحدة لكل بت من بتاته.',
      },
    },
  ],
};
