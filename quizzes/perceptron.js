// The perceptron. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'perceptron', options: { mode: 'perceptron', data: 'separable' } },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: {}, answer: 1,
      real: run => run.read(4, /The sign is right, so nothing changes/) && 'Nothing',
      en: {
        ask: 'The next point is marked -, and its score is -3.75. What does the perceptron do?',
        choices: ['It adds the point to the weights', 'Nothing', 'It subtracts the point from the weights', 'It starts again'],
        why: 'The score is negative, as it should be. The perceptron learns only from mistakes.',
      },
      ar: {
        ask: 'النقطة التالية علامتها - ونتيجتها -3.75. ماذا يفعل البيرسبترون؟',
        choices: ['يضيف النقطة إلى الأوزان', 'لا شيء', 'يطرح النقطة من الأوزان', 'يبدأ من جديد'],
        why: 'النتيجة سالبة كما يجب، ولا يتعلم البيرسبترون إلا من الأخطاء.',
      },
    },
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 3,
      real: run => run.read(5, /the wrong sign\. Add the point to the weights/) && 'The point is added to the weights, and the line moves',
      en: {
        ask: 'Now comes a point marked +, but its score is -2.75. What happens?',
        choices: ['Nothing changes', 'The point is removed, because it does not fit the line', 'The mark becomes -', 'The point is added to the weights, and the line moves'],
        why: 'The score should be positive. Adding the point pushes it in that direction.',
      },
      ar: {
        ask: 'تأتي الآن نقطة علامتها + لكن نتيجتها -2.75. ماذا يحدث؟',
        choices: ['لا يتغير شيء', 'تُحذف النقطة لأنها لا تناسب الخط', 'تصبح علامتها -', 'تُضاف النقطة إلى الأوزان ويتحرك الخط'],
        why: 'يجب أن تكون النتيجة موجبة، وإضافة النقطة تدفعها في هذا الاتجاه.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'When does the perceptron stop on its own?',
        choices: ['After exactly one pass', 'When the weights are 0', 'After a pass without a single mistake', 'When the line is horizontal'],
        why: 'Then every point is on its right side and nothing would change any more.',
      },
      ar: {
        ask: 'متى يتوقف البيرسبترون من تلقاء نفسه؟',
        choices: ['بعد جولة واحدة بالضبط', 'عندما تصبح الأوزان 0', 'بعد جولة بلا أي خطأ', 'عندما يصبح الخط أفقيًا'],
        why: 'عندها تكون كل نقطة في جانبها الصحيح ولن يتغير شيء.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'The + points lie in a ring around the - points. Can a perceptron separate them?',
        choices: ['No, no straight line can do that', 'Yes, after enough passes', 'Yes, if the start is good', 'Only with more points'],
        why: 'One perceptron draws one straight line. For other shapes you need a network.',
      },
      ar: {
        ask: 'تقع نقاط + في حلقة حول نقاط -. هل يستطيع البيرسبترون فصلها؟',
        choices: ['لا، فلا يوجد خط مستقيم يفعل ذلك', 'نعم، بعد جولات كافية', 'نعم، إذا كانت البداية جيدة', 'فقط بنقاط أكثر'],
        why: 'يرسم البيرسبترون الواحد خطًا مستقيمًا واحدًا، وتحتاج الأشكال الأخرى إلى شبكة.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What do the weights decide?',
        choices: ['How many points there are', 'The direction of the dividing line', 'The marks of the points', 'The speed of the computer'],
        why: 'The weights turn the line, and the shift b moves it sideways.',
      },
      ar: {
        ask: 'ماذا تحدد الأوزان؟',
        choices: ['عدد النقاط', 'اتجاه الخط الفاصل', 'علامات النقاط', 'سرعة الحاسوب'],
        why: 'تدير الأوزان الخط، وتحركه الإزاحة b جانبيًا.',
      },
    },
  ],
};
