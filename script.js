// Theme Toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('theme-toggle');
  const body = document.body;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.dataset.theme = savedTheme;
    toggleButton.textContent = savedTheme === 'dark' ? '🌞' : '🌙';
  }

  toggleButton.addEventListener('click', () => {
    const isDark = body.dataset.theme === 'dark';
    body.dataset.theme = isDark ? 'light' : 'dark';
    toggleButton.textContent = isDark ? '🌙' : '🌞';
    localStorage.setItem('theme', body.dataset.theme);
  });
});
