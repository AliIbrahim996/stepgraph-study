// The eight queens puzzle. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'queens', options: { size: '4' } },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 0,
      real: run => run.read(4, /^(\w\d) is safe/),
      en: {
        ask: 'A queen stands on a4. In row 3, a3 and b3 are attacked. Which square is the next one that is safe?',
        choices: ['c3', 'd3', 'a2', 'None'],
        why: 'c3 shares no row, column or diagonal with a4.',
      },
      ar: {
        ask: 'تقف ملكة على a4، وفي الصف 3 المربعان a3 وb3 مهددان. ما المربع الآمن التالي؟',
        choices: ['c3', 'd3', 'a2', 'لا يوجد'],
        why: 'لا يشترك c3 مع a4 في صف أو عمود أو قطر.',
      },
    },
    {
      kind: 'next', pause: 9, to: 10, focus: {}, answer: 2,
      real: run => run.read(10, /a queen on c3: every attempt ran into a dead end\. Remove it/) && 'The queen on c3 is removed',
      en: {
        ask: 'Queens stand on a4 and c3, and every square in row 2 is attacked. What happens now?',
        choices: ['The puzzle has no solution', 'Row 2 stays empty', 'The queen on c3 is removed', 'Both queens are removed'],
        why: 'That is backtracking: take back only the last decision and try the next square.',
      },
      ar: {
        ask: 'تقف ملكتان على a4 وc3، وكل مربعات الصف 2 مهددة. ماذا يحدث الآن؟',
        choices: ['لا حل للمسألة', 'يبقى الصف 2 فارغًا', 'تُزال الملكة من c3', 'تُزال الملكتان'],
        why: 'هذا هو التراجع: ألغِ القرار الأخير فقط وجرّب المربع التالي.',
      },
    },
    {
      kind: 'next', pause: 30, to: 31, focus: {}, answer: 3,
      real: run => run.read(31, /^(\w\d) is safe/),
      en: {
        ask: 'Now queens stand on b4 and d3. Which square in row 2 is safe?',
        choices: ['b2', 'c2', 'd2', 'a2'],
        why: 'b2 shares a column with b4, d2 a column with d3, and c2 a diagonal with d3.',
      },
      ar: {
        ask: 'تقف الملكتان الآن على b4 وd3. أي مربع في الصف 2 آمن؟',
        choices: ['b2', 'c2', 'd2', 'a2'],
        why: 'يقع b2 في عمود b4، ويقع d2 في عمود d3، ويقع c2 على قطر d3.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'How can one queen attack another?',
        choices: ['Only along a row', 'Along a row, a column or a diagonal', 'Only from the next square', 'Like a knight'],
        why: 'That is why every row and every column gets exactly one queen.',
      },
      ar: {
        ask: 'كيف تهدد ملكة ملكة أخرى؟',
        choices: ['على الصف فقط', 'على الصف أو العمود أو القطر', 'من المربع المجاور فقط', 'مثل الحصان'],
        why: 'ولهذا يأخذ كل صف وكل عمود ملكة واحدة بالضبط.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Why is backtracking faster than testing every possible board?',
        choices: ['It knows the right square for every queen in advance', 'It uses more queens', 'It drops a bad start at once, with everything that follows from it', 'It checks only one row'],
        why: 'Once two queens attack each other, no way of filling the other rows can help.',
      },
      ar: {
        ask: 'لماذا يكون التراجع أسرع من فحص كل الرقع الممكنة؟',
        choices: ['لأنه يعرف مسبقًا المربع الصحيح لكل ملكة', 'لأنه يستخدم ملكات أكثر', 'لأنه يترك البداية السيئة فورًا مع كل ما ينتج عنها', 'لأنه يفحص صفًا واحدًا فقط'],
        why: 'متى هددت ملكتان إحداهما الأخرى، فلن تفيد أي طريقة لملء بقية الصفوف.',
      },
    },
  ],
};
