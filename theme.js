(() => {
  const key = 'theme';
  let saved = 'light';
  try { saved = localStorage.getItem(key) || 'light'; } catch (_) {}

  const findButton = () =>
    document.getElementById('themeToggle') ||
    document.getElementById('siteThemeToggle');

  const apply = (theme) => {
    document.body.classList.toggle('dark', theme === 'dark');
    const button = findButton();
    if (button) {
      button.textContent = theme === 'dark' ? '☀️' : '🌙';
      button.setAttribute('aria-label', theme === 'dark' ? 'Kunduzgi rejimga o‘tish' : 'Tungi rejimga o‘tish');
      button.setAttribute('title', theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim');
    }
  };

  const init = () => {
    let button = findButton();

    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.id = 'siteThemeToggle';
      button.className = 'theme-toggle';
      button.textContent = '🌙';

      // Put the control inside the page navigation, not in a floating corner.
      const placement =
        document.querySelector('.nav-actions') ||
        document.querySelector('.nav-links') ||
        document.querySelector('header nav') ||
        document.querySelector('header');

      (placement || document.body).appendChild(button);
    }

    apply(saved);

    button.addEventListener('click', () => {
      const next = document.body.classList.contains('dark') ? 'light' : 'dark';
      try { localStorage.setItem(key, next); } catch (_) {}
      apply(next);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();