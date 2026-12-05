/* Twilight Hive — progressive enhancement only. The site is fully readable
   and usable with JavaScript disabled; everything here is additive. */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      revealEls.forEach(function (el) { revealObs.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---------- Sticky nav: active-section state ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var target = id && document.getElementById(id);
      if (target) byId[id] = link;
    });
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
          var link = byId[entry.target.id];
          if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(byId).forEach(function (id) { navObs.observe(document.getElementById(id)); });
  }

  /* ---------- Choose / Contribute / Verify stepper ---------- */
  document.querySelectorAll('[data-stepper]').forEach(function (container) {
    var panels = Array.prototype.slice.call(container.querySelectorAll('article'));
    if (panels.length < 2) return;
    var bar = document.createElement('div');
    bar.className = 'stepper-bar';
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'How Hive works, step by step');
    var buttons = panels.map(function (panel, i) {
      panel.setAttribute('data-step-panel', '');
      panel.setAttribute('role', 'tabpanel');
      panel.id = panel.id || 'step-panel-' + (i + 1);
      var heading = panel.querySelector('h3');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-controls', panel.id);
      btn.id = 'step-tab-' + (i + 1);
      panel.setAttribute('aria-labelledby', btn.id);
      var num = document.createElement('span');
      num.className = 'num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = String(i + 1);
      btn.appendChild(num);
      btn.appendChild(document.createTextNode(heading ? heading.textContent : 'Step ' + (i + 1)));
      bar.appendChild(btn);
      return btn;
    });
    function select(index, focus) {
      panels.forEach(function (panel, i) {
        var on = i === index;
        panel.classList.toggle('active', on);
        buttons[i].setAttribute('aria-selected', on ? 'true' : 'false');
        buttons[i].tabIndex = on ? 0 : -1;
      });
      if (focus) buttons[index].focus();
    }
    buttons.forEach(function (btn, i) {
      btn.addEventListener('click', function () { select(i, false); });
      btn.addEventListener('keydown', function (ev) {
        var next = null;
        if (ev.key === 'ArrowRight') next = (i + 1) % buttons.length;
        else if (ev.key === 'ArrowLeft') next = (i - 1 + buttons.length) % buttons.length;
        else if (ev.key === 'Home') next = 0;
        else if (ev.key === 'End') next = buttons.length - 1;
        if (next !== null) { ev.preventDefault(); select(next, true); }
      });
    });
    container.parentNode.insertBefore(bar, container);
    container.classList.add('stepper-on');
    select(0, false);
  });

  /* ---------- Lottie motifs (self-hosted, hand-authored) ----------
     Static SVG fallbacks live inside each [data-lottie] element and stay
     in place unless the player loads AND the user allows motion. */
  var lottieEls = document.querySelectorAll('[data-lottie]');
  if (lottieEls.length && !reduceMotion) {
    var scriptEl = document.querySelector('script[src$="assets/js/app.js"]');
    var playerUrl = scriptEl ? scriptEl.src.replace(/app\.js$/, 'lottie.min.js') : 'assets/js/lottie.min.js';
    var player = document.createElement('script');
    player.src = playerUrl;
    player.onload = function () {
      if (!window.lottie) return;
      var load = function (el) {
        var path = el.getAttribute('data-lottie');
        var once = el.hasAttribute('data-lottie-once');
        el.innerHTML = '';
        window.lottie.loadAnimation({
          container: el,
          renderer: 'svg',
          loop: !once,
          autoplay: true,
          path: path
        });
      };
      if ('IntersectionObserver' in window) {
        var lotObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { load(entry.target); lotObs.unobserve(entry.target); }
          });
        }, { threshold: 0.25 });
        lottieEls.forEach(function (el) { lotObs.observe(el); });
      } else {
        lottieEls.forEach(load);
      }
    };
    document.head.appendChild(player);
  }
})();
