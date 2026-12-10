(() => {
  // News & Company Insights listing pages (news.html, insights.html).
  // "Read more" links open each article on its own page (article.html, clean URLs /news/<slug>, /insights/<slug>).
  // Article content: news-articles.js + news-samples.js. URLs: news-routes.js.

  // --- 1. OLD LINKS ---
  // news.html?article=<id> / insights.html?article=<id> used to open a popup: send them to the article page.
  const linkedArticle = new URLSearchParams(window.location.search).get("article");
  const routes = window.ESC_ARTICLE_ROUTES || {};
  if (linkedArticle && routes[linkedArticle]) {
    window.location.replace("/" + routes[linkedArticle].section + "/" + routes[linkedArticle].slug);
    return;
  }

  // --- 2. FEATURED ARTICLE ---
  // A featured (latest) article above the grid must not appear twice: drop any duplicate of it from the grid.
  const featuredCard = document.querySelector(".featured-news-card");
  const featuredArticleId = featuredCard?.querySelector("[data-article]")?.dataset.article;
  document.querySelectorAll(".news-article-card").forEach(card => {
    const cardId = card.querySelector("[data-article]")?.dataset.article;
    if (featuredArticleId && cardId === featuredArticleId) card.remove();
  });

  // --- 3. BILINGUAL LANGUAGE SWITCHING ---
  const langButtons = document.querySelectorAll("[data-lang]");
  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const chosenLang = btn.dataset.lang;
      langButtons.forEach(b => b.classList.toggle("chosen", b === btn));
      document.documentElement.lang = chosenLang;
      document.querySelectorAll("[data-en][data-de]").forEach(el => {
        el.innerHTML = el.dataset[chosenLang];
      });
    });
  });

  // --- 4. MOBILE MENU TOGGLE ---
  const menuBtn = document.getElementById("menu");
  const nav = document.querySelector(".navrow nav");
  menuBtn?.addEventListener("click", () => {
    nav?.classList.toggle("open");
  });
  nav?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });

  // Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
