// K-means clustering. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'kmeans', options: { data: 'blobs', k: '3', init: 'plusplus', seed: '1' } },
  questions: [
    {
      kind: 'next', pause: 11, to: 12, focus: {}, answer: 0,
      real: run => run.read(12, /It joins cluster (\d)/),
      en: {
        ask: 'A point at (45, 37.5) looks for its cluster. The centres are 1 at (41.6, 39.6), 2 at (69.7, 8.1) and 3 at (21, 13.1). Which one does it join?',
        choices: ['1', '2', '3', 'None'],
        why: 'Centre 1 is only 4 away, and the other two are much further.',
      },
      ar: {
        ask: 'تبحث النقطة (45, 37.5) عن عنقودها. المراكز هي 1 عند (41.6, 39.6) و2 عند (69.7, 8.1) و3 عند (21, 13.1). إلى أيها تنضم؟',
        choices: ['1', '2', '3', 'لا شيء منها'],
        why: 'يبعد المركز 1 مسافة 4 فقط، والآخران أبعد بكثير.',
      },
    },
    {
      kind: 'next', pause: 27, to: 28, focus: {}, answer: 2,
      real: run => run.read(28, /Move every centre to the middle/) && 'Each centre moves to the middle of its points',
      en: {
        ask: 'Every point has joined its nearest centre. What happens next?',
        choices: ['The points move to their centre', 'A new centre is added', 'Each centre moves to the middle of its points', 'The smallest cluster is removed'],
        why: 'The points never move. Only the centres do, and then every point chooses again.',
      },
      ar: {
        ask: 'انضمت كل نقطة إلى أقرب مركز إليها. ماذا يحدث الآن؟',
        choices: ['تتحرك النقاط إلى مركزها', 'يُضاف مركز جديد', 'ينتقل كل مركز إلى وسط نقاطه', 'يُحذف أصغر عنقود'],
        why: 'لا تتحرك النقاط أبدًا، بل المراكز وحدها، ثم تختار كل نقطة من جديد.',
      },
    },
    {
      kind: 'next', pause: 28, to: 29, focus: {}, answer: 1,
      real: run => run.read(29, /K-means has settled/) && 'K-means is finished',
      en: {
        ask: 'In the second round every point keeps its cluster. What does that mean?',
        choices: ['The groups must be wrong', 'K-means is finished', 'More centres are needed', 'The points must be mixed again'],
        why: 'The centres would not move any more, so another round would change nothing.',
      },
      ar: {
        ask: 'في الجولة الثانية تبقى كل نقطة في عنقودها. ماذا يعني ذلك؟',
        choices: ['المجموعات خاطئة حتمًا', 'انتهت خوارزمية k-means', 'يلزم مزيد من المراكز', 'يجب خلط النقاط من جديد'],
        why: 'لن تتحرك المراكز بعد الآن، فلن تغيّر جولة أخرى شيئًا.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'What do you have to tell k-means before it starts?',
        choices: ['The name of every group', 'The right answer for each point', 'The largest distance', 'How many groups there should be'],
        why: 'That number is the k. The points themselves need no labels.',
      },
      ar: {
        ask: 'ماذا يجب أن تخبر k-means قبل أن تبدأ؟',
        choices: ['اسم كل مجموعة', 'الجواب الصحيح لكل نقطة', 'أكبر مسافة', 'عدد المجموعات المطلوب'],
        why: 'هذا العدد هو k، أما النقاط نفسها فلا تحتاج إلى تسميات.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why can two runs of k-means give different groups?',
        choices: ['The points move between the runs', 'They can start with different centres', 'Distances change over time', 'It only works once'],
        why: 'A bad start can end in worse groups. k-means++ spreads the first centres out to avoid that.',
      },
      ar: {
        ask: 'لماذا قد يعطي تشغيلان لخوارزمية k-means مجموعات مختلفة؟',
        choices: ['لأن النقاط تتحرك بين التشغيلين', 'لأنهما قد يبدآن بمراكز مختلفة', 'لأن المسافات تتغير مع الوقت', 'لأنها تعمل مرة واحدة فقط'],
        why: 'قد تنتهي البداية السيئة بمجموعات أسوأ، ولتجنب ذلك تُختار المراكز الأولى متباعدة.',
      },
    },
  ],
};
