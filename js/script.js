(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  // Dark is the designed default; a visitor's explicit choice overrides it.
  const storedTheme = (() => {
    try { return localStorage.getItem('portfolio-theme'); } catch (_) { return null; }
  })();
  const initialTheme = storedTheme || 'dark';

  function setTheme(theme) {
    root.classList.toggle('light', theme === 'light');
    if (themeToggle) {
      themeToggle.innerHTML = theme === 'light'
        ? '<span class="theme-icon" aria-hidden="true">◐</span>'
        : '<span class="theme-icon" aria-hidden="true">☼</span>';
      themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) { /* Storage may be unavailable. */ }
  }

  setTheme(initialTheme);
  themeToggle?.addEventListener('click', () => {
    setTheme(root.classList.contains('light') ? 'dark' : 'light');
  });

  function closeMenu() {
    navLinks?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open menu');
  }

  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open') ?? false;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (!navLinks?.classList.contains('open')) return;
    if (!navLinks.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
  });

  // Reveal sections as they enter the viewport; content remains visible without JS.
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-art, .section-kicker, .intro-grid, .capability-strip, .feature-project, .project-grid, .case-head, .spec-list, .case-figure, .case-body, .approach-grid, .contact-inner'
  );
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(target => revealObserver.observe(target));
  } else {
    revealTargets.forEach(target => target.classList.add('is-visible'));
  }
  // Failsafe: never leave content hidden if the observer misses an element.
  window.setTimeout(() => revealTargets.forEach(t => t.classList.add('is-visible')), 6000);
})();