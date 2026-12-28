// Password hashing. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'password-hashing', options: { account: 'alice', iterations: '4', message: 'password', key: 'password' } },
  questions: [
    {
      kind: 'next', pause: 0, to: 1, focus: { labels: ['Plain hashes'] }, answer: 2,
      real: run => run.read(1, /same hash as Alice's/) && "Exactly like Alice's",
      en: {
        ask: "Alice's password is stored as a plain hash. Bob uses the same password. What does his stored hash look like?",
        choices: ["Longer than Alice's", 'Completely different', "Exactly like Alice's", 'It is empty'],
        why: 'The same input always gives the same hash. A thief sees at once who shares a password.',
      },
      ar: {
        ask: 'كلمة مرور أليس مخزّنة كتجزئة بسيطة، ويستخدم بوب كلمة المرور نفسها. كيف تبدو تجزئته المخزّنة؟',
        choices: ['أطول من تجزئة أليس', 'مختلفة تمامًا', 'مطابقة لتجزئة أليس', 'فارغة'],
        why: 'المُدخل نفسه يعطي التجزئة نفسها دائمًا، فيرى اللص فورًا من يشترك في كلمة المرور.',
      },
    },
    {
      kind: 'next', pause: 11, to: 12, focus: { labels: ['Leaked table', 'Unique salts'] }, answer: 0,
      real: run => run.read(12, /finds none of the salted hashes/) && 'Nothing',
      en: {
        ask: 'Now every account has its own salt. The attacker searches the old table of hashed passwords. What is found?',
        choices: ['Nothing', "Only Alice's password", 'Two passwords', 'All passwords'],
        why: 'The table was made without salts, so none of its hashes fits.',
      },
      ar: {
        ask: 'لكل حساب الآن ملح خاص به، ويبحث المهاجم في جدوله القديم لكلمات المرور المجزّأة. ماذا يجد؟',
        choices: ['لا شيء', 'كلمة مرور أليس فقط', 'كلمتي مرور', 'كل كلمات المرور'],
        why: 'صُنع الجدول دون ملح، فلا تطابق أي من تجزئاته.',
      },
    },
    {
      kind: 'next', pause: 32, to: 33, focus: { labels: ['PBKDF2', 'Login check'] }, answer: 3,
      real: run => run.read(33, /so the login is accepted/) && 'The login is accepted',
      en: {
        ask: 'Alice types her password, and the site repeats PBKDF2 with her salt. The result equals the stored one. What happens?',
        choices: ['The site shows the password', 'The salt is changed', 'The login is refused', 'The login is accepted'],
        why: 'The site compares results and never needs to store the password itself.',
      },
      ar: {
        ask: 'تكتب أليس كلمة مرورها، ويكرر الموقع PBKDF2 مع ملحها، والناتج يساوي المخزّن. ماذا يحدث؟',
        choices: ['يعرض الموقع كلمة المرور', 'يتغير الملح', 'يُرفض الدخول', 'يُقبل الدخول'],
        why: 'يقارن الموقع النواتج، ولا يحتاج أبدًا إلى تخزين كلمة المرور نفسها.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'Must the salt be kept secret?',
        choices: ['Yes, whoever knows the salt can log in', 'No, it only has to be different for every account', 'Yes, but only for a day', 'No, because it is always zero'],
        why: 'The site stores it right next to the hash. Its job is to make old tables useless.',
      },
      ar: {
        ask: 'هل يجب إبقاء الملح سريًا؟',
        choices: ['نعم، فمن يعرف الملح يستطيع الدخول', 'لا، يكفي أن يختلف من حساب إلى آخر', 'نعم، ولكن ليوم واحد فقط', 'لا، لأنه صفر دائمًا'],
        why: 'يخزّنه الموقع بجانب التجزئة مباشرة، ومهمته أن يجعل الجداول القديمة بلا فائدة.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'Why does PBKDF2 repeat its calculation so many times?',
        choices: ['To make the stored hash longer', 'To save memory', 'To make every guess slow for an attacker', 'To remove weak passwords'],
        why: 'One login hardly gets slower, but billions of guesses become very expensive.',
      },
      ar: {
        ask: 'لماذا يكرر PBKDF2 حسابه مرات كثيرة؟',
        choices: ['لجعل التجزئة المخزّنة أطول', 'لتوفير الذاكرة', 'ليجعل كل تخمين بطيئًا على المهاجم', 'لإزالة كلمات المرور الضعيفة'],
        why: 'لا يكاد الدخول الواحد يتباطأ، لكن مليارات التخمينات تصبح مكلفة جدًا.',
      },
    },
  ],
};
