// ============================================================
// MAIN - interactive behavior (scrollspy, filters, popups, form
// validation, accessibility). Content is already populated by
// config-loader.js by the time initializeApp() runs.
// ============================================================

window.initializeApp = initializeApp;

window.addEventListener('portfolio:content-ready', initializeApp);

if (window.__portfolioContentReady) {
  initializeApp();
}

// ------------------------------------------------------------
// Scroll effects: active nav link, back-to-top visibility, and the
// navbar's frosted "scrolled" state. All three share ONE rAF-throttled
// listener — with backdrop-filter in play, scroll repaints are costly
// enough that firing several unthrottled handlers per event is wasteful.
// ------------------------------------------------------------
function initializeScrollEffects() {
  const navbar = document.getElementById('navbar-top');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const btnBackToTop = document.getElementById('btn-back-to-top');

  const scrollOffset = (typeof CONFIG !== 'undefined' && CONFIG.scrollspy && CONFIG.scrollspy.offset) || 150;

  function updateActiveLink(scrollY) {
    let current = '';

    sections.forEach(section => {
      if (scrollY >= section.offsetTop - scrollOffset) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  function update() {
    const scrollY = window.scrollY;

    updateActiveLink(scrollY);

    if (btnBackToTop) {
      btnBackToTop.classList.toggle('is-visible', scrollY > 200);
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 20);
    }
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }, { passive: true });

  update(); // Set initial state on load

  if (btnBackToTop) {
    btnBackToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth-scroll for in-page nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.getElementById(href.substring(1));
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Buttons that scroll to a section via data-scroll-to
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSection = document.getElementById(btn.getAttribute('data-scroll-to'));
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Filter Buttons - Project Filter
function initializeFilterButtons() {
  const filterButtons = document.querySelectorAll('.filter-item');
  const posts = document.querySelectorAll('.post');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filterValue = this.getAttribute('data-filter');

      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      // Filter posts
      posts.forEach(post => {
        const shouldShow = filterValue === 'all' || post.classList.contains(filterValue);
        post.classList.toggle('hidden', !shouldShow);
      });
    });
  });

  // Set first button as active on load
  if (filterButtons.length > 0) {
    filterButtons[0].classList.add('active');
  }
}

// Popup Modal Management
function initializePopups() {
  // Popup open/close is handled by inline onclick hooks in generated project cards.
  // Add keyboard support without adding duplicate click handlers.
  const closeButtons = document.querySelectorAll('.popup .close-btn');
  closeButtons.forEach(btn => {
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
}

// Form Validation with Feedback
function initializeFormValidation() {
  const contactForm = document.querySelector('.contact-left');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    const nameInput = this.querySelector('input[name="name"]');
    const emailInput = this.querySelector('input[name="email"]');
    const messageInput = this.querySelector('textarea[name="message"]');
    const submitBtn = this.querySelector('button[type="submit"]');

    // Basic validation
    if (!nameInput.value.trim()) {
      e.preventDefault();
      showFieldError(nameInput, 'Name is required');
      return;
    }

    if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
      e.preventDefault();
      showFieldError(emailInput, 'Valid email is required');
      return;
    }

    if (!messageInput.value.trim()) {
      e.preventDefault();
      showFieldError(messageInput, 'Message is required');
      return;
    }

    // Show loading state
    if (submitBtn) {
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';

      // Restore button after submission (Web3Forms handles the redirect)
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 5000);
    }
  });

  // Clear error on input focus
  const inputs = contactForm.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      removeFieldError(this);
    });
  });
}

// Show field error message
function showFieldError(field, message) {
  removeFieldError(field);

  const errorDiv = document.createElement('div');
  errorDiv.className = 'field-error';
  errorDiv.textContent = message;
  errorDiv.setAttribute('role', 'alert');

  field.parentNode.insertBefore(errorDiv, field.nextSibling);
  field.classList.add('input-error');
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', field.id + '-error');
  errorDiv.id = field.id + '-error';
}

// Remove field error message
function removeFieldError(field) {
  const existingError = field.nextElementSibling;
  if (existingError && existingError.classList.contains('field-error')) {
    existingError.remove();
  }
  field.classList.remove('input-error');
  field.setAttribute('aria-invalid', 'false');
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Accessibility Enhancements
function initializeAccessibility() {
  // Add keyboard navigation to filter buttons
  const filterButtons = document.querySelectorAll('.filter-item');

  filterButtons.forEach((button, index) => {
    button.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && index < filterButtons.length - 1) {
        e.preventDefault();
        filterButtons[index + 1].focus();
        filterButtons[index + 1].click();
      } else if (e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault();
        filterButtons[index - 1].focus();
        filterButtons[index - 1].click();
      }
    });
  });

  // Enhanced form label association
  const formInputs = document.querySelectorAll('.contact-inputs');
  formInputs.forEach((input, index) => {
    if (!input.id) {
      input.id = `contact-input-${index}`;
    }
  });

  // Add focus visible styles for all interactive elements
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });

  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });
}

// Initialize everything (called by config-loader after content population)
function initializeApp() {
  if (window.__portfolioAppInitialized) return;
  window.__portfolioAppInitialized = true;
  console.log('🔄 Initializing app functionality...');

  initializeScrollEffects();
  initializeFilterButtons();
  initializePopups();
  initializeFormValidation();
  initializeAccessibility();

  console.log('✅ App initialized successfully!');
}
