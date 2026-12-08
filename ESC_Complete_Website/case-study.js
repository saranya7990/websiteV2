// Case study detail page: case-study.html?id=<case id>, content from tech-lab-data.js.
// Every text is written with data-en / data-de so the EN/DE switch keeps working.
(function () {
  var data = window.ESC_CASE_STUDIES || {};
  var id = new URLSearchParams(location.search).get('id');
  var c = data[id];
  if (!c) { location.replace('innovation.html#case-studies'); return; }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // attribute values are later assigned with innerHTML, so escape them twice
  function bi(tag, pair, cls) {
    return '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-en="' + esc(esc(pair[0])) + '" data-de="' + esc(esc(pair[1])) + '">' + esc(pair[0]) + '</' + tag + '>';
  }
  function setBi(el, pair) {
    el.setAttribute('data-en', esc(pair[0]));
    el.setAttribute('data-de', esc(pair[1]));
    el.textContent = pair[0];
  }

  setBi(document.getElementById('csTitle'), c.title);
  setBi(document.getElementById('csSub'), c.sub);
  document.title = c.title[0] + ' | ESC Utility Services Pvt. Ltd.';

  function block(head, inner) {
    return '<section class="tl-detail-block">' + bi('h2', head) + inner + '</section>';
  }
  var feats = '<ul class="tl-feat">' + c.features.map(function (f) { return bi('li', f); }).join('') + '</ul>';
  var tech = '<ul class="tl-chips">' + c.tech.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  var pending = c.status[0] === 'To be confirmed';

  document.getElementById('csBody').innerHTML =
    '<div class="tl-detail-main">' +
      block(['Project overview', 'Projektüberblick'], bi('p', c.desc)) +
      block(['Business challenge', 'Herausforderung'], bi('p', c.challenge)) +
      block(['Solution', 'Lösung'], bi('p', c.solution)) +
      block(['Key features', 'Zentrale Funktionen'], feats) +
      block(['Business benefits', 'Nutzen'], bi('p', c.benefits)) +
    '</div>' +
    '<aside class="tl-detail-side">' +
      '<img src="' + esc(c.img) + '" alt="' + esc(c.title[0]) + '"/>' +
      '<dl>' +
        '<div>' + bi('dt', ['Category', 'Kategorie']) + bi('dd', c.cat) + '</div>' +
        '<div>' + bi('dt', ['Technologies used', 'Eingesetzte Technologien']) + '<dd>' + tech + '</dd></div>' +
        '<div>' + bi('dt', ['Project status', 'Projektstatus']) + bi('dd', c.status, pending ? 'is-placeholder' : '') + '</div>' +
      '</dl>' +
    '</aside>';
})();
