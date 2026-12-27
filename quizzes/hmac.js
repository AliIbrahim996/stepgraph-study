// HMAC. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'hmac', options: { mode: 'tag', key: 'Jefe', message: 'what do ya want for nothing?' } },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: { labels: ['Key K', 'K ⊕ ipad'] }, answer: 1,
      real: run => run.read(2, /A zero byte of K simply becomes (\d+)/),
      en: {
        ask: 'The key is padded with zero bytes. Now every byte is combined by XOR with 36. What does a zero byte become?',
        choices: ['00', '36', '63', '72'],
        why: 'XOR with zero changes nothing, so 36 itself is left.',
      },
      ar: {
        ask: 'أُكمل المفتاح ببايتات صفرية، والآن يُدمج كل بايت مع 36 بعملية XOR. ماذا يصبح البايت الصفري؟',
        choices: ['00', '36', '63', '72'],
        why: 'لا يغيّر XOR مع الصفر شيئًا، فيبقى 36 نفسه.',
      },
    },
    {
      kind: 'next', pause: 6, to: 7, focus: { labels: ['K ⊕ ipad', 'Inner hash'] }, answer: 2,
      real: run => run.read(7, /the (\d+)-byte inner hash/),
      en: {
        ask: 'SHA-256 now reads 92 bytes, the key block and the message. How many bytes does the inner hash have?',
        choices: ['28', '64', '32', '92'],
        why: 'SHA-256 always gives 256 bits, which is 32 bytes.',
      },
      ar: {
        ask: 'تقرأ SHA-256 الآن 92 بايتًا، أي كتلة المفتاح والرسالة. كم بايتًا في التجزئة الداخلية؟',
        choices: ['28', '64', '32', '92'],
        why: 'تعطي SHA-256 دائمًا 256 بتًا، أي 32 بايتًا.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'What does a correct HMAC tag tell the receiver?',
        choices: ['Nobody else was able to read the message', "The sender's address", 'The time it was sent', 'The message is unchanged and comes from someone with the key'],
        why: 'Without the key nobody can make the right tag for a changed message.',
      },
      ar: {
        ask: 'بماذا يخبر وسم HMAC الصحيح المستقبِل؟',
        choices: ['أن أحدًا آخر لم يستطع قراءة الرسالة', 'بعنوان المرسل', 'بوقت الإرسال', 'أن الرسالة لم تتغير وأنها ممن يملك المفتاح'],
        why: 'لا يستطيع أحد دون المفتاح صنع الوسم الصحيح لرسالة معدّلة.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Why does HMAC hash twice?',
        choices: ['So that nobody can extend the message without the key', 'To make the tag shorter', 'To encrypt the message so that nobody can read it', 'Because the key is too long'],
        why: 'With one plain hash of key and message an attacker could go on hashing from the result.',
      },
      ar: {
        ask: 'لماذا يطبّق HMAC التجزئة مرتين؟',
        choices: ['كي لا يستطيع أحد إطالة الرسالة دون المفتاح', 'لتقصير الوسم', 'لتشفير الرسالة كي لا يقرأها أحد غير المستقبِل', 'لأن المفتاح طويل جدًا'],
        why: 'مع تجزئة واحدة للمفتاح والرسالة يستطيع المهاجم متابعة التجزئة من الناتج.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'How does HMAC differ from a digital signature?',
        choices: ['HMAC needs no key', 'Both sides of HMAC share the same secret key', 'HMAC only works for short messages', 'HMAC hides the message'],
        why: 'So the receiver could have made the tag too. Only a signature proves to others who wrote it.',
      },
      ar: {
        ask: 'بماذا يختلف HMAC عن التوقيع الرقمي؟',
        choices: ['لا يحتاج HMAC إلى مفتاح', 'يشترك طرفا HMAC في المفتاح السري نفسه', 'يعمل HMAC للرسائل القصيرة فقط', 'يخفي HMAC الرسالة'],
        why: 'ولذلك كان بإمكان المستقبِل صنع الوسم أيضًا، ولا يثبت للآخرين من كتب الرسالة إلا التوقيع.',
      },
    },
  ],
};
