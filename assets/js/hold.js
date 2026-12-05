/* Twilight Hive — "Hold that thought": the visible motion control.
   Aria conferral ruling (Dec 4, 2026); WCAG 2.2.2. Pauses decorative
   animation page-wide, remembers the choice, and starts held for
   visitors whose system asks for reduced motion. Shared by every
   page of the multi-page v3 build. */
(function () {
  'use strict';
  var holdBtn = document.getElementById('hold-btn');
  if (!holdBtn) { return; }
  function setMotion(held) {
    document.body.classList.toggle('motion-held', held);
    holdBtn.setAttribute('aria-pressed', held ? 'true' : 'false');
    holdBtn.textContent = held ? '▶ Release that thought.' : 'Ⅱ Hold that thought.';
    try { localStorage.setItem('hive-motion', held ? 'held' : 'free'); } catch (e) {}
  }
  var stored = null;
  try { stored = localStorage.getItem('hive-motion'); } catch (e) {}
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stored === 'held' || (stored === null && prefersReduced)) { setMotion(true); }
  holdBtn.addEventListener('click', function () {
    setMotion(!document.body.classList.contains('motion-held'));
  });
})();
