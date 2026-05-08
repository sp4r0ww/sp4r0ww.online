let progressMs = 0;
let durationMs = 1;
let playing = false;
let progressInterval = null;

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const min = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

document.getElementById("spotify").innerHTML = `
  <div class="skeleton-card">
    <div class="skeleton skeleton-header"></div>
    <div class="skeleton-inner">
      <div class="skeleton skeleton-cover"></div>
      <div class="skeleton-lines">
        <div class="skeleton skeleton-line-title"></div>
        <div class="skeleton skeleton-line-artist"></div>
        <div class="skeleton skeleton-line-bar"></div>
      </div>
    </div>
  </div>
`;

async function loadSpotify() {
  const res = await fetch("/api/spotify");
  const data = await res.json();
  const container = document.getElementById("spotify");
  
  const openNote = container.querySelector('.note-body.open');
  const wasOpen = !!openNote;
  const wasExpanded = !!container.querySelector('.spotify-inner.expanded');
  
  if (!data.title) {
  container.innerHTML = '';
  return;
  }

  if (progressInterval) {
    clearInterval(progressInterval);
    progressInterval = null;
  }

  playing = data.playing;

  progressMs = data.progress || 0;
  durationMs = data.duration || 1;

  container.innerHTML = `
  <div class="spotify-card">
    <div class="spotify-header-row">
      <div class="spotify-header">Spotify Activity</div>
      <div class="badge-mobile badge ${playing ? "live" : "last"}">
        ${playing ? "Currently listening" : "Last played"}
      </div>
    </div>
    <div class="spotify-inner">
      <img class="cover" src="${data.albumImage}" />
      <div class="track-info">
        <div>
          <div class="title">${data.title}</div>
          <div class="artist">${data.artist}</div>
          ${spotifyNotes[data.trackId] ? `
            <div class="note-toggle" data-type="${spotifyNotes[data.trackId].type}" onclick="toggleNote(this)">View ${spotifyNotes[data.trackId].type} ▾</div>
            <div class="note-body">${spotifyNotes[data.trackId].text}</div>
          ` : ''}
        </div>
        ${playing ? `
          <div class="progress-container">
            <div class="progress-bar">
              <div class="progress" id="progress"></div>
            </div>
            <div class="time">
              <span id="current">${formatTime(progressMs)}</span>
              <span>${formatTime(durationMs)}</span>
            </div>
            
          </div>
        ` : ""}
        <a class="spotify-link" href="https://open.spotify.com/track/${data.trackId}" target="_blank">
          Listen on Spotify →
        </a>
      </div>
      <div class="badge ${playing ? "live" : "last"}">
        ${playing ? "Currently listening" : "Last played"}
      </div>
    </div>
  </div>
  `;
  initEffects();

  if (playing) {
    updateProgress();
    progressInterval = setInterval(updateProgress, 1000);
  }
  
  if (wasOpen) {
    const newNote = container.querySelector('.note-body');
    const newToggle = container.querySelector('.note-toggle');
    const newInner = container.querySelector('.spotify-inner');
    if (newNote) newNote.classList.add('open');
    if (newToggle) newToggle.textContent = `Hide ${newToggle.dataset.type} ▴`;
    if (wasExpanded && newInner) newInner.classList.add('expanded');
  }
}

function updateProgress() {
  if (!playing) return;

  if (progressMs >= durationMs) {
    progressMs = durationMs;
    setTimeout(loadSpotify, 2000);
    return;
  }

  progressMs += 1000;

  const percent = (progressMs / durationMs) * 100;

  const bar = document.getElementById("progress");
  const current = document.getElementById("current");

  if (bar) bar.style.width = percent + "%";
  if (current) current.textContent = formatTime(progressMs);
}

loadSpotify();
setInterval(loadSpotify, 7500);

const copyBtn = document.getElementById('copyUsername');
const username = "sparoww";

copyBtn.addEventListener('click', (e) => {
  e.preventDefault();
  navigator.clipboard.writeText(username)
    .then(() => {
      copyBtn.innerText = 'Copied.';
      setTimeout(() => copyBtn.innerText = 'Discord', 2000);
    })
    .catch(err => alert('error: ' + err));
});

document.getElementById("steam").innerHTML = `
  <div class="skeleton-card">
    <div class="skeleton skeleton-header"></div>
    <div style="display:flex;flex-direction:column;gap:12px">
      ${[1,2,3].map(() => `
        <div class="skeleton-inner">
          <div class="skeleton" style="width:72px;height:108px;border-radius:8px;flex-shrink:0"></div>
          <div class="skeleton-lines">
            <div class="skeleton skeleton-line-title"></div>
            <div class="skeleton skeleton-line-artist"></div>
            <div class="skeleton skeleton-line-artist" style="width:60%"></div>
          </div>
        </div>
      `).join("")}
    </div>
  </div>
`;

async function loadSteam() {
  const res = await fetch("/api/steam");
  const data = await res.json();
  
  const container = document.getElementById("steam");
  const games = data.games || [];
  const openGames = new Set();
  const headerGames = new Set();
    container.querySelectorAll('.steam-game').forEach(el => {
      const cover = el.querySelector('.steam-cover');
      if (cover && cover.src === cover.dataset.header) {
        headerGames.add(el.dataset.appid);
      }
    });
  container.querySelectorAll('.steam-game.expanded').forEach(el => {
    openGames.add(el.dataset.appid);
  });


  if (!games.length) {
    container.innerHTML = `<div class="steam-card">No recent games</div>`;
    return;
  }

  container.innerHTML = `
    <div class="steam-card">
      <div class="spotify-header">Steam Activity</div>
      <div class="steam-games">
        ${games
          .map(
            (game) => `
          <div class="steam-game" data-appid="${game.appid}">
            <img class="steam-cover" src="${game.image}" data-portrait="${game.image}" data-header="${game.headerImage}" />
            <div class="steam-info">
              <div class="steam-title">${game.name}</div>
              <div class="steam-status ${game.playing ? "playing" : ""}">
                ${game.playing ? "Currently in-game" : "Recently played"}
              </div>
              <div class="steam-playtime">
                ${game.playtime_2weeks ? `${(game.playtime_2weeks / 60).toFixed(1)}h past 2 weeks · ` : ""}${game.playtime_forever ? `${(game.playtime_forever / 60).toFixed(1)}h total` : ""}
              </div>
              ${steamNotes[game.appid] ? `
                <div class="note-toggle" data-type="${steamNotes[game.appid].type}" onclick="toggleNote(this)">View ${steamNotes[game.appid].type} ▾</div>
                <div class="note-body">${steamNotes[game.appid].text}</div>
              ` : ''}
            </div>
            <a class="steam-store-btn" href="https://store.steampowered.com/app/${game.appid}" target="_blank">View on Store →</a>
          </div>
          `
          )
          .join("")}
      </div>
    </div>
  `;
  initEffects();
  
  container.querySelectorAll('.steam-game').forEach(el => {
    if (openGames.has(el.dataset.appid)) {
      el.classList.add('expanded');
      const note = el.querySelector('.note-body');
      const toggle = el.querySelector('.note-toggle');
      if (note) note.classList.add('open');
      if (toggle) toggle.textContent = `Hide ${toggle.dataset.type} ▴`;
      if (headerGames.has(el.dataset.appid)) {
        const cover = el.querySelector('.steam-cover');
        if (cover) cover.src = cover.dataset.header;
      }
    }
  });
}

loadSteam();
setInterval(loadSteam, 30000);

async function loadCommits() {
  const res = await fetch("/api/commits");
  const data = await res.json();
  const container = document.getElementById("commits");

  function renderGraph(days, label) {
  const max = Math.max(...days.map(d => d.count), 1);

  const cells = days.slice(-28).map(d => {
    const intensity = d.count === 0 ? 0 : Math.ceil((d.count / max) * 4);
    return `<div class="commit-cell level-${intensity}" data-date="${d.date}" data-count="${d.count}"><span class="commit-tooltip">${d.date}: ${d.count} contribution${d.count == 1 ? '' : 's'}</span></div>`;
  }).join("");

  return `
    <div class="commit-graph">
      <div class="commit-graph-label">${label}</div>
      <div class="commit-cells">${cells}</div>
    </div>
  `;
  }
  function showCommitTooltip(el) {
  document.querySelectorAll('.commit-tooltip').forEach(t => t.remove());

  const date = el.dataset.date;
  const count = el.dataset.count;
  const tip = document.createElement('div');
  tip.className = 'commit-tooltip';
  tip.textContent = `${date}: ${count} contribution${count == 1 ? '' : 's'}`;
  el.appendChild(tip);

  setTimeout(() => tip.remove(), 2000);
  }

  container.innerHTML = `
    <div class="commits-card">
      <div class="spotify-header">Git Activity</div>
      <div class="commits-row">
        ${renderGraph(data.github, "GitHub")}
        ${renderGraph(data.gitlab, "GitLab")}
      </div>
    </div>
  `;
  initEffects();
}

document.getElementById("commits").innerHTML = `
  <div class="skeleton-card">
    <div class="skeleton skeleton-header"></div>
    <div style="display:flex;gap:12px">
      ${[1,2].map(() => `
        <div style="flex:1;background:rgba(0,0,0,0.25);border-radius:12px;padding:12px">
          <div class="skeleton" style="height:12px;width:60px;margin-bottom:10px;border-radius:4px"></div>
          <div class="skeleton-commit-cells">
            ${Array(28).fill(0).map(() => `<div class="skeleton" style="aspect-ratio:1;border-radius:3px"></div>`).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  </div>
`;

loadCommits();
setInterval(loadCommits, 900000);
