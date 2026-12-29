/*
 * Shared site behaviour.
 *
 * Keep this file presentation-agnostic: the visual system lives in css/style.css.
 * Each enhancement is optional and guarded so pages remain usable without it.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const year = document.getElementById('year');
  const desktopNavigation = window.matchMedia('(min-width: 901px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const THEME_STORAGE_KEY = 'portfolio-theme';
  const THEME_COLORS = {
    dark: '#090b0d',
    light: '#f1f2ed'
  };

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  function readStoredTheme() {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      return stored === 'light' || stored === 'dark' ? stored : 'dark';
    } catch {
      return 'dark';
    }
  }

  function applyTheme(theme, persist = false) {
    const nextTheme = theme === 'light' ? 'light' : 'dark';
    const isLight = nextTheme === 'light';

    root.classList.toggle('light', isLight);

    const icon = themeToggle?.querySelector('.theme-icon');
    if (icon) {
      icon.textContent = isLight ? '◐' : '☼';
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark theme' : 'Switch to light theme'
      );
      themeToggle.setAttribute('aria-pressed', String(isLight));
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', THEME_COLORS[nextTheme]);
    }

    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // The theme still works for this page view when storage is unavailable.
      }
    }
  }

  applyTheme(readStoredTheme());

  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.classList.contains('light') ? 'dark' : 'light';
    applyTheme(nextTheme, true);
  });

  function setMenuOpen(isOpen) {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  function closeMenu({ restoreFocus = false } = {}) {
    if (!navLinks?.classList.contains('open')) return;

    setMenuOpen(false);

    if (restoreFocus) {
      menuToggle?.focus();
    }
  }

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(isOpen);
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener('click', event => {
    if (!navLinks?.classList.contains('open')) return;

    const clickedInsideNavigation = navLinks.contains(event.target);
    const clickedMenuButton = menuToggle?.contains(event.target);

    if (!clickedInsideNavigation && !clickedMenuButton) {
      closeMenu();
    }
  });

  // If a mobile menu is open when the viewport becomes desktop-sized,
  // clear its mobile state instead of carrying it into the desktop layout.
  desktopNavigation.addEventListener?.('change', event => {
    if (event.matches) closeMenu();
  });

  // Progressive enhancement: content is visible by default in CSS. JavaScript
  // only adds the reveal class; reduced-motion users skip the reveal entirely.
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-art, .section-kicker, .intro-grid, .capability-strip, ' +
    '.feature-project, .project-grid, .case-head, .spec-list, .case-figure, ' +
    '.case-body, .approach-grid, .contact-inner'
  );

  function revealAll() {
    revealTargets.forEach(target => target.classList.add('is-visible'));
  }

  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    });

    revealTargets.forEach(target => revealObserver.observe(target));

    // Failsafe: an unusual viewport/observer condition must never leave
    // important content hidden indefinitely.
    window.setTimeout(revealAll, 6000);
  }
})();
