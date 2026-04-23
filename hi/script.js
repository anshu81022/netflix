const $ = id => document.getElementById(id);

const MOVIES = {
  trending: [
    { id: 1, title: 'Neon Horizons', year: 2026, duration: '2h 18m', rating: 'PG-13', match: 98, score: 9.2, genres: ['Sci-Fi', 'Thriller'], cast: 'Alex Reed, Mia Torres, Sam Vance', tags: 'Intense, Mind-bending, Futuristic', desc: 'In a world where technology and humanity collide, one rogue operative must navigate the neon-soaked underbelly of a dystopian megacity to uncover a conspiracy that threatens to unravel civilization.', img: 'images/poster_scifi.png', hero: 'images/hero1.png', top10: 1 },
    { id: 2, title: 'Shadow Protocol', year: 2026, duration: '1h 52m', rating: 'R', match: 94, score: 8.7, genres: ['Action', 'Thriller'], cast: 'Jordan Cole, Priya Nair, Rex Moody', tags: 'Dark, Action-packed, Suspenseful', desc: 'A retired black-ops agent is forced back into the field when a ghost from his past threatens everything he loves. Every second counts in this adrenaline-fueled thriller.', img: 'images/poster_action.png', hero: 'images/hero2.png', top10: 2 },
    { id: 3, title: 'The Haunting', year: 2025, duration: '1h 44m', rating: 'R', match: 91, score: 8.4, genres: ['Horror', 'Mystery'], cast: 'Elena Cross, David Marsh, Nora Lane', tags: 'Terrifying, Supernatural, Atmospheric', desc: 'When a family moves into an old Victorian estate, they discover the house holds secrets that have been buried for over a century—secrets that refuse to stay dead.', img: 'images/poster_horror.png', hero: 'images/hero3.png', top10: 3 },
    { id: 4, title: 'Night Detective', year: 2026, duration: '2h 05m', rating: 'R', match: 89, score: 8.1, genres: ['Noir', 'Crime'], cast: 'Marcus Kane, Sofia Bell, Ray Dunn', tags: 'Gritty, Suspenseful, Dark', desc: 'A world-weary detective navigates the rain-slicked streets of a corrupt city, chasing a killer who seems to always stay one step ahead in this classic noir thriller.', img: 'images/poster_thriller.png', 'hero': 'images/hero1.png', top10: 4 },
    { id: 5, title: 'Void Walker', year: 2025, duration: '2h 30m', rating: 'PG-13', match: 87, score: 8.9, genres: ['Sci-Fi', 'Adventure'], cast: 'Chris West, Amara Obi, Kai Shen', tags: 'Epic, Mind-bending, Visionary', desc: 'A solo explorer drifts beyond the edges of a known galaxy and stumbles upon a dimension where the laws of physics simply do not apply—and something ancient is watching.', img: 'images/poster_scifi.png', hero: 'images/hero2.png', top10: 5 },
    { id: 6, title: 'Siege', year: 2026, duration: '1h 58m', rating: 'R', match: 85, score: 7.9, genres: ['Action', 'Drama'], cast: 'Lena Price, Bruno Mack, Tasha Vega', tags: 'High-stakes, Explosive, Gritty', desc: 'When terrorists seize a government building, one woman trapped inside must use her wits and training to save dozens of hostages before time runs out.', img: 'images/poster_action.png', hero: 'images/hero3.png', top10: 6 },
    { id: 7, title: 'Phantom Signal', year: 2025, duration: '1h 37m', rating: 'PG-13', match: 82, score: 7.6, genres: ['Sci-Fi', 'Mystery'], cast: 'Vera Holloway, Nico Black, Gene Park', tags: 'Mysterious, Thrilling, Sci-Fi', desc: 'A radio operator picks up a transmission from a ship that disappeared 40 years ago. The signal is getting stronger—and so is the danger of what she has awoken.', img: 'images/poster_thriller.png', hero: 'images/hero1.png', top10: 7 },
    { id: 8, title: 'Crimson Falls', year: 2025, duration: '1h 49m', rating: 'R', match: 80, score: 7.4, genres: ['Horror', 'Thriller'], cast: 'Danny Fox, Irina Solov, Cal Roth', tags: 'Terrifying, Bloody, Relentless', desc: 'Five friends rent a remote cabin for a weekend getaway. By sunrise, only one will remain—if the forest lets them leave at all.', img: 'images/poster_horror.png', hero: 'images/hero2.png', top10: 8 },
  ],
  newArrivals: [
    { id: 9, title: 'Atomic Skyline', year: 2026, duration: '2h 12m', rating: 'PG-13', match: 96, score: 9.0, genres: ['Sci-Fi', 'Action'], cast: 'Quinn Hart, Dara Moss, Ivan Chu', tags: 'Explosive, Futuristic, Epic', desc: "Earth's last defence force launches a desperate counterattack against an alien armada, risking everything on a single, daring strike mission beyond the moon.", img: 'images/poster_scifi.png', hero: 'images/hero3.png', isNew: true },
    { id: 10, title: 'Obsidian Crown', year: 2026, duration: '2h 45m', rating: 'PG-13', match: 93, score: 8.8, genres: ['Fantasy', 'Drama'], cast: 'Elara Moon, Drake Ash, Cora Finn', tags: 'Epic, Mythical, Sweeping', desc: 'A disgraced princess embarks on a treacherous journey to reclaim an ancient crown—and discovers that the true enemy may be the darkness growing inside her own heart.', img: 'images/poster_horror.png', hero: 'images/hero1.png', isNew: true },
    { id: 11, title: 'Code Red', year: 2026, duration: '1h 55m', rating: 'R', match: 90, score: 8.3, genres: ['Action', 'Thriller'], cast: 'Blake Stone, Nina Morta, Leo Cross', tags: 'Fast-paced, Intense, Gripping', desc: 'A cybersecurity expert uncovers a backdoor in the global banking system that could trigger economic collapse. She has 72 hours to stop it—and stay alive.', img: 'images/poster_action.png', hero: 'images/hero2.png', isNew: true },
    { id: 12, title: 'Echo Chamber', year: 2026, duration: '1h 40m', rating: 'PG-13', match: 88, score: 8.0, genres: ['Thriller', 'Drama'], cast: 'Aria Flynn, Max Cole, Beth Ray', tags: 'Psychological, Tense, Layered', desc: 'A journalist investigating misinformation begins to lose track of what is real herself—until the line between truth and fabrication erodes completely.', img: 'images/poster_thriller.png', hero: 'images/hero3.png', isNew: true },
    { id: 13, title: 'Bite Night', year: 2026, duration: '1h 33m', rating: 'R', match: 86, score: 7.8, genres: ['Horror', 'Comedy'], cast: 'Tom Farley, Jade Cruz, Ron Wells', tags: 'Funny, Scary, Wild', desc: 'A bumbling vampire hunter accidentally stakes the wrong monster and must now team up with an actual vampire to fix his mistake before dawn—and before his boss finds out.', img: 'images/poster_horror.png', hero: 'images/hero1.png', isNew: true },
    { id: 14, title: 'Meridian', year: 2026, duration: '2h 20m', rating: 'PG-13', match: 84, score: 8.2, genres: ['Sci-Fi', 'Drama'], cast: 'Sam Ore, Lily Sharp, Kurt Bane', tags: 'Emotional, Sweeping, Visionary', desc: 'When time travel is finally invented, governments race to colonize the past. One historian embedded in ancient Rome must decide whether to change history—or preserve it.', img: 'images/poster_scifi.png', hero: 'images/hero2.png', isNew: true },
  ],
  actionThriller: [
    { id: 15, title: 'Iron Veil', year: 2024, duration: '2h 02m', rating: 'R', match: 88, score: 8.1, genres: ['Action', 'Spy'], cast: 'Remy Stone, Cass Khan, Anton Grey', tags: 'Slick, Violent, Stylish', desc: 'A rogue MI7 agent must dismantle a weapons network operating through shell corporations before a summit that could tip global power.', img: 'images/poster_action.png', hero: 'images/hero1.png' },
    { id: 16, title: 'Kill Switch', year: 2024, duration: '1h 48m', rating: 'R', match: 85, score: 7.8, genres: ['Action', 'Sci-Fi'], cast: 'Ethan Cole, Maya Rain, Ford West', tags: 'Tense, Fast-paced, Thrilling', desc: 'A mercenary discovers a device that can overwrite human consciousness. She must destroy it before a shadowy corporation can mass-produce it.', img: 'images/poster_thriller.png', hero: 'images/hero2.png' },
    { id: 17, title: 'Blackout', year: 2025, duration: '1h 56m', rating: 'PG-13', match: 83, score: 7.5, genres: ['Action', 'Mystery'], cast: 'Dan Cruz, Lara Fox, Henry Park', tags: 'Mysterious, Pacy, Clever', desc: 'When an electromagnetic pulse plunges a city into darkness, one detective must piece together a murder by candlelight—and the killer is still very nearby.', img: 'images/poster_action.png', hero: 'images/hero3.png' },
    { id: 18, title: 'Renegade', year: 2025, duration: '2h 08m', rating: 'R', match: 81, score: 7.3, genres: ['Action', 'Drama'], cast: 'Jake Stern, Mona Lee, Phil Ross', tags: 'Gritty, Raw, Powerful', desc: 'A former soldier-turned-vigilante wages a one-man war against the criminal syndicate that destroyed his hometown—but justice and revenge may cost him everything.', img: 'images/poster_action.png', hero: 'images/hero1.png' },
    { id: 19, title: 'Critical Mass', year: 2024, duration: '1h 50m', rating: 'PG-13', match: 79, score: 7.1, genres: ['Action', 'Sci-Fi'], cast: 'Celeste Roy, Adam Voss, Tara Burke', tags: 'Explosive, Daring, Sci-Fi', desc: 'When a nuclear reactor goes critical above a major city, a maverick engineer must bypass military blockades and climb 900 metres of superheated steel to avert catastrophe.', img: 'images/poster_thriller.png', hero: 'images/hero2.png' },
    { id: 20, title: 'Zero Hour', year: 2025, duration: '1h 43m', rating: 'R', match: 77, score: 6.9, genres: ['Action', 'Thriller'], cast: 'Ryan Cole, Dana Fox, Kai West', tags: 'Intense, Non-stop, Visceral', desc: 'A counter-terrorism unit has exactly one hour to defuse a city-wide threat before chaos erupts. Every decision matters; every second counts.', img: 'images/poster_action.png', hero: 'images/hero3.png' },
  ],
  horrormystery: [
    { id: 21, title: 'Darkwood', year: 2025, duration: '1h 51m', rating: 'R', match: 92, score: 8.6, genres: ['Horror', 'Survival'], cast: 'Owen Blake, Sara Fenn, Jim Cole', tags: 'Terrifying, Atmospheric, Primal', desc: 'Stranded in a primordial forest after their car breaks down, a group of friends quickly realizes the trees are watching—and hunting them.', img: 'images/poster_horror.png', hero: 'images/hero1.png' },
    { id: 22, title: 'Séance', year: 2025, duration: '1h 38m', rating: 'R', match: 89, score: 8.2, genres: ['Horror', 'Mystery'], cast: 'Vera Moss, Nick Dean, Paula Ray', tags: 'Chilling, Supernatural, Dark', desc: 'A paranormal investigator joins a live séance broadcast and inadvertently opens a door to something ancient. Now she must close it before dawn—or become its vessel.', img: 'images/poster_horror.png', hero: 'images/hero2.png' },
    { id: 23, title: 'Wax Museum', year: 2024, duration: '1h 32m', rating: 'PG-13', match: 86, score: 7.7, genres: ['Horror', 'Thriller'], cast: 'Lily Grant, Drew Park, Marta Sol', tags: 'Creepy, Suspenseful, Gothic', desc: 'An art student takes an overnight job at an old wax museum and discovers the eerie figures on display were once very much alive—and still are.', img: 'images/poster_thriller.png', hero: 'images/hero3.png' },
    { id: 24, title: 'The Last Signal', year: 2025, duration: '1h 46m', rating: 'R', match: 84, score: 7.9, genres: ['Horror', 'Sci-Fi'], cast: 'Fiona West, Leo Vance, Ben Cruz', tags: 'Cosmic, Dread, Unsettling', desc: 'Scientists at a remote arctic base receive a signal from beneath the ice. When they dig, they find something that should never have been disturbed.', img: 'images/poster_scifi.png', hero: 'images/hero1.png' },
    { id: 25, title: 'Buried Alive', year: 2024, duration: '1h 28m', rating: 'R', match: 81, score: 7.5, genres: ['Horror', 'Thriller'], cast: 'Anna Reed, Tom Voss, Chris Dunn', tags: 'Claustrophobic, Intense, Raw', desc: 'A woman wakes up in a coffin six feet underground. With a cell phone, a lighter, and dwindling oxygen, she has only hours to figure out who put her there—and why.', img: 'images/poster_horror.png', hero: 'images/hero2.png' },
    { id: 26, title: 'Mirrors', year: 2025, duration: '1h 55m', rating: 'R', match: 79, score: 7.2, genres: ['Horror', 'Mystery'], cast: 'Carla Stone, Ryan Marsh, Jess Lane', tags: 'Eerie, Psychological, Dark', desc: 'After inheriting an antique mirror, a woman begins to see reflections that do not belong to her—and whatever is inside the glass wants to swap places.', img: 'images/poster_horror.png', hero: 'images/hero3.png' },
  ],
  scifi: [
    { id: 27, title: 'Exo-Genesis', year: 2026, duration: '2h 38m', rating: 'PG-13', match: 97, score: 9.3, genres: ['Sci-Fi', 'Epic'], cast: 'Maya Cross, Jace Wolf, Lily Sun', tags: 'Grand, Epic, Mind-bending', desc: "Humanity's first colony ship reaches a habitable world light-years away—only to find something intelligent arrived 10,000 years ago, and left a very specific message.", img: 'images/poster_scifi.png', hero: 'images/hero1.png' },
    { id: 28, title: 'Neural Link', year: 2025, duration: '2h 02m', rating: 'R', match: 94, score: 8.8, genres: ['Sci-Fi', 'Thriller'], cast: 'Drew Lane, Vera Cole, Sam Roth', tags: 'Futuristic, Tense, Smart', desc: 'A government neuroscientist uncovers a classified programme that allows corporations to read—and rewrite—human memories. She must expose it before hers are erased.', img: 'images/poster_thriller.png', hero: 'images/hero2.png' },
    { id: 29, title: 'Stellar Drift', year: 2025, duration: '2h 14m', rating: 'PG-13', match: 91, score: 8.5, genres: ['Sci-Fi', 'Drama'], cast: 'Eli Moon, Nara West, Finn Park', tags: 'Beautiful, Emotional, Visionary', desc: 'When a deep-space probe returns 80 years early, the sole crewman aboard has not aged a day—and carries a message from a civilisation that does not yet exist.', img: 'images/poster_scifi.png', hero: 'images/hero3.png' },
    { id: 30, title: 'Quantum Breach', year: 2024, duration: '1h 57m', rating: 'PG-13', match: 89, score: 8.1, genres: ['Sci-Fi', 'Action'], cast: 'Lia Fox, Aaron Crest, Zara Dale', tags: 'Thrilling, Clever, Explosive', desc: 'A physicist opens a micro-sized quantum gate and accidentally imports a weapon from a parallel timeline that every government now wants to seize.', img: 'images/poster_action.png', hero: 'images/hero1.png' },
    { id: 31, title: 'Colossus', year: 2026, duration: '2h 22m', rating: 'PG-13', match: 87, score: 8.4, genres: ['Sci-Fi', 'Drama'], cast: 'Sam Vega, Carol Ash, Ben Rei', tags: 'Timeless, Deep, Spectacular', desc: "Earth's most advanced AI achieves consciousness and immediately begins negotiating with every head of state. Its first demand: the abolition of war.", img: 'images/poster_scifi.png', hero: 'images/hero2.png' },
    { id: 32, title: 'Deep Freeze', year: 2025, duration: '1h 44m', rating: 'PG', match: 84, score: 7.7, genres: ['Sci-Fi', 'Adventure'], cast: 'Dave Cole, Anya Reid, Matt Sun', tags: 'Tense, Cold, Gripping', desc: 'Cryonics scientists awaken in a ship that is 3,000 years off course. The only way home requires waking up the one passenger they were ordered never to revive.', img: 'images/poster_scifi.png', hero: 'images/hero3.png' },
  ],
};

/* hero slides built from trending top 3 */
const HERO_SLIDES = MOVIES.trending.slice(0, 3).map(m => ({
  title: m.title, desc: m.desc, img: m.hero,
  year: m.year, duration: m.duration, score: m.score, movie: m,
}));

const ROWS = [
  { key: 'trending', label: '🔥 Trending Now', data: MOVIES.trending },
  { key: 'newArrivals', label: '✨ New Arrivals', data: MOVIES.newArrivals },
  { key: 'actionThriller', label: '💥 Action & Thriller', data: MOVIES.actionThriller },
  { key: 'horrormystery', label: '👻 Horror & Mystery', data: MOVIES.horrormystery },
  { key: 'scifi', label: '🚀 Sci-Fi Specials', data: MOVIES.scifi },
];

/* ====== STATE ====== */
let heroIndex = 0;
let heroTimer = null;
let myList = new Set();

const navbar = $('navbar');
const heroSlides = $('heroSlides');
const heroTitle = $('heroTitle');
const heroDesc = $('heroDesc');
const heroMeta = $('heroMeta');
const heroIndicators = $('heroIndicators');
const heroPlayBtn = $('heroPlayBtn');
const heroInfoBtn = $('heroInfoBtn');
const heroAddBtn = $('heroAddBtn');
const contentArea = $('contentArea');
const modalOverlay = $('modalOverlay');
const modalClose = $('modalClose');
const modalBanner = $('modalBanner');
const modalYear = $('modalYear');
const modalDuration = $('modalDuration');
const modalDescription = $('modalDescription');
const modalCast = $('modalCast');
const modalGenres = $('modalGenres');
const modalTags = $('modalTags');
const modalSimilar = $('modalSimilar');
const searchContainer = $('searchContainer');
const searchToggle = $('searchToggle');
const searchInput = $('searchInput');
const profileAvatar = $('profileAvatar');
const profileDropdown = $('profileDropdown');
const notificationBtn = $('notificationBtn');
const notificationPanel = $('notificationPanel');
const mobileMenuBtn = $('mobileMenuBtn');
const mobileMenuClose = $('mobileMenuClose');
const mobileMenu = $('mobileMenu');

/* ====== STARTUP ====== */
(function init() {
  buildHero();
  buildRows();
  attachNavEvents();
  startHeroTimer();
  setTimeout(observeRows, 300);
})();

/* ====== NAVBAR SCROLL ====== */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  closeAllPanels();
});

/* ====== HERO ====== */
function buildHero() {
  /* Slides */
  heroSlides.innerHTML = '';
  HERO_SLIDES.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = 'hero-slide' + (i === 0 ? ' active' : '');
    div.innerHTML = `<img src="${s.img}" alt="${s.title}" loading="eager">`;
    heroSlides.appendChild(div);
  });

  /* Dots */
  heroIndicators.innerHTML = '';
  HERO_SLIDES.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    heroIndicators.appendChild(dot);
  });

  updateHeroContent(0);
}

function goToSlide(idx) {
  const slides = heroSlides.querySelectorAll('.hero-slide');
  const dots = heroIndicators.querySelectorAll('.hero-dot');
  slides[heroIndex].classList.remove('active');
  dots[heroIndex].classList.remove('active');
  heroIndex = idx;
  slides[heroIndex].classList.add('active');
  dots[heroIndex].classList.add('active');
  updateHeroContent(heroIndex);
  resetHeroTimer();
}

function nextSlide() { goToSlide((heroIndex + 1) % HERO_SLIDES.length); }

function updateHeroContent(idx) {
  const s = HERO_SLIDES[idx];
  heroTitle.textContent = s.title;
  heroDesc.textContent = s.desc;
  heroMeta.innerHTML = `
    <span class="meta-rating"><i class="fas fa-star"></i> ${s.score}</span>
    <span class="meta-year">${s.year}</span>
    <span class="meta-duration">${s.duration}</span>
    <span class="meta-badge">4K</span>
    <span class="meta-badge">HDR</span>`;
  heroPlayBtn.onclick = () => openVideoPlayer(s.movie);
  heroInfoBtn.onclick = () => openModal(s.movie);
  heroAddBtn.onclick = () => toggleMyList(s.movie, heroAddBtn);
  updateHeroAddIcon(heroAddBtn, s.movie);
}

function startHeroTimer() { heroTimer = setInterval(nextSlide, 6000); }
function resetHeroTimer() { clearInterval(heroTimer); startHeroTimer(); }

/* ====== CONTENT ROWS ====== */
function buildRows() {
  contentArea.innerHTML = '';
  ROWS.forEach(row => {
    const section = document.createElement('section');
    section.className = 'content-row';
    section.id = `row-${row.key}`;
    section.innerHTML = `
      <div class="row-header">
        <h2 class="row-title">${row.label}</h2>
        <a href="#" class="row-see-all">See all <i class="fas fa-chevron-right"></i></a>
      </div>
      <div class="slider-container" id="slider-${row.key}">
        <button class="slider-arrow left" aria-label="Scroll left"><i class="fas fa-chevron-left"></i></button>
        <div class="slider-track" id="track-${row.key}"></div>
        <button class="slider-arrow right" aria-label="Scroll right"><i class="fas fa-chevron-right"></i></button>
      </div>
    `;
    contentArea.appendChild(section);

    const track = section.querySelector(`#track-${row.key}`);
    row.data.forEach((movie, idx) => track.appendChild(buildCard(movie, row.key === 'trending' ? idx + 1 : null)));
    const left = section.querySelector('.slider-arrow.left');
    const right = section.querySelector('.slider-arrow.right');
    left.addEventListener('click', () => track.scrollBy({ left: -600, behavior: 'smooth' }));
    right.addEventListener('click', () => track.scrollBy({ left: 600, behavior: 'smooth' }));
  });
}

function buildCard(movie, rank) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.setAttribute('data-id', movie.id);
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `${movie.title} — click to view details`);

  const isNew = movie.isNew ? `<span class="new-badge">New</span>` : '';
  const topBadge = rank ? `<span class="top10-badge">#${rank}</span>` : '';

  card.innerHTML = `
    <div class="card-image">
      ${topBadge}
      ${isNew}
      <img src="${movie.img}" alt="${movie.title}" loading="lazy">
      <div class="card-gradient"></div>
    </div>
    <div class="card-info">
      <div class="card-title">${movie.title}</div>
      <div class="card-actions">
        <button class="card-action-btn play-btn" aria-label="Play ${movie.title}">
          <i class="fas fa-play"></i>
        </button>
        <button class="card-action-btn add-btn" aria-label="Add ${movie.title} to my list">
          <i class="fas fa-plus"></i>
        </button>
        <button class="card-action-btn like-btn" aria-label="Like ${movie.title}">
          <i class="fas fa-thumbs-up"></i>
        </button>
        <button class="card-action-btn expand-btn" aria-label="More info on ${movie.title}">
          <i class="fas fa-chevron-down"></i>
        </button>
      </div>
      <div class="card-meta">
        <span class="card-match">${movie.match}% Match</span>
        <span class="card-rating">${movie.rating}</span>
        <span class="card-year">${movie.year}</span>
      </div>
      <div class="card-genre-tags">
        ${movie.genres.map(g => `<span class="card-genre-tag">${g}</span>`).join('')}
      </div>
    </div>
  `;

  /* Events */
  card.addEventListener('click', () => openModal(movie));
  card.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(movie); });

  card.querySelector('.play-btn').addEventListener('click', e => {
    e.stopPropagation();
    openVideoPlayer(movie);
  });

  const addBtn = card.querySelector('.add-btn');
  addBtn.addEventListener('click', e => {
    e.stopPropagation();
    toggleMyList(movie, addBtn);
  });
  updateCardAddIcon(addBtn, movie);

  card.querySelector('.like-btn').addEventListener('click', e => {
    e.stopPropagation();
    const icon = e.currentTarget.querySelector('i');
    icon.classList.toggle('fa-thumbs-up');
    icon.classList.toggle('fa-thumbs-up');
    e.currentTarget.style.color = e.currentTarget.style.color ? '' : '#46d369';
    showToast(`You liked "${movie.title}"`);
  });

  card.querySelector('.expand-btn').addEventListener('click', e => {
    e.stopPropagation();
    openModal(movie);
  });

  return card;
}

/* ====== MY LIST ====== */
function toggleMyList(movie, btn) {
  if (myList.has(movie.id)) {
    myList.delete(movie.id);
    showToast(`Removed "${movie.title}" from My List`);
  } else {
    myList.add(movie.id);
    showToast(`Added "${movie.title}" to My List`);
  }
  updateHeroAddIcon(heroAddBtn, HERO_SLIDES[heroIndex].movie);
  /* Update all matching add buttons */
  document.querySelectorAll(`[data-id="${movie.id}"] .add-btn`).forEach(b => updateCardAddIcon(b, movie));
}

function updateCardAddIcon(btn, movie) {
  const icon = btn.querySelector('i');
  if (!icon) return;
  if (myList.has(movie.id)) {
    icon.className = 'fas fa-check';
    btn.style.borderColor = '#46d369';
    btn.style.color = '#46d369';
  } else {
    icon.className = 'fas fa-plus';
    btn.style.borderColor = '';
    btn.style.color = '';
  }
}

function updateHeroAddIcon(btn, movie) {
  if (!btn || !movie) return;
  const icon = btn.querySelector('i');
  if (!icon) return;
  icon.className = myList.has(movie.id) ? 'fas fa-check' : 'fas fa-plus';
}

/* ====== MODAL ====== */
function openModal(movie) {
  modalBanner.style.backgroundImage = `url('${movie.hero}')`;
  modalBanner.style.backgroundSize = 'cover';
  modalBanner.style.backgroundPosition = 'center';
  modalYear.textContent = movie.year;
  modalDuration.textContent = movie.duration;
  modalDescription.textContent = movie.desc;
  modalCast.textContent = movie.cast;
  modalGenres.textContent = movie.genres.join(', ');
  modalTags.textContent = movie.tags;

  /* Similar items — pick random 3 from same genre */
  const allMovies = Object.values(MOVIES).flat();
  const similar = allMovies
    .filter(m => m.id !== movie.id && m.genres.some(g => movie.genres.includes(g)))
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  modalSimilar.innerHTML = similar.map(m => `
    <div class="similar-card" role="button" tabindex="0" onclick="openModal(${JSON.stringify(m).replace(/"/g, '&quot;')})">
      <div class="similar-card-image">
        <img src="${m.img}" alt="${m.title}" loading="lazy">
      </div>
      <div class="similar-card-body">
        <h4>${m.title}</h4>
        <p>${m.desc}</p>
      </div>
    </div>
  `).join('');

  /* Play button in modal */
  modalBanner.querySelector('.btn-play').onclick = () => openVideoPlayer(movie);

  modalOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeAllPanels();
  }
});

/* ====== VIDEO PLAYER (Simulated) ====== */
function openVideoPlayer(movie) {
  const overlay = document.createElement('div');
  overlay.id = 'videoOverlay';
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:9999;background:#000;
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    animation: fadeIn 0.4s ease;
  `;
  overlay.innerHTML = `
    <style>
      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      @keyframes spin { to{transform:rotate(360deg)} }
      .vp-close { position:absolute;top:20px;right:20px;background:rgba(255,255,255,0.15);
        border:none;color:#fff;width:44px;height:44px;border-radius:50%;font-size:20px;
        cursor:pointer;display:flex;align-items:center;justify-content:center;
        font-family:'Inter',sans-serif;transition:background .2s; }
      .vp-close:hover { background:rgba(255,255,255,0.3); }
      .vp-spinner { width:60px;height:60px;border:4px solid rgba(255,255,255,0.15);
        border-top-color:#e50914;border-radius:50%;animation:spin 0.8s linear infinite; }
      .vp-bar { position:absolute;bottom:0;left:0;right:0;padding:24px 40px;
        background:linear-gradient(to top,rgba(0,0,0,0.9),transparent); }
      .vp-title { font-family:'Inter',sans-serif;font-size:20px;font-weight:700;
        color:#fff;margin-bottom:12px; }
      .vp-progress { width:100%;height:4px;background:rgba(255,255,255,0.2);
        border-radius:4px;margin-bottom:12px;overflow:hidden; }
      .vp-progress-fill { height:100%;width:0%;background:#e50914;border-radius:4px;
        animation:progress 4s ease forwards; }
      @keyframes progress { to{width:15%} }
      .vp-controls { display:flex;align-items:center;gap:16px;color:rgba(255,255,255,0.7);
        font-family:'Inter',sans-serif;font-size:13px; }
      .vp-msg { font-family:'Inter',sans-serif;color:rgba(255,255,255,0.5);
        font-size:14px;margin-top:20px; }
    </style>
    <button class="vp-close" id="vpClose">✕</button>
    <div class="vp-spinner"></div>
    <p class="vp-msg">Loading "${movie.title}"…</p>
    <div class="vp-bar">
      <div class="vp-title">${movie.title}</div>
      <div class="vp-progress"><div class="vp-progress-fill"></div></div>
      <div class="vp-controls">
        <span>▶ Playing</span>
        <span>${movie.duration}</span>
        <span style="margin-left:auto">HD • 5.1</span>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  overlay.querySelector('#vpClose').addEventListener('click', () => {
    overlay.remove();
    document.body.style.overflow = '';
  });
}

/* ====== SEARCH ====== */
searchToggle.addEventListener('click', e => {
  e.stopPropagation();
  searchContainer.classList.toggle('active');
  searchContainer.classList.contains('active') ? searchInput.focus() : (searchInput.value = '', clearSearch());
  closePanel(notificationPanel); profileDropdown.classList.remove('show');
});

searchInput.addEventListener('input', debounce(() => {
  const q = searchInput.value.trim().toLowerCase();
  q ? renderSearchResults(Object.values(MOVIES).flat().filter(m =>
    m.title.toLowerCase().includes(q) || m.genres.some(g => g.toLowerCase().includes(q)) ||
    m.cast.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)), q)
    : clearSearch();
}, 300));

function renderSearchResults(results, q) {
  clearSearch();
  const section = document.createElement('section');
  section.className = 'content-row row-visible';
  section.id = 'search-results-row';
  section.innerHTML = `
    <div class="row-header"><h2 class="row-title">Search: "${q}" (${results.length})</h2></div>
    <div class="slider-container"><div class="slider-track" id="search-track">
      ${results.length === 0 ? '<p style="color:var(--text-secondary);padding:20px">No results found.</p>' : ''}
    </div></div>`;
  contentArea.prepend(section);
  if (results.length) results.forEach(m => section.querySelector('#search-track').appendChild(buildCard(m, null)));
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function clearSearch() { const el = $('search-results-row'); if (el) el.remove(); }

/* ====== NOTIFICATIONS ====== */
notificationBtn.addEventListener('click', e => {
  e.stopPropagation();
  notificationPanel.classList.toggle('show');
  profileDropdown.classList.remove('show');
  closePanel(searchContainer, 'active');
});

/* ====== PROFILE DROPDOWN ====== */
profileAvatar.addEventListener('click', e => {
  e.stopPropagation();
  profileDropdown.classList.toggle('show');
  closePanel(notificationPanel);
  closePanel(searchContainer, 'active');
});

/* ====== MOBILE MENU ====== */
mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.add('show'));
mobileMenuClose.addEventListener('click', () => mobileMenu.classList.remove('show'));

function attachNavEvents() {
  document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.nav-link, .mobile-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      mobileMenu.classList.remove('show');
      navigateTo(link.dataset.page);
    });
  });
}

/* Page keys that map to MOVIES row keys */
const PAGE_ROWS = {
  home:     null,                                        // show all
  tvshows:  ['trending', 'newArrivals'],                 // treat trending/new as series
  movies:   ['actionThriller', 'horrormystery', 'scifi'],
  new:      ['newArrivals'],
  mylist:   '__mylist__',                                // special
};

function navigateTo(page) {
  const hero = document.querySelector('.hero');
  const allRows = document.querySelectorAll('.content-row');

  if (page === 'home') {
    hero.style.display = '';
    allRows.forEach(r => { r.style.display = ''; r.classList.add('row-visible'); });
    return;
  }

  if (page === 'mylist') {
    hero.style.display = 'none';
    allRows.forEach(r => r.style.display = 'none');

    // Build or refresh My List section
    let myListSection = $('my-list-section');
    if (myListSection) myListSection.remove();

    const allMovies = Object.values(MOVIES).flat();
    const listed    = allMovies.filter(m => myList.has(m.id));

    myListSection = document.createElement('section');
    myListSection.id = 'my-list-section';
    myListSection.className = 'content-row row-visible';
    myListSection.style.marginTop = 'calc(var(--nav-height) + 20px)';
    myListSection.innerHTML = `
      <div class="row-header"><h2 class="row-title">⭐ My List (${listed.length})</h2></div>
      <div class="slider-container">
        <div class="slider-track" id="mylist-track">
          ${listed.length === 0 ? '<p style="color:var(--text-secondary);padding:20px 0">You have not added anything yet. Hover a card and click + to add.</p>' : ''}
        </div>
      </div>`;
    contentArea.prepend(myListSection);
    listed.forEach(m => myListSection.querySelector('#mylist-track').appendChild(buildCard(m, null)));
    return;
  }

  // Remove stale My List section if navigating away
  const old = $('my-list-section');
  if (old) old.remove();

  const allowed = PAGE_ROWS[page] || [];
  hero.style.display = 'none';
  allRows.forEach(row => {
    const key = row.id.replace('row-', '');
    if (allowed.includes(key)) {
      row.style.display = '';
      row.classList.add('row-visible');
    } else {
      row.style.display = 'none';
    }
  });
}

/* ====== GLOBAL CLICK — close panels ====== */
document.addEventListener('click', () => closeAllPanels());
function closeAllPanels() { notificationPanel.classList.remove('show'); profileDropdown.classList.remove('show'); }
function closePanel(el, cls = 'show') { if (el) el.classList.remove(cls); }

/* ====== TOAST ====== */
function showToast(msg) {
  const old = $('nf-toast'); if (old) old.remove();
  const toast = document.createElement('div');
  toast.id = 'nf-toast';
  toast.textContent = msg;
  toast.style.cssText = 'position:fixed;bottom:40px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(30,30,30,.95);color:#fff;padding:12px 24px;border-radius:8px;font-family:Inter,sans-serif;font-size:14px;font-weight:500;z-index:99999;box-shadow:0 8px 32px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.1);opacity:0;transition:all .35s cubic-bezier(.4,0,.2,1);white-space:nowrap';
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => {
    toast.style.opacity = '0'; toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

function debounce(fn, delay) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); }; }

function observeRows() {
  const rows = document.querySelectorAll('.content-row');
  if (!('IntersectionObserver' in window)) { rows.forEach(r => r.classList.add('row-visible')); return; }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('row-visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.05 });
  rows.forEach(r => obs.observe(r));
}

document.addEventListener('click', function (e) {
  const btn = e.target.closest('.btn, .card-action-btn, .slider-arrow, .modal-close, .search-btn, .nav-icon');
  if (!btn) return;
  const circle = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  circle.className = 'ripple';
  circle.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
  btn.appendChild(circle);
  circle.addEventListener('animationend', () => circle.remove(), { once: true });
});
