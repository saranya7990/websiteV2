// Adds a small "AI-Generated" label (bottom-right) to AI-generated images and video.
// Only files whose metadata identifies them as AI-generated (C2PA "trainedAlgorithmicMedia" /
// SynthID) are listed. Real photographs are never labelled. Add a file name here to label it.
(function () {
  var AI_FILES = [
    'careers-ai-tech.jpg', 'careers-culture.jpg', 'careers-german-class.jpg', 'careers-germany.jpg', 'careers-hero.jpg',
    'case-study-digital-twin.jpg', 'case-study-grid-management.jpg', 'case-study-meter-validation.jpg',
    'case-study-netzwachter.jpg', 'case-study-price-forecasting.jpg', 'case-study-smart-meter.jpg',
    'life-ai-professional-learning.jpg', 'life-ai-skill-development.jpg', 'news-indo-german-collaboration.jpg',
    'Team.png', 'New Video.mp4'
  ];
  var LABEL = { en: 'AI-Generated', de: 'KI-generiert' };

  function fileOf(url) {
    if (!url) return '';
    try { url = decodeURIComponent(url); } catch (e) {}
    return url.split('?')[0].split('#')[0].split('/').pop();
  }
  function isAi(url) { return AI_FILES.indexOf(fileOf(url)) !== -1; }
  function lang() {
    var l = document.documentElement.lang;
    if (!l) { try { l = localStorage.getItem('escLang'); } catch (e) {} }
    return l === 'de' ? 'de' : 'en';
  }
  function makeBadge() {
    var b = document.createElement('span');
    b.className = 'ai-badge';
    b.setAttribute('data-en', LABEL.en);
    b.setAttribute('data-de', LABEL.de);
    b.textContent = LABEL[lang()];
    return b;
  }
  function ensureBadge(host, on) {
    var badge = host.querySelector(':scope > .ai-badge');
    if (on && !badge) {
      if (getComputedStyle(host).position === 'static') host.classList.add('ai-host');
      host.appendChild(makeBadge());
    } else if (badge) {
      badge.hidden = !on;
    }
  }

  // the image already covers a positioned frame (e.g. a card's photo area): label the frame
  function fillsFrame(img, parent) {
    if (getComputedStyle(parent).position === 'static') return false;
    var a = img.getBoundingClientRect(), b = parent.getBoundingClientRect();
    if (!b.width || !b.height) return false;
    return Math.abs(a.left - b.left) < 4 && Math.abs(a.top - b.top) < 4 && a.width >= b.width - 4 && a.height >= b.height - 4;
  }
  // <img>: label the image box itself; wrap it when its parent also holds other content
  function handleImg(img) {
    var on = isAi(img.getAttribute('src'));
    var parent = img.parentElement;
    if (!parent) return;
    if (parent.classList.contains('ai-wrap')) { ensureBadge(parent, on); return; }
    var alone = Array.prototype.every.call(parent.children, function (c) { return c === img || c.classList.contains('ai-badge'); });
    if (alone || fillsFrame(img, parent)) { ensureBadge(parent, on); return; }
    if (!on) return;
    var wrap = document.createElement('span');
    wrap.className = 'ai-wrap';
    parent.insertBefore(wrap, img);
    wrap.appendChild(img);
    ensureBadge(wrap, true);
  }
  // elements painted with a background image (e.g. the home news cards)
  function handleBg(el) {
    var bg = el.style && el.style.backgroundImage;
    if (!bg) bg = getComputedStyle(el).backgroundImage;
    var m = /url\(["']?([^"')]+)["']?\)/.exec(bg || '');
    if (m) ensureBadge(el, isAi(m[1]));
  }
  function handleVideo(v) {
    var src = v.getAttribute('src') || (v.querySelector('source') || {}).src || '';
    if (isAi(src) && v.parentElement) ensureBadge(v.parentElement, true);
  }
  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches('img')) handleImg(root);
    if (root.matches('video')) handleVideo(root);
    root.querySelectorAll('img').forEach(handleImg);
    root.querySelectorAll('video').forEach(handleVideo);
    [root].concat(Array.prototype.slice.call(root.querySelectorAll('[style*="background"], .news-img, .careers-hero-bg'))).forEach(function (el) {
      if (el.matches && el.matches('[style*="background"], .news-img, .careers-hero-bg')) handleBg(el);
    });
  }

  scan(document.body);
  // popups, photo viewers and other content added or changed later
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') {
        if (m.target.tagName === 'IMG') handleImg(m.target); else handleBg(m.target);
      } else {
        m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && !n.classList.contains('ai-badge') && !n.classList.contains('ai-wrap')) scan(n); });
      }
    });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'style'] });
  // keep the label language in step with the EN/DE switch
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (!b) return;
    document.querySelectorAll('.ai-badge').forEach(function (x) { x.textContent = LABEL[b.dataset.lang === 'de' ? 'de' : 'en']; });
  });
})();
