function toggleNote(btn) {
  const noteBody = btn.nextElementSibling;
  const inner = btn.closest('.spotify-inner, .steam-game, .reading-inner, .discord-inner, .project-inner');
  const isOpen = noteBody.classList.toggle('open');
  if (inner) inner.classList.toggle('expanded', isOpen);
  btn.textContent = isOpen ?
    `Hide ${btn.dataset.type} ▴`:
    `View ${btn.dataset.type} ▾`;
  
  if (inner?.classList.contains('steam-game')) {
    const cover = inner.querySelector('.steam-cover');
    if (cover) {
      cover.src = isOpen ? cover.dataset.header : cover.dataset.portrait;
      cover.dataset.expandedSrc = isOpen ? 'header' : 'portrait';
    }
  }
}

function renderNote(note) {
  if (!note) return '';

  if (note.type === 'nreview') {
    return `
      <div class="note-toggle" data-type="review" onclick="toggleNote(this)">View review ▾</div>
      <div class="note-body">
        <div>${note.review}</div>
        ${note.text ? `
          <div class="note-toggle" data-type="note" onclick="toggleNote(this)" style="margin-top:8px">View note ▾</div>
          <div class="note-body">${note.text}</div>
        ` : ''}
      </div>
    `;
  }

  if (note.type === 'both') {
    return `
      <div class="note-toggle" data-type="review" onclick="toggleNote(this)">View review ▾</div>
      <div class="note-body">${note.review}</div>
      <div class="note-toggle" data-type="note" onclick="toggleNote(this)">View note ▾</div>
      <div class="note-body">${note.text}</div>
    `;
  }
  
  return `
    <div class="note-toggle" data-type="${note.type}" onclick="toggleNote(this)">View ${note.type} ▾</div>
    <div class="note-body">${note.text}</div>
  `;
}

function renderProject() {
  const id = siteData.active.project;
  const p = siteData.projects[id];
  if (!p) return;

  const el = document.getElementById('widget-project');
  if (!el) return;

  el.innerHTML = `
    <div class="spotify-header">Current Project</div>
    <div class="project-inner">
      <div class="project-name">${p.name}</div>
      <div class="project-stage">${p.stage}</div>
      <div class="project-bar-wrap">
        <div class="project-bar" style="width: ${p.percent}%"></div>
      </div>
      <div class="project-percent">${p.percent}%</div>
      ${renderNote(staticNotes[id])}
    </div>
  `;

  initEffects();
}

function renderReading() {
  const id = siteData.active.reading;
  const b = siteData.books[id];
  if (!b) return;

  const el = document.getElementById('widget-reading');
  if (!el) return;

  el.innerHTML = `
    <div class="spotify-header">Currently Reading</div>
    <div class="reading-inner">
      <img class="reading-cover" src="${b.cover}" />
      <div class="server-info">
        <div class="reading-name">${b.name}</div>
        <div class="reading-author">${b.author}</div>
        ${b.synopsis ? `<div class="synopsis">${b.synopsis}</div>` : ''}
        <div class="project-bar-wrap" style="margin-top: auto">
          <div class="reading-project-bar" style="width: ${b.percent}%"></div>
        </div>
        <div class="project-percent">${b.percent}%</div>
        ${renderNote(staticNotes[id])}
      </div>
    </div>
  `;

  initEffects();
}

function renderDiscord() {
  const id = siteData.active.discord;
  const d = siteData.discord[id];
  if (!d) return;

  const el = document.getElementById('discord-server');
  if (!el) return;

  el.innerHTML = `
    <div class="skeleton-card">
      <div class="skeleton skeleton-header"></div>
      <div class="skeleton-inner" style="align-items:flex-start">
        <div class="skeleton" style="width:100px;height:100px;border-radius:12px;flex-shrink:0"></div>
        <div class="skeleton-lines">
          <div class="skeleton skeleton-line-title"></div>
          <div class="skeleton skeleton-line-artist"></div>
          <div class="skeleton skeleton-line-artist" style="width:30%"></div>
        </div>
      </div>
    </div>
  `;

  fetch(`/api/discord?guild=${d.guildId}`)
    .then(r => r.json())
    .then(data => {
      if (data.error) throw new Error(data.error);

      const avatars = `
        <div class="discord-avatars-row">
          <a class="spotify-link" href="${data.invite}" target="_blank">Join server →</a>
          <div class="discord-avatars-stack">
            <span class="discord-online-count">${data.online} online</span>
            <div class="discord-avatars">
              ${data.members.map((m, i) => `
                <img class="discord-avatar" src="${m.avatar}" title="${m.username}" style="z-index:${10 - i}" />
              `).join('')}
            </div>
          </div>
        </div>
      `;

      el.innerHTML = `
        <div class="discord-card">
          <div class="spotify-header">Featured Discord Server</div>
          <div class="discord-inner">
            <img class="server-icon" src="${d.icon}" />
            <div class="server-info">
              <div class="server-name">${data.name}</div>
              <div class="server-desc">${d.desc}</div>
              ${avatars}
              ${renderNote(staticNotes[id])}
            </div>
          </div>
        </div>
      `;

      initEffects();
    })
    .catch(e => {
      console.error('Discord widget error:', e);
      el.innerHTML = `<div class="discord-card"><div class="spotify-header">Featured Discord Server</div><div class="project-stage">Failed to load server</div></div>`;
    });
}

renderProject();
renderReading();
renderDiscord();
