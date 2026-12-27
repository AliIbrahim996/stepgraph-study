// SHA-256. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'sha256', options: { mode: 'hash', rounds: 'grouped', message: 'abc' } },
  questions: [
    {
      kind: 'next', pause: 0, to: 1, focus: {}, answer: 3,
      real: run => run.read(1, /Append (\w\w):/),
      en: {
        ask: 'The message "abc" gets a 1 bit and then seven 0 bits. Which byte is 10000000 in hex?',
        choices: ['01', '08', '10', '80'],
        why: '1000 is 8 and 0000 is 0, so the byte is 80.',
      },
      ar: {
        ask: 'يُضاف إلى الرسالة «abc» البت 1 ثم سبعة أصفار. ما البايت 10000000 بالنظام الست عشري؟',
        choices: ['01', '08', '10', '80'],
        why: 'العدد 1000 هو 8 و0000 هو 0، فالبايت هو 80.',
      },
    },
    {
      kind: 'next', pause: 2, to: 3, focus: {}, answer: 0,
      real: run => run.read(3, /The padded message has (\d+) 512-bit block/),
      en: {
        ask: '"abc" is padded with zeros and its length. How many 512-bit blocks does it fill?',
        choices: ['1', '2', '3', '8'],
        why: 'Three bytes, the 1 bit and the length fit easily into 64 bytes, which is one block.',
      },
      ar: {
        ask: 'تُكمل الرسالة «abc» بالأصفار وبطولها. كم كتلة من 512 بت تملأ؟',
        choices: ['1', '2', '3', '8'],
        why: 'ثلاثة بايتات والبت 1 والطول تتسع لها بسهولة 64 بايتًا، أي كتلة واحدة.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'You change one letter of a long message. What happens to its SHA-256 hash?',
        choices: ['Only the first sign changes', 'Nothing', 'It becomes completely different', 'It gets longer'],
        why: 'The rounds spread every change over all bits. On average half of them flip.',
      },
      ar: {
        ask: 'تغيّر حرفًا واحدًا في رسالة طويلة. ماذا يحدث لتجزئة SHA-256؟',
        choices: ['يتغير الرمز الأول فقط', 'لا شيء', 'تصبح مختلفة تمامًا', 'تصبح أطول'],
        why: 'تنشر الجولات كل تغيير على جميع البتات، وينقلب نصفها في المتوسط.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'How long is the SHA-256 hash of a whole film?',
        choices: ['As long as the film', '256 bits, as always', 'It depends on the length', '256 bytes per minute'],
        why: 'The hash has the same length for every input, from one letter to a film.',
      },
      ar: {
        ask: 'ما طول تجزئة SHA-256 لفيلم كامل؟',
        choices: ['بطول الفيلم', '256 بت كالعادة', 'يعتمد على مدة الفيلم', '256 بايتًا لكل دقيقة'],
        why: 'طول التجزئة واحد لكل مُدخل، من حرف واحد إلى فيلم.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Can you calculate the message back from its hash?',
        choices: ['Yes, with the public key', 'Yes, by running all the rounds backwards', 'Only for short hashes', 'No, you can only guess messages and compare'],
        why: 'Hashing has no key and no way back. That is why a hash works as a fingerprint.',
      },
      ar: {
        ask: 'هل يمكنك حساب الرسالة رجوعًا من تجزئتها؟',
        choices: ['نعم، بالمفتاح العام', 'نعم، بتنفيذ الجولات كلها بالترتيب العكسي', 'للتجزئات القصيرة فقط', 'لا، يمكنك فقط تخمين رسائل والمقارنة'],
        why: 'ليس للتجزئة مفتاح ولا طريق رجوع، ولهذا تصلح أن تكون بصمة.',
      },
    },
  ],
};
