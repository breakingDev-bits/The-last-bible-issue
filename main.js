const hero = document.querySelector('.hero');
if (!matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--x', (e.clientX - r.left) + 'px');
    hero.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--x');
    hero.style.removeProperty('--y');
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.documentElement.classList.add('js');
  document.querySelectorAll('.page').forEach(page => observer.observe(page));
}