/* ==========================================================================
   THE NEXUS CHRONICLE - BOOKMARK MANAGER ENGINE
   ========================================================================== */

const STORAGE_KEY = "nexus_bookmarked_articles";

const BookmarkManager = {
  getBookmarks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error reading bookmarks", e);
      return [];
    }
  },

  isBookmarked(id) {
    const bookmarks = this.getBookmarks();
    return bookmarks.includes(id);
  },

  toggleBookmark(id) {
    let bookmarks = this.getBookmarks();
    let isAdded = false;

    if (bookmarks.includes(id)) {
      bookmarks = bookmarks.filter(item => item !== id);
      showToast("Article removed from bookmarks", "info");
    } else {
      bookmarks.push(id);
      isAdded = true;
      showToast("Article saved to bookmarks", "success");
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (e) {
      console.error("Error saving bookmark", e);
    }

    this.updateBookmarkBadges();
    this.renderBookmarksDrawer();

    // Update active state on any visible card buttons
    document.querySelectorAll(`.card-bookmark-btn[data-id="${id}"]`).forEach(btn => {
      btn.classList.toggle("active", isAdded);
      btn.innerHTML = isAdded ? "★" : "☆";
    });

    return isAdded;
  },

  updateBookmarkBadges() {
    const count = this.getBookmarks().length;
    document.querySelectorAll(".bookmark-badge").forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? "flex" : "none";
    });
  },

  renderBookmarksDrawer() {
    const container = document.getElementById("bookmarksListContainer");
    if (!container) return;

    const bookmarkedIds = this.getBookmarks();
    if (bookmarkedIds.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 3rem 1rem;">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔖</div>
          <p style="font-weight: 600;">No saved articles yet</p>
          <p style="font-size: 0.8rem; margin-top: 0.25rem;">Click the star icon on any news card to save stories for later reading.</p>
        </div>
      `;
      return;
    }

    const savedArticles = ARTICLES_DATA.filter(art => bookmarkedIds.includes(art.id));
    container.innerHTML = savedArticles.map(art => `
      <div class="bookmark-item">
        <img src="${art.image}" alt="${art.title}" class="bookmark-thumb">
        <div class="bookmark-info">
          <div class="bookmark-title" onclick="ModalReader.openArticleModal('${art.id}')" style="cursor:pointer;">${art.title}</div>
          <div style="font-size: 0.725rem; color: var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
            <span>${art.readTime}</span>
            <button onclick="BookmarkManager.toggleBookmark('${art.id}')" style="color:var(--accent-primary); font-size:0.75rem; font-weight:600;">Remove</button>
          </div>
        </div>
      </div>
    `).join("");
  }
};
