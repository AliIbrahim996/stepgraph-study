// Digital signatures. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'signatures', options: { mode: 'tamper', message: 'Pay Bob 10 euros', message2: 'Pay Bob 90 euros', p: '61', q: '53' } },
  questions: [
    {
      kind: 'next', pause: 21, to: 22, focus: { labels: ['Eve changes it', 'Message arrives', 'Signature arrives'] }, answer: 1,
      real: run => run.read(22, /pass the old signature on/) && 'Only pass on the old one',
      en: {
        ask: "Eve changed 10 euros to 90. She does not have Alice's private key. What can she do about the signature?",
        choices: ['Make a new one with the public key', 'Only pass on the old one', 'Change a few digits so that it fits', 'Sign with her own name as Alice'],
        why: 'Only the private key can make a signature that fits the new message.',
      },
      ar: {
        ask: 'غيّرت إيف 10 يورو إلى 90، وهي لا تملك مفتاح أليس الخاص. ماذا تفعل بالتوقيع؟',
        choices: ['تصنع توقيعًا جديدًا بالمفتاح العام', 'تمرر القديم فقط', 'تغيّر بضعة أرقام ليناسب الرسالة', 'توقّع باسم أليس بمفتاحها هي'],
        why: 'لا يصنع توقيعًا يناسب الرسالة الجديدة إلا المفتاح الخاص.',
      },
    },
    {
      kind: 'next', pause: 30, to: 31, focus: { labels: ["Bob's own hash", 'Hash from signature'] }, answer: 2,
      real: run => run.read(31, /signature is invalid, so Bob rejects/) && 'He rejects the message',
      en: {
        ask: "Bob's own hash of the message is 800. The hash from the signature is 280. What does Bob do?",
        choices: ['He accepts the message', 'He takes the average', 'He rejects the message', 'He signs it himself'],
        why: 'The hashes differ, so this is not the message that Alice signed.',
      },
      ar: {
        ask: 'تجزئة بوب للرسالة هي 800، والتجزئة المستخرجة من التوقيع 280. ماذا يفعل بوب؟',
        choices: ['يقبل الرسالة', 'يأخذ المتوسط', 'يرفض الرسالة', 'يوقّعها بنفسه'],
        why: 'التجزئتان مختلفتان، فهذه ليست الرسالة التي وقّعتها أليس.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Which key makes a signature, and which one checks it?',
        choices: ['The private key signs, the public key checks', 'The public key signs, the private key checks', 'The private key does both', 'The public key does both'],
        why: 'So everyone can check a signature, but only the owner can make it.',
      },
      ar: {
        ask: 'أي مفتاح يصنع التوقيع، وأيهما يتحقق منه؟',
        choices: ['الخاص يوقّع والعام يتحقق', 'العام يوقّع والخاص يتحقق', 'الخاص يفعل الأمرين', 'العام يفعل الأمرين'],
        why: 'وهكذا يستطيع الجميع التحقق من التوقيع، ولا يصنعه إلا صاحبه.',
      },
    },
    {
      kind: 'concept', answer: 3,
      en: {
        ask: 'Why is the hash signed and not the whole message?',
        choices: ['The message must stay secret', 'Hashes are easier to read', 'The hash contains the private key', 'The hash is short, however long the message is'],
        why: 'Any change in the message changes the hash, so signing the hash protects the whole message.',
      },
      ar: {
        ask: 'لماذا تُوقّع التجزئة وليس الرسالة كلها؟',
        choices: ['لأن الرسالة يجب أن تبقى سرية', 'لأن قراءة التجزئة أسهل', 'لأن التجزئة تحوي المفتاح الخاص', 'لأن التجزئة قصيرة مهما طالت الرسالة'],
        why: 'أي تغيير في الرسالة يغيّر التجزئة، فتوقيع التجزئة يحمي الرسالة كلها.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What does a signature not do?',
        choices: ['Show who signed', 'Keep the message secret', 'Show that nothing was changed', 'Work with a public key'],
        why: 'Everyone can still read the message. To hide it, you have to encrypt it as well.',
      },
      ar: {
        ask: 'ما الذي لا يفعله التوقيع؟',
        choices: ['يبيّن من وقّع', 'يحفظ سرية الرسالة', 'يبيّن أن شيئًا لم يتغير', 'يعمل بمفتاح عام'],
        why: 'يستطيع الجميع قراءة الرسالة، ولإخفائها عليك تشفيرها أيضًا.',
      },
    },
  ],
};
