function setBackground() {
  const hour = new Date().getHours();

  let bg, accent, a25, a50, a75;

  if (hour >= 5 && hour < 11) {
    bg = 'bg_m.jpg';
    accent = 'rgb(91, 184, 212)';
    a25 = 'rgba(91, 184, 212, 0.25)';
    a50 = 'rgba(91, 184, 212, 0.5)';
    a75 = 'rgba(91, 184, 212, 0.75)';
  } else if (hour >= 11 && hour < 17) {
    bg = 'bg_d.jpg';
    accent = 'rgb(49, 179, 231)';
    a25 = 'rgba(49, 179, 231, 0.25)';
    a50 = 'rgba(49, 179, 231, 0.5)';
    a75 = 'rgba(49, 179, 231, 0.75)';
  } else if (hour >= 17 && hour < 21) {
    bg = 'bg_e.jpg';
    accent = 'rgb(224, 120, 50)';
    a25 = 'rgba(224, 120, 50, 0.25)';
    a50 = 'rgba(224, 120, 50, 0.5)';
    a75 = 'rgba(224, 120, 50, 0.75)';
  } else {
    bg = 'bg_n.jpg';
    accent = 'rgb(74, 122, 191)';
    a25 = 'rgba(74, 122, 191, 0.25)';
    a50 = 'rgba(74, 122, 191, 0.5)';
    a75 = 'rgba(74, 122, 191, 0.75)';
  }

  document.body.style.backgroundImage = `url('/assets/${bg}')`;
  document.documentElement.style.setProperty('--accent', accent);
  document.documentElement.style.setProperty('--accent-25', a25);
  document.documentElement.style.setProperty('--accent-50', a50);
  document.documentElement.style.setProperty('--accent-75', a75);
}

setBackground();
