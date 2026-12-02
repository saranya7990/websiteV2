// Office photo gallery lightbox (Our Locations page)
(function () {
  var box = document.getElementById('locLightbox');
  if (!box) return;
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.loc-thumb'));
  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var idx = 0, lastFocus = null;

  function show(i) {
    idx = (i + thumbs.length) % thumbs.length;
    var t = thumbs[idx].querySelector('img');
    img.src = t.getAttribute('src');
    img.alt = t.alt;
    cap.textContent = (idx + 1) + ' / ' + thumbs.length;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.loc-lb-close').focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  thumbs.forEach(function (t, i) { t.addEventListener('click', function () { open(i); }); });
  box.querySelector('.loc-lb-close').addEventListener('click', close);
  box.querySelector('.loc-lb-prev').addEventListener('click', function () { show(idx - 1); });
  box.querySelector('.loc-lb-next').addEventListener('click', function () { show(idx + 1); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target.tagName === 'FIGURE') close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
