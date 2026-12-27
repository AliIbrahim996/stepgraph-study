// A* search. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'astar', sample: 'trap' },
  questions: [
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 1,
      real: run => run.read(8, /Take (\w): smallest f/),
      en: {
        ask: 'Two vertices are waiting: D with f = 22, and E with f = 13.8. D is the target. Which one does A* take?',
        choices: ['D', 'E', 'Both', 'Neither'],
        why: 'A* takes the smallest f, even when the target is already in sight. A cheaper way may still exist.',
      },
      ar: {
        ask: 'ينتظر رأسان: D وقيمته f = 22، وE وقيمته f = 13.8. والهدف هو D. أيهما يأخذ A*؟',
        choices: ['D', 'E', 'كليهما', 'لا أحد منهما'],
        why: 'يأخذ A* أصغر قيمة f حتى لو ظهر الهدف، فقد يوجد طريق أرخص.',
      },
    },
    {
      kind: 'next', pause: 10, to: 11, focus: { labels: ['C', 'D', 'F'] }, answer: 1,
      real: run => run.read(11, /so g\[D\] = (\d+) via F/),
      en: {
        ask: 'D was reached at cost 22. F has cost 10, and the edge from F to D costs 6. What is the cost of D now?',
        choices: ['6', '16', '22', '38'],
        why: '10 + 6 = 16 is less than 22, so the way through F is better.',
      },
      ar: {
        ask: 'بُلغ D بتكلفة 22. وتكلفة F هي 10، وتكلفة الحافة من F إلى D هي 6. ما تكلفة D الآن؟',
        choices: ['6', '16', '22', '38'],
        why: 'المجموع 10 + 6 = 16 أقل من 22، فالطريق عبر F أفضل.',
      },
    },
    {
      kind: 'next', pause: 1, to: 2, focus: { labels: ['A', 'B', 'E'] }, answer: 3,
      real: run => run.read(2, /so g\[B\] = (\d+) via A/),
      en: {
        ask: 'A has cost 0, and the edge from A to B costs 4. B is about 8.8 away from the target. What is g of B?',
        choices: ['0', '8.8', '12.8', '4'],
        why: 'g is the cost already paid. Together with the estimate h = 8.8 it gives f = 12.8.',
      },
      ar: {
        ask: 'تكلفة A هي 0، وتكلفة الحافة من A إلى B هي 4، ويبعد B عن الهدف نحو 8.8. ما قيمة g للرأس B؟',
        choices: ['0', '8.8', '12.8', '4'],
        why: 'القيمة g هي التكلفة المدفوعة فعلًا، ومع التقدير h = 8.8 تعطي f = 12.8.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What does the estimate h tell A*?',
        choices: ['The cost paid so far', 'The number of edges', 'About how far the target still is', 'Which vertex was visited last'],
        why: 'It pulls the search towards the target. On a map it can be the straight-line distance.',
      },
      ar: {
        ask: 'بماذا يخبر التقدير h خوارزمية A*؟',
        choices: ['بالتكلفة المدفوعة حتى الآن', 'بعدد الحواف', 'ببُعد الهدف تقريبًا', 'بآخر رأس زارته'],
        why: 'يجذب التقدير البحث نحو الهدف، ويمكن أن يكون على الخريطة المسافة المستقيمة.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'When is A* sure to find the cheapest path?',
        choices: ['When h never overestimates', 'When h is as large as possible', 'When all edges cost the same', 'Never'],
        why: 'An estimate that is too high could scare A* away from the best path.',
      },
      ar: {
        ask: 'متى يضمن A* إيجاد أرخص مسار؟',
        choices: ['عندما لا يبالغ h في التقدير أبدًا', 'عندما يكون h أكبر ما يمكن', 'عندما تتساوى تكاليف الحواف', 'لا يضمن ذلك أبدًا'],
        why: 'قد يُبعد التقدير المرتفع جدًا A* عن أفضل مسار.',
      },
    },
  ],
};
