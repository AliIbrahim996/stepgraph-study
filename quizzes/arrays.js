// Arrays and linked lists. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'arrays', options: { item: '2', message: 'Ann, Bob, Cat, Dan, Eve', message2: 'Max' } },
  questions: [
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 3,
      real: run => run.read(5, /move Eve/) && 'Eve',
      en: {
        ask: 'Max should take place 2 of the array, and there is no gap. Who has to move first?',
        choices: ['Ann', 'Cat', 'Dan', 'Eve'],
        why: 'Only the place after Eve is free, so the moving starts at the end.',
      },
      ar: {
        ask: 'يجب أن يأخذ Max المكان 2 في المصفوفة، ولا يوجد فراغ. من يتحرك أولًا؟',
        choices: ['Ann', 'Cat', 'Dan', 'Eve'],
        why: 'المكان الفارغ الوحيد يقع بعد Eve، ولذلك يبدأ التحريك من النهاية.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 2,
      real: run => run.read(8, /(\d+) items had to move/),
      en: {
        ask: 'Max now goes into place 2 of the array. How many items had to move to make room?',
        choices: ['0', '1', '3', '5'],
        why: 'Eve, Dan and Cat each moved one place to the right.',
      },
      ar: {
        ask: 'يدخل Max الآن المكان 2 في المصفوفة. كم عنصرًا تحرك لإفساح المكان؟',
        choices: ['0', '1', '3', '5'],
        why: 'تحرك كل من Eve وDan وCat مكانًا واحدًا إلى اليمين.',
      },
    },
    {
      kind: 'next', pause: 9, to: 10, focus: {}, answer: 1,
      real: run => run.read(10, /let node 1, Bob, point to Max/) && 'Bob',
      en: {
        ask: 'In the linked list Max already points to Cat. Which node has to change its arrow now?',
        choices: ['Ann', 'Bob', 'Cat', 'Dan'],
        why: 'Bob pointed to Cat. Now Bob points to Max, and nobody has to move.',
      },
      ar: {
        ask: 'في القائمة المترابطة يشير Max إلى Cat بالفعل. أي عقدة يجب أن تغيّر سهمها الآن؟',
        choices: ['Ann', 'Bob', 'Cat', 'Dan'],
        why: 'كان Bob يشير إلى Cat، والآن يشير إلى Max، ولا يتحرك أحد.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Why is reading item 500 of an array so quick?',
        choices: ['Its place can be calculated', 'Arrays are always short', 'The array is sorted', 'The computer reads all items at once'],
        why: 'The items lie side by side, so the place is simply start + 500.',
      },
      ar: {
        ask: 'لماذا تكون قراءة العنصر 500 في المصفوفة سريعة جدًا؟',
        choices: ['لأن مكانه يُحسب مباشرة', 'لأن المصفوفات قصيرة دائمًا', 'لأن المصفوفة مرتبة', 'لأن الحاسوب يقرأ كل العناصر معًا'],
        why: 'العناصر متجاورة، ولذلك فالمكان هو ببساطة البداية + 500.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'When is a linked list the better choice?',
        choices: ['When you jump to random positions', 'When the list never changes', 'When you often add items at a place you already know', 'When you want to use less memory'],
        why: 'Adding changes only two arrows once you are at the right node.',
      },
      ar: {
        ask: 'متى تكون القائمة المترابطة هي الخيار الأفضل؟',
        choices: ['عندما تقفز إلى مواضع عشوائية', 'عندما لا تتغير القائمة أبدًا', 'عندما تضيف كثيرًا في مكان تعرفه مسبقًا', 'عندما تريد استخدام ذاكرة أقل'],
        why: 'لا تغيّر الإضافة سوى سهمين ما دمت عند العقدة الصحيحة.',
      },
    },
  ],
};
