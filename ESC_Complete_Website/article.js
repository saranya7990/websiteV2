// News & Insights article detail page (article.html).
// One template for every article. The article is chosen from the URL:
//   /news/<slug>  or  /insights/<slug>        (clean URLs, rewritten to article.html)
//   /article.html?id=<slug>                   (works on any plain static server)
// Content: news-articles.js (published articles) + news-samples.js (drafted articles, with optional supporting figure).
// URLs: news-routes.js.
(() => {
  const ARTICLES = Object.assign({}, window.ESC_NEWS_ARTICLES || {}, window.ESC_SAMPLE_ARTICLES || {});
  const ROUTES = window.ESC_ARTICLE_ROUTES || {};

  const SECTIONS = {
    news: { list: "/news.html", backEn: "All News", backDe: "Alle News" },
    insights: { list: "/insights.html", backEn: "All Company Insights", backDe: "Alle Company Insights" }
  };
  const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

  // Supporting images taken from existing site assets (only where a real, matching image exists)
  const SUPPORTING = {
    iso27001: {
      src: "/assets/ISMS.jpg",
      en: "The ESC team with the ISO/IEC 27001:2022 certificate",
      de: "Das ESC-Team mit dem ISO/IEC 27001:2022-Zertifikat",
      // right-hand column: the full certificate, shown uncropped; click to enlarge
      side: {
        src: "/assets/iso-27001-certificate.png",
        en: "ESC Utility Services' ISO/IEC 27001:2022 certificate",
        de: "ISO/IEC 27001:2022-Zertifikat der ESC Utility Services",
        zoom: true
      }
    }
  };

  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const lang = () => (document.documentElement.lang === "de" ? "de" : "en");
  const pick = (a, key) => (lang() === "de" ? a[key + "De"] : a[key]) || a[key] || "";
  const urlOf = id => "/" + ROUTES[id].section + "/" + ROUTES[id].slug;
  const category = a => pick(a, "tag").split("·").pop().trim();
  const isDraft = a => a.draft === true;
  const asset = p => (/^(https?:|\/)/.test(p) ? p : "/" + p);
  function isoDate(a) {
    const m = /^([A-Za-z]{3})[a-z]*\.? (\d{1,2}), (\d{4})$/.exec(a.date || "");
    if (!m) return "";
    const mm = String(MONTHS[m[1].toLowerCase()] + 1).padStart(2, "0");
    return m[3] + "-" + mm + "-" + String(m[2]).padStart(2, "0");
  }

  // --- which article? ---
  function findId() {
    const params = new URLSearchParams(location.search);
    const legacy = params.get("article");
    if (legacy && ROUTES[legacy]) return legacy;
    const q = params.get("id");
    const m = /\/(news|insights)\/([a-z0-9-]+)\/?$/.exec(location.pathname);
    const slug = q || (m && m[2]);
    if (!slug) return null;
    if (ROUTES[slug]) return slug; // an internal id was given
    return Object.keys(ROUTES).find(id => ROUTES[id].slug === slug) || null;
  }
  const currentId = findId();

  // Old-style or query links: show the clean URL without reloading (when the server supports it)
  if (currentId && location.protocol !== "file:" && !/\/(news|insights)\//.test(location.pathname)) {
    // keep ?id= on plain static servers: only switch when the clean URL is actually served
    fetch(urlOf(currentId), { method: "HEAD" }).then(r => {
      if (r.ok && r.headers.get("content-type") && r.headers.get("content-type").includes("text/html")) {
        history.replaceState(null, "", urlOf(currentId));
        setMeta();
      }
    }).catch(() => {});
  }

  const $ = id => document.getElementById(id);

  function setMeta() {
    if (!currentId) return;
    const a = ARTICLES[currentId];
    document.title = pick(a, "title") + " | ESC Utility Services Pvt. Ltd.";
    $("artCanonical").href = location.origin + urlOf(currentId);
    $("artOgTitle").content = pick(a, "title");
    $("artOgImage").content = location.origin + asset(a.image);
  }

  function setBack(sec) {
    const S = SECTIONS[sec];
    const back = $("artBack");
    back.href = S.list;
    back.innerHTML = "&larr; " + (lang() === "de" ? S.backDe : S.backEn);
  }

  function renderNotFound() {
    const de = lang() === "de";
    document.title = (de ? "Artikel nicht gefunden" : "Article not found") + " | ESC Utility Services Pvt. Ltd.";
    setBack("news");
    $("artTitle").textContent = de ? "Artikel nicht gefunden" : "Article not found";
    $("artMeta").textContent = de ? "Dieser Artikel ist nicht (mehr) verfügbar." : "This article could not be found or is no longer available.";
    $("artBody").innerHTML = "";
    $("artSide").hidden = true;
  }

  function render() {
    if (!currentId || !ARTICLES[currentId]) { renderNotFound(); return; }
    const a = ARTICLES[currentId];
    const de = lang() === "de";
    const title = pick(a, "title");
    const draft = isDraft(a);

    setBack(ROUTES[currentId].section);
    $("artTitle").textContent = title;
    $("artMeta").innerHTML =
      `<time datetime="${isoDate(a)}">${esc(pick(a, "date"))}</time>` +
      `<span class="art-meta-sep" aria-hidden="true">·</span><span>${esc(category(a))}</span>` +
      (draft ? `<span class="art-meta-sep" aria-hidden="true">·</span><span class="art-meta-sample">${de ? "Entwurf zur Prüfung" : "Draft for review"}</span>` : "");

    let body = de ? a.bodyHtmlDe : a.bodyHtmlEn;
    const sup = SUPPORTING[currentId] || (a.figure && { src: asset(a.figure.src), en: a.figure.en, de: a.figure.de });
    if (sup) {
      // supporting image goes before the closing section (or at the end if the article has no sections)
      const fig = sup.zoom
        ? `<figure class="art-figure art-figure-doc"><button type="button" class="art-zoom" data-zoom-src="${esc(sup.src)}" aria-label="${de ? "Zertifikat vergrößert anzeigen" : "View certificate enlarged"}"><img src="${esc(sup.src)}" alt="${esc(sup[lang()])}" loading="lazy" /><span class="art-zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>${de ? "Zum Vergrößern klicken" : "Click to enlarge"}</span></button><figcaption>${esc(sup[lang()])}</figcaption></figure>`
        : `<figure class="art-figure"><img src="${esc(sup.src)}" alt="${esc(sup[lang()])}" loading="lazy" /><figcaption>${esc(sup[lang()])}</figcaption></figure>`;
      const last = body.lastIndexOf("<h2>");
      body = last > 0 ? body.slice(0, last) + fig + body.slice(last) : body + fig;
    }
    $("artBody").innerHTML = body;

    $("artSide").hidden = false;
    const side = sup && sup.side;
    $("artSide").innerHTML = side && side.zoom
      ? `<figure class="art-side-figure art-side-doc"><button type="button" class="art-zoom" data-zoom-src="${esc(side.src)}" aria-label="${de ? "Zertifikat vergrößert anzeigen" : "View certificate enlarged"}"><img src="${esc(side.src)}" alt="${esc(side[lang()])}" /><span class="art-zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>${de ? "Zum Vergrößern klicken" : "Click to enlarge"}</span></button></figure>`
      : `<figure class="art-side-figure"><img src="${esc(asset(a.image))}" alt="${esc(title)}" /></figure>`;

    setMeta();
  }

  // --- enlarged view for zoomable figures (certificate) ---
  let lightbox = null, lastFocus = null;
  function closeZoom() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("art-lightbox-open");
    if (lastFocus) lastFocus.focus();
  }
  function openZoom(src, alt) {
    const de = lang() === "de";
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.className = "art-lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.innerHTML = '<button type="button" class="art-lightbox-close"><span aria-hidden="true">&times;</span></button><div class="art-lightbox-stage"><img alt="" /></div>';
      document.body.appendChild(lightbox);
      lightbox.addEventListener("click", e => { if (!e.target.closest("img")) closeZoom(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") closeZoom(); });
    }
    const img = lightbox.querySelector("img");
    img.src = src; img.alt = alt;
    lightbox.setAttribute("aria-label", alt);
    lightbox.querySelector(".art-lightbox-close").setAttribute("aria-label", de ? "Schließen" : "Close");
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add("art-lightbox-open");
    lightbox.querySelector(".art-lightbox-close").focus();
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest(".art-zoom");
    if (!btn) return;
    const img = btn.querySelector("img");
    openZoom(btn.dataset.zoomSrc, img ? img.alt : "");
  });

  // --- language switch (same behaviour as the other pages) ---
  const langButtons = document.querySelectorAll("[data-lang]");
  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.lang;
      langButtons.forEach(b => b.classList.toggle("chosen", b === btn));
      document.documentElement.lang = chosen;
      document.querySelectorAll("[data-en][data-de]").forEach(el => { el.innerHTML = el.dataset[chosen]; });
      render();
    });
  });

  // --- mobile menu + footer year (as on the listing pages) ---
  const menuBtn = document.getElementById("menu");
  const nav = document.querySelector(".navrow nav");
  menuBtn?.addEventListener("click", () => nav?.classList.toggle("open"));
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  render();
})();
