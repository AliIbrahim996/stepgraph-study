// Data points and features. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'data-points', options: { k: '3', points: '6 6' } },
  questions: [
    {
      kind: 'next', pause: 4, to: 5, focus: {}, answer: 0,
      real: run => run.read(5, /The nearest point is a lemon/) && 'The lemon',
      en: {
        ask: 'A new fruit has size 6 and sweetness 6. One lemon is 1 away, and the closest apple is 1.12 away. Which fruit is the nearest?',
        choices: ['The lemon', 'The apple', 'Both are equally near', 'It cannot be measured'],
        why: '1 is less than 1.12. But one neighbour alone can be misleading, so two more are asked.',
      },
      ar: {
        ask: 'ثمرة جديدة حجمها 6 وحلاوتها 6. تبعد عنها ليمونة مسافة 1، وتبعد أقرب تفاحة 1.12. أي ثمرة هي الأقرب؟',
        choices: ['الليمونة', 'التفاحة', 'كلتاهما على البعد نفسه', 'لا يمكن قياس ذلك'],
        why: 'المسافة 1 أقل من 1.12. لكن جارًا واحدًا قد يكون مضللًا، ولذلك يُسأل اثنان آخران.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 2,
      real: run => run.read(8, /So the new fruit is probably an apple/) && 'An apple',
      en: {
        ask: 'The three nearest neighbours are one lemon and two apples. What is the new fruit called?',
        choices: ['A lemon, because it is the nearest', 'A new kind of fruit', 'An apple', 'Nothing, it is a tie'],
        why: 'The neighbours vote, and two apples beat one lemon.',
      },
      ar: {
        ask: 'أقرب ثلاثة جيران هم ليمونة وتفاحتان. ماذا تُسمى الثمرة الجديدة؟',
        choices: ['ليمونة لأنها الأقرب', 'نوعًا جديدًا من الثمار', 'تفاحة', 'لا شيء، فالأصوات متعادلة'],
        why: 'يصوّت الجيران، وتفاحتان تغلبان ليمونة واحدة.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What is a feature?',
        choices: ['The name of the group', 'A number that describes an example', 'A mistake in the data', 'A picture of the fruit'],
        why: 'Size and sweetness are features. Together they give each fruit its place in the picture.',
      },
      ar: {
        ask: 'ما الميزة؟',
        choices: ['اسم المجموعة', 'عدد يصف المثال', 'خطأ في البيانات', 'صورة للثمرة'],
        why: 'الحجم والحلاوة ميزتان، ومعًا تحددان مكان كل ثمرة في الرسم.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Two points lie very close together. What does that usually mean?',
        choices: ['They were measured on the same day', 'One of them is wrong', 'They are the largest', 'The two examples are similar'],
        why: 'Close points have nearly the same numbers, and that is why asking the neighbours works.',
      },
      ar: {
        ask: 'نقطتان متقاربتان جدًا. ماذا يعني ذلك عادة؟',
        choices: ['أنهما قيستا في اليوم نفسه', 'أن إحداهما خاطئة', 'أنهما الأكبر', 'أن المثالين متشابهان'],
        why: 'للنقاط المتقاربة أعداد متقاربة، ولهذا ينجح سؤال الجيران.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Why ask three neighbours and not two?',
        choices: ['Three is faster', 'With two groups, three votes can never end in a tie', 'Two points are always the same', 'Three neighbours are always right'],
        why: 'An odd number of votes always gives a winner. It can still be the wrong one.',
      },
      ar: {
        ask: 'لماذا نسأل ثلاثة جيران وليس اثنين؟',
        choices: ['لأن الثلاثة أسرع', 'لأن ثلاثة أصوات بين مجموعتين لا تتعادل أبدًا', 'لأن النقطتين متماثلتان دائمًا', 'لأن الجيران الثلاثة على حق دائمًا'],
        why: 'العدد الفردي من الأصوات يعطي فائزًا دائمًا، وقد يكون الفائز الخطأ.',
      },
    },
  ],
};
