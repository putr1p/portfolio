const Turbo = require('@hotwired/turbo');
const drawer = require('./drawer');
const darkMode = require('./dark-mode');

// Initialize Turbo (successor to Turbolinks) for instant navigation
Turbo.start();

// Initialize mobile nav drawer
drawer();

// Initialize dark mode toggle
const { enableThemeSwitch } = document.documentElement.dataset;

if (enableThemeSwitch) {
  darkMode();
}
