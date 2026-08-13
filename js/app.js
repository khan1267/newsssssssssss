/* ==========================================================================
   THE NEXUS CHRONICLE - MAIN APPLICATION CONTROLLER
   ========================================================================== */

let currentCategory = "all";
let searchQuery = "";
let fontScale = 1.0;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initDateAndWeather();
  initTickers();
  renderAllSections();
  BookmarkManager.updateBookmarkBadges();
  BookmarkManager.renderBookmarksDrawer();

  // Search input handler with debouncing
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderNewsGrid();
    });
  }
});

/* 1. THEMING ENGINE */
function initTheme() {
  const savedTheme = localStorage.getItem("nexus_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("nexus_theme", next);
  updateThemeIcon(next);
  showToast(`Switched to ${next} theme mode`, "info");
}

function updateThemeIcon(theme) {
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.innerHTML = theme === "dark" ? "☀️" : "🌙";
    btn.title = `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`;
  }
}

/* 2. FONT RESIZING ACCESSIBILITY */
function adjustFontSize(delta) {
  fontScale = Math.min(Math.max(fontScale + delta, 0.85), 1.25);
  document.documentElement.style.setProperty("--font-scale", fontScale);
  showToast(`Font scale: ${Math.round(fontScale * 100)}%`, "info");
}

/* 3. DATE & WEATHER INIT */
function initDateAndWeather() {
  const dateEl = document.getElementById("topBarDate");
  if (dateEl) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = new Date().toLocaleDateString('en-US', options);
  }
}

/* 4. TICKERS INIT */
function initTickers() {
  // Breaking marquee
  const tickerTrack = document.getElementById("breakingTickerTrack");
  if (tickerTrack) {
    // Duplicate array to enable seamless loop
    const items = [...BREAKING_TICKER_ITEMS, ...BREAKING_TICKER_ITEMS];
    tickerTrack.innerHTML = items.map(text => `<span class="ticker-item">${text}</span>`).join("");
  }

  // Market ticker
  const marketContainer = document.getElementById("marketTickerContainer");
  if (marketContainer) {
    marketContainer.innerHTML = MARKET_TICKER.map(item => `
      <div class="market-item">
        <span style="font-weight:700;">${item.symbol}</span>
        <span>${item.value}</span>
        <span class="${item.positive ? 'market-positive' : 'market-negative'}">${item.change}</span>
      </div>
    `).join("");
  }
}

/* 5. CATEGORY FILTERING */
function selectCategory(category, element) {
  currentCategory = category;
  
  // Update nav active tab styling
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
  if (element) {
    element.classList.add("active");
  }

  renderNewsGrid();
}

/* 6. RENDERING SECTIONS */
function renderAllSections() {
  renderHeroSection();
  renderTrendingSidebar();
  renderNewsGrid();
}

function renderHeroSection() {
  const heroContainer = document.getElementById("heroMainContainer");
  if (!heroContainer) return;

  const heroArticle = ARTICLES_DATA.find(art => art.isHero) || ARTICLES_DATA[0];
  const isSaved = BookmarkManager.isBookmarked(heroArticle.id);

  heroContainer.onclick = () => ModalReader.openArticleModal(heroArticle.id);

  heroContainer.innerHTML = `
    <div class="hero-image-wrapper">
      <img src="${heroArticle.image}" alt="${heroArticle.title}" class="hero-image">
      <div class="hero-badge-overlay">
        <span class="badge-tag">🔥 Lead Story • ${heroArticle.categoryLabel}</span>
      </div>
    </div>
    <div class="hero-body">
      <h2 class="hero-title">${heroArticle.title}</h2>
      <p class="hero-excerpt">${heroArticle.summary}</p>
      <div class="meta-row">
        <div class="author-info">
          <div class="author-avatar">${heroArticle.author.avatar}</div>
          <div>
            <span style="font-weight:700; color:var(--text-primary);">${heroArticle.author.name}</span>
            <span style="display:block; font-size:0.7rem;">${heroArticle.date}</span>
          </div>
        </div>
        <div>
          <span>⏱️ ${heroArticle.readTime}</span>
        </div>
      </div>
    </div>
  `;
}

function renderTrendingSidebar() {
  const trendingContainer = document.getElementById("trendingListContainer");
  if (!trendingContainer) return;

  const trendingArticles = ARTICLES_DATA.filter(art => art.isTrending).slice(0, 4);

  trendingContainer.innerHTML = trendingArticles.map((art, index) => `
    <div class="trending-item" onclick="ModalReader.openArticleModal('${art.id}')">
      <div class="rank-number">0${index + 1}</div>
      <div class="trending-content">
        <div style="font-size:0.7rem; font-weight:700; color:var(--accent-primary); text-transform:uppercase;">${art.categoryLabel}</div>
        <div class="trending-headline">${art.title}</div>
        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.2rem;">👁️ ${art.views} views • ${art.readTime}</div>
      </div>
    </div>
  `).join("");
}

function renderNewsGrid() {
  const gridContainer = document.getElementById("articlesGridContainer");
  const countLabel = document.getElementById("resultsCountLabel");
  if (!gridContainer) return;

  let filtered = ARTICLES_DATA;

  // Category filter
  if (currentCategory !== "all") {
    filtered = filtered.filter(art => art.category === currentCategory);
  }

  // Search filter
  if (searchQuery) {
    filtered = filtered.filter(art => 
      art.title.toLowerCase().includes(searchQuery) ||
      art.summary.toLowerCase().includes(searchQuery) ||
      art.categoryLabel.toLowerCase().includes(searchQuery)
    );
  }

  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}`;
  }

  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; background: var(--bg-card); border-radius: var(--radius-md); border: 1px dashed var(--border-color);">
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">🔍</div>
        <h3>No News Articles Found</h3>
        <p style="color: var(--text-secondary); margin-top: 0.5rem;">No stories matched "${searchQuery}". Try searching another keyword or selecting a different category.</p>
        <button class="btn-primary" onclick="resetFilters()" style="margin-top: 1.25rem;">Clear Filters</button>
      </div>
    `;
    return;
  }

  gridContainer.innerHTML = filtered.map(art => {
    const isSaved = BookmarkManager.isBookmarked(art.id);
    return `
      <article class="article-card fade-in" onclick="ModalReader.openArticleModal('${art.id}')">
        <div class="card-img-wrapper">
          <img src="${art.image}" alt="${art.title}" class="card-img" loading="lazy">
          <span class="card-category-badge">${art.categoryLabel}</span>
          <button class="card-bookmark-btn ${isSaved ? 'active' : ''}" data-id="${art.id}" onclick="event.stopPropagation(); BookmarkManager.toggleBookmark('${art.id}')" title="Save Article">
            ${isSaved ? '★' : '☆'}
          </button>
        </div>
        <div class="card-body">
          <h3 class="card-title">${art.title}</h3>
          <p class="card-summary">${art.summary}</p>
          <div class="meta-row" style="padding-top:0.75rem;">
            <div class="author-info">
              <div class="author-avatar">${art.author.avatar}</div>
              <span style="font-size:0.775rem;">${art.author.name}</span>
            </div>
            <span>⏱️ ${art.readTime}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function resetFilters() {
  searchQuery = "";
  currentCategory = "all";
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("data-category") === "all");
  });

  renderNewsGrid();
}

/* 7. BOOKMARKS DRAWER CONTROLLER */
function openBookmarksDrawer() {
  BookmarkManager.renderBookmarksDrawer();
  document.getElementById("bookmarksDrawerOverlay").classList.add("active");
}

function closeBookmarksDrawer() {
  document.getElementById("bookmarksDrawerOverlay").classList.remove("active");
}

/* 8. NEWSLETTER SUBMISSION */
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("newsletterEmailInput");
  if (!input || !input.value) return;

  showToast(`Thank you! ${input.value} is now subscribed to Daily Briefings.`, "success");
  input.value = "";
}

/* 9. TOAST NOTIFICATION HELPER */
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  const icon = type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️";
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease-out";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
