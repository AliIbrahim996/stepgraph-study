// Runs after Stepgraph's own scripts on every simulator page of the app.
(function () {
  'use strict';

  // Remember the language, so the app opens in it next time.
  document.addEventListener('click', event => {
    const link = event.target.closest('a.langSwitch');
    if (!link) return;
    try { localStorage.setItem('study-language', link.hreflang); } catch (error) { /* storage blocked */ }
  });

  // One line in the device log once the core has filled the menu. The smoke tests in CI wait for it.
  const menu = document.getElementById('algoList');
  const ready = () => {
    const count = menu.querySelectorAll('.algoItem').length;
    if (count) console.log(`STUDY_READY ${count} algorithms`);
    return count > 0;
  };
  if (!ready()) {
    const observer = new MutationObserver(() => { if (ready()) observer.disconnect(); });
    observer.observe(menu, { childList: true });
  }
})();
