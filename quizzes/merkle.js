// Merkle trees. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'merkle', options: { mode: 'prove', item: '3', message: 'Ann, Bob, Cat, Dan, Eve, Fay, Gus, Hal' } },
  questions: [
    {
      kind: 'next', pause: 16, to: 17, focus: {}, answer: 1,
      real: run => run.read(17, /(\d+) hashes in all/),
      en: {
        ask: 'This tree has 8 items. How many hashes does the proof for one item need?',
        choices: ['1', '3', '7', '8'],
        why: 'One hash for every level: 8 becomes 4, then 2, then 1.',
      },
      ar: {
        ask: 'في هذه الشجرة 8 عناصر. كم تجزئة يحتاج برهان عنصر واحد؟',
        choices: ['1', '3', '7', '8'],
        why: 'تجزئة واحدة لكل مستوى: 8 تصبح 4 ثم 2 ثم 1.',
      },
    },
    {
      kind: 'next', pause: 21, to: 22, focus: {}, answer: 2,
      real: run => run.read(22, /item 3 really is in the set/) && 'Item 3 belongs to the set',
      en: {
        ask: 'The proof for item 3 leads to 5ad50254, and the published root is 5ad50254 too. What does that show?',
        choices: ['The tree has a mistake', 'All items are equal', 'Item 3 belongs to the set', 'Item 3 is secret'],
        why: 'Nobody knows how to find other text that leads to the same root.',
      },
      ar: {
        ask: 'يقود برهان العنصر 3 إلى 5ad50254، والجذر المنشور هو أيضًا 5ad50254. ماذا يبيّن ذلك؟',
        choices: ['أن في الشجرة خطأ', 'أن كل العناصر متساوية', 'أن العنصر 3 ينتمي إلى المجموعة', 'أن العنصر 3 سري'],
        why: 'لا يعرف أحد كيف يجد نصًا آخر يقود إلى الجذر نفسه.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'One of a million items changes. What happens to the root?',
        choices: ['It stays the same', 'It gets longer', 'It changes only if the item is the first', 'It changes'],
        why: 'The leaf changes, then its parent, and so on up to the root.',
      },
      ar: {
        ask: 'يتغير عنصر واحد من مليون عنصر. ماذا يحدث للجذر؟',
        choices: ['يبقى كما هو', 'يصبح أطول', 'لا يتغير إلا إذا كان العنصر الأول', 'يتغير'],
        why: 'تتغير الورقة ثم أبوها، وهكذا صعودًا حتى الجذر.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'How is a parent in the tree made?',
        choices: ['By hashing its two children together', 'By adding up all the items', 'By copying the left child', 'By choosing a random number'],
        why: 'So every parent depends on everything below it.',
      },
      ar: {
        ask: 'كيف يُصنع الأب في الشجرة؟',
        choices: ['بتجزئة ابنيه معًا', 'بجمع كل العناصر', 'بنسخ الابن الأيسر', 'باختيار عدد عشوائي'],
        why: 'وهكذا يعتمد كل أب على كل ما تحته.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why does a phone like Merkle proofs?',
        choices: ['They hide the items, so nobody else can read them', 'It can check one item without loading all of them', 'They need no hash function', 'They make the items smaller'],
        why: 'For a million items the root and about 20 hashes are enough.',
      },
      ar: {
        ask: 'لماذا تناسب براهين ميركل الهاتف؟',
        choices: ['لأنها تخفي العناصر فلا يستطيع أحد آخر قراءتها', 'لأنه يستطيع التحقق من عنصر واحد دون تحميلها كلها', 'لأنها لا تحتاج إلى دالة تجزئة', 'لأنها تصغّر العناصر'],
        why: 'يكفي لمليون عنصر الجذر ونحو 20 تجزئة.',
      },
    },
  ],
};
