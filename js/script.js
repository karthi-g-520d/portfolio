// Smooth Scroll Behavior
function initializeSmoothScroll() {
  document.documentElement.style.scrollBehavior = 'smooth';
}

// Scroll Spy - Highlight active navigation link
function initializeScrollSpy() {
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });

    // Close mobile menu when clicking a link
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      const hasClickedLink = Array.from(navLinks).some(link => link.classList.contains('active'));
      if (hasClickedLink) {
        // Don't auto-close, let user close it
      }
    }
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Call on load

  // Add click handlers for navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Add click handler for buttons with data-scroll-to
  const scrollButtons = document.querySelectorAll('[data-scroll-to]');
  scrollButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-scroll-to');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Back to Top Button
function initializeBackToTop() {
  const btnBackToTop = document.getElementById('btn-back-to-top');

  if (!btnBackToTop) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      btnBackToTop.style.display = 'block';
    } else {
      btnBackToTop.style.display = 'none';
    }
  });

  btnBackToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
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
        post.style.display = 'none';
        post.style.opacity = '0';
        post.style.pointerEvents = 'none';

        // Trigger reflow to enable transition
        void post.offsetWidth;

        if (filterValue === 'all' || post.classList.contains(filterValue)) {
          post.style.display = 'block';
          post.style.pointerEvents = 'auto';
          setTimeout(() => {
            post.style.opacity = '1';
            post.style.transition = 'opacity 0.3s ease-in-out';
          }, 50);
        }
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
  window.togglePopup = function(x) {
    const popup = document.getElementById('popup-box' + x);
    if (!popup) return;

    const isActive = popup.classList.contains('active');

    if (isActive) {
      popup.classList.remove('active');
      document.removeEventListener('keydown', handleEscapeKey);
    } else {
      popup.classList.add('active');
      document.addEventListener('keydown', handleEscapeKey);
      // Focus the close button for better a11y
      const closeBtn = popup.querySelector('.close-btn');
      if (closeBtn) {
        setTimeout(() => closeBtn.focus(), 100);
      }
    }
  };

  // Handle Escape key to close popup
  const handleEscapeKey = function(event) {
    if (event.key === 'Escape') {
      const activePopups = document.querySelectorAll('.popup.active');
      activePopups.forEach(popup => {
        popup.classList.remove('active');
      });
      document.removeEventListener('keydown', handleEscapeKey);
    }
  };

  // Close popup when clicking overlay
  const overlays = document.querySelectorAll('.popup .overlay');
  overlays.forEach((overlay, index) => {
    overlay.addEventListener('click', () => {
      togglePopup(index + 1);
    });
  });

  // Make close button keyboard accessible
  const closeButtons = document.querySelectorAll('.popup .close-btn');
  closeButtons.forEach((btn, index) => {
    btn.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePopup(index + 1);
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

// Hover Effects Initialization
function initializeHoverEffects() {
  const skillElements = document.querySelectorAll('.skill');

  skillElements.forEach(skill => {
    skill.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
      this.style.boxShadow = '0 4px 12px rgba(111, 52, 254, 0.3)';
      this.style.backgroundColor = 'rgba(111, 52, 254, 0.1)';
    });

    skill.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = 'none';
      this.style.backgroundColor = '';
    });
  });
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

// Fill UI with dynamic data from config
function populateUIFromConfig() {
  if (!CONFIG || !CONFIG.site) return;

  // Update page title
  if (CONFIG.site.title) {
    document.title = CONFIG.site.title;
  }

  // Update footer copyright
  const footerCopyright = document.querySelector('footer p');
  if (footerCopyright && CONFIG.site.copyright) {
    footerCopyright.textContent = CONFIG.site.copyright;
  }

  // Update social links
  populateSocialLinks();

  // Update projects (if using dynamic rendering)
  // populateProjects();

  // Update education (if using dynamic rendering)
  // populateEducation();
}

// Populate social links from config
function populateSocialLinks() {
  const social = CONFIG.social || {};

  // Email link
  const emailBtn = document.querySelector('.social-links button[href=""]');
  if (emailBtn && social.email) {
    emailBtn.setAttribute('onclick', `document.location.href='mailto:${social.email}'`);
  }

  // Other social links are already set in HTML
}

// Export functions for global access
window.togglePopup = window.togglePopup || function() {};

// Initialize everything
function initializeApp() {
  // Set CSS variables based on config
  setCSSVariables();

  // Initialize all functionality
  initializeSmoothScroll();
  initializeScrollSpy();
  initializeBackToTop();
  initializeFilterButtons();
  initializePopups();
  initializeFormValidation();
  initializeHoverEffects();
  initializeAccessibility();
  populateUIFromConfig();
}
