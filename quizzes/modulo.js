// Remainders. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'modulo', options: { mode: 'remainder', size: '12', message: '29' } },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 2,
      real: run => run.read(4, /So 29 mod 12 = (\d+)/),
      en: {
        ask: '29 sweets are shared among 12 children, and each gets 2. How many are left over?',
        choices: ['2', '3', '5', '7'],
        why: '2 × 12 = 24, and 29 - 24 = 5. So 29 mod 12 = 5.',
      },
      ar: {
        ask: 'تُوزع 29 قطعة حلوى على 12 طفلًا، ويأخذ كل منهم 2. كم قطعة تبقى؟',
        choices: ['2', '3', '5', '7'],
        why: 'حاصل 2 × 12 = 24، والباقي 29 - 24 = 5، أي 29 mod 12 = 5.',
      },
    },
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 1,
      real: run => run.read(5, /: 5, (\d+), 29/),
      en: {
        ask: '5 and 29 are in the same column. Which number between them has the same remainder?',
        choices: ['12', '17', '24', '25'],
        why: 'Adding 12 never changes the remainder: 5 + 12 = 17.',
      },
      ar: {
        ask: 'يقع 5 و29 في العمود نفسه. أي عدد بينهما له الباقي نفسه؟',
        choices: ['12', '17', '24', '25'],
        why: 'إضافة 12 لا تغيّر الباقي أبدًا: 5 + 12 = 17.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Which remainders are possible when you divide by 12?',
        choices: ['0 to 11', '1 to 12', '0 to 12', 'Any number'],
        why: 'If 12 or more were left, another full row would fit.',
      },
      ar: {
        ask: 'ما البواقي الممكنة عند القسمة على 12؟',
        choices: ['من 0 إلى 11', 'من 1 إلى 12', 'من 0 إلى 12', 'أي عدد'],
        why: 'لو بقي 12 أو أكثر لاتسع المكان لصف كامل آخر.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: "It is 10 o'clock. What does a 12-hour clock show 5 hours later?",
        choices: ['1', '2', '5', '3'],
        why: '10 + 5 = 15, and 15 mod 12 = 3.',
      },
      ar: {
        ask: 'الساعة الآن 10. ماذا تُظهر ساعة من 12 رقمًا بعد 5 ساعات؟',
        choices: ['1', '2', '5', '3'],
        why: 'المجموع 10 + 5 = 15، و15 mod 12 = 3.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why do ciphers like to calculate with remainders?',
        choices: ['Remainders are always prime', 'The results stay in a fixed range', 'Remainders are secret', 'The numbers get larger and larger'],
        why: 'With mod 26 a letter always turns into another letter, never into something outside the alphabet.',
      },
      ar: {
        ask: 'لماذا تحب الشيفرات الحساب بالبواقي؟',
        choices: ['لأن البواقي أعداد أولية دائمًا', 'لأن النتائج تبقى ضمن مجال ثابت', 'لأن البواقي سرية', 'لأن الأعداد تكبر أكثر فأكثر'],
        why: 'مع mod 26 يتحول الحرف دائمًا إلى حرف آخر، ولا يخرج أبدًا عن الأبجدية.',
      },
    },
  ],
};
