// Greedy best-first search. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'greedy', sample: 'trap' },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: { labels: ['A', 'B', 'E'] }, answer: 0,
      real: run => run.read(4, /Take (\w): it looks closest/),
      en: {
        ask: 'B looks 8.8 away from the target and E looks 9.8 away. Which one does greedy search take?',
        choices: ['B', 'E', 'D', 'The cheaper edge'],
        why: 'It only compares how close things look, and 8.8 is less than 9.8.',
      },
      ar: {
        ask: 'يبدو B على بعد 8.8 من الهدف، وE على بعد 9.8. أيهما يأخذ البحث الجشع؟',
        choices: ['B', 'E', 'D', 'الحافة الأرخص'],
        why: 'لا يقارن إلا القرب الظاهر، و8.8 أقل من 9.8.',
      },
    },
    {
      kind: 'next', pause: 9, to: 10, focus: {}, answer: 3,
      real: run => run.read(10, /total cost (\d+)/),
      en: {
        ask: 'The edges on the path A, B, C, D cost 4, 4 and 14. What does the path cost?',
        choices: ['14', '16', '18', '22'],
        why: '4 + 4 + 14 = 22. Through E and F it would cost only 16, but greedy search never looks at costs.',
      },
      ar: {
        ask: 'تكاليف الحواف على المسار A وB وC وD هي 4 و4 و14. ما تكلفة المسار؟',
        choices: ['14', '16', '18', '22'],
        why: 'المجموع 4 + 4 + 14 = 22. وعبر E وF تكون التكلفة 16 فقط، لكن البحث الجشع لا ينظر إلى التكاليف أبدًا.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What does greedy search ignore?',
        choices: ['The estimate to the target', 'The cost already paid', 'The neighbours', 'The start'],
        why: 'That is the difference from A*, which adds the cost g to the estimate h.',
      },
      ar: {
        ask: 'ما الذي يتجاهله البحث الجشع؟',
        choices: ['التقدير حتى الهدف', 'التكلفة المدفوعة حتى الآن', 'الجيران', 'البداية'],
        why: 'هذا هو الفرق عن A* الذي يضيف التكلفة g إلى التقدير h.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Why would you use greedy search at all?',
        choices: ['It always finds the best path', 'It needs no estimate', 'It often finds a path quickly', 'It visits every vertex'],
        why: 'It runs straight at the target. That is fine when any good path is enough.',
      },
      ar: {
        ask: 'لماذا قد تستخدم البحث الجشع أصلًا؟',
        choices: ['لأنه يجد أفضل مسار دائمًا', 'لأنه لا يحتاج إلى تقدير', 'لأنه كثيرًا ما يجد مسارًا بسرعة', 'لأنه يزور كل الرؤوس'],
        why: 'يندفع مباشرة نحو الهدف، وهذا مناسب عندما يكفي أي مسار جيد.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Which walker behaves like greedy search?',
        choices: ['One who plans every street first', 'One who tries all the ways', 'One who follows the cheapest road', 'One who always walks towards the tower they can see'],
        why: 'It usually works, but a river in between can cost a long detour.',
      },
      ar: {
        ask: 'أي متنزه يتصرف مثل البحث الجشع؟',
        choices: ['من يخطط لكل شارع أولًا', 'من يجرب كل الطرق', 'من يتبع أرخص طريق', 'من يسير دائمًا نحو البرج الذي يراه'],
        why: 'ينجح ذلك غالبًا، لكن نهرًا في الطريق قد يكلف التفافًا طويلًا.',
      },
    },
  ],
};
