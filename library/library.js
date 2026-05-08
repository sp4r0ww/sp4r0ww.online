const grid = document.getElementById('lib-grid');
const PAGE_SIZE = 30;
let currentPage = 1;
let currentFilter = 'all';
let currentSort = 'default';

function renderNote(note) {
  if (!note) return '';

  const stars = note.rating ? `
    <div class="lib-rating">
      <span class="lib-rating-num">${note.rating}/100</span>
      <div class="lib-rating-stars-wrap">
        <div class="lib-stars-empty">★★★★★★★★★★</div>
        <div class="lib-stars-fill" style="width:${note.rating}%">★★★★★★★★★★</div>
      </div>
    </div>
  ` : '';

  if (!note.text && !note.review) return stars ? `<div class="lib-note">${stars}</div>` : '';

  const label = note.type === 'review' ? 'review' : note.type === 'spoiler' ? 'spoiler' : 'note';
  
  const toggleBlock = (type, content, labelText) => `
    <div class="note-toggle" data-type="${type}" onclick="toggleNote(this)">View ${labelText || type} ▾</div>
    <div class="note-body">${content}</div>
  `;

  let contentHtml = '';
  
  if (note.type === 'nreview') {
    return `
      <div class="lib-note">
        ${stars}
        <div class="note-toggle" data-type="review" onclick="toggleNote(this)">View review ▾</div>
        <div class="note-body">
          <div>${note.review}</div>
          ${note.text ? `
            <div class="note-toggle" data-type="note" onclick="toggleNote(this)" style="margin-top:8px">View note ▾</div>
            <div class="note-body">${note.text}</div>
          ` : ''}
        </div>
      </div>
    `;
  }

  if (note.type === 'both') {
    return `
      <div class="lib-note">
        ${stars}
        <div class="note-toggle" data-type="review" onclick="toggleNote(this)">View review ▾</div>
        <div class="note-body">${note.review}</div>
        <div class="note-toggle" data-type="note" onclick="toggleNote(this)">View note ▾</div>
        <div class="note-body">${note.text}</div>
      </div>
    `;
  }
  
  if (note.type === 'open') {
    return `
      <div class="lib-note">
        ${stars}
        <div class="lib-note-label">note</div>
        <div class="lib-note-text">${note.text}</div>
      </div>
    `;
  }
  
  if (note.type === 'open-review') {
    return `
      <div class="lib-note">
        ${stars}
        <div class="lib-note-label">review</div>
        <div class="lib-note-text">${note.text}</div>
      </div>
    `;
  }

  return `
    <div class="lib-note">
      ${stars}
      <div class="note-toggle" data-type="${label}" onclick="toggleNote(this)">View ${label} ▾</div>
      <div class="note-body">${note.text}</div>
    </div>
  `;
}

function toggleNote(btn) {
  const noteBody = btn.nextElementSibling;
  const isOpen = noteBody.classList.toggle('open');
  btn.textContent = isOpen ? `Hide ${btn.dataset.type} ▴` : `View ${btn.dataset.type} ▾`;
}

function buildCollectionBadges(id) {
  if (!siteData.collections) return '';
  const cols = Object.entries(siteData.collections)
    .filter(([, c]) => c.items?.includes(id) && c.display?.tag)
    .map(([, c]) => c.name);
  if (!cols.length) return '';
  return `<div class="lib-collection-badges">${cols.map(name => `<span class="lib-collection-badge">${name}</span>`).join('')}</div>`;
}

function makeCard(html, type, rating, playtime, id) {
  if (siteData.libraryHidden?.includes(id)) return null;
  const div = document.createElement('div');
  div.className = 'lib-card';
  div.dataset.type = type;
  div.dataset.rating = rating || 0;
  div.dataset.playtime = playtime || 0;
  div.innerHTML = html;
  return div;
}

function buildBookCards() {
  return Object.entries(siteData.books).map(([id, b]) => {
    const note = staticNotes?.[id] || null;
    return makeCard(`
      <div class="lib-tag">${id}</div>
      <span class="lib-type-badge">book</span>
      ${buildCollectionBadges(id)}
      <div class="lib-inner">
        <img class="lib-cover portrait" src="${b.cover}" alt="${b.name}" />
        <div class="lib-info">
          <div class="lib-name">${b.name}</div>
          <div class="lib-author">${b.author}</div>
          ${b.synopsis ? `<div class="lib-synopsis">${b.synopsis}</div>` : ''}
          <div class="lib-bar-wrap"><div class="lib-bar" style="width:${b.percent}%"></div></div>
          <div class="lib-percent">${b.percent}%</div>
        </div>
      </div>
      ${renderNote(note)}
    `, 'books', note?.rating, 0, id);
  });
}

function buildProjectCards() {
  return Object.entries(siteData.projects).map(([id, p]) => {
    const note = staticNotes?.[id] || null;
    return makeCard(`
      <div class="lib-tag">${id}</div>
      <span class="lib-type-badge">project</span>
      ${buildCollectionBadges(id)}
      <div class="lib-inner">
        <div class="lib-info">
          <div class="lib-name">${p.name}</div>
          <div class="lib-author">${p.stage}</div>
          <div class="lib-bar-wrap" style="margin-top:10px"><div class="lib-bar" style="width:${p.percent}%"></div></div>
          <div class="lib-percent">${p.percent}%</div>
        </div>
      </div>
      ${renderNote(note)}
    `, 'projects', note?.rating, 0, id);
  });
}

function buildDiscordCards() {
  return Object.entries(siteData.discord).map(([id, d]) => {
    const note = staticNotes?.[id] || null;
    return makeCard(`
      <div class="lib-tag">${id}</div>
      <span class="lib-type-badge">discord</span>
      ${buildCollectionBadges(id)}
      <div class="lib-inner">
        <img class="lib-cover square" src="${d.icon}" alt="server icon" />
        <div class="lib-info">
          <div class="lib-name" id="dc-name-${id}">Loading...</div>
          <div class="lib-author">${d.desc}</div>
          <div class="lib-meta" id="dc-online-${id}"></div>
        </div>
      </div>
      ${renderNote(note)}
    `, 'discord', note?.rating, 0, id);
  });
}

function buildCustomGameCard(id, g) {
  const note = steamNotes?.[id] || staticNotes?.[id] || null;
  const playtime = g.playtime || 0;
  return makeCard(`
    <div class="lib-tag">${id}</div>
    <span class="lib-type-badge">game</span>
    ${buildCollectionBadges(id)}
    <div class="lib-inner">
      <img class="lib-cover portrait" src="${g.cover}" alt="${g.name}"
        onerror="this.onerror=null; this.style.display='none'" />
      <div class="lib-info">
        <div class="lib-name">${g.name}</div>
        ${g.platform ? `<div class="lib-author">${g.platform}</div>` : ''}
        ${playtime ? `<div class="lib-meta">${(playtime / 60).toFixed(1)}h total</div>` : ''}
      </div>
    </div>
    ${renderNote(note)}
  `, 'games', note?.rating, playtime, id);
}

function buildSteamGameCard(g) {
  const overrideId = siteData.steamOverrides?.[g.appid];
  if (overrideId) {
    const custom = siteData.games[overrideId];
    if (custom) return buildCustomGameCard(overrideId, { ...custom, playtime: g.playtime });
  }

  const note = steamNotes?.[g.appid] || null;
  const id = `ST${g.appid}`;
  return makeCard(`
    <div class="lib-tag">ST${g.appid}</div>
    <span class="lib-type-badge">steam</span>
    ${buildCollectionBadges(id)}
    <div class="lib-inner">
      <img class="lib-cover landscape desktop-only" src="${g.image}" alt="${g.name}"
        onerror="this.onerror=null; this.style.display='none'" />
      <img class="lib-cover portrait mobile-only" src="${g.imagePortrait}" alt="${g.name}"
        onerror="this.onerror=null; this.style.display='none'" />
      <div class="lib-info">
        <div class="lib-name">${g.name}</div>
        <div class="lib-meta">${(g.playtime / 60).toFixed(1)}h total</div>
        <a class="spotify-link" href="https://store.steampowered.com/app/${g.appid}" target="_blank">View on Store →</a>
      </div>
    </div>
    ${renderNote(note)}
  `, 'games', note?.rating, g.playtime, `ST${g.appid}`);
}

function buildMusicCard(id, m, track) {
  const name = track?.name || m.name || 'Unknown';
  const artist = track?.artist || m.artist || '';
  const album = track?.album || m.album || '';
  const cover = track?.cover || m.cover || '';
  const url = track?.url || m.url || null;
  const note = spotifyNotes?.[m.spotifyId] || staticNotes?.[id] || null;

  return makeCard(`
    <div class="lib-tag">${id}</div>
    <span class="lib-type-badge">music</span>
    ${buildCollectionBadges(id)}
    <div class="lib-inner">
      ${cover ? `<img class="lib-cover square" src="${cover}" alt="${name}" />` : ''}
      <div class="lib-info">
        <div class="lib-name">${name}</div>
        <div class="lib-author">${artist}</div>
        ${album ? `<div class="lib-meta">${album}</div>` : ''}
        ${url ? `<a class="spotify-link" href="${url}" target="_blank">Listen on Spotify →</a>` : ''}
      </div>
    </div>
    ${renderNote(note)}
  `, 'music', note?.rating, 0, id);
}

function addCards(cards) {
  cards.filter(Boolean).forEach(card => grid.appendChild(card));
}

function applyFilterAndSort() {
  const cards = [...grid.querySelectorAll('.lib-card')];

  cards.forEach(card => {
    card.classList.toggle('type-hidden', currentFilter !== 'all' && card.dataset.type !== currentFilter);
  });

  const visible = cards.filter(c => !c.classList.contains('type-hidden'));
  visible.sort((a, b) => {
    if (currentSort === 'name_az') {
      return (a.querySelector('.lib-name')?.textContent || '').localeCompare(
        b.querySelector('.lib-name')?.textContent || ''
      );
    }
    if (currentSort === 'name_za') {
      return (b.querySelector('.lib-name')?.textContent || '').localeCompare(
        a.querySelector('.lib-name')?.textContent || ''
      );
    }
    if (currentSort === 'rating_down' || currentSort === 'rating_up') {
      const ra = parseFloat(a.dataset.rating || 0);
      const rb = parseFloat(b.dataset.rating || 0);
    
      if (ra === 0 && rb !== 0) return 1;
      if (rb === 0 && ra !== 0) return -1;
      if (ra === 0 && rb === 0) return 0;
    
      return currentSort === 'rating_down' ? rb - ra : ra - rb;
    }
    if (currentSort === 'playtime_down') {
      return parseFloat(b.dataset.playtime || 0) - parseFloat(a.dataset.playtime || 0);
    }
    if (currentSort === 'playtime_up') {
      return parseFloat(a.dataset.playtime || 0) - parseFloat(b.dataset.playtime || 0);
    }
    return 0;
  });

  visible.forEach(card => grid.appendChild(card));

  currentPage = 1;
  applyPagination(visible);
  renderPagination(visible);
}

function applyPagination(visible) {
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = currentPage * PAGE_SIZE;
  visible.forEach((card, i) => {
    card.classList.toggle('page-hidden', i < start || i >= end);
  });
}

function renderPagination(visible) {
  document.getElementById('lib-pagination')?.remove();

  const totalPages = Math.ceil((visible || [...grid.querySelectorAll('.lib-card:not(.type-hidden)')]).length / PAGE_SIZE);
  if (totalPages <= 1) return;

  const nav = document.createElement('div');
  nav.id = 'lib-pagination';
  nav.className = 'lib-pagination';

  for (let i = 1; i <= totalPages; i++) {
  const btn = document.createElement('button');
  btn.className = 'lib-page-btn' + (i === currentPage ? ' active' : '');
  btn.textContent = i;
  btn.dataset.page = i;
  nav.appendChild(btn);
}

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.lib-page-btn');
    if (!btn) return;
    currentPage = parseInt(btn.dataset.page);
    const vis = [...grid.querySelectorAll('.lib-card:not(.type-hidden)')];
    applyPagination(vis);
    document.querySelectorAll('.lib-page-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  grid.after(nav);
}

function loadDiscordData() {
  Object.entries(siteData.discord).forEach(([id, d]) => {
    fetch(`/api/discord?guild=${d.guildId}`)
      .then(r => r.json())
      .then(data => {
        const nameEl = document.getElementById(`dc-name-${id}`);
        const onlineEl = document.getElementById(`dc-online-${id}`);
        if (nameEl) nameEl.textContent = data.name || 'Unknown';
        if (onlineEl) onlineEl.textContent = `${data.online} online`;
      })
      .catch(() => {
        const nameEl = document.getElementById(`dc-name-${id}`);
        if (nameEl) nameEl.textContent = 'Failed to load';
      });
  });
}

async function loadGames() {
  Object.entries(siteData.games).forEach(([id, g]) => {
    grid.appendChild(buildCustomGameCard(id, g));
  });

  const placeholder = document.createElement('div');
  placeholder.className = 'lib-card lib-placeholder';
  placeholder.dataset.type = 'games';
  placeholder.innerHTML = `<div class="lib-inner"><div class="lib-info"><div class="lib-name" style="color:#555">Loading Steam library...</div></div></div>`;
  grid.appendChild(placeholder);

  try {
    const res = await fetch('/api/steam-library');
    const data = await res.json();
    const exclusions = new Set(siteData.steamExclusions || []);

    placeholder.remove();

    (data.games || [])
      .filter(g => !exclusions.has(g.appid))
      .forEach(g => grid.appendChild(buildSteamGameCard(g)));

    requestAnimationFrame(() => {
      initEffects();
      applyFilterAndSort();
    });
  } catch (e) {
    console.error('Failed to load Steam library:', e);
    placeholder.remove();
    applyFilterAndSort();
  }
}

async function loadMusic() {
  const musicEntries = Object.entries(siteData.music);
  if (!musicEntries.length) return;

  musicEntries.forEach(([id, m]) => {
    grid.appendChild(buildMusicCard(id, m, null));
  });

  requestAnimationFrame(() => {
    initEffects();
    applyFilterAndSort();
  });
}

addCards(buildBookCards());
addCards(buildProjectCards());
addCards(buildDiscordCards());

loadDiscordData();
loadGames();
loadMusic();

requestAnimationFrame(() => {
  initEffects();
  applyFilterAndSort();
});

document.querySelectorAll('.lib-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lib-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFilterAndSort();
  });
});

const sortSelect = document.querySelector('.lib-sort');

sortSelect.addEventListener('change', () => {
  const selectedOption = sortSelect.options[sortSelect.selectedIndex];
  currentSort = selectedOption.dataset.sort;
  applyFilterAndSort();
});
