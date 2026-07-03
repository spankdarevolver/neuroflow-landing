document.getElementById('leadForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('formMessage');
  msg.hidden = false;
  e.target.reset();
});

document.querySelector('.burger')?.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '72px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = 'var(--surface)';
  links.style.padding = '24px';
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
