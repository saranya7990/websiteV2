// Life at ESC: category explorer with a photo "burst" collage and a lightbox.
// Photos sit stacked at the centre of the stage; the active category's photos
// spread out (staggered) into a collage. Switching gathers them back first.
(function () {
  var root = document.getElementById('life-explorer');
  if (!root) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll('.life-tab'));
  var texts = Array.prototype.slice.call(root.querySelectorAll('.life-text'));
  var sets = Array.prototype.slice.call(root.querySelectorAll('.life-set'));
  var keys = tabs.map(function (t) { return t.dataset.cat; });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var current = -1, busy = null;

  function byKey(list, key) { return list.filter(function (el) { return el.dataset.cat === key; })[0]; }
  function gatherTime(set) {
    if (reduce.matches) return 0;
    return 420 + (set.querySelectorAll('.life-photo').length - 1) * 60;
  }

  function show(index, focusTab) {
    index = (index + keys.length) % keys.length;
    if (index === current) return;
    var key = keys[index];
    var oldSet = current >= 0 ? byKey(sets, keys[current]) : null;
    current = index;

    tabs.forEach(function (t, i) {
      var on = i === index;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    texts.forEach(function (el) {
      var on = el.dataset.cat === key;
      el.classList.toggle('is-active', on);
      el.hidden = !on;
    });

    clearTimeout(busy);
    var delay = 0;
    if (oldSet) {
      // Gather the current photos back to the centre (last one first)
      oldSet.classList.add('is-gathering');
      oldSet.classList.remove('is-open');
      delay = gatherTime(oldSet);
    }
    busy = setTimeout(function () {
      sets.forEach(function (s) {
        s.classList.remove('is-gathering', 'is-current', 'is-open');
      });
      var set = byKey(sets, key);
      set.classList.add('is-current');
      void set.offsetWidth; // start the burst from the stacked state
      requestAnimationFrame(function () { set.classList.add('is-open'); });
    }, delay);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      show(i);
      history.replaceState(null, '', '#' + keys[i]);
    });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        show(current + (e.key === 'ArrowRight' ? 1 : -1), true);
      }
    });
  });
  root.querySelectorAll('.life-arrow').forEach(function (b) {
    b.addEventListener('click', function () { show(current + Number(b.dataset.dir)); });
  });

  // Links like life-at-esc.html#global-exposure (header menu) open that category
  function fromHash(scroll) {
    var i = keys.indexOf(location.hash.slice(1));
    if (i < 0) return false;
    show(i);
    if (scroll) root.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    return true;
  }
  window.addEventListener('hashchange', function () { fromHash(true); });
  if (!fromHash(true)) show(0);

  // Lightbox for the photos of the current category
  var box = document.getElementById('lifeLightbox');
  if (!box) return;
  var img = box.querySelector('img'), cap = box.querySelector('figcaption');
  var list = [], idx = 0, lastFocus = null;
  function paint() {
    var src = list[idx];
    img.src = src.getAttribute('src');
    img.alt = src.alt;
    cap.textContent = src.alt + '  ·  ' + (idx + 1) + ' / ' + list.length;
  }
  function openBox(photo) {
    var set = photo.closest('.life-set');
    list = Array.prototype.slice.call(set.querySelectorAll('.life-photo img'));
    idx = list.indexOf(photo.querySelector('img'));
    lastFocus = photo;
    paint();
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.loc-lb-close').focus();
  }
  function closeBox() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  root.querySelectorAll('.life-photo').forEach(function (p) {
    p.addEventListener('click', function () { openBox(p); });
  });
  box.querySelector('.loc-lb-close').addEventListener('click', closeBox);
  box.querySelector('.loc-lb-prev').addEventListener('click', function () { idx = (idx - 1 + list.length) % list.length; paint(); });
  box.querySelector('.loc-lb-next').addEventListener('click', function () { idx = (idx + 1) % list.length; paint(); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target.tagName === 'FIGURE') closeBox(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') closeBox();
    else if (e.key === 'ArrowLeft') { idx = (idx - 1 + list.length) % list.length; paint(); }
    else if (e.key === 'ArrowRight') { idx = (idx + 1) % list.length; paint(); }
  });
})();
