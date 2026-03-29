// Config Loader - Loads configuration from config.json
let CONFIG = {};

async function loadConfig() {
  try {
    const response = await fetch('./config.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    CONFIG = await response.json();
    console.log('Config loaded successfully', CONFIG);
    initializeApp();
  } catch (error) {
    console.error('Error loading config:', error);
    // Fallback - continue with empty config
    initializeApp();
  }
}

// Get value from config with dot notation
function getConfigValue(path, defaultValue = '') {
  const keys = path.split('.');
  let value = CONFIG;

  for (let k of keys) {
    if (value && typeof value === 'object') {
      value = value[k];
    } else {
      return defaultValue;
    }
  }

  return value || defaultValue;
}

// Set CSS variable from config
function setCSSVariables() {
  const root = document.documentElement;
  const colors = CONFIG.colors || {};
  const spacing = CONFIG.spacing || {};

  // Set color variables
  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });

  // Set spacing variables
  Object.entries(spacing).forEach(([key, value]) => {
    root.style.setProperty(`--spacing-${key}`, value);
  });
}

// Populate page title and meta description
function populateSiteMetadata() {
  if (CONFIG.site) {
    document.title = CONFIG.site.title || document.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && CONFIG.site.description) {
      metaDescription.setAttribute('content', CONFIG.site.description);
    }
  }
}

// Populate home section
function populateHomeSection() {
  const homeSection = document.querySelector('.home');
  if (!homeSection || !CONFIG.site) return;

  const nameElement = homeSection.querySelector('.c-orange');
  const descElement = homeSection.querySelector('.home-description');
  const resumeBtn = homeSection.querySelector('.c-btn');

  if (nameElement) {
    nameElement.textContent = CONFIG.site.name || nameElement.textContent;
  }

  if (descElement) {
    descElement.innerHTML = `<strong>${CONFIG.site.profession || 'Developer'}</strong> ${CONFIG.site.description || descElement.innerHTML}`;
  }

  if (resumeBtn && CONFIG.social && CONFIG.social.resume) {
    resumeBtn.href = CONFIG.social.resume;
  }
}

// Populate skills section dynamically
function populateSkillsSection() {
  const skillsSection = document.querySelector('.skills');
  if (!skillsSection || !CONFIG.skills) return;

  const skillGroup = skillsSection.querySelector('.skill-group');
  if (!skillGroup) return;

  // Clear existing content
  skillGroup.innerHTML = '';

  // Generate skill boxes from config
  CONFIG.skills.forEach(skillCategory => {
    const skillBox = document.createElement('div');
    skillBox.className = 'skill-box';

    let skillsHTML = `<h2>${skillCategory.category}</h2><div class="skill-${skillCategory.category.toLowerCase()}">`;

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
}

// Populate projects section dynamically
function populateProjectsSection() {
  const portfolioSection = document.querySelector('.portfolio-body');
  if (!portfolioSection || !CONFIG.projects) return;

  portfolioSection.innerHTML = '';

  let currentRow = null;
  let itemCount = 0;

  CONFIG.projects.forEach((project, index) => {
    // Create new row every 2 items
    if (itemCount % 2 === 0) {
      currentRow = document.createElement('div');
      currentRow.className = 'row justify-content-evenly px-4' + (itemCount > 0 ? ' mt-4' : '');
      portfolioSection.appendChild(currentRow);
    }

    const projectCard = document.createElement('div');
    projectCard.className = `post col-md-4 ${project.category} all col-10 mt-3 mt-md-0`;
    projectCard.setAttribute('data-aos', 'fade-up');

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
        <img src="${project.image}" class="card-img-top" alt="${project.title} - ${project.description}" loading="lazy"/>
        <div class="card-body text-center">
          <h4 class="card-title">${project.title}</h4>
          ${tagsHTML}<br />
          <div>
            <div class="popup" id="popup-box${index + 1}">
              <div class="overlay" onclick="togglePopup(${index + 1})" aria-label="Close project details"></div>
              <div class="content" role="dialog" aria-labelledby="popup-title-${index + 1}" aria-modal="true">
                <button class="close-btn" onclick="togglePopup(${index + 1})" aria-label="Close project details">&times;</button>
                <h2 id="popup-title-${index + 1}">${project.title}</h2>
                <img src="${project.image}" alt="${project.title} screenshot" loading="lazy">
                <p>${project.description}</p>
                ${project.features ? '<h4>Features:</h4><ul>' + featuresHTML + '</ul>' : ''}
                <div class="button">
                  <a href="${project.links.live}" class="btn" target="_blank" rel="noopener noreferrer">Live</a>
                  <a href="${project.links.source}" class="btn" target="_blank" rel="noopener noreferrer">Source</a>
                </div>
              </div>
            </div>
            <button onclick="togglePopup(${index + 1})" class="link">More..</button>
          </div>
        </div>
      </div>
    `;

    projectCard.innerHTML = projectHTML;
    currentRow.appendChild(projectCard);
    itemCount++;
  });

  // Update filter buttons if not already done
  updateFilterButtons();
}

// Update filter buttons data-filter values
function updateFilterButtons() {
  const filterContainer = document.getElementById('myBtnContainer');
  if (!filterContainer || !CONFIG.projects) return;

  // Get unique categories from projects
  const categories = new Set(['all']);
  CONFIG.projects.forEach(project => {
    categories.add(project.category);
  });

  // Only update if buttons don't exist
  if (filterContainer.querySelectorAll('.filter-item').length <= 1) {
    filterContainer.innerHTML = '';
    categories.forEach(category => {
      const btn = document.createElement('button');
      btn.className = 'filter-item';
      btn.setAttribute('data-filter', category);
      btn.textContent = category.charAt(0).toUpperCase() + category.slice(1);
      filterContainer.appendChild(btn);
    });
  }
}

// Populate education section dynamically
function populateEducationSection() {
  const eduSection = document.querySelector('.edu');
  if (!eduSection || !CONFIG.education) return;

  eduSection.innerHTML = '';

  CONFIG.education.forEach(edu => {
    const eduBox = document.createElement('div');
    eduBox.className = 'edu-box';

    const eduHTML = `
      <h5>${edu.institution}</h5>
      <h6>${edu.degree}</h6>
      <h6><small>${edu.period}</small></h6>
      <h6>Grade: <small>${edu.grade}</small></h6>
      <p style="text-indent: 2em;">${edu.description}</p>
    `;

    eduBox.innerHTML = eduHTML;
    eduSection.appendChild(eduBox);
  });
}

// Populate footer with dynamic content
function populateFooter() {
  const footer = document.querySelector('footer');
  if (!footer) return;

  const nameElement = footer.querySelector('h3');
  if (nameElement && CONFIG.site) {
    nameElement.textContent = CONFIG.site.name || nameElement.textContent;
  }

  const copyrightElement = footer.querySelector('p');
  if (copyrightElement && CONFIG.site) {
    copyrightElement.textContent = CONFIG.site.copyright || copyrightElement.textContent;
  }

  populateSocialLinks();
}

// Populate social links from config
function populateSocialLinks() {
  const socialLinksContainer = document.querySelector('.social-links');
  if (!socialLinksContainer || !CONFIG.social) return;

  const social = CONFIG.social;

  // Generate social links if container is empty
  if (!socialLinksContainer.querySelector('a')) {
    let socialHTML = '';

    if (social.email) {
      socialHTML += `
        <a href="mailto:${social.email}"
           class="rounded-pill dribble"
           aria-label="Email: ${social.email}">
          <i class="fa-regular fa-envelope fa-lg" style="color: #e97f1c;"></i>
        </a>
      `;
    }

    if (social.whatsapp) {
      socialHTML += `
        <a href="https://wa.me/${social.whatsapp}"
           class="rounded-pill whatsapp"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="WhatsApp: +91 ${social.whatsapp}">
          <i class="bi bi-whatsapp"></i>
        </a>
      `;
    }

    if (social.linkedin) {
      socialHTML += `
        <a href="${social.linkedin}"
           class="rounded-pill behance"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="LinkedIn Profile">
          <i class="fa-brands fa-linkedin fa-lg" style="color: #74C0FC;"></i>
        </a>
      `;
    }

    if (social.instagram) {
      socialHTML += `
        <a href="${social.instagram}"
           class="rounded-pill dribble"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="Instagram Profile">
          <i class="fa-brands fa-instagram fa-lg" style="color: #962fbf;"></i>
        </a>
      `;
    }

    socialLinksContainer.innerHTML = socialHTML;
  } else {
    // Update existing links
    const emailLink = socialLinksContainer.querySelector('a[href^="mailto:"]');
    if (emailLink && social.email) {
      emailLink.href = `mailto:${social.email}`;
      emailLink.setAttribute('aria-label', `Email: ${social.email}`);
    }

    const whatsappLink = socialLinksContainer.querySelector('a[href^="https://wa.me"]');
    if (whatsappLink && social.whatsapp) {
      whatsappLink.href = `https://wa.me/${social.whatsapp}`;
      whatsappLink.setAttribute('aria-label', `WhatsApp: +91 ${social.whatsapp}`);
    }

    const linkedinLink = socialLinksContainer.querySelector('a[href*="linkedin"]');
    if (linkedinLink && social.linkedin) {
      linkedinLink.href = social.linkedin;
      linkedinLink.setAttribute('aria-label', 'LinkedIn Profile');
    }

    const instagramLink = socialLinksContainer.querySelector('a[href*="instagram"]');
    if (instagramLink && social.instagram) {
      instagramLink.href = social.instagram;
      instagramLink.setAttribute('aria-label', 'Instagram Profile');
    }
  }
}

// Update form with config values
function populateFormSection() {
  const form = document.querySelector('.contact-left');
  if (!form || !CONFIG.forms) return;

  // Update API key
  const accessKeyInput = form.querySelector('input[name="access_key"]');
  if (accessKeyInput && CONFIG.forms.web3formsKey) {
    accessKeyInput.value = CONFIG.forms.web3formsKey;
  }

  // Update placeholders
  const nameInput = form.querySelector('input[name="name"]');
  if (nameInput && CONFIG.forms.placeholders) {
    nameInput.placeholder = CONFIG.forms.placeholders.name || nameInput.placeholder;
  }

  const emailInput = form.querySelector('input[name="email"]');
  if (emailInput && CONFIG.forms.placeholders) {
    emailInput.placeholder = CONFIG.forms.placeholders.email || emailInput.placeholder;
  }

  const messageInput = form.querySelector('textarea[name="message"]');
  if (messageInput && CONFIG.forms.placeholders) {
    messageInput.placeholder = CONFIG.forms.placeholders.message || messageInput.placeholder;
  }

  // Update submit button text
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn && CONFIG.forms.submitText) {
    submitBtn.textContent = CONFIG.forms.submitText;
  }
}

// Initialize app after config is loaded
function initializeApp() {
  // Set CSS variables based on config
  setCSSVariables();

  // Populate all page content
  populateSiteMetadata();
  populateHomeSection();
  populateSkillsSection();
  populateProjectsSection();
  populateEducationSection();
  populateFormSection();
  populateFooter();

  // Initialize all functionality
  initializeSmoothScroll();
  initializeScrollSpy();
  initializeBackToTop();
  initializeFilterButtons();
  initializePopups();
  initializeFormValidation();
  initializeHoverEffects();
  initializeAccessibility();
}

// Load config on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadConfig);
} else {
  loadConfig();
}
