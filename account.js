const OWNER_EMAIL = 'surayyohon8@gmail.com';

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function getRegisteredUsers() {
  const users = readJson('sayohatUsers', []);
  if (!Array.isArray(users)) return [];
  return users;
}

function ensureDemoUsers() {
  const users = getRegisteredUsers();
  let changed = false;

  if (!users.some((user) => user.email === OWNER_EMAIL)) {
    users.unshift({
      name: 'Sayt egasi',
      email: OWNER_EMAIL,
      password: 'A.B.2012',
      role: 'admin'
    });
    changed = true;
  } else {
    users.find((user) => user.email === OWNER_EMAIL).role = 'admin';
  }

  const bots = [
    { name: 'Moderator Bot 1', email: 'bot1@mytourist.uz', password: 'bot1234', role: 'admin' },
    { name: 'Moderator Bot 2', email: 'bot2@mytourist.uz', password: 'bot1234', role: 'admin' },
    { name: 'Moderator Bot 3', email: 'bot3@mytourist.uz', password: 'bot1234', role: 'user' }
  ];
  bots.forEach((bot) => {
    if (!users.some((user) => user.email === bot.email)) {
      users.push(bot);
      changed = true;
    }
  });

  if (changed) localStorage.setItem('sayohatUsers', JSON.stringify(users));
  return users;
}

function getCurrentAccount() {
  try {
    const user = JSON.parse(localStorage.getItem('sayohatCurrentUser') || 'null');
    if (!user?.email) return null;
    const registered = ensureDemoUsers().find(
      (item) => item.email.toLowerCase() === user.email.toLowerCase()
    );
    if (!registered) return null;
    return {
      name: registered.name,
      email: registered.email,
      role: registered.role
    };
  } catch (error) {
    return null;
  }
}

async function requireLogin() {
  const user = getCurrentAccount();
  if (user) return user;
  sessionStorage.setItem(
    'sayohatReturnPath',
    `${window.location.pathname}${window.location.search}${window.location.hash}`
  );
  window.location.href = 'index.html?auth=register';
  return null;
}

function recordActivity() {
  return true;
}

ensureDemoUsers();

window.SayohatAccount = {
  getCurrentAccount,
  requireLogin,
  getRegisteredUsers: ensureDemoUsers,
  readJson,
  recordActivity
};

document.querySelectorAll('.cards-grid .card').forEach((card) => {
  const title = card.querySelector('.card-title')?.textContent.trim();
  if (!title) return;
  card.href = `main.html?region=${encodeURIComponent(title)}`;
});

async function initProfile() {
  const profileContent = document.getElementById('profileContent');
  if (!profileContent) return;

  const user = getCurrentAccount();
  if (!user) {
    document.getElementById('profileRequired').hidden = false;
    return;
  }

  profileContent.hidden = false;
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileEmail').textContent = user.email;
  document.getElementById('routesSection').hidden = false;
  document.getElementById('favoritesSection').hidden = false;

  renderProfileLists(user.email);

  if (user.role === 'admin') {
    document.getElementById('adminPanel').hidden = false;
    renderAdminPanel();
  }
}

function renderProfileLists(email) {
  const routes = readJson(`sayohatRecentRoutes:${email}`, []);
  const routesContainer = document.getElementById('recentRoutes');
  routesContainer?.replaceChildren();
  routes.forEach((route) => {
    const item = document.createElement('article');
    item.className = 'profile-item';
    const title = document.createElement('h3');
    title.textContent = route.title || 'Sayohat yo‘nalishi';
    const description = document.createElement('p');
    description.textContent = route.description || '';
    item.append(title, description);
    routesContainer.appendChild(item);
  });
  document.getElementById('emptyRoutes').hidden = routes.length > 0;

  const favorites = readJson(`sayohatFavorites:${email}`, []);
  const favoritesContainer = document.getElementById('favoritePlaces');
  favoritesContainer?.replaceChildren();
  favorites.forEach((place) => {
    const item = document.createElement('article');
    item.className = 'profile-item';
    const title = document.createElement('h3');
    title.textContent = place;
    item.appendChild(title);
    favoritesContainer.appendChild(item);
  });
  document.getElementById('emptyFavorites').hidden = favorites.length > 0;
}

function renderAdminPanel() {
  const users = ensureDemoUsers();
  document.getElementById('adminUserCount')?.replaceChildren();
  const userCount = document.getElementById('adminUserCount');
  if (userCount) userCount.textContent = String(users.length);

  const usersList = document.getElementById('adminUsers');
  usersList?.replaceChildren();
  users.forEach((user) => {
    if (!usersList) return;
    const row = document.createElement('article');
    row.className = 'admin-row';
    const identity = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = user.name;
    const email = document.createElement('span');
    email.textContent = user.email;
    identity.append(name, email);
    const role = document.createElement('span');
    role.className = 'admin-role';
    role.textContent = user.role === 'admin' ? 'Admin' : 'Foydalanuvchi';
    row.append(identity, role);

    if (user.email !== OWNER_EMAIL) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ghost-btn';
      button.textContent = user.role === 'admin' ? 'Adminlikni olish' : 'Admin qilish';
      button.addEventListener('click', () => {
        const latest = ensureDemoUsers();
        const target = latest.find((item) => item.email === user.email);
        if (target) target.role = target.role === 'admin' ? 'user' : 'admin';
        localStorage.setItem('sayohatUsers', JSON.stringify(latest));
        renderAdminPanel();
      });
      row.appendChild(button);
    }
    usersList.appendChild(row);
  });

  const toggle = document.getElementById('autoApproveToggle');
  if (toggle) {
    toggle.checked = localStorage.getItem('sayohatAutoApprove') === '1';
    toggle.onchange = () => {
      localStorage.setItem('sayohatAutoApprove', toggle.checked ? '1' : '0');
    };
  }
  renderModeration();
}

function renderModeration() {
  const comments = readJson('sayohatTestimonials', []);
  const container = document.getElementById('testimonialModeration');
  if (!container) return;
  container.replaceChildren();
  const pending = comments.filter((item) => item.status === 'pending');

  pending.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'admin-row testimonial-moderation-row';
    const content = document.createElement('div');
    const author = document.createElement('strong');
    author.textContent = item.name;
    const email = document.createElement('span');
    email.textContent = item.email;
    const text = document.createElement('p');
    text.textContent = item.text;
    content.append(author, email, text);

    const actions = document.createElement('div');
    actions.className = 'moderation-actions';
    const approve = document.createElement('button');
    approve.type = 'button';
    approve.className = 'hero-btn';
    approve.textContent = 'Tasdiqlash';
    approve.onclick = () => updateCommentStatus(item.id, 'approved');
    const reject = document.createElement('button');
    reject.type = 'button';
    reject.className = 'hero-btn secondary';
    reject.textContent = 'Rad etish';
    reject.onclick = () => updateCommentStatus(item.id, 'rejected');
    actions.append(approve, reject);
    row.append(content, actions);
    container.appendChild(row);
  });
  document.getElementById('emptyModeration').hidden = pending.length > 0;
}

function updateCommentStatus(id, status) {
  const comments = readJson('sayohatTestimonials', []);
  const target = comments.find((item) => item.id === id);
  if (target) target.status = status;
  localStorage.setItem('sayohatTestimonials', JSON.stringify(comments));
  renderModeration();
}

document.getElementById('logoutBtn')?.addEventListener('click', () => {
  localStorage.removeItem('sayohatCurrentUser');
  localStorage.removeItem('sayohatUser');
  window.location.href = 'index.html';
});

initProfile();
