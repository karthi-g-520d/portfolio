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

// Get CSS variable from config
function getCSSVariable(section, key, defaultValue = '') {
  const keys = key.split('.');
  let value = CONFIG[section];

  for (let k of keys) {
    if (value && typeof value === 'object') {
      value = value[k];
    } else {
      return defaultValue;
    }
  }

  return value || defaultValue;
}

// Initialize app after config is loaded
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
}

// Set CSS variables dynamically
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

// Load config on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadConfig);
} else {
  loadConfig();
}
