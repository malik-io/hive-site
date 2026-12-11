/* Decorative animation; never changes a pledge or mission state. */
(function () {
  'use strict';
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var play = document.getElementById('play-bee');
  var box = document.getElementById('bee-player');
  var note = document.getElementById('motion-note');
  if (!play || !box || !note) return;
  play.hidden = false;
  var animation = null, loading = false, generation = 0;
  function reset() {
    generation++;
    if (animation) { animation.destroy(); animation = null; }
    box.hidden = true;
    loading = false;
    play.disabled = false;
    note.textContent = motion.matches ? 'Reduced motion is on; enjoy the still collage.' : 'Tap the bee to see it flutter.';
  }
  if (motion.addEventListener) motion.addEventListener('change', reset);
  reset();
  play.addEventListener('click', function () {
    if (motion.matches) { note.textContent = 'Reduced motion is on; the still collage is active.'; return; }
    if (loading) return;
    if (animation) { animation.goToAndPlay(0, true); return; }
    if (!window.lottie) { note.textContent = 'Animation unavailable; the still illustration is here.'; return; }
    loading = true; play.disabled = true;
    var token = ++generation;
    try {
      box.hidden = false;
      animation = window.lottie.loadAnimation({container:box,renderer:'svg',loop:false,autoplay:false,path:'assets/lottie/paper-bee.json'});
      animation.addEventListener('DOMLoaded', function () {
        if (token !== generation) return;
        loading = false; play.disabled = false;
        animation.goToAndPlay(0,true); note.textContent = 'A little curiosity takes flight.';
      });
      animation.addEventListener('data_failed', function () {
        if (token !== generation) return;
        reset(); note.textContent = 'Animation unavailable; the still illustration is here.';
      });
      window.setTimeout(function () { if (token === generation && loading) { reset(); note.textContent = 'Animation unavailable; try again later.'; } }, 8000);
    } catch (_) { reset(); }
  });
}());