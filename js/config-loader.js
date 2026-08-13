// ============================================================
// CONFIG LOADER - Loads configuration from config.json and
// populates the DOM. This is the single source of truth for
// turning config.json into rendered HTML.
// ============================================================

let CONFIG = {};

// Load config when page loads
async function loadConfig() {
  try {
    const response = await fetch('./config.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    CONFIG = await response.json();
    console.log('✅ Config loaded successfully:', CONFIG);

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', populateAllContent);
    } else {
      populateAllContent();
    }
  } catch (error) {
    console.error('❌ Error loading config:', error);
    showConfigErrorBanner();
  }
}

// Show a visible banner (not just a console error) when config.json
// can't be loaded, e.g. opened via file:// or the file is missing.
function showConfigErrorBanner() {
  let banner = document.querySelector('.config-error-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.className = 'config-error-banner';
    banner.setAttribute('role', 'alert');
    document.body.prepend(banner);
  }
  banner.textContent = 'Could not load site content (config.json). If you opened this file directly, please serve it with a local web server instead.';
  banner.classList.add('active');

  // Reveal the page shell even though content population failed,
  // so the static fallback text is at least visible instead of hidden.
  document.body.classList.add('content-ready');
}

// ============================================================
// TOGGLE POPUP FUNCTION (needed for project modals)
// ============================================================
window.togglePopup = function(x) {
  const popup = document.getElementById('popup-box' + x);
  if (!popup) return;

  const isActive = popup.classList.contains('active');

  if (isActive) {
    popup.classList.remove('active');
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', handleEscapeKey);
  } else {
    const activePopups = document.querySelectorAll('.popup.active');
    activePopups.forEach(activePopup => {
      activePopup.classList.remove('active');
    });

    document.body.classList.add('modal-open');
    popup.classList.add('active');
    document.addEventListener('keydown', handleEscapeKey);
    const closeBtn = popup.querySelector('.close-btn');
    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 100);
    }
  }
};

// Handle Escape key to close popup
function handleEscapeKey(event) {
  if (event.key === 'Escape') {
    const activePopups = document.querySelectorAll('.popup.active');
    activePopups.forEach(popup => {
      popup.classList.remove('active');
    });
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', handleEscapeKey);
  }
}

// ============================================================
function setCSSVariables() {
  const root = document.documentElement;
  const colors = CONFIG.colors || {};
  const spacing = CONFIG.spacing || {};
  const animations = CONFIG.animations || {};
  const glass = CONFIG.glass || {};

  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });

  Object.entries(spacing).forEach(([key, value]) => {
    root.style.setProperty(`--spacing-${key}`, value);
  });

  // Glass tokens. Light-mode keys map to --glass-*; the dark* keys map to
  // --glass-dark-* which layout.css re-binds inside dark sections.
  // camelCase config keys become kebab-case custom properties, so
  // `bgStrong` -> --glass-bg-strong and `darkBgStrong` -> --glass-dark-bg-strong.
  const camelToKebab = str => str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

  Object.entries(glass).forEach(([key, value]) => {
    const name = key.startsWith('dark')
      ? `--glass-dark-${camelToKebab(key.slice(4))}`
      : `--glass-${camelToKebab(key)}`;
    root.style.setProperty(name, value);
  });

  if (animations.duration) {
    if (animations.duration.fast) root.style.setProperty('--duration-fast', animations.duration.fast);
    if (animations.duration.normal) root.style.setProperty('--duration-normal', animations.duration.normal);
    if (animations.duration.slow) root.style.setProperty('--duration-slow', animations.duration.slow);
  }
  if (animations.easing) {
    root.style.setProperty('--easing', animations.easing);
  }

  console.log('✅ CSS Variables set');
}

// ============================================================
// POPULATE SITE METADATA
// ============================================================
function populateSiteMetadata() {
  if (!CONFIG.site) return;

  document.title = CONFIG.site.title || document.title;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && CONFIG.site.description) {
    metaDescription.setAttribute('content', CONFIG.site.description);
  }

  console.log('✅ Site metadata populated');
}

// ============================================================
// POPULATE HOME SECTION
// ============================================================
function populateHomeSection() {
  const homeTitle = document.querySelector('.home-title .c-orange');
  const homeDesc = document.querySelector('.home-description');
  const resumeBtn = document.querySelector('.home .c-btn');

  if (CONFIG.site) {
    if (homeTitle) {
      homeTitle.textContent = CONFIG.site.name || 'Your Name';
      console.log('✅ Home title set to:', CONFIG.site.name);
    }

    if (homeDesc && CONFIG.site) {
      let descText = `<strong>${CONFIG.site.profession || 'UI Developer'}</strong> ${CONFIG.site.description || 'Welcome to my portfolio'}`;
      homeDesc.innerHTML = descText;
      console.log('✅ Home description populated');
    }
  }

  if (resumeBtn && CONFIG.social && CONFIG.social.resume) {
    resumeBtn.href = CONFIG.social.resume;
    console.log('✅ Resume button link set');
  }
}

// ============================================================
// POPULATE SKILLS SECTION
// ============================================================
function populateSkillsSection() {
  const skillGroup = document.querySelector('.skill-group');
  if (!skillGroup || !CONFIG.skills) return;

  skillGroup.innerHTML = '';

  CONFIG.skills.forEach((skillCategory, index) => {
    const skillBox = document.createElement('div');
    skillBox.className = 'skill-box';
    skillBox.setAttribute('data-reveal', index === 0 ? 'left' : 'right');
    skillBox.style.setProperty('--reveal-delay', `${index * 100}ms`);

    // Determine if this is left or right box for proper CSS styling
    const containerClass = index === 0 ? 'skill-left' : 'skill-right';

    let skillsHTML = `<h2>${skillCategory.category}</h2><div class="${containerClass}">`;

    skillCategory.items.forEach(skill => {
      skillsHTML += `
        <div class="skill">
          <img src="${skill.image}" alt="${skill.name} Logo" loading="lazy">
          <p>${skill.name}</p>
        </div>
      `;
    });

    skillsHTML += '</div>';
    skillBox.innerHTML = skillsHTML;
    skillGroup.appendChild(skillBox);
  });

  console.log('✅ Skills section populated');
}

// ============================================================
// POPULATE PROJECTS SECTION
// ============================================================
function populateProjectsSection() {
  const filterContainer = document.getElementById('myBtnContainer');
  const portfolioBody = document.querySelector('.portfolio-body');
  const popupContainer = document.getElementById('project-popups');

  if (!portfolioBody || !CONFIG.projects) return;

  portfolioBody.innerHTML = '';
  if (popupContainer) popupContainer.innerHTML = '';

  // Generate filter buttons
  if (filterContainer) {
    filterContainer.innerHTML = '';
    const categories = new Set(['all']);
    CONFIG.projects.forEach(p => categories.add(p.category));

    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = 'filter-item';
      btn.setAttribute('data-filter', cat);
      btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      filterContainer.appendChild(btn);
    });
  }

  // Generate project cards
  let currentRow = null;
  let itemCount = 0;

  CONFIG.projects.forEach((project, index) => {
    if (itemCount % 2 === 0) {
      currentRow = document.createElement('div');
      currentRow.className = 'row justify-content-evenly g-4' + (itemCount > 0 ? ' mt-4' : '');
      portfolioBody.appendChild(currentRow);
    }

    const projectCard = document.createElement('div');
    projectCard.className = `post col-md-4 ${project.category} all col-10 mt-3 mt-md-0`;
    projectCard.setAttribute('data-reveal', '');
    projectCard.style.setProperty('--reveal-delay', `${(index % 2) * 120}ms`);

    let featuresHTML = '';
    if (project.features && Array.isArray(project.features)) {
      project.features.forEach(feature => {
        featuresHTML += `<li>${feature}</li>`;
      });
    }

    let tagsHTML = '';
    if (project.tags && Array.isArray(project.tags)) {
      project.tags.forEach(tag => {
        tagsHTML += `<span class="badge bg-secondary badge-pill">${tag}</span>`;
      });
    }

    const projectHTML = `
      <div class="card">
        <img src="${project.image}" class="card-img-top" alt="${project.title}" loading="lazy"/>
        <div class="card-body text-center">
          <h4 class="card-title">${project.title}</h4>
          ${tagsHTML}<br />
          <div>
            <button onclick="togglePopup(${index + 1})" class="link">More..</button>
          </div>
        </div>
      </div>
    `;

    projectCard.innerHTML = projectHTML;
    currentRow.appendChild(projectCard);
    itemCount++;

    // Modal lives outside the card (see index.html #project-popups) so a
    // card's hover transform/overflow can never clip or trap it.
    if (popupContainer) {
      popupContainer.insertAdjacentHTML('beforeend', `
        <div class="popup" id="popup-box${index + 1}">
          <div class="overlay" onclick="togglePopup(${index + 1})" aria-label="Close project details"></div>
          <div class="content" role="dialog" aria-labelledby="popup-title-${index + 1}" aria-modal="true">
            <button class="close-btn" onclick="togglePopup(${index + 1})" aria-label="Close">&times;</button>
            <h2 id="popup-title-${index + 1}">${project.title}</h2>
            <img src="${project.image}" alt="${project.title}" loading="lazy">
            <p>${project.description}</p>
            ${project.features ? '<h4>Features:</h4><ul>' + featuresHTML + '</ul>' : ''}
            <div class="button">
              <a href="${project.links.live}" class="btn" target="_blank" rel="noopener noreferrer">Live</a>
              <a href="${project.links.source}" class="btn" target="_blank" rel="noopener noreferrer">Source</a>
            </div>
          </div>
        </div>
      `);
    }
  });

  console.log('✅ Projects section populated');
}

// ============================================================
// POPULATE EXPERIENCE SECTION
// ============================================================
function populateExperienceSection() {
  const grid = document.querySelector('.experience-grid');
  if (!grid || !CONFIG.experience) return;

  grid.innerHTML = '';

  CONFIG.experience.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'experience-card';
    card.setAttribute('data-reveal', '');
    card.style.setProperty('--reveal-delay', `${(index % 2) * 100}ms`);

    const highlightHTML = item.highlight ? `
      <div class="experience-block experience-highlight">
        <span class="experience-label">${item.highlightLabel || 'Outcome'}</span>
        <p>${item.highlight}</p>
      </div>
    ` : '';

    card.innerHTML = `
      <h4 class="experience-title">${item.title}</h4>
      <div class="experience-block">
        <span class="experience-label">Problem</span>
        <p>${item.problem}</p>
      </div>
      <div class="experience-block">
        <span class="experience-label">Solution</span>
        <p>${item.solution}</p>
      </div>
      ${highlightHTML}
    `;

    grid.appendChild(card);
  });

  console.log('✅ Experience section populated');
}

// ============================================================
// POPULATE CONTACT FORM
// ============================================================
function populateFormSection() {
  const form = document.querySelector('.contact-left');
  if (!form || !CONFIG.forms) return;

  const accessKeyInput = form.querySelector('input[name="access_key"]');
  if (accessKeyInput && CONFIG.forms.web3formsKey) {
    accessKeyInput.value = CONFIG.forms.web3formsKey;
    console.log('✅ Form API key set');
  }

  if (CONFIG.forms.placeholders) {
    const nameInput = form.querySelector('input[name="name"]');
    if (nameInput) nameInput.placeholder = CONFIG.forms.placeholders.name || nameInput.placeholder;

    const emailInput = form.querySelector('input[name="email"]');
    if (emailInput) emailInput.placeholder = CONFIG.forms.placeholders.email || emailInput.placeholder;

    const messageInput = form.querySelector('textarea[name="message"]');
    if (messageInput) messageInput.placeholder = CONFIG.forms.placeholders.message || messageInput.placeholder;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn && CONFIG.forms.submitText) {
    submitBtn.textContent = CONFIG.forms.submitText;
  }

  console.log('✅ Form section populated');
}

// ============================================================
// POPULATE FOOTER
// ============================================================
function populateFooter() {
  const footerName = document.querySelector('footer h3');
  if (footerName && CONFIG.site) {
    footerName.textContent = CONFIG.site.name || 'Your Name';
    console.log('✅ Footer name set');
  }

  const footerCopy = document.querySelector('footer p');
  if (footerCopy && CONFIG.site) {
    footerCopy.textContent = CONFIG.site.copyright || 'Copyright 2024';
    console.log('✅ Footer copyright set');
  }

  populateSocialLinks();
}

// ============================================================
// POPULATE SOCIAL LINKS
// ============================================================
function populateSocialLinks() {
  const socialContainer = document.querySelector('.social-links');
  if (!socialContainer || !CONFIG.social) return;
  if (socialContainer.querySelector('a')) return;

  let socialHTML = '';

  // Icon colors live in components.css (.social-email/-whatsapp/-linkedin/
  // -instagram) rather than inline styles, so the palette stays in one place.
  if (CONFIG.social.email) {
    socialHTML += `
      <a href="mailto:${CONFIG.social.email}" class="rounded-pill social-email" aria-label="Email">
        <i class="bi bi-envelope"></i>
      </a>
    `;
  }

  if (CONFIG.social.whatsapp) {
    socialHTML += `
      <a href="https://wa.me/${CONFIG.social.whatsapp}" class="rounded-pill social-whatsapp" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <i class="bi bi-whatsapp"></i>
      </a>
    `;
  }

  if (CONFIG.social.linkedin) {
    socialHTML += `
      <a href="${CONFIG.social.linkedin}" class="rounded-pill social-linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <i class="bi bi-linkedin"></i>
      </a>
    `;
  }

  if (CONFIG.social.instagram) {
    socialHTML += `
      <a href="${CONFIG.social.instagram}" class="rounded-pill social-instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <i class="bi bi-instagram"></i>
      </a>
    `;
  }

  socialContainer.innerHTML = socialHTML;
  console.log('✅ Social links populated');
}

// ============================================================
// MAIN FUNCTION - POPULATE ALL CONTENT
// ============================================================
function populateAllContent() {
  console.log('🔄 Starting to populate all content...');

  setCSSVariables();
  populateSiteMetadata();
  populateHomeSection();
  populateSkillsSection();
  populateProjectsSection();
  populateExperienceSection();
  populateFormSection();
  populateFooter();

  if (typeof window.refreshScrollReveal === 'function') {
    window.refreshScrollReveal();
  }

  document.body.classList.add('content-ready');

  console.log('✅ All content populated successfully!');
  console.log('Total config loaded:', CONFIG);

  initializeConfigDrivenApp();
}

// Start loading config immediately
console.log('🚀 Config loader starting...');
function initializeConfigDrivenApp() {
  window.__portfolioContentReady = true;

  if (typeof window.initializeApp === 'function') {
    window.initializeApp();
    return;
  }

  window.dispatchEvent(new CustomEvent('portfolio:content-ready'));
}

loadConfig();
