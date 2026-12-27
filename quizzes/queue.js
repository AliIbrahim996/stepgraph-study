// The queue. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'queue', options: { message: 'Ann, Bob, Cat, remove, Dan, remove' } },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 0,
      real: run => run.read(4, /take (\w+),/),
      en: {
        ask: 'Ann, Bob and Cat joined the queue in that order. Who leaves first?',
        choices: ['Ann', 'Bob', 'Cat'],
        why: 'Ann has waited longest, so Ann is at the front.',
      },
      ar: {
        ask: 'دخل Ann ثم Bob ثم Cat الطابور بهذا الترتيب. من يخرج أولًا؟',
        choices: ['Ann', 'Bob', 'Cat'],
        why: 'العنصر Ann هو الأقدم، فهو في المقدمة.',
      },
    },
    {
      kind: 'next', pause: 5, to: 6, focus: {}, answer: 2,
      real: run => run.read(6, /Now (\w+) is at the front/),
      en: {
        ask: 'Bob, Cat and Dan are waiting, and one of them is served now. Who is at the front after that?',
        choices: ['Ann', 'Bob', 'Cat', 'Dan'],
        why: 'Bob is served, and Cat came right after Bob.',
      },
      ar: {
        ask: 'ينتظر Bob وCat وDan، ويُخدم أحدهم الآن. من يكون في المقدمة بعد ذلك؟',
        choices: ['Ann', 'Bob', 'Cat', 'Dan'],
        why: 'يُخدم Bob، وقد جاء Cat بعده مباشرة.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Where does a new item join a queue?',
        choices: ['At the front', 'At the back', 'In the middle', 'Wherever it fits by size'],
        why: 'New items wait behind everyone who came before them.',
      },
      ar: {
        ask: 'أين ينضم العنصر الجديد إلى الطابور؟',
        choices: ['في المقدمة', 'في الآخر', 'في الوسط', 'حيث يناسب حجمه'],
        why: 'تنتظر العناصر الجديدة خلف كل من جاء قبلها.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Several people send pages to one printer. Why does it use a queue?',
        choices: ['To print the shortest page first', 'To save paper', 'To print the newest page first', 'To print in the order the pages arrived'],
        why: 'First in, first out: the page that arrived first is printed first.',
      },
      ar: {
        ask: 'يرسل عدة أشخاص صفحات إلى طابعة واحدة. لماذا تستخدم طابورًا؟',
        choices: ['لتطبع أقصر صفحة أولًا', 'لتوفير الورق', 'لتطبع أحدث صفحة أولًا', 'لتطبع بترتيب وصول الصفحات'],
        why: 'الداخل أولًا يخرج أولًا: تُطبع الصفحة التي وصلت أولًا قبل غيرها.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'You add 1, 2 and 3 to a queue and to a stack. Then you take one item from each. What do you get?',
        choices: ['1 from the queue, 3 from the stack', '3 from the queue, 1 from the stack', '1 from both', '3 from both'],
        why: 'A queue gives the oldest item, and a stack gives the newest.',
      },
      ar: {
        ask: 'تضيف 1 و2 و3 إلى طابور وإلى مكدس، ثم تأخذ عنصرًا من كل منهما. ماذا تحصل عليه؟',
        choices: ['1 من الطابور و3 من المكدس', '3 من الطابور و1 من المكدس', '1 من كليهما', '3 من كليهما'],
        why: 'يعطي الطابور العنصر الأقدم، ويعطي المكدس العنصر الأحدث.',
      },
    },
  ],
};
