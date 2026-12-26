// The home screen's lesson counters, from the progress Stepgraph's lesson player keeps.
(function () {
  'use strict';
  const { t, tn } = window.STEPGRAPH_I18N;

  function show() {
    let progress = {};
    try { progress = JSON.parse(localStorage.getItem('stepgraph.lessons.v1')) || {}; } catch (error) { /* storage blocked */ }
    for (const link of document.querySelectorAll('[data-lesson]')) {
      const count = Number(link.dataset.steps), seen = Math.min(progress[link.dataset.lesson] || 0, count);
      link.classList.toggle('done', seen >= count);
      link.querySelector('.studyCount').textContent = seen >= count ? t('✓ done')
        : seen ? `\u2066${seen} / ${count}\u2069` : tn(count, '{n} step', '{n} steps');
    }
  }
  show();
  window.addEventListener('pageshow', event => { if (event.persisted) show(); });
})();
