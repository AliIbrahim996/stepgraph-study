// Diffie-Hellman. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'diffie-hellman', options: { mode: 'exchange', p: '23', g: '5', a: '6', b: '15', e: '13' } },
  questions: [
    {
      kind: 'next', pause: 8, to: 9, focus: { labels: ['Alice sends', 'A crosses'] }, answer: 2,
      real: run => run.read(9, /Alice sends A = (\d+)/),
      en: {
        ask: "Alice's secret is a = 6, and she has worked out 5^6 mod 23 = 8. Which number does she send?",
        choices: ['5', '6', '8', '23'],
        why: 'She sends only the result, 8. Her secret 6 never leaves her.',
      },
      ar: {
        ask: 'سر أليس هو a = 6، وقد حسبت 5^6 mod 23 = 8. أي عدد ترسل؟',
        choices: ['5', '6', '8', '23'],
        why: 'ترسل الناتج 8 فقط، ولا يخرج سرها 6 من عندها أبدًا.',
      },
    },
    {
      kind: 'next', pause: 23, to: 24, focus: { labels: ["Alice's key", "Bob's key"] }, answer: 0,
      real: run => run.read(24, /Both keys are (\d+)/),
      en: {
        ask: 'Alice worked out 19^6 mod 23 = 2. Bob has worked out 8^15 mod 23. What did he get?',
        choices: ['2', '8', '15', '19'],
        why: 'Both get g^(ab) mod p, so they share the same key.',
      },
      ar: {
        ask: 'حسبت أليس 19^6 mod 23 = 2، وحسب بوب 8^15 mod 23. على ماذا حصل؟',
        choices: ['2', '8', '15', '19'],
        why: 'يحصل كلاهما على g^(ab) mod p، فيشتركان في المفتاح نفسه.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Eve hears everything that is sent. Which of these does she not know?',
        choices: ['The prime p', "Alice's secret a", 'The base g', "Alice's number A"],
        why: 'To get a from A she would have to solve the discrete logarithm, which is too slow for huge primes.',
      },
      ar: {
        ask: 'تسمع إيف كل ما يُرسل. أي من هذه لا تعرفه؟',
        choices: ['العدد الأولي p', 'سر أليس a', 'الأساس g', 'عدد أليس A'],
        why: 'لتحصل على a من A عليها حل اللوغاريتم المتقطع، وهذا بطيء جدًا مع الأعداد الأولية الضخمة.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'What do Alice and Bob have at the end?',
        choices: ['A message that both of them have signed', "Each other's secrets", 'A list of primes', 'A shared secret key that was never sent'],
        why: 'They can now use it for a fast cipher such as AES.',
      },
      ar: {
        ask: 'ما الذي يملكه أليس وبوب في النهاية؟',
        choices: ['رسالة وقّعها كل منهما بمفتاحه الخاص', 'سر كل منهما الآخر', 'قائمة أعداد أولية', 'مفتاح سري مشترك لم يُرسل قط'],
        why: 'يمكنهما الآن استخدامه في شيفرة سريعة مثل AES.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Eve can also change messages and talks to each of them as if she were the other. What helps against that?',
        choices: ['A larger prime', 'Sending the numbers twice', 'Signing the numbers that are sent', 'A different base g'],
        why: 'Diffie-Hellman alone does not show who you are talking to. A signature does.',
      },
      ar: {
        ask: 'تستطيع إيف أيضًا تغيير الرسائل، وتخاطب كلًا منهما كأنها الآخر. ما الذي يحمي من ذلك؟',
        choices: ['عدد أولي أكبر', 'إرسال الأعداد مرتين', 'توقيع الأعداد المرسلة', 'أساس g مختلف'],
        why: 'لا يبيّن ديفي-هيلمان وحده مع من تتحدث، أما التوقيع فيبيّنه.',
      },
    },
  ],
};
