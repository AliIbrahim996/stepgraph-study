// Minimax. See quizzes/README.md for the format.
'use strict';

module.exports = {
  run: { algo: 'minimax', options: { mode: 'alphabeta', data: 'win' } },
  questions: [
    {
      kind: 'next', pause: 6, to: 7, focus: {}, answer: 2,
      real: run => run.read(7, /X has three in a row\. That scores (\+1)/),
      en: {
        ask: 'X plays on square 9 and gets three in a row. A draw scores 0. What does this position score for X?',
        choices: ['-1', '0', '+1', '+9'],
        why: 'A win for X is +1, a draw is 0 and a win for O is -1.',
      },
      ar: {
        ask: 'يلعب X على المربع 9 فيكمل ثلاثة على خط واحد. نتيجة التعادل 0. ما نتيجة هذه الوضعية للاعب X؟',
        choices: ['-1', '0', '+1', '+9'],
        why: 'فوز X يساوي +1، والتعادل 0، وفوز O يساوي -1.',
      },
    },
    {
      kind: 'next', pause: 7, to: 8, focus: {}, answer: 1,
      real: run => run.read(8, /O on 7 is worth \+1: X would answer on square 9/) && '+1',
      en: {
        ask: 'After O on 7, X can reach 0 with one reply and +1 with the other. X picks the highest score. What is O on 7 worth?',
        choices: ['0', '+1', '-1', '+2'],
        why: 'You must expect the best reply. X would take the winning move.',
      },
      ar: {
        ask: 'بعد لعب O على 7 يستطيع X بلوغ 0 برد و+1 بالرد الآخر، ويختار X أعلى نتيجة. كم تساوي نقلة O على 7؟',
        choices: ['0', '+1', '-1', '+2'],
        why: 'عليك أن تتوقع أفضل رد، وسيأخذ X النقلة الرابحة.',
      },
    },
    {
      kind: 'next', pause: 10, to: 11, focus: {}, answer: 3,
      real: run => run.read(11, /Skip the other reply/) && 'It skips it',
      en: {
        ask: 'X has already found a reply worth +1, and nothing is better than +1. What does alpha-beta do with the other reply?',
        choices: ['It looks at it twice', 'It plays it at once', 'It gives it to O', 'It skips it'],
        why: 'The other reply cannot change the result, so looking at it would be wasted time.',
      },
      ar: {
        ask: 'وجد X ردًا قيمته +1، ولا شيء أفضل من +1. ماذا يفعل تقليم ألفا-بيتا بالرد الآخر؟',
        choices: ['يفحصه مرتين', 'يلعبه فورًا', 'يعطيه للاعب O', 'يتجاوزه'],
        why: 'لا يمكن للرد الآخر أن يغيّر النتيجة، ففحصه مضيعة للوقت.',
      },
    },
    {
      kind: 'concept', answer: 1,
      en: {
        ask: 'What does minimax assume about the opponent?',
        choices: ['They play at random', 'They always play their best move', 'They make one mistake', 'They copy your moves'],
        why: 'So the result is what you can be sure of. A weaker opponent only makes it better.',
      },
      ar: {
        ask: 'ماذا يفترض minimax عن الخصم؟',
        choices: ['يلعب عشوائيًا', 'يلعب دائمًا أفضل نقلة له', 'يرتكب خطأ واحدًا', 'يقلد نقلاتك'],
        why: 'فالنتيجة هي ما يمكنك ضمانه، والخصم الأضعف لا يزيدها إلا تحسنًا.',
      },
    },
    {
      kind: 'concept', answer: 0,
      en: {
        ask: 'Minimax and alpha-beta look at the same position. How do their answers differ?',
        choices: ['They do not differ, alpha-beta just looks at fewer positions', 'Alpha-beta is less exact', 'Minimax finds better moves because it looks at more positions', 'Alpha-beta only finds draws'],
        why: 'Here it is 16 positions instead of 45, with the same move and the same value.',
      },
      ar: {
        ask: 'يفحص minimax وتقليم ألفا-بيتا الوضعية نفسها. بماذا يختلف جواباهما؟',
        choices: ['لا يختلفان، لكن ألفا-بيتا يفحص وضعيات أقل', 'ألفا-بيتا أقل دقة', 'يجد minimax نقلات أفضل لأنه يفحص وضعيات أكثر', 'لا يجد ألفا-بيتا إلا التعادل'],
        why: 'يفحص هنا 16 وضعية بدلًا من 45، بالنقلة نفسها والقيمة نفسها.',
      },
    },
  ],
};
