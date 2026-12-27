// A neural network. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'network', options: { data: 'xor', k: '3', rate: '2', seed: '1', item: '3' } },
  questions: [
    {
      kind: 'next', pause: 12, to: 13, focus: {}, answer: 1,
      real: run => run.read(13, /the answer is now 0\.258 instead of 0\.181/) && 'A little closer to 1',
      en: {
        ask: 'The network answered 0.181, but 1 was right. Every weight has now moved a little. What does it answer for the same example?',
        choices: ['Exactly 1', 'A little closer to 1', 'A little closer to 0', 'Still 0.181'],
        why: 'It is 0.258 now. One step is tiny, and hundreds of them make the network good.',
      },
      ar: {
        ask: 'أجابت الشبكة 0.181 والصحيح 1، وتحرك الآن كل وزن قليلًا. بماذا تجيب عن المثال نفسه؟',
        choices: ['الواحد بالضبط', 'أقرب قليلًا إلى 1', 'أقرب قليلًا إلى 0', 'ما زالت 0.181'],
        why: 'تجيب الآن 0.258. الخطوة الواحدة صغيرة، ومئات الخطوات تجعل الشبكة جيدة.',
      },
    },
    {
      kind: 'next', pause: 21, to: 22, focus: {}, answer: 2,
      real: run => run.read(22, /the average loss is 0\.0121/) && 'It keeps falling',
      en: {
        ask: 'After 200 rounds the average loss is 0.0527. Training goes on for 68 more rounds. What happens to the loss?',
        choices: ['It rises to 1', 'It stays the same', 'It keeps falling', 'It becomes negative'],
        why: 'It falls to 0.0121, and every answer is now close to the right one.',
      },
      ar: {
        ask: 'بعد 200 جولة أصبح متوسط الخسارة 0.0527، ويستمر التدريب 68 جولة أخرى. ماذا يحدث للخسارة؟',
        choices: ['ترتفع إلى 1', 'تبقى كما هي', 'تستمر في الانخفاض', 'تصبح سالبة'],
        why: 'تنخفض إلى 0.0121، وأصبح كل جواب قريبًا من الصحيح.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'What does the loss measure?',
        choices: ['How wrong the answers are', 'How long training takes', 'How many weights there are', 'How much data was deleted'],
        why: 'Training means changing the weights so that the loss gets smaller.',
      },
      ar: {
        ask: 'ماذا تقيس الخسارة؟',
        choices: ['مقدار خطأ الأجوبة', 'مدة التدريب', 'عدد الأوزان', 'كمية البيانات المحذوفة'],
        why: 'التدريب يعني تغيير الأوزان بحيث تصغر الخسارة.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'What is backpropagation for?',
        choices: ['It runs the network backwards to get the input', 'It deletes useless units', 'It repeats the last example', 'It finds out how much each weight added to the mistake'],
        why: 'The blame goes back from the output through the network, layer by layer.',
      },
      ar: {
        ask: 'ما فائدة الانتشار العكسي؟',
        choices: ['يشغّل الشبكة عكسيًا للحصول على المُدخل', 'يحذف الوحدات غير المفيدة', 'يكرر المثال الأخير', 'يبيّن كم ساهم كل وزن في الخطأ'],
        why: 'تعود المسؤولية عن الخطأ من المُخرج عبر الشبكة طبقة بعد طبقة.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why does this network need hidden units to learn XOR?',
        choices: ['To store all four examples together with their answers', 'One straight line cannot separate the answers 0 and 1', 'To run faster', 'To keep the weights secret'],
        why: 'Each hidden unit draws a line of its own, and the output combines them.',
      },
      ar: {
        ask: 'لماذا تحتاج هذه الشبكة إلى وحدات مخفية لتتعلم XOR؟',
        choices: ['لتخزين الأمثلة الأربعة كلها مع أجوبتها', 'لأن خطًا مستقيمًا واحدًا لا يفصل بين الجوابين 0 و1', 'لتعمل أسرع', 'لإبقاء الأوزان سرية'],
        why: 'ترسم كل وحدة مخفية خطًا خاصًا بها، ويجمع المُخرج بينها.',
      },
    },
  ],
};
