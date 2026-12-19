(() => {
  const key = 'theme';
  let saved = 'light';
  try { saved = localStorage.getItem(key) || 'light'; } catch (_) {}
  const apply = (theme) => {
    document.body.classList.toggle('dark', theme === 'dark');
    const button = document.getElementById('themeToggle') || document.getElementById('siteThemeToggle');
    if (button) {
      button.textContent = theme === 'dark' ? '☀️' : '🌙';
      button.setAttribute('aria-label', theme === 'dark' ? 'Kunduzgi rejimga o‘tish' : 'Tungi rejimga o‘tish');
      button.setAttribute('title', theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim');
    }
  };
  const getButton = () => {
    let button = document.getElementById('themeToggle');
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.id = 'siteThemeToggle';
      button.className = 'theme-toggle';
      button.textContent = '🌙';
      button.setAttribute('aria-label', 'Tungi rejimga o‘tish');
      button.title = 'Tungi rejim';
      document.body.appendChild(button);
      button.addEventListener('click', () => {
        const next = document.body.classList.contains('dark') ? 'light' : 'dark';
        try { localStorage.setItem(key, next); } catch (_) {}
        apply(next);
      });
    } else {
      button.addEventListener('click', () => {
        // main.js handles the existing button; persist its resulting state.
        setTimeout(() => {
          const next = document.body.classList.contains('dark') ? 'dark' : 'light';
          try { localStorage.setItem(key, next); } catch (_) {}
          apply(next);
        }, 0);
      });
    }
  };
  const init = () => { apply(saved); getButton(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();