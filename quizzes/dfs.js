// Depth-first search. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'dfs', sample: 'basic' },
  questions: [
    {
      kind: 'next', pause: 2, to: 3, focus: { labels: ['A', 'B', 'C', 'D'] }, answer: 2,
      real: run => run.read(3, /along B → (\w)/),
      en: {
        ask: 'DFS went from A to B. A still has the neighbour C, and B has the new neighbour D. Where does DFS go now?',
        choices: ['A', 'C', 'D', 'It stops'],
        why: 'DFS always goes deeper from where it stands. C has to wait.',
      },
      ar: {
        ask: 'انتقل DFS من A إلى B. ما زال للرأس A الجار C، وللرأس B الجار الجديد D. إلى أين يذهب DFS الآن؟',
        choices: ['A', 'C', 'D', 'يتوقف'],
        why: 'يتعمق DFS دائمًا من حيث يقف، وعلى C أن ينتظر.',
      },
    },
    {
      kind: 'next', pause: 8, to: 9, focus: { labels: ['B', 'D', 'E', 'G'] }, answer: 1,
      real: run => run.read(9, /E → B is a back edge: it closes a cycle/) && 'There is a cycle',
      en: {
        ask: 'DFS came along A, B, D, G to E. Now it looks at B, which is still on the call stack. What does this mean?',
        choices: ['B is visited again', 'There is a cycle', 'E is a dead end', 'The search is finished'],
        why: 'The path already leads from B to E, and the edge back to B closes the circle.',
      },
      ar: {
        ask: 'مرّ DFS عبر A وB وD وG حتى وصل إلى E، وينظر الآن إلى B الذي ما زال في مكدس الاستدعاءات. ماذا يعني ذلك؟',
        choices: ['يُزار B مرة أخرى', 'توجد دورة', 'الرأس E طريق مسدود', 'انتهى البحث'],
        why: 'يقود المسار من B إلى E بالفعل، والحافة العائدة إلى B تغلق الدورة.',
      },
    },
    {
      kind: 'next', pause: 16, to: 17, focus: {}, answer: 2,
      real: run => run.read(17, /DFS does not promise the shortest one/) && 'It is a path, but not the shortest',
      en: {
        ask: 'DFS reached H along A, B, D, G, E, C, F. But A is also linked directly to C. What do we know about this path?',
        choices: ['It is the shortest one', 'It is the only one', 'It is a path, but not the shortest', 'It is wrong'],
        why: 'DFS takes the first path it finds. For the fewest edges use BFS.',
      },
      ar: {
        ask: 'وصل DFS إلى H عبر A وB وD وG وE وC وF، لكن A يرتبط أيضًا بالرأس C مباشرة. ماذا نعرف عن هذا المسار؟',
        choices: ['إنه الأقصر', 'إنه الوحيد', 'إنه مسار، لكنه ليس الأقصر', 'إنه خطأ'],
        why: 'يأخذ DFS أول مسار يجده. ولأقل عدد من الحواف استخدم BFS.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Where does DFS keep the vertices it still has to come back to?',
        choices: ['On a stack', 'In a queue', 'In a priority queue', 'In a sorted list'],
        why: 'The newest vertex comes back first. With recursion, the open calls are that stack.',
      },
      ar: {
        ask: 'أين يحتفظ DFS بالرؤوس التي عليه العودة إليها؟',
        choices: ['في مكدس', 'في طابور', 'في طابور أولوية', 'في قائمة مرتبة'],
        why: 'يعود الرأس الأحدث أولًا، ومع الاستدعاء الذاتي تكون الاستدعاءات المفتوحة هي هذا المكدس.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'What does DFS do at a dead end?',
        choices: ['It starts again from the very first vertex', 'It jumps to a random vertex', 'It stops', 'It goes back to the last vertex with an unvisited neighbour'],
        why: 'Going back one step at a time makes sure that no branch is forgotten.',
      },
      ar: {
        ask: 'ماذا يفعل DFS عند طريق مسدود؟',
        choices: ['يبدأ من جديد من أول رأس في البيان', 'يقفز إلى رأس عشوائي', 'يتوقف', 'يعود إلى آخر رأس له جار لم يُزر'],
        why: 'العودة خطوة خطوة تضمن ألا يُنسى أي فرع.',
      },
    },
  ],
};
