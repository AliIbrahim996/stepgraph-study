// How a model learns. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'learning', options: { rate: 'good' } },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: {}, answer: 2,
      real: run => run.read(2, /the guess is ([\d.]+) too low/),
      en: {
        ask: 'The model says price = 0.5 × distance. A trip of 1 km really costs 3. How far off is its guess?',
        choices: ['0.5', '1.5', '2.5', '3.5'],
        why: 'It guesses 0.5, and 3 - 0.5 = 2.5. The guess is too low.',
      },
      ar: {
        ask: 'يقول النموذج إن السعر = 0.5 × المسافة. وتكلفة رحلة طولها 1 كم هي 3 في الواقع. بكم يخطئ تخمينه؟',
        choices: ['0.5', '1.5', '2.5', '3.5'],
        why: 'يخمّن 0.5، والفرق 3 - 0.5 = 2.5، فالتخمين منخفض.',
      },
    },
    {
      kind: 'next', pause: 3, to: 5, focus: {}, answer: 0,
      real: run => run.read(5, /So w goes up/) && 'It goes up a little',
      en: {
        ask: 'For 2 km the model guesses 1.5, but the right price is 6. What happens to the number w?',
        choices: ['It goes up a little', 'It goes down a little', 'It stays the same', 'It jumps straight to 6'],
        why: 'The guess was too low, so w has to grow. It moves only part of the way.',
      },
      ar: {
        ask: 'لمسافة 2 كم يخمّن النموذج 1.5، لكن السعر الصحيح 6. ماذا يحدث للعدد w؟',
        choices: ['يرتفع قليلًا', 'ينخفض قليلًا', 'يبقى كما هو', 'يقفز مباشرة إلى 6'],
        why: 'كان التخمين منخفضًا، فيجب أن يكبر w، لكنه يتحرك جزءًا من الطريق فقط.',
      },
    },
    {
      kind: 'next', pause: 13, to: 14, focus: {}, answer: 3,
      real: run => run.read(14, /w is 2\.993, very close to 3/) && 'Close to 3',
      en: {
        ask: 'The trips cost 3 per kilometre. After two rounds of learning, where is w?',
        choices: ['Still at 0.5', 'Close to 1', 'Close to 9', 'Close to 3'],
        why: 'Nobody told the model the rule. The mistakes led it there.',
      },
      ar: {
        ask: 'تكلف الرحلات 3 لكل كيلومتر. أين يصبح w بعد جولتين من التعلّم؟',
        choices: ['ما زال عند 0.5', 'قريبًا من 1', 'قريبًا من 9', 'قريبًا من 3'],
        why: 'لم يخبر أحد النموذج بالقاعدة، بل قادته الأخطاء إليها.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What happens if the learning rate is far too large?',
        choices: ['The model corrects itself so slowly that nothing changes', 'The guesses jump past the right value again and again', 'The examples change', 'The model needs no examples'],
        why: 'Each correction is then larger than the mistake, and w can move further and further away.',
      },
      ar: {
        ask: 'ماذا يحدث إذا كان معدّل التعلّم كبيرًا جدًا؟',
        choices: ['يصحح النموذج نفسه ببطء شديد فلا يكاد يتغير شيء', 'تقفز التخمينات متجاوزة القيمة الصحيحة مرة بعد مرة', 'تتغير الأمثلة', 'لا يحتاج النموذج إلى أمثلة'],
        why: 'يصبح كل تصحيح أكبر من الخطأ نفسه، وقد يبتعد w أكثر فأكثر.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'In which order does a model learn?',
        choices: ['Correct a little, guess, measure the mistake, stop', 'Measure, correct, guess', 'Guess, measure the mistake, correct a little, repeat', 'Read the rule, then use it'],
        why: 'Large AI models follow the same loop, with billions of numbers instead of one.',
      },
      ar: {
        ask: 'بأي ترتيب يتعلم النموذج؟',
        choices: ['يصحح قليلًا ثم يخمّن ثم يقيس الخطأ ثم يتوقف', 'يقيس ثم يصحح ثم يخمّن', 'يخمّن ثم يقيس الخطأ ثم يصحح قليلًا ثم يكرر', 'يقرأ القاعدة ثم يستخدمها'],
        why: 'تتبع نماذج الذكاء الاصطناعي الكبيرة الحلقة نفسها، بمليارات الأعداد بدلًا من عدد واحد.',
      },
    },
  ],
};
