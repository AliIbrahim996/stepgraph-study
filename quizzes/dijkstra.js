// Dijkstra's algorithm. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'dijkstra', sample: 'map' },
  questions: [
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Which vertex does Dijkstra settle next?',
        choices: ['The one that was discovered first', 'The one closest to the target', 'The unsettled one with the smallest known cost', 'The one with the most edges'],
        why: 'No other route can still beat the smallest known cost, so that vertex is safe to settle.',
      },
      ar: {
        ask: 'أي رأس تحسمه ديكسترا بعد ذلك؟',
        choices: ['الذي اكتُشف أولًا', 'الأقرب إلى الهدف', 'غير المحسوم ذو أصغر كلفة معروفة', 'صاحب أكبر عدد من الحواف'],
        why: 'لا يمكن لأي طريق آخر أن يتفوق على أصغر كلفة معروفة، ولذلك يمكن حسم ذلك الرأس باطمئنان.',
      },
    },
    {
      kind: 'next', pause: 5, to: 6, focus: { labels: ['A', 'B', 'D'] }, answer: 1,
      real: run => run.label(6, 'D').replace('d=', ''),
      en: {
        ask: 'B is settled with cost 5, and the road from B to D costs 5. D already has cost 7. What is the cost of D after this step?',
        choices: ['5', '7', '10', '12'],
        why: 'Going through B would cost 5 + 5 = 10, which is worse than 7, so D keeps its cost.',
      },
      ar: {
        ask: 'حُسم B بكلفة 5، وكلفة الطريق من B إلى D هي 5. ولدى D كلفة 7 من قبل. ما كلفة D بعد هذه الخطوة؟',
        choices: ['5', '7', '10', '12'],
        why: 'المرور عبر B يكلف 5 + 5 = 10، وهذا أسوأ من 7، فيحتفظ D بكلفته.',
      },
    },
    {
      kind: 'next', pause: 15, to: 16, focus: { labels: ['E', 'F', 'G', 'H'] }, answer: 0,
      real: run => run.current(16),
      en: {
        ask: 'A, B, C and D are settled. E has cost 9, F has 12 and G has 12. Which vertex is settled next?',
        choices: ['E', 'F', 'G', 'H'],
        why: 'E has the smallest known cost, 9. H has no known cost yet.',
      },
      ar: {
        ask: 'حُسمت A وB وC وD. كلفة E هي 9، وكلفة F هي 12، وكلفة G هي 12. أي رأس يُحسم الآن؟',
        choices: ['E', 'F', 'G', 'H'],
        why: 'لدى E أصغر كلفة معروفة، وهي 9. أما H فليست له كلفة معروفة بعد.',
      },
    },
    {
      kind: 'next', pause: 22, to: 23, focus: { labels: ['F', 'G', 'H'] }, answer: 1,
      real: run => run.label(23, 'H').replace('d=', ''),
      en: {
        ask: 'H has cost 17 through F. Now G is settled with cost 12, and the road from G to H costs 4. What is the cost of H after this step?',
        choices: ['4', '16', '17', '33'],
        why: 'The road through G costs 12 + 4 = 16, which beats 17, so H switches to it.',
      },
      ar: {
        ask: 'كلفة H هي 17 عبر F. والآن حُسم G بكلفة 12، وكلفة الطريق من G إلى H هي 4. ما كلفة H بعد هذه الخطوة؟',
        choices: ['4', '16', '17', '33'],
        why: 'الطريق عبر G يكلف 12 + 4 = 16، وهذا أفضل من 17، فينتقل H إليه.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Which of these can make Dijkstra give a wrong answer?',
        choices: ['Two roads with the same cost', 'A loop in the map', 'A road that costs 0', 'A road with a negative cost'],
        why: 'A negative road could make a settled vertex cheaper later, but Dijkstra never goes back to it.',
      },
      ar: {
        ask: 'أي من هذه قد يجعل ديكسترا تعطي إجابة خاطئة؟',
        choices: ['طريقان لهما الكلفة نفسها', 'حلقة في الخريطة', 'طريق كلفته 0', 'طريق كلفته سالبة'],
        why: 'قد يجعل الطريق السالب رأسًا محسومًا أرخص لاحقًا، لكن ديكسترا لا تعود إليه أبدًا.',
      },
    },
  ],
};
