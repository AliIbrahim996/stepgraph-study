// Decision trees. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'dtree', options: { data: 'tennis', example: '' } },
  questions: [
    {
      kind: 'next', pause: 5, to: 6, focus: {}, answer: 3,
      real: run => run.read(6, /^(\w+) tells us the most/),
      en: {
        ask: 'The gains are Outlook 0.247, Temp 0.029, Humidity 0.152 and Wind 0.048 bits. Which question comes first?',
        choices: ['Temp', 'Humidity', 'Wind', 'Outlook'],
        why: 'The question with the largest gain sorts the days best.',
      },
      ar: {
        ask: 'كسب المعلومات هو: Outlook 0.247 وTemp 0.029 وHumidity 0.152 وWind 0.048 بت. أي سؤال يأتي أولًا؟',
        choices: ['Temp', 'Humidity', 'Wind', 'Outlook'],
        why: 'السؤال ذو الكسب الأكبر يفرز الأيام أفضل فرز.',
      },
    },
    {
      kind: 'next', pause: 13, to: 14, focus: {}, answer: 1,
      real: run => run.read(14, /4 Yes\. They all agree, so this branch ends in a leaf: Yes/) && 'A leaf that says Yes',
      en: {
        ask: 'On all four overcast days people played. What does the branch "Overcast" get?',
        choices: ['Another question', 'A leaf that says Yes', 'A leaf that says No', 'It is removed'],
        why: 'All the days agree, so there is nothing left to ask.',
      },
      ar: {
        ask: 'في الأيام الغائمة الأربعة كلها لعب الناس. على ماذا يحصل فرع «Overcast»؟',
        choices: ['سؤال آخر', 'ورقة تقول Yes', 'ورقة تقول No', 'يُحذف'],
        why: 'كل الأيام متفقة، فلا يبقى ما يُسأل عنه.',
      },
    },
    {
      kind: 'next', pause: 23, to: 24, focus: {}, answer: 1,
      real: run => run.read(24, /It ends in a leaf: (\w+)/),
      en: {
        ask: 'A new day is sunny with high humidity. On all sunny days with high humidity nobody played. What does the tree predict?',
        choices: ['Yes', 'No', 'Overcast', 'Nothing'],
        why: 'The day follows the branches Sunny and High and ends in the leaf No.',
      },
      ar: {
        ask: 'يوم جديد مشمس ورطوبته عالية. وفي كل الأيام المشمسة ذات الرطوبة العالية لم يلعب أحد. بماذا تتنبأ الشجرة؟',
        choices: ['نعم', 'لا', 'غائم', 'لا شيء'],
        why: 'يتبع اليوم الفرعين Sunny وHigh وينتهي في الورقة No.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'What does an entropy of 0 mean?',
        choices: ['The results are evenly mixed', 'The group is empty', 'All results in the group are the same', 'The question was wrong'],
        why: 'Entropy measures the mix. An even mix of two results has 1 bit.',
      },
      ar: {
        ask: 'ماذا تعني إنتروبيا قيمتها 0؟',
        choices: ['النتائج مختلطة بالتساوي', 'المجموعة فارغة', 'كل النتائج في المجموعة متماثلة', 'السؤال كان خاطئًا'],
        why: 'تقيس الإنتروبيا الاختلاط، والاختلاط المتساوي بين نتيجتين يساوي 1 بت.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'A tree gets every example in its table right. Is it sure to be right about new examples?',
        choices: ['No, it may have learned accidents of this table', 'Yes, it has proved itself', 'Yes, if it has many questions', 'No, trees never work on new examples'],
        why: 'This is called overfitting. Test the tree with examples it has never seen.',
      },
      ar: {
        ask: 'تصيب شجرة في كل أمثلة جدولها. هل ستصيب حتمًا في الأمثلة الجديدة؟',
        choices: ['لا، فربما تعلّمت مصادفات هذا الجدول', 'نعم، فقد أثبتت نفسها', 'نعم، إذا كانت أسئلتها كثيرة', 'لا، فالأشجار لا تنجح أبدًا مع أمثلة جديدة'],
        why: 'يسمى هذا فرط التخصيص، فاختبر الشجرة بأمثلة لم ترها من قبل.',
      },
    },
  ],
};
