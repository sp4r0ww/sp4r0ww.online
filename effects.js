function initEffects() {
  const cards = document.querySelectorAll(
    '.profile-card, .description, .spotify-card, .steam-card, .commits-card, .project-card, .discord-card, .lib-card, .library'
  );

  cards.forEach(card => {
    if (card._effects) return;
    card._effects = true;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width) * 100;
      const yPct = (y / rect.height) * 100;

      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = (x - cx) / cx * 4;
      const dy = (y - cy) / cy * 4;
      card.style.transform = `translate(${dx}px, ${dy}px)`;
      card.style.transition = 'transform 0.15s ease, box-shadow 0.3s ease';

      card.style.boxShadow = `0 10px 40px rgba(0,0,0,0.6), 0 0 20px rgba(var(--accent-rgb), 0.15)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translate(0, 0)';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
      card.style.boxShadow = '0 10px 40px rgba(0,0,0,0.6)';
    });
  });
}

initEffects();

const observer = new MutationObserver(() => initEffects());
observer.observe(document.getElementById('spotify') || document.body, { childList: true, subtree: true });
['spotify', 'steam', 'commits', 'discord-server'].forEach(id => {
  const el = document.getElementById(id);
  if (el) observer.observe(el, { childList: true });
});
