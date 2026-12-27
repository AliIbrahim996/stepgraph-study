// Linear and binary search. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'searching', options: { message: '42, 7, 61, 19, 88, 3, 34, 70, 12, 55, 25', key: '70' } },
  questions: [
    {
      kind: 'next', pause: 9, to: 10, focus: {}, answer: 1,
      real: run => run.read(10, /only be on the right/) && 'On the right',
      en: {
        ask: 'Binary search looks for 70 in the sorted list. The middle number is 34. Where can 70 be?',
        choices: ['On the left', 'On the right', 'On either side', 'It is not in the list'],
        why: 'The list is sorted and 70 is larger than 34, so it can only be on the right.',
      },
      ar: {
        ask: 'يبحث البحث الثنائي عن 70 في القائمة المرتبة، والعدد الأوسط 34. أين يمكن أن يكون 70؟',
        choices: ['على اليسار', 'على اليمين', 'على أي من الجانبين', 'ليس في القائمة'],
        why: 'القائمة مرتبة و70 أكبر من 34، فلا يمكن أن يكون إلا على اليمين.',
      },
    },
    {
      kind: 'next', pause: 12, to: 13, focus: {}, answer: 1,
      real: run => run.read(13, /(\d+) numbers are left/),
      en: {
        ask: 'Five numbers are left: 42, 55, 61, 70 and 88. The middle one, 61, is too small. How many numbers are left after this step?',
        choices: ['1', '2', '3', '4'],
        why: '42, 55 and 61 are out, so only 70 and 88 are left.',
      },
      ar: {
        ask: 'بقيت خمسة أعداد: 42 و55 و61 و70 و88. والأوسط 61 أصغر من المطلوب. كم عددًا يبقى بعد هذه الخطوة؟',
        choices: ['1', '2', '3', '4'],
        why: 'خرجت 42 و55 و61، فلم يبقَ سوى 70 و88.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What does binary search need before it can start?',
        choices: ['An even number of items', 'A list without gaps in the numbers', 'A sorted list', 'A very long list'],
        why: 'Only in a sorted list does one look tell you which half to forget.',
      },
      ar: {
        ask: 'ماذا يحتاج البحث الثنائي قبل أن يبدأ؟',
        choices: ['عدد زوجي من العناصر', 'قائمة بلا فجوات بين الأعداد', 'قائمة مرتبة', 'قائمة طويلة جدًا'],
        why: 'لا تخبرك نظرة واحدة بالنصف الذي تتجاهله إلا في قائمة مرتبة.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'A sorted list has 1,000,000 numbers. About how many looks does binary search need at most?',
        choices: ['20', '1,000', '500,000', '1,000,000'],
        why: 'Halving a million about 20 times leaves a single number.',
      },
      ar: {
        ask: 'في قائمة مرتبة 1,000,000 عدد. كم نظرة يحتاج البحث الثنائي على الأكثر تقريبًا؟',
        choices: ['20', '1,000', '500,000', '1,000,000'],
        why: 'تنصيف المليون نحو 20 مرة يُبقي عددًا واحدًا.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'You search an unsorted list just once. What is the sensible choice?',
        choices: ['Sort it, then use binary search', 'Binary search without sorting', 'Look at random places', 'Linear search'],
        why: 'Sorting takes longer than looking at every number once. It pays off only when you search often.',
      },
      ar: {
        ask: 'تبحث مرة واحدة فقط في قائمة غير مرتبة. ما الخيار المنطقي؟',
        choices: ['ترتيبها ثم استخدام البحث الثنائي', 'البحث الثنائي دون ترتيب', 'النظر في أماكن عشوائية', 'البحث الخطي'],
        why: 'يستغرق الترتيب وقتًا أطول من النظر إلى كل عدد مرة واحدة، ولا يفيد إلا إذا بحثت كثيرًا.',
      },
    },
  ],
};
