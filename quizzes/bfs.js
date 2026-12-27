// Breadth-first search. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'bfs', sample: 'basic' },
  questions: [
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'BFS always explores the vertex that was discovered first. Where does it keep the vertices that are waiting?',
        choices: ['In a stack', 'In a queue', 'In a priority queue', 'In a hash table'],
        why: 'A queue gives back the oldest item first, so BFS finishes one ring before it starts the next.',
      },
      ar: {
        ask: 'يستكشف BFS دائمًا الرأس الذي اكتُشف أولًا. أين يحتفظ بالرؤوس المنتظرة؟',
        choices: ['في مكدس', 'في طابور', 'في طابور أولوية', 'في جدول تجزئة'],
        why: 'يعطي الطابور أقدم عنصر أولًا، ولذلك ينهي BFS حلقة كاملة قبل أن يبدأ التي بعدها.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: { labels: ['A', 'B', 'C', 'E'] }, answer: 2,
      // E keeps its distance and the queue does not grow.
      real: run => (run.label(8, 'E') === run.label(7, 'E') && run.panel(8, 0).length === run.panel(7, 0).length
        ? 'It is skipped' : 'It joins the queue again'),
      en: {
        ask: 'BFS is at C and looks at its neighbour E, which B has already discovered. What happens to E?',
        choices: ['It joins the queue again', 'Its distance becomes 3', 'It is skipped', 'C becomes its parent'],
        why: 'E already has a distance, and BFS discovers every vertex only once.',
      },
      ar: {
        ask: 'وصل BFS إلى C وينظر إلى جاره E الذي اكتشفه B من قبل. ماذا يحدث للرأس E؟',
        choices: ['يدخل الطابور مرة أخرى', 'تصبح مسافته 3', 'يتخطاه BFS', 'يصبح C أباه'],
        why: 'لدى E مسافة مسبقًا، ولا يكتشف BFS أي رأس إلا مرة واحدة.',
      },
    },
    {
      kind: 'next', pause: 9, to: 10, focus: { labels: ['D', 'E', 'F', 'G'] }, answer: 0,
      real: run => run.current(10),
      en: {
        ask: 'A, B and C are done. D, E and F joined the queue in that order. Which vertex does BFS take next?',
        choices: ['D', 'E', 'F', 'G'],
        why: 'D has waited longest, so it leaves the queue first. G has not been discovered yet.',
      },
      ar: {
        ask: 'انتهى BFS من A وB وC. ودخلت D ثم E ثم F الطابور بهذا الترتيب. أي رأس يأخذه BFS الآن؟',
        choices: ['D', 'E', 'F', 'G'],
        why: 'الرأس D هو الأطول انتظارًا، فيخرج من الطابور أولًا. أما G فلم يُكتشف بعد.',
      },
    },
    {
      kind: 'next', pause: 15, to: 16, focus: { labels: ['F', 'H'] }, answer: 2,
      real: run => run.label(16, 'H').replace('d=', ''),
      en: {
        ask: 'F is 2 edges away from A. Its neighbour H is new. Which distance does H get?',
        choices: ['1', '2', '3', '4'],
        why: 'A new vertex is one edge farther than the vertex that found it: 2 + 1 = 3.',
      },
      ar: {
        ask: 'يبعد F عن A حافتين. وجاره H جديد. ما المسافة التي يحصل عليها H؟',
        choices: ['1', '2', '3', '4'],
        why: 'يبعد الرأس الجديد حافة واحدة أكثر من الرأس الذي وجده: 2 + 1 = 3.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Where can BFS miss the shortest route?',
        choices: ['In a maze where every move counts the same', 'In a network of friends', 'In a family tree', 'On a map where the roads have different lengths'],
        why: 'BFS counts edges and ignores their lengths, so use Dijkstra when the roads differ.',
      },
      ar: {
        ask: 'أين يمكن أن يفوّت BFS أقصر طريق؟',
        choices: ['في متاهة تتساوى فيها كل الخطوات', 'في شبكة أصدقاء', 'في شجرة عائلة', 'على خريطة تختلف أطوال طرقها'],
        why: 'يعدّ BFS الحواف ويتجاهل أطوالها، فاستخدم ديكسترا عندما تختلف الطرق.',
      },
    },
  ],
};
