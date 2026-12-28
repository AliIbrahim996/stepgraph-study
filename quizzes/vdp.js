// Vertex-disjoint paths. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'vdp', sample: 'hub' },
  questions: [
    {
      kind: 'next', pause: 10, to: 11, focus: {}, answer: 1,
      real: run => run.read(11, /The maximum flow is (\d+)/),
      en: {
        ask: 'Two paths are found, and no further path gets through. How many separate paths are there?',
        choices: ['1', '2', '3', '4'],
        why: 'Each path is one unit of flow, so the maximum flow of 2 is the answer.',
      },
      ar: {
        ask: 'وُجد مساران، ولا يستطيع أي مسار آخر العبور. كم مسارًا منفصلًا يوجد؟',
        choices: ['1', '2', '3', '4'],
        why: 'كل مسار وحدة تدفق واحدة، فالتدفق الأعظمي 2 هو الجواب.',
      },
    },
    {
      kind: 'next', pause: 5, to: 6, focus: {}, answer: 0,
      real: run => run.read(6, /total flow is now (\d+)/),
      en: {
        ask: 'Every edge in this network has capacity 1, and the first path has just been found. How much flow does it carry?',
        choices: ['1', '2', '4', '7'],
        why: 'Seven edges with room for 1 each still let only 1 unit through.',
      },
      ar: {
        ask: 'سعة كل حافة في هذه الشبكة 1، وقد وُجد المسار الأول للتو. كم من التدفق يحمل؟',
        choices: ['1', '2', '4', '7'],
        why: 'سبع حواف تتسع كل منها لوحدة واحدة لا تمرر إلا وحدة واحدة.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Two paths from S to T are vertex-disjoint. What may they share?',
        choices: ['One vertex in the middle', 'One edge', 'Only S and T', 'Nothing at all'],
        why: 'They start and end together, but in between they never meet.',
      },
      ar: {
        ask: 'مساران من S إلى T منفصلا الرؤوس. فيم يجوز أن يشتركا؟',
        choices: ['في رأس واحد في الوسط', 'في حافة واحدة', 'في S وT فقط', 'لا شيء إطلاقًا'],
        why: 'يبدآن وينتهيان معًا، لكنهما لا يلتقيان بينهما أبدًا.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Why is every inner vertex split into an entrance and an exit?',
        choices: ['To make the picture clearer', 'To get more paths', 'To make the paths shorter', 'So that only one path can pass through it'],
        why: 'The edge between entrance and exit has capacity 1. Max flow limits edges, not vertices.',
      },
      ar: {
        ask: 'لماذا يُقسم كل رأس داخلي إلى مدخل ومخرج؟',
        choices: ['ليصبح الرسم أوضح', 'للحصول على مسارات أكثر', 'لتصبح المسارات أقصر', 'كي لا يمر به إلا مسار واحد'],
        why: 'سعة الحافة بين المدخل والمخرج هي 1، فالتدفق الأعظمي يقيّد الحواف لا الرؤوس.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'A network has two vertex-disjoint paths between two computers. What does that give you?',
        choices: ['The data always takes the shorter of the two paths', 'If one device in between fails, the other path still works', 'The network needs no cables', 'Nobody can read the data'],
        why: 'No single device lies on both paths, so one failure cannot cut both.',
      },
      ar: {
        ask: 'في شبكة مساران منفصلا الرؤوس بين حاسوبين. ماذا يفيدك ذلك؟',
        choices: ['تسلك البيانات دائمًا المسار الأقصر بينهما', 'إذا تعطل جهاز بينهما بقي المسار الآخر يعمل', 'لا تحتاج الشبكة إلى كابلات', 'لا يستطيع أحد قراءة البيانات'],
        why: 'لا يقع أي جهاز على المسارين معًا، فلا يقطعهما عطل واحد.',
      },
    },
  ],
};
