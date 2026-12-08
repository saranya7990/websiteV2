// Data Protection page: highlight the table-of-contents entry for the section in view.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.dp-toc a[data-target]'));
  var sections = links.map(function (a) { return document.getElementById(a.dataset.target); }).filter(Boolean);
  if (!sections.length) return;
  var header = document.querySelector('.site-header');

  function setActive(id) {
    links.forEach(function (a) {
      var on = a.dataset.target === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function onScroll() {
    var line = (header ? header.offsetHeight : 0) + 90;
    var current = sections[0];
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
    setActive(current.id);
  }
  links.forEach(function (a) { a.addEventListener('click', function () { setActive(a.dataset.target); }); });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
