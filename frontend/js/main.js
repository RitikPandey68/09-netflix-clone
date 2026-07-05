// ===================================================
// CineStream — Netflix Clone JS
// ===================================================

const catalog = [
  // Trending
  { id: 1, title: 'Stranger Code', type: 'series', category: 'trending', desc: 'When a junior engineer vanishes from a corporate campus, his friends uncover a series of secret database experiments.', year: '2024', duration: '4 Seasons', age: '16+', rating: '9.2', emoji: '👾', reviews: [{ user: 'Alex', text: 'This season was mindblowing! Best cyber series ever.' }, { user: 'Deepak', text: 'Very nostalgic coding vibes.' }] },
  { id: 2, title: 'The Binary Heist', type: 'movies', category: 'trending', desc: 'A mysterious mastermind recruits a team of elite hackers to pull off the largest financial vault breach in cyber history.', year: '2023', duration: '2h 10m', age: '13+', rating: '8.7', emoji: '💎', reviews: [{ user: 'Sonia', text: 'Suspense was top-notch!' }] },
  { id: 3, title: 'Black Horizon', type: 'movies', category: 'trending', desc: 'In a post-apocalyptic cyber world, a lone security guard struggles to preserve the last remaining database nodes.', year: '2024', duration: '1h 55m', age: '18+', rating: '8.1', emoji: '🌇', reviews: [] },
  { id: 4, title: 'Echo Chamber', type: 'series', category: 'trending', desc: 'An artificial intelligence starts feeding personalized notifications that manipulate social trends to catastrophic levels.', year: '2024', duration: '1 Season', age: '16+', rating: '8.9', emoji: '🗣️', reviews: [] },

  // Action
  { id: 5, title: 'Quantum Bullet', type: 'movies', category: 'action', desc: 'A retired intelligence specialist uses experimental time-shifting chips to avert a massive infrastructure attack.', year: '2023', duration: '1h 48m', age: '16+', rating: '7.9', emoji: '⚡', reviews: [] },
  { id: 6, title: 'Firewall Zero', type: 'movies', category: 'action', desc: 'An elite special forces cyber unit is sent into a compromised server facility overrun by autonomous rogue security bots.', year: '2024', duration: '2h 05m', age: '18+', rating: '8.4', emoji: '🛡️', reviews: [] },
  { id: 7, title: 'Apex Loop', type: 'movies', category: 'action', desc: 'Trapped in a virtual training scenario, a combat pilot must battle increasingly complex AI adversaries to wake up.', year: '2022', duration: '1h 42m', age: '13+', rating: '7.6', emoji: '🚁', reviews: [] },

  // Sci-Fi
  { id: 8, title: 'Cyberpunk 3099', type: 'movies', category: 'scifi', desc: 'In a neon-drenched metropolis controlled by monolithic corporations, a biosynthesized detective hunts down outlaw clones.', year: '2024', duration: '2h 35m', age: '18+', rating: '9.0', emoji: '🌆', reviews: [] },
  { id: 9, title: 'Neural Web', type: 'series', category: 'scifi', desc: 'A neural interface allowing humans to share memories becomes a black-market sensation with dark psychological dependencies.', year: '2023', duration: '2 Seasons', age: '16+', rating: '8.6', emoji: '🧠', reviews: [] },
  { id: 10, title: 'Deep Singularity', type: 'movies', category: 'scifi', desc: 'A research submarine uncovers a glowing crystalline formation on the ocean floor that communicates in machine language.', year: '2024', duration: '2h 15m', age: '13+', rating: '8.3', emoji: '🧬', reviews: [] },

  // Horror
  { id: 11, title: 'The Dead Script', type: 'movies', category: 'horror', desc: 'A group of software testing interns debugs an abandoned legacy code block, unknowingly releasing a demonic entity.', year: '2023', duration: '1h 50m', age: '18+', rating: '7.4', emoji: '💀', reviews: [] },
  { id: 12, title: 'Haunted Feed', type: 'series', category: 'horror', desc: 'An ancient spirit possesses the content recommendation algorithm of a major video sharing site, driving viewers mad.', year: '2024', duration: '1 Season', age: '16+', rating: '8.0', emoji: '🏚️', reviews: [] }
];

let state = {
  view: 'all', // 'all', 'series', 'movies', 'popular', 'watchlist'
  watchlist: [1, 5, 8], // Initial mock watchlist item IDs
  activeMovieId: null
};

document.addEventListener('DOMContentLoaded', () => {
  setupNavbarScroll();
  setupHamburger();
  renderCatalog();
});

// ===== NAVBAR SCROLL EFFECT =====
function setupNavbarScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

function setupHamburger() {
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}

// ===== CATALOG COMPILER =====
function renderCatalog(filterList = catalog) {
  const trending = filterList.filter(m => m.category === 'trending');
  const action = filterList.filter(m => m.category === 'action');
  const scifi = filterList.filter(m => m.category === 'scifi');
  const horror = filterList.filter(m => m.category === 'horror');

  renderRow('rowTrending', trending);
  renderRow('rowAction', action);
  renderRow('rowSciFi', scifi);
  renderRow('rowHorror', horror);
}

function renderRow(rowId, items) {
  const container = document.getElementById(rowId);
  if (!container) return;

  if (items.length === 0) {
    container.parentElement.style.display = 'none';
    return;
  } else {
    container.parentElement.style.display = 'block';
  }

  container.innerHTML = items.map(m => `
    <div class="movie-card-thumb" onclick="openMovieDetail(${m.id})">
      <div>${m.emoji}</div>
      <div class="m-info-hover">
        <div class="m-title">${m.title}</div>
        <div class="m-meta">${m.rating} ★ • ${m.year}</div>
      </div>
    </div>
  `).join('');
}

// ===== BROWSE NAVIGATION =====
function showBrowseSection(view) {
  state.view = view;
  document.getElementById('billboardSection').style.display = 'flex';

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelector(`.nav-link[onclick*="${view}"]`)?.classList.add('active');

  let filtered = [...catalog];
  if (view === 'series') filtered = catalog.filter(m => m.type === 'series');
  if (view === 'movies') filtered = catalog.filter(m => m.type === 'movies');
  if (view === 'popular') filtered = catalog.filter(m => parseFloat(m.rating) >= 8.5);

  renderCatalog(filtered);
  document.getElementById('navLinks').classList.remove('open');
}

// ===== WATCHLIST =====
function showWatchlist() {
  state.view = 'watchlist';
  document.getElementById('billboardSection').style.display = 'none';

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelector('.nav-link[onclick*="Watchlist"]').classList.add('active');

  const list = catalog.filter(m => state.watchlist.includes(m.id));

  // Render watchlist in trending row, hide other rows
  renderRow('rowTrending', list);
  document.getElementById('rowTrending').parentElement.querySelector('.row-title').textContent = 'My Watchlist';

  document.getElementById('rowAction').parentElement.style.display = 'none';
  document.getElementById('rowSciFi').parentElement.style.display = 'none';
  document.getElementById('rowHorror').parentElement.style.display = 'none';

  document.getElementById('navLinks').classList.remove('open');
}

// ===== SEARCH CATALOG =====
function searchCatalog() {
  const query = document.getElementById('movieSearch').value.toLowerCase();
  if (!query) {
    showBrowseSection(state.view);
    return;
  }

  const filtered = catalog.filter(m =>
    m.title.toLowerCase().includes(query) ||
    m.desc.toLowerCase().includes(query)
  );

  renderCatalog(filtered);
}

// ===== MOVIE DETAIL DRAWER/MODAL =====
function openMovieDetail(movieId) {
  let m = null;
  if (movieId === 99) {
    m = {
      id: 99, title: 'The Code Chronicles', year: '2024', duration: '2 Seasons', age: '13+', rating: '9.4', emoji: '🍿',
      desc: 'A brilliant young software engineer stumbles upon a cryptographic masterkey in an old repository. Now, the cyber defense league and high-tech syndicates are hunting him.',
      reviews: [{ user: 'Ritik', text: 'Outstanding pacing and authentic engineering details!' }]
    };
  } else {
    m = catalog.find(x => x.id === movieId);
  }
  if (!m) return;

  state.activeMovieId = movieId;

  document.getElementById('modalTitle').textContent = m.title;
  document.getElementById('modalCover').textContent = m.emoji;
  document.getElementById('modalMeta').textContent = `${m.year} • ${m.age} • ${m.duration} • ⭐ ${m.rating}`;
  document.getElementById('modalDesc').textContent = m.desc;

  // Watchlist button style
  const addBtn = document.getElementById('modalAddBtn');
  if (state.watchlist.includes(movieId)) {
    addBtn.innerHTML = '<i class="fas fa-check"></i> Added';
  } else {
    addBtn.innerHTML = '<i class="fas fa-plus"></i> Watchlist';
  }

  // Play button click
  document.getElementById('modalPlayBtn').onclick = () => {
    closeMovieDetail();
    openPlayer(m.id, m.title);
  };

  renderMovieReviews(m);

  document.getElementById('movieDetailModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeMovieDetail() {
  document.getElementById('movieDetailModal').style.display = 'none';
  document.body.style.overflow = '';
}

document.getElementById('movieDetailModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('movieDetailModal')) closeMovieDetail();
});

// ===== WATCHLIST TOGGLER =====
function toggleWatchlistFromModal() {
  const id = state.activeMovieId;
  const idx = state.watchlist.indexOf(id);

  if (idx === -1) {
    state.watchlist.push(id);
    showToast("Added to your Watchlist! ❤️", 'success');
  } else {
    state.watchlist.splice(idx, 1);
    showToast("Removed from your Watchlist.", 'info');
  }

  openMovieDetail(id); // Reload modal state
  if (state.view === 'watchlist') showWatchlist(); // Refresh watchlist view
}

// ===== REVIEWS FEED =====
function renderMovieReviews(movie) {
  const list = document.getElementById('modalReviewsList');
  if (movie.reviews.length === 0) {
    list.innerHTML = `<div style="text-align:center;color:var(--text-muted);font-size:0.75rem;padding:1rem">No reviews yet. Be the first to add one!</div>`;
    return;
  }

  list.innerHTML = movie.reviews.map(r => `
    <div class="review-entry">
      <div class="re-avatar">${r.user[0].toUpperCase()}</div>
      <div class="re-info">
        <span class="re-user">${r.user}</span>
        <div class="re-text">${r.text}</div>
      </div>
    </div>
  `).join('');
}

function addMovieReview() {
  const input = document.getElementById('reviewInput');
  const text = input.value.trim();
  if (!text) return;

  const id = state.activeMovieId;
  let m = catalog.find(x => x.id === id);
  if (id === 99) {
    m = { id: 99, title: 'The Code Chronicles', reviews: [] };
  }

  if (m) {
    if (!m.reviews) m.reviews = [];
    m.reviews.unshift({ user: 'Ritik', text: text });
    renderMovieReviews(m);
    showToast("Review submitted successfully! 💬", 'success');
  }

  input.value = '';
}

// ===== simulated VIDEO PLAYER =====
function openPlayer(movieId, movieTitle) {
  document.getElementById('hudTitle').textContent = `Playing: ${movieTitle}`;
  document.getElementById('videoPlayerOverlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closePlayer() {
  document.getElementById('videoPlayerOverlay').style.display = 'none';
  document.body.style.overflow = '';
}

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const existing = document.querySelector('.c-toast');
  if (existing) existing.remove();
  const colors = { success:'#e50914', error:'#b80710', info:'#525252', warning:'#f59e0b' };
  const toast = document.createElement('div');
  toast.className = 'c-toast';
  toast.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;background:#181818;border:1px solid ${colors[type]}40;border-left:3px solid ${colors[type]};border-radius:6px;padding:0.875rem 1.5rem;font-size:0.85rem;color:#f5f5f5;box-shadow:0 8px 32px rgba(0,0,0,0.8);max-width:320px`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
