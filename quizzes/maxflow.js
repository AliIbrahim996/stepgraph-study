// Maximum flow. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'maxflow', sample: 'flow' },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: { labels: ['S', 'A', 'C', 'T'] }, answer: 1,
      real: run => run.read(2, /The smallest one, (\d+), is the bottleneck/),
      en: {
        ask: 'The pipes on the path S, A, C, T can carry 16, 12 and 20. How much can flow along this path?',
        choices: ['16', '12', '20', '48'],
        why: 'The narrowest pipe decides. It is the bottleneck.',
      },
      ar: {
        ask: 'تتسع الأنابيب على المسار S وA وC وT لمقدار 16 و12 و20. كم يمكن أن يتدفق على هذا المسار؟',
        choices: ['16', '12', '20', '48'],
        why: 'الأنبوب الأضيق هو الذي يحدد، وهو عنق الزجاجة.',
      },
    },
    {
      kind: 'next', pause: 5, to: 6, focus: {}, answer: 2,
      real: run => run.read(6, /total flow is now (\d+)/),
      en: {
        ask: '12 units are flowing already. The next path has room for 4 more. What is the total flow now?',
        choices: ['4', '12', '16', '48'],
        why: 'Every path adds its bottleneck to the total: 12 + 4 = 16.',
      },
      ar: {
        ask: 'تتدفق 12 وحدة بالفعل، والمسار التالي يتسع لـ 4 أخرى. ما التدفق الكلي الآن؟',
        choices: ['4', '12', '16', '48'],
        why: 'يضيف كل مسار عنق زجاجته إلى المجموع: 12 + 4 = 16.',
      },
    },
    {
      kind: 'next', pause: 11, to: 12, focus: {}, answer: 0,
      real: run => run.read(12, /capacities add up to (\d+)/),
      en: {
        ask: 'The largest flow is 23. The full edges A→C, D→C and D→T cut S off from T. What do their capacities add up to?',
        choices: ['23', '20', '29', '46'],
        why: 'The largest flow always equals the smallest cut: 12 + 7 + 4 = 23.',
      },
      ar: {
        ask: 'التدفق الأعظمي هو 23، والحواف الممتلئة A→C وD→C وD→T تفصل S عن T. ما مجموع سعاتها؟',
        choices: ['23', '20', '29', '46'],
        why: 'التدفق الأعظمي يساوي دائمًا القطع الأدنى: 12 + 7 + 4 = 23.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'When is the flow as large as possible?',
        choices: ['When every edge is full', 'After three paths', 'When all edges carry the same amount', 'When no path with free room is left from source to sink'],
        why: 'Many edges can still have room. It only matters that no path gets through any more.',
      },
      ar: {
        ask: 'متى يكون التدفق أكبر ما يمكن؟',
        choices: ['عندما تمتلئ كل الحواف', 'بعد ثلاثة مسارات', 'عندما تحمل كل الحواف المقدار نفسه', 'عندما لا يبقى مسار فيه متسع من المنبع إلى المصب'],
        why: 'قد يبقى متسع في حواف كثيرة، والمهم أنه لم يعد أي مسار يصل.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'You want more water to arrive. Which pipe should you widen first?',
        choices: ['The longest one', 'One that belongs to the minimum cut', 'One that is half empty', 'The one next to the source'],
        why: 'Only the pipes of the minimum cut hold the flow back. Widening others changes nothing.',
      },
      ar: {
        ask: 'تريد أن يصل ماء أكثر. أي أنبوب توسّعه أولًا؟',
        choices: ['الأطول', 'أنبوبًا ينتمي إلى القطع الأدنى', 'أنبوبًا نصف فارغ', 'الأنبوب المجاور للمنبع'],
        why: 'أنابيب القطع الأدنى وحدها هي التي تعيق التدفق، وتوسيع غيرها لا يغير شيئًا.',
      },
    },
  ],
};
