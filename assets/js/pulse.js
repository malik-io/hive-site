// Twilight Hive — Pulse live-count enhancement.
//
// This script asks GoatCounter's public counter endpoint for the site's
// total pageview count. It only writes a number into the page if the
// endpoint returns a real count. GoatCounter public statistics are
// currently OFF for malikio-hive, so the fetch fails and the verified
// snapshot figures already on the page stand unchanged. If public
// statistics are ever enabled, the live figure appears on its own —
// nothing here estimates, rounds up, or invents a number.
(function () {
  var slots = document.querySelectorAll('[data-gc-total]');
  if (!slots.length || !window.fetch) return;
  fetch('https://malikio-hive.goatcounter.com/counter/TOTAL.json', { credentials: 'omit' })
    .then(function (r) {
      if (!r.ok) throw new Error('public stats unavailable');
      return r.json();
    })
    .then(function (d) {
      var n = parseInt(d && d.count, 10);
      if (!isFinite(n)) return;
      slots.forEach(function (el) {
        el.textContent = n.toLocaleString('en-US');
        var wrap = el.closest('[data-gc-wrap]');
        if (wrap) wrap.hidden = false;
      });
      document.querySelectorAll('[data-gc-fallback]').forEach(function (el) {
        el.hidden = true;
      });
    })
    .catch(function () {
      // Public stats off or unreachable: leave the snapshot as-is.
    });
})();
