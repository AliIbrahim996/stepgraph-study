(function () {
  'use strict';
  const STUDY = window.STUDY;

  const themes = [...document.querySelectorAll('[data-theme-choice]')];
  const showTheme = () => {
    const saved = STUDY.savedTheme();
    const now = saved === 'light' || saved === 'dark' ? saved : 'system';
    for (const button of themes) button.setAttribute('aria-pressed', String(button.dataset.themeChoice === now));
  };
  for (const button of themes) {
    button.addEventListener('click', () => {
      const choice = button.dataset.themeChoice;
      try {
        if (choice === 'system') localStorage.removeItem(STUDY.THEME); else localStorage.setItem(STUDY.THEME, choice);
      } catch (error) { /* storage blocked */ }
      STUDY.follow();
      showTheme();
    });
  }
  showTheme();

  for (const button of document.querySelectorAll('[data-language]')) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      try {
        localStorage.setItem('study-language', button.dataset.language);
        sessionStorage.removeItem('study-trail'); // its addresses are in the old language
      } catch (error) { /* storage blocked */ }
      location.replace(button.dataset.href);
    });
  }

  // Resetting takes two taps, so one stray tap loses nothing.
  const reset = document.getElementById('reset');
  let sure = false;
  reset.addEventListener('click', () => {
    if (sure) {
      try {
        localStorage.removeItem('stepgraph.lessons.v1');
        localStorage.removeItem(STUDY.SCORES);
      } catch (error) { /* storage blocked */ }
    }
    reset.textContent = sure ? reset.dataset.done : reset.dataset.sure;
    sure = !sure;
  });
  reset.addEventListener('blur', () => { sure = false; reset.textContent = reset.dataset.label; });
})();
