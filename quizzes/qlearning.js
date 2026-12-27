// Q-learning. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'qlearning', options: { data: 'room', alpha: '0.5', gamma: '0.9', epsilon: '0.2', seed: '1' } },
  questions: [
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 2,
      real: run => run.read(8, /Q\(d1, down\) = .* = -5\./) && 'It drops to -5',
      en: {
        ask: 'The agent steps down from d1 and falls into the trap, which costs 10. What happens to the value of "down" in d1?',
        choices: ['It rises to 10', 'It stays 0', 'It drops to -5', 'The square is removed'],
        why: 'With a learning rate of 0.5 the value moves half of the way from 0 to -10.',
      },
      ar: {
        ask: 'ينزل العميل من d1 فيقع في الفخ الذي يكلفه 10. ماذا يحدث لقيمة «الأسفل» في d1؟',
        choices: ['ترتفع إلى 10', 'تبقى 0', 'تنخفض إلى -5', 'يُحذف المربع'],
        why: 'مع معدّل تعلّم 0.5 تتحرك القيمة نصف المسافة من 0 إلى -10.',
      },
    },
    {
      kind: 'next', pause: 17, to: 18, focus: {}, answer: 3,
      real: run => run.read(18, /Move 1: right to b1/) && 'It takes the move with the highest value',
      en: {
        ask: 'Training is over, and the agent stands on the start square a1. How does it choose its move now?',
        choices: ['At random', 'It asks for the map and plans the whole way', 'It always goes up', 'It takes the move with the highest value'],
        why: 'In a1 that is the move to the right. No more random tries are needed.',
      },
      ar: {
        ask: 'انتهى التدريب، ويقف العميل على مربع البداية a1. كيف يختار نقلته الآن؟',
        choices: ['عشوائيًا', 'يطلب الخريطة ويخطط الطريق كله', 'يصعد دائمًا', 'يأخذ النقلة ذات القيمة الأعلى'],
        why: 'في a1 هي النقلة إلى اليمين، ولا حاجة إلى محاولات عشوائية بعد الآن.',
      },
    },
    {
      kind: 'next', pause: 23, to: 24, focus: {}, answer: 2,
      real: run => run.read(24, /in (\d+) moves, the fewest possible/),
      en: {
        ask: 'The agent went right, right, down, down, down and right, and reached the goal. How many moves is that?',
        choices: ['4', '5', '6', '8'],
        why: 'Six moves, and no way around the traps is shorter.',
      },
      ar: {
        ask: 'ذهب العميل يمينًا ثم يمينًا ثم أسفل ثم أسفل ثم أسفل ثم يمينًا، فبلغ الهدف. كم نقلة هذه؟',
        choices: ['4', '5', '6', '8'],
        why: 'ست نقلات، ولا يوجد طريق أقصر حول الأفخاخ.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Why does the agent sometimes make a random move while it learns?',
        choices: ['To find ways it does not know yet', 'To rest', 'Because the map is wrong', 'To collect fewer rewards'],
        why: 'Without exploring it would stick to the first way that looked good.',
      },
      ar: {
        ask: 'لماذا يقوم العميل أحيانًا بنقلة عشوائية أثناء التعلّم؟',
        choices: ['ليكتشف طرقًا لا يعرفها بعد', 'ليستريح', 'لأن الخريطة خاطئة', 'ليجمع مكافآت أقل'],
        why: 'دون الاستكشاف سيتمسك بأول طريق بدا جيدًا.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'How does a square far away from the goal get a good value?',
        choices: ['Somebody writes it in', 'The value spreads back, square by square', 'Every square starts with it', 'It gets the reward of the goal directly'],
        why: 'Each update looks at the best value of the next square, so good news travels back over many episodes.',
      },
      ar: {
        ask: 'كيف يحصل مربع بعيد عن الهدف على قيمة جيدة؟',
        choices: ['يكتبها أحدهم', 'تنتشر القيمة رجوعًا مربعًا بعد مربع', 'يبدأ بها كل مربع', 'يحصل على مكافأة الهدف مباشرة'],
        why: 'ينظر كل تحديث إلى أفضل قيمة في المربع التالي، فتعود الأخبار الجيدة عبر حلقات كثيرة.',
      },
    },
  ],
};
