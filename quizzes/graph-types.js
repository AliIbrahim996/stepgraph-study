// Types of graphs. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'graph-types', sample: 'basic', options: { mode: 'tour' } },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: {}, answer: 1,
      real: run => run.read(3, /Bob does not follow Ann/) && 'Ann follows Bob, but not the other way round',
      en: {
        ask: 'An arrow means "follows". There is an arrow from Ann to Bob. What do we know?',
        choices: ['Bob follows Ann, but not the other way round', 'Ann follows Bob, but not the other way round', 'They follow each other', 'Neither follows the other'],
        why: 'An arrow points one way only. That is what makes a graph directed.',
      },
      ar: {
        ask: 'السهم يعني «يتابع»، وهناك سهم من Ann إلى Bob. ماذا نعرف؟',
        choices: ['يتابع Bob حساب Ann وليس العكس', 'يتابع Ann حساب Bob وليس العكس', 'يتابع كل منهما الآخر', 'لا يتابع أحدهما الآخر'],
        why: 'يشير السهم في اتجاه واحد فقط، وهذا ما يجعل البيان موجّهًا.',
      },
    },
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 2,
      real: run => run.read(5, /takes 3 \+ 2 = 5 minutes\. The direct road takes 9/) && 'Through Shop',
      en: {
        ask: 'Home to Shop takes 3 minutes, Shop to School 2, and the direct road from Home to School 9. Which way is quicker?',
        choices: ['The direct road', 'Both take the same time', 'Through Shop', 'It cannot be known'],
        why: '3 + 2 = 5 minutes beats 9, although it uses one edge more.',
      },
      ar: {
        ask: 'الطريق من Home إلى Shop يستغرق 3 دقائق، ومن Shop إلى School دقيقتين، والطريق المباشر من Home إلى School يستغرق 9. أي الطريقين أسرع؟',
        choices: ['الطريق المباشر', 'كلاهما يستغرق الوقت نفسه', 'عبر Shop', 'لا يمكن معرفة ذلك'],
        why: 'المدة 3 + 2 = 5 دقائق أفضل من 9، مع أنها تستخدم حافة إضافية.',
      },
    },
    {
      kind: 'next', pause: 14, to: 15, focus: {}, answer: 1,
      real: run => run.read(15, /That makes 5 × 4 \/ 2 = (\d+) edges/),
      en: {
        ask: 'In a complete graph every pair is linked. How many edges does it have with 5 vertices?',
        choices: ['5', '10', '20', '25'],
        why: 'Each of the 5 vertices has 4 edges, and every edge is counted twice: 5 × 4 / 2 = 10.',
      },
      ar: {
        ask: 'في البيان التام يرتبط كل زوج من الرؤوس. كم حافة فيه مع 5 رؤوس؟',
        choices: ['5', '10', '20', '25'],
        why: 'لكل رأس من الخمسة 4 حواف، وكل حافة تُحسب مرتين: 5 × 4 / 2 = 10.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Cooking a meal has steps that must come before others. Which type of graph fits?',
        choices: ['A complete graph', 'An undirected graph', 'A cyclic graph', 'A DAG'],
        why: 'The arrows show what comes first, and a cycle would mean that you could never begin.',
      },
      ar: {
        ask: 'لطبخ وجبة خطوات يجب أن تسبق غيرها. أي نوع من البيان يناسب ذلك؟',
        choices: ['بيان تام يربط كل رأسين', 'بيان غير موجّه', 'بيان دوري', 'بيان موجّه بلا دورات (DAG)'],
        why: 'تبيّن الأسهم ما يأتي أولًا، ووجود دورة يعني أنك لن تستطيع البدء أبدًا.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Edges only go between people and jobs, never between two people. What is such a graph called?',
        choices: ['Bipartite', 'Disconnected', 'Weighted', 'Complete'],
        why: 'Its vertices form two groups, and every edge joins one group to the other.',
      },
      ar: {
        ask: 'تصل الحواف بين الأشخاص والوظائف فقط، ولا تصل بين شخصين أبدًا. ماذا يسمى هذا البيان؟',
        choices: ['ثنائي التجزئة', 'غير متصل', 'موزون', 'تام'],
        why: 'تنقسم رؤوسه إلى مجموعتين، وتصل كل حافة إحداهما بالأخرى.',
      },
    },
  ],
};
