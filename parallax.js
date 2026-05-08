function initParallax() {
  const cards = document.querySelectorAll(
    '.profile-card, .description, .spotify-card, .steam-card, .commits-card, .project-card, .discord-card'
  );

  cards.forEach(card => {
    if (card._parallax) return;
    card._parallax = true;

    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'transform-style: preserve-3d; will-change: transform;';
    card.parentNode.insertBefore(wrapper, card);
    wrapper.appendChild(card);

    wrapper.addEventListener('mousemove', (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -3;
      const rotateY = ((x - cx) / cx) * 3;
      wrapper.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      wrapper.style.transition = 'transform 0.1s ease';
    });

    wrapper.addEventListener('mouseleave', () => {
      wrapper.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
      wrapper.style.transition = 'transform 0.4s ease';
    });
  });
}

initParallax();