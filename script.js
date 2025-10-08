/* script.js — progressive enhancements, install prompt and theme toggle */
'use strict';


const UI = (() => {
// Cache DOM refs
const refs = {
installBtn: () => document.getElementById('install-btn'),
themeToggle: () => document.getElementById('theme-toggle'),
year: () => document.getElementById('year')
};


// Initialize UI state
function init() {
// set copyright year
if (refs.year()) refs.year().textContent = new Date().getFullYear();


// theme setup
applySavedTheme();
refs.themeToggle().addEventListener('click', toggleTheme);


// a11y: keyboard focus styles when using keyboard
document.addEventListener('keydown', (e) => {
if (e.key === 'Tab') document.documentElement.classList.add('user-is-tabbing');
});
}


// Theme functions
function applySavedTheme() {
const stored = localStorage.getItem('delicias-theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const theme = stored || (prefersDark ? 'dark' : 'light');
setTheme(theme);
}


function setTheme(theme) {
document.documentElement.setAttribute('data-theme', theme);
const btn = refs.themeToggle();
if (btn) {
btn.setAttribute('aria-pressed', theme === 'dark');
btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
localStorage.setItem('delicias-theme', theme);
}


function toggleTheme() {
const current = document.documentElement.getAttribute('data-theme') || 'light';
setTheme(current === 'dark' ? 'light' : 'dark');
}


return { init, refs };
})();


// PWA Install prompt handling (best-effort)
const PWA = (() => {
let deferredPrompt = null;
});