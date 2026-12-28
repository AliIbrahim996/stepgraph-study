// The travelling salesman. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'tsp', sample: 'cities', options: { method: '2opt' } },
  questions: [
    {
      kind: 'next', pause: 1, to: 2, focus: {}, answer: 2,
      real: run => run.read(2, /The closest is (\w)/),
      en: {
        ask: 'You are in B. The cities left are C (7), D (6), E (8), F (10) and G (12). Where does "closest first" go?',
        choices: ['C', 'E', 'D', 'G'],
        why: 'D is only 6 away. The rule does not think about what comes later.',
      },
      ar: {
        ask: 'أنت في B، والمدن الباقية هي C (7) وD (6) وE (8) وF (10) وG (12). إلى أين تقود قاعدة «الأقرب أولًا»؟',
        choices: ['C', 'E', 'D', 'G'],
        why: 'تبعد D مسافة 6 فقط، ولا تفكر القاعدة فيما يأتي لاحقًا.',
      },
    },
    {
      kind: 'next', pause: 8, to: 9, focus: {}, answer: 0,
      real: run => run.read(9, /after the swap costs (\d+)/),
      en: {
        ask: 'The tour costs 44. Two roads that cost 18 are replaced by two that cost 16. What does the tour cost now?',
        choices: ['42', '28', '46', '60'],
        why: 'The swap saves 18 - 16 = 2, and 44 - 2 = 42.',
      },
      ar: {
        ask: 'تكلفة الجولة 44. استُبدل طريقان تكلفتهما 18 بطريقين تكلفتهما 16. ما تكلفة الجولة الآن؟',
        choices: ['42', '28', '46', '60'],
        why: 'يوفر التبديل 18 - 16 = 2، و44 - 2 = 42.',
      },
    },
    {
      kind: 'next', pause: 11, to: 12, focus: {}, answer: 1,
      real: run => run.read(12, /That is a local optimum, not necessarily the best tour/) && 'A better tour may still exist',
      en: {
        ask: 'The tour costs 39, and no swap of two roads makes it shorter. What do we know?',
        choices: ['It is certainly the best tour', 'A better tour may still exist', 'The tour is wrong', 'A city is missing'],
        why: 'This is a local optimum. A better tour could need a bigger change than one swap.',
      },
      ar: {
        ask: 'تكلفة الجولة 39، ولا يقصّرها أي تبديل لطريقين. ماذا نعرف؟',
        choices: ['إنها أفضل جولة بالتأكيد', 'قد توجد جولة أفضل', 'الجولة خاطئة', 'تنقص مدينة'],
        why: 'هذا حل أمثل محليًا، وقد تحتاج الجولة الأفضل إلى تغيير أكبر من تبديل واحد.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Why do we not simply try every tour?',
        choices: ['Every tour costs the same', 'Maps are not exact enough', 'It is not allowed', 'The number of tours grows far too fast'],
        why: 'With 20 cities there are about 60,000,000,000,000,000 different tours.',
      },
      ar: {
        ask: 'لماذا لا نجرّب ببساطة كل الجولات؟',
        choices: ['لأن تكلفة كل الجولات واحدة', 'لأن الخرائط ليست دقيقة بما يكفي', 'لأن ذلك غير مسموح', 'لأن عدد الجولات يزداد بسرعة هائلة'],
        why: 'مع 20 مدينة يوجد نحو 60,000,000,000,000,000 جولة مختلفة.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What is the task in the travelling salesman problem?',
        choices: ['Find the shortest way between two cities', 'Visit every city once and return, as cheaply as possible', 'Visit as many cities as possible in a day', 'Find the city closest to all others'],
        why: 'The way back to the start counts too.',
      },
      ar: {
        ask: 'ما المطلوب في مسألة البائع المتجول؟',
        choices: ['إيجاد أقصر طريق بين مدينتين', 'زيارة كل مدينة مرة واحدة والعودة بأقل تكلفة', 'زيارة أكبر عدد من المدن في يوم', 'إيجاد المدينة الأقرب إلى كل المدن'],
        why: 'يُحسب طريق العودة إلى البداية أيضًا.',
      },
    },
  ],
};
