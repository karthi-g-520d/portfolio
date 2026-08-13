// ============================================================
// SCROLL REVEAL - IntersectionObserver-based entrance animations
// Replaces the AOS library so dynamically-injected content (from
// config-loader.js) can be observed reliably with no load-order race.
// ============================================================

let revealObserver = null;

function getRevealObserver() {
  if (revealObserver) return revealObserver;

  if (!('IntersectionObserver' in window)) {
    return null;
  }

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  return revealObserver;
}

// Observe every [data-reveal] element that isn't already tracked.
// Safe to call repeatedly (e.g. after config-driven content is injected).
window.refreshScrollReveal = function refreshScrollReveal() {
  const observer = getRevealObserver();
  const elements = document.querySelectorAll('[data-reveal]:not([data-reveal-observed])');

  elements.forEach(el => {
    el.setAttribute('data-reveal-observed', 'true');

    if (!observer) {
      // No IntersectionObserver support: show content immediately.
      el.classList.add('is-visible');
      return;
    }

    observer.observe(el);
  });
};

window.initScrollReveal = function initScrollReveal() {
  window.refreshScrollReveal();
};
