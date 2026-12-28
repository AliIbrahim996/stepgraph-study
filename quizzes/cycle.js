// Finding a cycle. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'cycle', sample: 'cycle' },
  questions: [
    {
      kind: 'next', pause: 11, to: 12, focus: { labels: ['B', 'F'] }, answer: 1,
      real: run => run.read(12, /F → B closes a cycle/) && 'A cycle',
      en: {
        ask: 'The current path is A, B, C, D, E, F. F has an edge to B. What has been found?',
        choices: ['A dead end', 'A cycle', 'A shorter path', 'Nothing special'],
        why: 'B is grey, so it is still on the path. The edge leads back into the same path.',
      },
      ar: {
        ask: 'المسار الحالي هو A وB وC وD وE وF، وللرأس F حافة إلى B. ماذا وُجد؟',
        choices: ['طريق مسدود', 'دورة', 'مسار أقصر', 'لا شيء مميز'],
        why: 'الرأس B رمادي، أي إنه ما زال على المسار، والحافة تعود إلى المسار نفسه.',
      },
    },
    {
      kind: 'next', pause: 4, to: 5, focus: { labels: ['A', 'B', 'C'] }, answer: 2,
      real: run => run.read(5, /Enter C and colour it grey/) && 'Grey',
      en: {
        ask: 'C is white, so the search enters it. Which colour does C get now?',
        choices: ['White', 'Black', 'Grey', 'It keeps its colour'],
        why: 'Grey means: on the current path, not finished yet.',
      },
      ar: {
        ask: 'لون C أبيض، فيدخله البحث. ما اللون الذي يأخذه C الآن؟',
        choices: ['الأبيض', 'الأسود', 'الرمادي', 'يبقى لونه كما هو'],
        why: 'يعني الرمادي أن الرأس على المسار الحالي ولم ينتهِ بعد.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'The search meets a black vertex, one that is completely finished. What does that mean?',
        choices: ['A cycle was found', 'The graph is empty', 'The search must start again', 'No cycle goes through this edge'],
        why: 'Everything reachable from a black vertex was already checked, and nothing led back to the path.',
      },
      ar: {
        ask: 'يصادف البحث رأسًا أسود، أي منتهيًا تمامًا. ماذا يعني ذلك؟',
        choices: ['وُجدت دورة', 'البيان فارغ', 'يجب أن يبدأ البحث من جديد', 'لا تمر أي دورة بهذه الحافة'],
        why: 'كل ما يمكن بلوغه من الرأس الأسود فُحص من قبل، ولم يعد شيء منه إلى المسار.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'In which case is a cycle a real problem?',
        choices: ['Task A waits for B, and B waits for A', 'A bus drives in a circle', 'Two friends know each other', 'A road leads back home'],
        why: 'Neither task can ever start. That is why build tools look for cycles.',
      },
      ar: {
        ask: 'في أي حالة تكون الدورة مشكلة حقيقية؟',
        choices: ['المهمة A تنتظر B، والمهمة B تنتظر A', 'حافلة تسير في مسار دائري', 'صديقان يعرف كل منهما الآخر', 'طريق يعود إلى المنزل'],
        why: 'لا يمكن لأي من المهمتين أن تبدأ أبدًا، ولهذا تبحث أدوات البناء عن الدورات.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why does the search start again from vertices that were not visited yet?',
        choices: ['To check that the first search made no mistakes', 'A cycle may lie in a part that the first start cannot reach', 'To count the edges', 'To colour every vertex grey'],
        why: 'One start only sees what it can reach. Other parts of the graph need a start of their own.',
      },
      ar: {
        ask: 'لماذا يبدأ البحث من جديد من الرؤوس التي لم تُزر بعد؟',
        choices: ['ليتأكد من أن البحث الأول لم يخطئ في شيء', 'لأن الدورة قد تقع في جزء لا تبلغه البداية الأولى', 'ليعدّ الحواف', 'ليلوّن كل الرؤوس بالرمادي'],
        why: 'لا ترى البداية الواحدة إلا ما يمكنها بلوغه، وتحتاج الأجزاء الأخرى من البيان إلى بداية خاصة بها.',
      },
    },
  ],
};
