// Technology & Innovation Lab: tab-based sections.
// Only the section of the selected pill is shown; the others are hidden and take no space.
// innovation.html#<section-id> (also used by the header dropdown) opens that tab.
(function () {
  var bar = document.querySelector('.tl-pills');
  if (!bar) return;
  var pills = Array.prototype.slice.call(bar.querySelectorAll('.tl-pill'));
  var sections = pills.map(function (p) { return document.getElementById(p.dataset.target); }).filter(Boolean);
  if (!sections.length) return;
  var header = document.querySelector('.site-header');
  var ids = sections.map(function (s) { return s.id; });
  var current = null;

  function headerHeight() { return header ? header.offsetHeight : 0; }
  function setOffset() { bar.style.top = headerHeight() + 'px'; }

  // Bring the top of the content back into view, but never scroll past the pills.
  function resetView() {
    var stuckAt = bar.getBoundingClientRect().top + window.scrollY - headerHeight();
    if (window.scrollY > stuckAt) window.scrollTo(0, Math.max(0, stuckAt));
  }

  function show(id, opts) {
    if (ids.indexOf(id) === -1) id = ids[0];
    var changed = id !== current;
    current = id;
    sections.forEach(function (s) { s.hidden = s.id !== id; });
    pills.forEach(function (p) {
      var on = p.dataset.target === id;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && bar.scrollWidth > bar.clientWidth) {
        // keep the active pill visible when the bar scrolls sideways (phones)
        p.parentElement.scrollTo({ left: p.offsetLeft - 16, behavior: 'smooth' });
      }
    });
    if (opts && opts.updateHash && location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
    if (changed && opts && opts.reset) resetView();
  }

  function fromHash() { return location.hash ? location.hash.slice(1) : ''; }

  pills.forEach(function (p) {
    p.setAttribute('role', 'tab');
    p.addEventListener('click', function (e) {
      e.preventDefault();
      show(p.dataset.target, { updateHash: true, reset: true });
    });
  });
  bar.querySelector('.tl-pills-inner') && bar.querySelector('.tl-pills-inner').setAttribute('role', 'tablist');
  sections.forEach(function (s) { s.setAttribute('role', 'tabpanel'); });

  // Header dropdown links to innovation.html#... while already on this page
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || a.closest('.tl-pills')) return;
    var url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname) return;
    var id = url.hash.slice(1);
    if (ids.indexOf(id) === -1) return;
    e.preventDefault();
    show(id, { updateHash: true, reset: true });
    resetView();
  });
  window.addEventListener('hashchange', function () {
    var id = fromHash();
    if (ids.indexOf(id) !== -1) show(id, { reset: true });
  });

  setOffset();
  window.addEventListener('resize', setOffset);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  show(fromHash());
  window.scrollTo(0, 0);
})();
