// AES. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'aes', options: { mode: 'encrypt', rounds: 'grouped', message: 'Meet me at eight', key: 'my secret key 16' } },
  questions: [
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 3,
      real: run => run.read(8, /(\d+) of 16 bytes changed/),
      en: {
        ask: 'The block has 16 bytes, and the key goes over it with XOR now. No byte of this key is 0. How many bytes change?',
        choices: ['4', '8', '12', '16'],
        why: 'Every byte meets its own key byte, and only a key byte of 0 would leave it as it was.',
      },
      ar: {
        ask: 'في الكتلة 16 بايتًا، ويُطبق عليها المفتاح الآن بعملية XOR. ولا يوجد في هذا المفتاح بايت قيمته 0. كم بايتًا يتغير؟',
        choices: ['4', '8', '12', '16'],
        why: 'يقابل كل بايت بايتًا من المفتاح، ولا يبقيه كما هو إلا بايت مفتاح قيمته 0.',
      },
    },
    {
      kind: 'next', pause: 9, to: 10, focus: {}, answer: 1,
      real: run => run.read(10, /the top row stays/) && 'It stays',
      en: {
        ask: 'Next comes ShiftRows. Rows 2, 3 and 4 move left by 1, 2 and 3 places. What does the top row do?',
        choices: ['It moves 4 places', 'It stays', 'It moves right', 'It is replaced'],
        why: 'The top row moves by 0. After this step every column holds bytes from all four columns.',
      },
      ar: {
        ask: 'تأتي الآن الخطوة ShiftRows، فتتحرك الصفوف 2 و3 و4 يسارًا بمقدار 1 و2 و3. ماذا يفعل الصف الأول؟',
        choices: ['يتحرك 4 أماكن', 'يبقى مكانه', 'يتحرك يمينًا', 'يُستبدل'],
        why: 'يتحرك الصف الأول بمقدار 0. وبعد هذه الخطوة يحوي كل عمود بايتات من الأعمدة الأربعة كلها.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Which step uses the secret key?',
        choices: ['SubBytes', 'ShiftRows', 'MixColumns', 'AddRoundKey'],
        why: 'The other steps are public and could be undone by anyone.',
      },
      ar: {
        ask: 'أي خطوة تستخدم المفتاح السري؟',
        choices: ['الخطوة SubBytes', 'الخطوة ShiftRows', 'الخطوة MixColumns', 'الخطوة AddRoundKey'],
        why: 'الخطوات الأخرى معلنة، ويستطيع أي شخص عكسها.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Why can nobody simply try all keys of AES-128?',
        choices: ['There are 2^128 of them', 'The keys are kept in a bank', 'AES changes its key every second', 'It is forbidden by law'],
        why: 'Even a billion billion tries per second would take far longer than the universe has existed.',
      },
      ar: {
        ask: 'لماذا لا يستطيع أحد ببساطة تجربة كل مفاتيح AES-128؟',
        choices: ['لأن عددها 2^128', 'لأن المفاتيح محفوظة في بنك', 'لأن AES يغيّر مفتاحه كل ثانية', 'لأن القانون يمنع ذلك'],
        why: 'حتى مليار مليار محاولة في الثانية ستستغرق أطول بكثير من عمر الكون.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'A long message has two equal blocks. Each block is encrypted on its own with the same key (ECB). What is the danger?',
        choices: ['The encrypted message becomes twice as long as before', 'The second block is lost', 'The two encrypted blocks are equal too, which shows a pattern', 'The key becomes public'],
        why: 'That is why programs use a mode such as GCM, where equal blocks look different.',
      },
      ar: {
        ask: 'في رسالة طويلة كتلتان متساويتان، وتُشفّر كل كتلة وحدها بالمفتاح نفسه (ECB). ما الخطر؟',
        choices: ['تصبح الرسالة المشفّرة بضعف طولها السابق', 'تضيع الكتلة الثانية', 'تكون الكتلتان المشفّرتان متساويتين أيضًا فيظهر نمط', 'يصبح المفتاح معلنًا'],
        why: 'ولهذا تستخدم البرامج نمطًا مثل GCM تبدو فيه الكتل المتساوية مختلفة.',
      },
    },
  ],
};
