// The quiz screen: one question at a time, an explanation after every answer, and the score at the
// end. "What happens next?" questions pause a real run in the scene that the lessons use (the
// simulator in a frame, driven through its window.STEPGRAPH_EMBED) and play on after the answer.
(function () {
  'use strict';
  const { quiz, text } = JSON.parse(document.getElementById('quizData').textContent);
  const $ = id => document.getElementById(id);
  const stage = $('quizStage'), frame = $('quizScene'), next = $('quizNext');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const total = quiz.questions.length;
  const say = (words, values) => words.replace(/\{(\w+)\}/g, (all, key) => values[key]);
  let current = 0, score = 0, answered = false, embed = null;

  // ---- Scene -------------------------------------------------------------------------------------

  // Before the answer: the run up to the pause, then closer to the part the question is about.
  // After it: from the pause to the answer.
  function play() {
    const q = quiz.questions[current];
    if (!embed || q.kind !== 'next') return;
    const from = answered ? q.pause : 0, to = answered ? q.to : q.pause;
    if (!answered) embed.focus({}, false);
    embed.play(from, to, answered ? 700 : Math.min(420, 4000 / Math.max(1, to - from)))
      .then(finished => { if (finished) embed.focus(q.focus, !reducedMotion.matches); });
  }

  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || !event.data) return;
    if (event.data.type !== 'stepgraph-embed-ready') return;
    const api = frame.contentWindow.STEPGRAPH_EMBED;
    const loaded = api && api.load(quiz.run);
    if (!loaded || loaded.error) return; // the note in the picture's place stays
    embed = api;
    embed.setTheme(document.documentElement.dataset.theme);
    stage.classList.add('sceneReady');
    $('quizFallback').hidden = true;
    $('quizReplay').hidden = false;
    play();
  });
  new MutationObserver(() => { if (embed) embed.setTheme(document.documentElement.dataset.theme); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  $('quizReplay').addEventListener('click', play);

  // ---- Questions ---------------------------------------------------------------------------------

  function show() {
    const q = quiz.questions[current];
    answered = false;
    $('quizCard').hidden = false;
    $('quizResult').hidden = true;
    $('quizCount').textContent = say(text.count, { n: current + 1, total });
    $('quizKind').textContent = q.kind === 'next' ? text.kindNext : text.kindConcept;
    $('quizBar').style.width = `${(100 * current) / total}%`;
    $('quizAsk').textContent = q.ask;
    $('quizChoices').classList.toggle('short', q.choices.every(choice => choice.replace(/[\u2066\u2069]/g, '').length <= 3));
    $('quizChoices').replaceChildren(...q.choices.map((choice, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.addEventListener('click', () => answer(i));
      const item = document.createElement('li');
      item.append(button);
      return item;
    }));
    $('quizWhy').replaceChildren();
    next.hidden = true;
    if (embed) embed.stop();
    stage.hidden = q.kind !== 'next';
    // The scene loads once it is visible: it cannot measure itself in a hidden frame.
    if (!stage.hidden && !frame.getAttribute('src')) frame.src = frame.dataset.src;
    play();
  }

  function answer(chosen) {
    if (answered) return;
    answered = true;
    const q = quiz.questions[current], right = chosen === q.answer;
    if (right) score++;
    $('quizChoices').querySelectorAll('button').forEach((button, i) => {
      button.disabled = true;
      if (i !== q.answer && i !== chosen) return;
      button.classList.add(i === q.answer ? 'right' : 'wrong');
      const mark = document.createElement('span');
      mark.textContent = i === q.answer ? '✓' : '✗';
      mark.setAttribute('aria-hidden', 'true');
      button.append(mark);
    });
    const verdict = document.createElement('b');
    verdict.textContent = right ? text.right : say(text.wrong, { answer: q.choices[q.answer] });
    $('quizWhy').append(verdict, ' ', q.why);
    $('quizBar').style.width = `${(100 * (current + 1)) / total}%`;
    next.textContent = current + 1 < total ? text.next : text.finish;
    next.hidden = false;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    play();
  }

  function finish() {
    if (embed) embed.stop();
    window.STUDY.saveScore(quiz.id, score, total);
    stage.hidden = true;
    $('quizCard').hidden = true;
    $('quizResult').hidden = false;
    $('quizScore').textContent = say(text.score, { score, total });
    $('quizNote').textContent = score === total ? text.allRight : score * 2 >= total ? text.good : text.again;
    $('quizScore').focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  next.addEventListener('click', () => {
    if (current + 1 === total) { finish(); return; }
    current++;
    show();
    $('quizAsk').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
  $('quizRetry').addEventListener('click', () => {
    current = 0;
    score = 0;
    show();
    $('quizAsk').focus({ preventScroll: true });
  });
  show();
})();
