// Mega menu for the main navigation (shared by every page).
// Desktop (>= 981px): hovering or clicking a main item shows only that item's
// dropdown, directly under it; closes when the pointer leaves the nav/panel area,
// on an outside click or on Escape.
// Mobile (<= 980px): the hamburger shows the same columns as accordions.
(function () {
  var nav = document.getElementById('megaNav');
  if (!nav) return;
  var panel = nav.querySelector('.mega-panel');
  var triggers = Array.prototype.slice.call(nav.querySelectorAll('.mega-trigger'));
  var cols = Array.prototype.slice.call(panel.querySelectorAll('.mega-col'));
  var desktop = window.matchMedia('(min-width: 981px)');
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  var closeTimer = null;

  function isOpen() { return panel.classList.contains('open'); }

  function highlight(key) {
    triggers.forEach(function (t) { t.classList.toggle('is-hl', t.dataset.col === key); });
    cols.forEach(function (c) { c.classList.toggle('is-hl', c.dataset.col === key); });
  }
  function open(key) {
    clearTimeout(closeTimer);
    highlight(key);
    triggers.forEach(function (t) { t.setAttribute('aria-expanded', String(t.dataset.col === key)); });
    place(key);
    panel.classList.add('open');
  }
  // Put the dropdown under its item, kept inside the viewport
  function place(key) {
    var t = triggers.filter(function (x) { return x.dataset.col === key; })[0];
    var host = panel.offsetParent;
    if (!t || !host || !desktop.matches) return;
    var hr = host.getBoundingClientRect();
    var left = t.getBoundingClientRect().left - hr.left - 16;
    var max = document.documentElement.clientWidth - hr.left - panel.offsetWidth - 12;
    panel.style.left = Math.max(12 - hr.left, Math.min(left, max)) + 'px';
  }
  function close() {
    clearTimeout(closeTimer);
    panel.classList.remove('open');
    // Un-highlight the items but keep the column's content so the fade-out isn't an empty box
    triggers.forEach(function (t) {
      t.setAttribute('aria-expanded', 'false');
      t.classList.remove('is-hl');
    });
  }

  triggers.forEach(function (t) {
    t.addEventListener('mouseenter', function () {
      if (desktop.matches && canHover.matches) open(t.dataset.col);
    });
    t.addEventListener('focus', function () {
      // Keyboard users on desktop; skipped on touch so a tap doesn't open and follow at once
      if (desktop.matches && canHover.matches) open(t.dataset.col);
    });
    t.addEventListener('click', function (e) {
      if (!desktop.matches) return;
      // Touch screens: the first tap opens the menu, a second tap on the
      // same item follows its link. With a mouse, hover has already opened it.
      if (!canHover.matches && !(isOpen() && t.classList.contains('is-hl'))) {
        e.preventDefault();
        open(t.dataset.col);
      }
    });
  });

  cols.forEach(function (c) {
    c.addEventListener('mouseenter', function () { if (desktop.matches) highlight(c.dataset.col); });
  });

  // The panel is inside <nav>, so leaving <nav> means leaving both.
  nav.addEventListener('mouseleave', function () {
    if (!desktop.matches || !isOpen()) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(close, 200);
  });
  nav.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });

  document.addEventListener('click', function (e) {
    if (isOpen() && !nav.contains(e.target)) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) close();
  });
  nav.addEventListener('focusout', function (e) {
    if (desktop.matches && isOpen() && !nav.contains(e.relatedTarget)) close();
  });
  panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
  if (desktop.addEventListener) desktop.addEventListener('change', close);

  // Mobile accordions
  nav.querySelectorAll('.mega-acc').forEach(function (b) {
    b.addEventListener('click', function () {
      var col = b.closest('.mega-col');
      var opened = col.classList.toggle('acc-open');
      b.setAttribute('aria-expanded', String(opened));
    });
  });
  var current = panel.querySelector('.mega-col.is-current');
  if (current) {
    current.classList.add('acc-open');
    var acc = current.querySelector('.mega-acc');
    if (acc) acc.setAttribute('aria-expanded', 'true');
  }
})();
