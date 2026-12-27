// The hash table. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'hash-table', options: { size: '7', message: 'Ann, Bob, Cat, Dan, Eve, Max', key: 'Dan' } },
  questions: [
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 1,
      real: run => run.read(5, /belongs in bucket (\d)/),
      en: {
        ask: 'There are 7 buckets. The letters of Cat add up to 24. Which bucket does Cat belong in?',
        choices: ['2', '3', '4', '7'],
        why: '24 = 3 × 7 + 3, so 3 is left over.',
      },
      ar: {
        ask: 'هناك 7 دلاء، ومجموع حروف Cat هو 24. إلى أي دلو ينتمي Cat؟',
        choices: ['2', '3', '4', '7'],
        why: '24 = 3 × 7 + 3، فالباقي 3.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 3,
      real: run => run.read(8, /both words stay in the bucket/) && 'Both stay in bucket 5',
      en: {
        ask: 'Dan belongs in bucket 5, but Bob is already there. What happens?',
        choices: ['Dan replaces Bob', 'Dan goes into bucket 6', 'Dan is not stored', 'Both stay in bucket 5'],
        why: 'This is a collision. The bucket simply keeps both words, one after the other.',
      },
      ar: {
        ask: 'ينتمي Dan إلى الدلو 5، لكن Bob موجود فيه. ماذا يحدث؟',
        choices: ['يحل Dan محل Bob', 'يذهب Dan إلى الدلو 6', 'لا يُخزَّن Dan', 'يبقى الاثنان في الدلو 5'],
        why: 'هذا تصادم، والدلو يحتفظ بالكلمتين معًا، الواحدة بعد الأخرى.',
      },
    },
    {
      kind: 'next', pause: 13, to: 15, focus: {}, answer: 1,
      real: run => run.read(15, /after (\d+) comparisons/),
      en: {
        ask: 'We look for Dan in bucket 5, which holds Bob and then Dan. How many comparisons does it take?',
        choices: ['1', '2', '5', '6'],
        why: 'First Bob, then Dan. The other six buckets are never opened.',
      },
      ar: {
        ask: 'نبحث عن Dan في الدلو 5، وفيه Bob ثم Dan. كم مقارنة نحتاج؟',
        choices: ['1', '2', '5', '6'],
        why: 'نقارن مع Bob ثم مع Dan، ولا نفتح الدلاء الستة الأخرى أبدًا.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'How does a hash table know where a word is?',
        choices: ['It calculates the bucket from the word', 'It keeps the words in alphabetical order', 'It remembers the last search', 'It looks into every bucket'],
        why: 'The same word always gives the same number, so it always leads to the same bucket.',
      },
      ar: {
        ask: 'كيف يعرف جدول التجزئة مكان الكلمة؟',
        choices: ['يحسب رقم الدلو من الكلمة نفسها', 'يحفظ الكلمات بالترتيب الأبجدي', 'يتذكر آخر بحث', 'ينظر في كل الدلاء'],
        why: 'تعطي الكلمة نفسها العدد نفسه دائمًا، فتقود دائمًا إلى الدلو نفسه.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'When does a hash table become slow?',
        choices: ['When the words are short', 'When many buckets are empty', 'When most words land in the same bucket', 'When a word is searched twice'],
        why: 'Then that bucket is just a long list, and finding a word is O(n) again.',
      },
      ar: {
        ask: 'متى يصبح جدول التجزئة بطيئًا؟',
        choices: ['عندما تكون الكلمات قصيرة', 'عندما تكون دلاء كثيرة فارغة', 'عندما تقع معظم الكلمات في الدلو نفسه', 'عندما يُبحث عن كلمة مرتين'],
        why: 'عندها يصبح ذلك الدلو قائمة طويلة، ويعود البحث إلى O(n).',
      },
    },
  ],
};
