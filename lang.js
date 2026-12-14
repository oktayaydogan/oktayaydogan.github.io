// TR | EN: ?lang=, sonra kayıtlı seçim, sonra tarayıcı dili.
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  var l = q || saved || ((navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');
  if (l !== 'tr' && l !== 'en') l = 'en';
  function set(v) {
    document.documentElement.lang = v;
    document.documentElement.setAttribute('data-lang', v);
    try { localStorage.setItem('lang', v); } catch (e) {}
    var t = document.querySelector('[data-title-' + v + ']');
    if (t) document.title = t.getAttribute('data-title-' + v);
    document.querySelectorAll('.lang-switch a').forEach(function (a) { a.classList.toggle('on', a.dataset.l === v); });
  }
  set(l);
  document.addEventListener('DOMContentLoaded', function () {
    set(l);
    document.querySelectorAll('.lang-switch a').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); l = a.dataset.l; set(l); });
    });
  });
})();
