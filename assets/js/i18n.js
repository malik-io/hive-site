/* Hive i18n foundation — preview only.
   Supported for real: "en" (original source strings in assets/i18n/en.json).
   Test fixtures only (NOT language support, never advertised as such):
     - "en-XA" pseudolocale: accented + ~40% expanded strings, for layout stress.
     - RTL layout fixture: same pseudolocale strings rendered with dir="rtl"
       to test layout mirroring. No translated strings are shipped or claimed. */
(function () {
  'use strict';
  var PSEUDO_MAP = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', c: 'ç', n: 'ñ', s: 'š', y: 'ý' };
  function pseudolocalize(text) {
    var out = text.replace(/[aeioucnsy]/g, function (ch) { return PSEUDO_MAP[ch] || ch; });
    var pad = Math.ceil(out.length * 0.4);
    return '⟦' + out + ' ' + '·'.repeat(Math.max(pad - 2, 0)) + '⟧';
  }
  function apply(locale, strings) {
    var isPseudo = locale === 'en-XA' || locale === 'ar-XA-fixture';
    var isRtlFixture = locale === 'ar-XA-fixture';
    document.documentElement.lang = isRtlFixture ? 'ar' : (isPseudo ? 'en-XA' : 'en');
    document.documentElement.dir = isRtlFixture ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = strings[key];
      if (typeof val !== 'string') return;
      el.textContent = isPseudo ? pseudolocalize(val) : val;
    });
    var note = document.getElementById('i18n-fixture-note');
    if (note) {
      note.textContent = isPseudo
        ? 'Fixture mode: pseudolocale / RTL layout test only — this is not a translation and Hive does not claim this language is supported.'
        : 'Source mode: original English strings (assets/i18n/en.json, provenance recorded in that file).';
    }
  }
  function init() {
    var params = new URLSearchParams(window.location.search);
    var locale = params.get('locale') || 'en';
    fetch('assets/i18n/en.json')
      .then(function (r) { if (!r.ok) throw new Error('i18n load failed'); return r.json(); })
      .then(function (data) { apply(locale, data.strings || {}); })
      .catch(function () {
        var note = document.getElementById('i18n-fixture-note');
        if (note) note.textContent = 'String bundle unavailable; the original English text on this page remains fully readable.';
      });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}());
