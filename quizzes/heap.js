// The priority queue and the heap. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'heap', options: { message: '7, 4, 9, 2, 5, remove, remove' } },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: {}, answer: 2,
      real: run => run.read(3, /4 is smaller than its parent 7, so they swap/) && '4 and 7 swap places',
      en: {
        ask: '4 was added below 7. In this heap no parent may be larger than its children. What happens now?',
        choices: ['4 stays below 7', '7 is removed', '4 and 7 swap places', '4 becomes a second root'],
        why: '4 is smaller than its parent 7, so it moves up.',
      },
      ar: {
        ask: 'أُضيف 4 تحت 7. وفي هذه الكومة لا يجوز أن يكون الأب أكبر من أبنائه. ماذا يحدث الآن؟',
        choices: ['يبقى 4 تحت 7', 'يُحذف 7', 'يتبادل 4 و7 مكانيهما', 'يصبح 4 جذرًا ثانيًا'],
        why: 'العدد 4 أصغر من أبيه 7، فيصعد.',
      },
    },
    {
      kind: 'next', pause: 10, to: 11, focus: {}, answer: 1,
      real: run => run.read(11, /take the root, (\d+)/),
      en: {
        ask: 'The heap holds 2, 4, 5, 7 and 9. Which number is taken out first?',
        choices: ['9', '2', '5', '7'],
        why: 'The smallest number is always at the root.',
      },
      ar: {
        ask: 'في الكومة 2 و4 و5 و7 و9. أي عدد يُؤخذ أولًا؟',
        choices: ['9', '2', '5', '7'],
        why: 'العدد الأصغر موجود دائمًا في الجذر.',
      },
    },
    {
      kind: 'next', pause: 11, to: 12, focus: {}, answer: 0,
      real: run => run.read(12, /larger than (\d+), its smaller child/),
      en: {
        ask: 'The last number, 5, moved to the root. Its children are 4 and 9. Which one does it swap with?',
        choices: ['4', '9', 'Both of them', 'Neither'],
        why: 'It swaps with the smaller child. With 9 at the root, 9 would be above the smaller 4.',
      },
      ar: {
        ask: 'انتقل العدد الأخير 5 إلى الجذر، وابناه 4 و9. مع أيهما يتبادل المكان؟',
        choices: ['4', '9', 'كليهما', 'لا أحد منهما'],
        why: 'يتبادل مع الابن الأصغر، فلو صعد 9 إلى الجذر لصار فوق 4 الأصغر منه.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'How does a priority queue differ from a normal queue?',
        choices: ['It can hold many more items at once', 'It never gets empty', 'It only stores numbers', 'The most important item leaves first'],
        why: 'In a normal queue the item that came first leaves first, however urgent the others are.',
      },
      ar: {
        ask: 'بماذا يختلف طابور الأولوية عن الطابور العادي؟',
        choices: ['يتسع لعدد أكبر من العناصر', 'لا يفرغ أبدًا', 'لا يخزّن إلا الأعداد', 'العنصر الأهم يخرج أولًا'],
        why: 'في الطابور العادي يخرج من جاء أولًا، مهما كان الآخرون مستعجلين.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why is adding to a heap of a million numbers still quick?',
        choices: ['The heap is fully sorted', 'The number moves along one path of about 20 steps', 'The heap only keeps the smallest numbers', 'The number always stays at the bottom'],
        why: 'The tree is only about 20 levels high, so adding is O(log n).',
      },
      ar: {
        ask: 'لماذا تبقى الإضافة إلى كومة من مليون عدد سريعة؟',
        choices: ['لأن الكومة مرتبة بالكامل', 'لأن العدد يتحرك على مسار واحد من نحو 20 خطوة', 'لأن الكومة تحتفظ بأصغر الأعداد فقط', 'لأن العدد يبقى دائمًا في الأسفل'],
        why: 'ارتفاع الشجرة نحو 20 مستوى فقط، فالإضافة O(log n).',
      },
    },
  ],
};
