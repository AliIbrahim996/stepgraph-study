// Runs on every screen of the app, after Stepgraph's own scripts: the back button, the tabs, the
// theme and the phone's status bar.
(function () {
  'use strict';

  // The scene inside a lesson is the simulator page in a frame; it needs none of this.
  if (document.documentElement.classList.contains('embed')) return;

  const store = {
    get(area, key) { try { return JSON.parse(area().getItem(key)); } catch (error) { return null; } },
    set(area, key, value) { try { area().setItem(key, JSON.stringify(value)); } catch (error) { /* storage blocked */ } },
  };
  const session = () => sessionStorage;
  const usesView = document.getElementById('usesView');
  const back = document.querySelector('.barBack');
  const title = document.querySelector('.barTitle');

  // ---- Screens -----------------------------------------------------------------------------------
  // The browser history has an entry for every lesson step, so it cannot say what "back" is on a
  // phone. The app keeps its own trail of screens instead: home, then each screen opened from the
  // one before. Choosing a tab starts again from home.

  const TRAIL = 'study-trail', TAB = 'study-tab';

  // home, lesson, quiz, simulator, uses or settings. The simulator page shows its examples at #uses.
  const kind = () => (usesView && location.hash === '#uses' ? 'uses' : document.body.dataset.screen);

  function address() {
    if (kind() === 'uses') return `${location.pathname}#uses`;
    if (kind() !== 'simulator') return location.pathname + location.hash;
    // The simulator drops ?algo= from its address once it has read it.
    return location.pathname + (window.STEPGRAPH_LANG_QUERY ? window.STEPGRAPH_LANG_QUERY() : '') + '#simulator';
  }

  // Note the screen that is now open, and return the trail to it.
  function arrive() {
    const here = { kind: kind(), url: address() };
    const home = { kind: 'home', url: document.querySelector('.studyTabs a').pathname };
    let trail = store.get(session, TRAIL) || [home];
    const byTab = store.get(session, TAB);
    store.set(session, TAB, null);
    const last = trail[trail.length - 1], before = trail[trail.length - 2];
    if (here.kind === 'home') trail = [here];
    else if (byTab) trail = [trail[0], here];
    else if (last.kind === here.kind) trail[trail.length - 1] = here;
    else if (before && before.kind === here.kind) { trail.pop(); trail[trail.length - 1] = here; }
    else trail.push(here);
    store.set(session, TRAIL, trail);

    const inLearn = here.kind === 'lesson' || here.kind === 'quiz'; // both belong to the Learn tab
    for (const tab of document.querySelectorAll('.studyTabs a')) {
      const active = tab.dataset.tab === (inLearn ? 'home' : here.kind);
      if (active) tab.setAttribute('aria-current', 'page'); else tab.removeAttribute('aria-current');
      if (active && document.body.dataset.screen === 'simulator') title.textContent = tab.textContent.trim();
    }
    // A tab needs no back button, unless another screen led to it.
    back.hidden = trail.length < 2 || (!inLearn && trail.length < 3);
    return trail;
  }

  // Go back one screen. False on the home screen, where there is nothing to go back to.
  function goBack() {
    const drawer = document.getElementById('course');
    if (drawer && !drawer.hidden) { document.getElementById('courseClose').click(); return true; }
    const trail = arrive();
    if (trail.length < 2) return false;
    const target = new URL(trail[trail.length - 2].url, location.href);
    // Within the simulator page only the hash changes, so its state is kept.
    if (target.pathname === location.pathname) location.hash = target.hash;
    else location.href = target.href;
    return true;
  }

  document.querySelector('.studyTabs').addEventListener('click', event => {
    const tab = event.target.closest('a');
    if (!tab) return;
    if (tab.dataset.tab === kind()) { event.preventDefault(); window.scrollTo({ top: 0 }); return; }
    store.set(session, TAB, true);
  });
  back.addEventListener('click', goBack);
  window.addEventListener('hashchange', arrive);
  window.addEventListener('pageshow', event => { if (event.persisted) arrive(); });
  if (usesView) new MutationObserver(arrive).observe(usesView, { attributes: true, attributeFilter: ['hidden'] });
  arrive();

  // ---- Quiz scores -------------------------------------------------------------------------------
  // The last score of each quiz, on this phone only: { bfs: { score: 4, total: 5 } }.

  const SCORES = 'study-quizzes';
  const local = () => localStorage;
  function showScores() {
    const scores = store.get(local, SCORES) || {};
    for (const place of document.querySelectorAll('[data-quiz-score]')) {
      const last = scores[place.dataset.quizScore];
      place.hidden = !last;
      if (last) place.textContent = `${place.dataset.label} \u2066${last.score}/${last.total}\u2069`;
    }
  }
  function saveScore(id, score, total) {
    store.set(local, SCORES, { ...store.get(local, SCORES), [id]: { score, total } });
  }
  window.addEventListener('pageshow', event => { if (event.persisted) showScores(); });
  showScores();

  // ---- Theme -------------------------------------------------------------------------------------

  const THEME = 'stepgraph-theme'; // Stepgraph's own key: 'light', 'dark', or missing for the phone's
  const phoneLight = matchMedia('(prefers-color-scheme: light)');
  const saved = () => { try { return localStorage.getItem(THEME); } catch (error) { return null; } };
  const follow = () => {
    const theme = saved();
    document.documentElement.dataset.theme = theme === 'light' || theme === 'dark' ? theme : phoneLight.matches ? 'light' : 'dark';
  };
  phoneLight.addEventListener('change', follow);

  // ---- The phone ---------------------------------------------------------------------------------

  const { Capacitor, registerPlugin } = window.capacitorExports;
  if (Capacitor.isNativePlatform()) {
    const App = registerPlugin('App');
    const SystemBars = registerPlugin('SystemBars');
    // Only Android has a back button; the listener does nothing on an iPhone.
    App.addListener('backButton', () => { if (!goBack()) App.exitApp(); });
    // DARK means light text for a dark screen.
    const colourBars = () => SystemBars.setStyle({ style: document.documentElement.dataset.theme === 'light' ? 'LIGHT' : 'DARK' }).catch(() => {});
    new MutationObserver(colourBars).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    colourBars();
  }

  window.STUDY = { goBack, follow, savedTheme: saved, saveScore, THEME, SCORES };
})();
