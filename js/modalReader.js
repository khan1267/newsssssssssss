/* ==========================================================================
   THE NEXUS CHRONICLE - MODAL READER ENGINE
   ========================================================================== */

let isAudioPlaying = false;
let audioTimer = null;
let audioSeconds = 0;

const ModalReader = {
  activeArticleId: null,

  openArticleModal(articleId) {
    const article = ARTICLES_DATA.find(item => item.id === articleId);
    if (!article) return;

    this.activeArticleId = articleId;
    const modalOverlay = document.getElementById("articleModalOverlay");
    const modalContent = document.getElementById("modalArticleContent");

    const isSaved = BookmarkManager.isBookmarked(article.id);

    modalContent.innerHTML = `
      <img src="${article.image}" alt="${article.title}" class="reader-hero-img">
      <div class="badge-tag" style="margin-bottom: 0.75rem;">${article.categoryLabel}</div>
      <h1 class="reader-headline">${article.title}</h1>
      
      <div class="reader-meta">
        <div class="author-info">
          <div class="author-avatar">${article.author.avatar}</div>
          <div>
            <div style="font-weight: 700; color: var(--text-primary);">${article.author.name}</div>
            <div style="font-size: 0.75rem;">${article.author.role}</div>
          </div>
        </div>
        <div>📅 ${article.date}</div>
        <div>⏱️ ${article.readTime}</div>
        <div>👁️ ${article.views} views</div>
      </div>

      <!-- AUDIO PLAYER SIMULATION -->
      <div class="audio-player-bar">
        <button class="audio-play-btn" id="audioPlayToggleBtn" onclick="ModalReader.toggleAudioNarration()">
          ▶
        </button>
        <div class="audio-info">
          <span class="audio-title">🎧 Audio Briefing: Listen to story narration</span>
          <span class="audio-time" id="audioTimeLabel">0:00 / 3:45</span>
        </div>
      </div>

      <div class="article-text-content" id="readerTextContent">
        ${article.content}
      </div>

      <!-- RELATED & COMMENTS SECTION -->
      <div style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
        <h3 style="margin-bottom: 1.25rem;">Discussion & Comments (3)</h3>
        
        <div class="comments-list" id="commentsListContainer" style="display:flex; flex-direction:column; gap:1rem; margin-bottom:1.5rem;">
          <div style="background:var(--bg-tertiary); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color);">
            <div style="display:flex; justify-between; align-items:center; margin-bottom:0.4rem;">
              <strong style="font-size:0.9rem;">Sarah Jenkins</strong>
              <span style="font-size:0.75rem; color:var(--text-muted);">2 hours ago</span>
            </div>
            <p style="font-size:0.875rem; color:var(--text-secondary);">This is a game changer for clean energy grids. Extraordinary progress by the research teams!</p>
          </div>
          <div style="background:var(--bg-tertiary); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color);">
            <div style="display:flex; justify-between; align-items:center; margin-bottom:0.4rem;">
              <strong style="font-size:0.9rem;">David Vance</strong>
              <span style="font-size:0.75rem; color:var(--text-muted);">4 hours ago</span>
            </div>
            <p style="font-size:0.875rem; color:var(--text-secondary);">Fascinating spectroscopic analysis. Looking forward to the optical imaging phase.</p>
          </div>
        </div>

        <form onsubmit="ModalReader.handleCommentSubmit(event)" style="display:flex; gap:0.75rem;">
          <input type="text" id="commentInput" placeholder="Add your response..." required style="flex-grow:1; background:var(--bg-secondary); border:1px solid var(--border-color); color:var(--text-primary); padding:0.6rem 1rem; border-radius:var(--radius-full); outline:none;">
          <button type="submit" class="btn-primary">Post</button>
        </form>
      </div>
    `;

    // Reset audio state
    this.stopAudioNarration();

    // Update modal action buttons
    const starBtn = document.getElementById("modalStarBtn");
    if (starBtn) {
      starBtn.innerHTML = isSaved ? "★ Saved" : "☆ Save";
      starBtn.onclick = () => {
        const nowSaved = BookmarkManager.toggleBookmark(article.id);
        starBtn.innerHTML = nowSaved ? "★ Saved" : "☆ Save";
      };
    }

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    // Setup scroll progress tracking inside modal
    const modalWindow = document.getElementById("modalWindowContainer");
    modalWindow.scrollTop = 0;
    modalWindow.onscroll = () => {
      const scrollTotal = modalWindow.scrollHeight - modalWindow.clientHeight;
      const progress = scrollTotal > 0 ? (modalWindow.scrollTop / scrollTotal) * 100 : 0;
      document.getElementById("readerProgressBar").style.width = `${progress}%`;
    };
  },

  closeModal() {
    const modalOverlay = document.getElementById("articleModalOverlay");
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    this.stopAudioNarration();
  },

  toggleAudioNarration() {
    const btn = document.getElementById("audioPlayToggleBtn");
    const label = document.getElementById("audioTimeLabel");
    if (!btn || !label) return;

    if (isAudioPlaying) {
      this.stopAudioNarration();
      showToast("Audio playback paused", "info");
    } else {
      isAudioPlaying = true;
      btn.innerHTML = "⏸";
      showToast("Playing AI Audio Briefing...", "success");
      
      audioTimer = setInterval(() => {
        audioSeconds++;
        const mins = Math.floor(audioSeconds / 60);
        const secs = (audioSeconds % 60).toString().padStart(2, '0');
        label.textContent = `${mins}:${secs} / 3:45`;
        if (audioSeconds >= 225) {
          this.stopAudioNarration();
        }
      }, 1000);
    }
  },

  stopAudioNarration() {
    isAudioPlaying = false;
    if (audioTimer) clearInterval(audioTimer);
    audioTimer = null;
    audioSeconds = 0;
    const btn = document.getElementById("audioPlayToggleBtn");
    const label = document.getElementById("audioTimeLabel");
    if (btn) btn.innerHTML = "▶";
    if (label) label.textContent = "0:00 / 3:45";
  },

  handleCommentSubmit(e) {
    e.preventDefault();
    const input = document.getElementById("commentInput");
    const text = input.value.trim();
    if (!text) return;

    const list = document.getElementById("commentsListContainer");
    const newComment = document.createElement("div");
    newComment.style.cssText = "background:var(--bg-tertiary); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color); animation: fadeIn 0.3s ease-out;";
    newComment.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
        <strong style="font-size:0.9rem;">You</strong>
        <span style="font-size:0.75rem; color:var(--text-muted);">Just now</span>
      </div>
      <p style="font-size:0.875rem; color:var(--text-secondary);">${text}</p>
    `;

    list.appendChild(newComment);
    input.value = "";
    showToast("Comment published!", "success");
  },

  shareArticle() {
    if (navigator.clipboard && window.location.href) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Article link copied to clipboard!", "success");
    } else {
      showToast("Link ready to share!", "info");
    }
  }
};
