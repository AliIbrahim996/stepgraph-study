// The Vigenère cipher. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'vigenere', options: { mode: 'encrypt', message: 'Attack at dawn!', key: 'LEMON' } },
  questions: [
    {
      kind: 'next', pause: 3, to: 4, focus: { cols: [1, 2, 3, 4] }, answer: 2,
      real: run => run.read(4, /which is (\w)\./),
      en: {
        ask: 'The next letter is a (number 0), and the key letter is O (number 14). Which letter comes out?',
        choices: ['a', 'n', 'o', 'p'],
        why: '0 + 14 = 14, and letter 14 is o.',
      },
      ar: {
        ask: 'الحرف التالي هو a (رقمه 0)، وحرف المفتاح هو O (رقمه 14). أي حرف ينتج؟',
        choices: ['a', 'n', 'o', 'p'],
        why: 'المجموع 0 + 14 = 14، والحرف رقم 14 هو o.',
      },
    },
    {
      kind: 'next', pause: 6, to: 7, focus: { cols: [4, 5, 6, 7] }, answer: 0,
      real: run => run.read(7, /it is copied unchanged/) && 'It copies it unchanged',
      en: {
        ask: 'The next character is a space. What does the cipher do with it?',
        choices: ['It copies it unchanged', 'It shifts it by N', 'It deletes it', 'It turns it into A'],
        why: 'Only letters are shifted. The space does not use up a key letter either.',
      },
      ar: {
        ask: 'المحرف التالي مسافة. ماذا تفعل بها الشيفرة؟',
        choices: ['تنسخها دون تغيير', 'تزيحها بمقدار N', 'تحذفها', 'تحولها إلى A'],
        why: 'لا تُزاح إلا الحروف، ولا تستهلك المسافة حرفًا من المفتاح أيضًا.',
      },
    },
    {
      kind: 'next', pause: 12, to: 13, focus: { cols: [11, 12, 13] }, answer: 3,
      real: run => run.read(13, /which is (\w)\./),
      en: {
        ask: 'w is letter 22 and the key letter L moves it by 11. 22 + 11 = 33. Which letter comes out?',
        choices: ['g', 'l', 'z', 'h'],
        why: '33 mod 26 = 7, and letter 7 is h. After z the counting begins again at a.',
      },
      ar: {
        ask: 'الحرف w رقمه 22، وحرف المفتاح L يزيحه بمقدار 11، والمجموع 22 + 11 = 33. أي حرف ينتج؟',
        choices: ['g', 'l', 'z', 'h'],
        why: 'الباقي 33 mod 26 = 7، والحرف رقم 7 هو h. فبعد z يبدأ العد من a من جديد.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: `In "Attack" the two t's become x and f. Why are they different?`,
        choices: ['The cipher picks letters at random', 'Different key letters stand above them', 'One of them is a capital letter', 'It is a mistake'],
        why: 'The first t meets E and the second meets M, so they are shifted by 4 and by 12.',
      },
      ar: {
        ask: 'في كلمة «Attack» يصبح حرفا t هما x وf. لماذا يختلفان؟',
        choices: ['لأن الشيفرة تختار الحروف عشوائيًا', 'لأن حرفي المفتاح المقابلين لهما مختلفان', 'لأن أحدهما حرف كبير', 'لأن هناك خطأ'],
        why: 'يقابل حرف t الأول E ويقابل الثاني M، فيُزاحان بمقدار 4 و12.',
      },
    },
    {
      kind: 'concept', answer: 2,
      en: {
        ask: 'An attacker finds out that the key has 5 letters. Why does that help so much?',
        choices: ['The key can be looked up in a book', 'Only 5 keys are possible', 'Every fifth letter then uses the same Caesar shift', 'The message must be short'],
        why: 'The text falls apart into five Caesar ciphers, and each one can be solved by counting letters.',
      },
      ar: {
        ask: 'عرف مهاجم أن طول المفتاح 5 حروف. لماذا يساعده ذلك كثيرًا؟',
        choices: ['لأن المفتاح موجود في كتاب', 'لأن الممكن 5 مفاتيح فقط', 'لأن كل خامس حرف يستخدم عندئذ إزاحة قيصر نفسها', 'لأن الرسالة لا بد أن تكون قصيرة'],
        why: 'يتفكك النص إلى خمس شيفرات قيصر، ويمكن حل كل منها بعدّ الحروف.',
      },
    },
  ],
};
