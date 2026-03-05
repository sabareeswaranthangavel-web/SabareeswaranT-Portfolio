// Enhanced JS: performant reveal-on-scroll, smooth scrolling, back-to-top
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Smooth scroll for internal links and buttons
  function safeSmoothScroll(target) {
    if (!target) return;
    if (prefersReducedMotion) {
      target.scrollIntoView({ block: 'start' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href === '#' || href === '#0') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      safeSmoothScroll(target);
    }
  }, { passive: true });

  // Attach View Projects button behavior
  const viewBtn = document.getElementById('view-projects');
  if (viewBtn) {
    viewBtn.addEventListener('click', function (e) {
      // handled by delegated click above; keep for compatibility
    }, { passive: true });
  }

  // Reveal on scroll using IntersectionObserver (efficient)
  const revealSelectors = ['.skill-card', '.project-card', '.timeline-item', '.cert-card', '.hero-content'];
  const revealNodes = Array.from(document.querySelectorAll(revealSelectors.join(',')));

  if (revealNodes.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-show');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealNodes.forEach(node => {
      node.classList.add('reveal-on-scroll');
      obs.observe(node);
    });
  } else {
    // If no observer, just show all (or respect reduced motion)
    revealNodes.forEach(n => n.classList.add('reveal-show'));
  }

  // Back-to-top button (created dynamically)
  const backBtn = document.createElement('button');
  backBtn.id = 'back-to-top';
  backBtn.setAttribute('aria-label', 'Back to top');
  backBtn.title = 'Back to top';
  backBtn.innerHTML = '↑';
  backBtn.addEventListener('click', function () {
    if (prefersReducedMotion) window.scrollTo(0, 0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(backBtn);

  // Show/hide back-to-top using a performant scroll handler
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const show = window.scrollY > 360;
        backBtn.classList.toggle('visible', show);
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Improve touch scrolling on mobile by removing heavy paint areas
  // (no-op here but placeholder for future performance tweaks)

})();
