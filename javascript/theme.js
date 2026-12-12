(() => {
  const themeKey = 'rtu-portal-theme';
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(themeKey);
  let theme = savedTheme === 'dark' ? 'dark' : 'light';
  const header = document.querySelector('.guide-heading-title');

  if (!header) return;

  const button = document.createElement('button');
  const icon = document.createElement('span');

  button.type = 'button';
  button.className = 'theme-toggle';
  icon.className = 'material-icons';
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);

  const helpButton = header.querySelector('.guide-help');
  header.insertBefore(button, helpButton);

  function applyTheme() {
    root.dataset.theme = theme;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
  }

  button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(themeKey, theme);
    applyTheme();
  });

  applyTheme();
})();