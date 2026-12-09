// Technology & Innovation Lab: R&D project and case study listings (innovation.html).
// Each tile shows image, month/year, title and a Read More link to the detail page.
// Content comes from tech-lab-data.js; projects are sorted newest first by their "date" (YYYY-MM).
// Text is written with data-en / data-de so the EN/DE switch keeps working.
(function () {
  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
  };
  var NO_DATE = ['Date to be confirmed', 'Datum folgt'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // attribute values are later assigned with innerHTML, so escape them twice
  function bi(tag, pair, attrs) {
    return '<' + tag + (attrs || '') + ' data-en="' + esc(esc(pair[0])) + '" data-de="' + esc(esc(pair[1])) + '">' + esc(pair[0]) + '</' + tag + '>';
  }
  function monthYear(date) {
    var m = /^(\d{4})-(\d{2})$/.exec(date || '');
    if (!m || +m[2] < 1 || +m[2] > 12) return null;
    return [MONTHS.en[m[2] - 1] + ' ' + m[1], MONTHS.de[m[2] - 1] + ' ' + m[1]];
  }

  function render(grid, data, href) {
    var items = Object.keys(data).map(function (id, i) { return { id: id, i: i, p: data[id] }; });
    // newest first; projects without a confirmed date keep their order at the end
    items.sort(function (a, b) {
      var da = a.p.date || '', db = b.p.date || '';
      if (da !== db) return da && db ? (da < db ? 1 : -1) : (da ? -1 : 1);
      return a.i - b.i;
    });
    grid.innerHTML = items.map(function (it) {
      var p = it.p, url = href + encodeURIComponent(it.id), when = monthYear(p.date);
      return '<article class="tl-tile">' +
        '<a class="tl-tile-img" href="' + url + '" tabindex="-1" aria-hidden="true"><img src="' + esc(p.thumb || p.img) + '" alt="" loading="lazy"/></a>' +
        (when
          ? bi('time', when, ' class="tl-tile-date" datetime="' + esc(p.date) + '"')
          : bi('span', NO_DATE, ' class="tl-tile-date is-placeholder"')) +
        '<h3 class="tl-tile-title"><a href="' + url + '"' +
          ' data-en="' + esc(esc(p.title[0])) + '" data-de="' + esc(esc(p.title[1])) + '">' + esc(p.title[0]) + '</a></h3>' +
        '<a class="tl-tile-more" href="' + url + '" aria-label="' + esc(p.title[0]) + '"' +
          ' data-en="Read More &amp;rarr;" data-de="Mehr lesen &amp;rarr;">Read More &rarr;</a>' +
      '</article>';
    }).join('');
  }

  var rd = document.getElementById('rdGrid');
  var cs = document.getElementById('caseGrid');
  if (rd && window.ESC_RD_PROJECTS) render(rd, window.ESC_RD_PROJECTS, 'case-study.html?type=rd&id=');
  if (cs && window.ESC_CASE_STUDIES) render(cs, window.ESC_CASE_STUDIES, 'case-study.html?id=');
})();
