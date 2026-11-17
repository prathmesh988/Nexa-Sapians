/**
 * Nexa Sapiens - Main Script
 * Handles GSAP animations, theme switching, booking links, and work filtering.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mark document as JS-enabled
  document.documentElement.classList.remove('no-js');
  document.documentElement.classList.add('js');

  initTheme();
  initBookingLinks();
  initMobileNav();
  initWorkFilters();
  initMotion();
});

/**
 * Theme initialization and toggle
 */
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('[data-theme-toggle]');
  const savedTheme = localStorage.getItem('nexa-theme');

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('nexa-theme', newTheme);
    });
  });

  // Listen to system changes if user hasn't explicitly set a preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('nexa-theme')) {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

/**
 * Configure booking links from config
 */
function initBookingLinks() {
  const bookingUrl = window.NEXA_CONFIG?.BOOKING_URL || 'https:///nexa-sapiens/consultation';
  const bookingButtons = document.querySelectorAll('[data-booking-btn]');

  bookingButtons.forEach(btn => {
    btn.setAttribute('href', bookingUrl);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
    });
  }
}

/**
 * Client-side Work Filters for work/index.html
 */
function initWorkFilters() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-project-card]');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      // Update active state of buttons
      filterBtns.forEach(b => {
        b.classList.remove('bg-accent', 'text-accent-fg', 'border-accent');
        b.classList.add('bg-surface', 'text-fg', 'border-line');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('bg-accent', 'text-accent-fg', 'border-accent');
      btn.classList.remove('bg-surface', 'text-fg', 'border-line');
      btn.setAttribute('aria-pressed', 'true');

      // Filter cards
      cards.forEach(card => {
        const industry = card.getAttribute('data-industry') || '';
        const type = card.getAttribute('data-type') || '';

        if (filterValue === 'all' || industry === filterValue || type === filterValue) {
          card.classList.remove('hidden');
          // Animate card entrance if GSAP available
          if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.fromTo(card,
              { opacity: 0, y: 15 },
              { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
            );
          }
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/**
 * GSAP Motion Implementations
 * Strictly follows Section 7 of the brief:
 * - Reduced motion respected
 * - Content visible if JS disabled
 * - Grain overlay fades in ~2s
 * - Hero elements fade up 6px blur-to-sharp, staggered 0.1s
 * - ScrollTrigger fade up 24-28px at top 88%
 * - Card groups stagger 0.09s
 * - Process steps slide from left
 * - Filter property cleared on complete
 */
function initMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grainEl = document.getElementById('grain-overlay');

  if (prefersReducedMotion) {
    if (grainEl) grainEl.style.opacity = 'var(--grain)';
    return;
  }

  if (typeof gsap === 'undefined') {
    if (grainEl) grainEl.style.opacity = 'var(--grain)';
    return;
  }

  // Register ScrollTrigger if available
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Grain overlay fade-in over ~2 seconds
  if (grainEl) {
    gsap.to(grainEl, {
      opacity: () => {
        const computed = getComputedStyle(document.documentElement).getPropertyValue('--grain');
        return parseFloat(computed) || 0.08;
      },
      duration: 2.0,
      ease: 'power2.out'
    });
  }

  // 2. Hero elements blur-to-sharp fade up, staggered 0.1s
  const heroElements = document.querySelectorAll('[data-hero-anim]');
  if (heroElements.length) {
    gsap.from(heroElements, {
      opacity: 0,
      y: 20,
      filter: 'blur(6px)',
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      onComplete: () => {
        heroElements.forEach(el => {
          el.style.removeProperty('filter');
        });
      }
    });
  }

  // 3. ScrollTrigger animations
  if (typeof ScrollTrigger !== 'undefined') {
    // Fade up sections (24 to 28px)
    const fadeSections = document.querySelectorAll('[data-scroll-fade]');
    fadeSections.forEach(section => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 88%',
          once: true
        },
        opacity: 0,
        y: 26,
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'filter'
      });
    });

    // Groups of cards stagger at 0.09s
    const cardGroups = document.querySelectorAll('[data-card-group]');
    cardGroups.forEach(group => {
      const cards = group.querySelectorAll('[data-stagger-card]');
      if (cards.length) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true
          },
          opacity: 0,
          y: 28,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'filter'
        });
      }
    });

    // Process or timeline steps slide in from the left
    const processSteps = document.querySelectorAll('[data-process-step]');
    processSteps.forEach((step, idx) => {
      gsap.from(step, {
        scrollTrigger: {
          trigger: step,
          start: 'top 88%',
          once: true
        },
        opacity: 0,
        x: -32,
        duration: 0.85,
        delay: idx * 0.08,
        ease: 'power2.out',
        clearProps: 'filter'
      });
    });
  }
}
