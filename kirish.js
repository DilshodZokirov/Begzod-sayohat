const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginMessage = document.getElementById('loginMessage');
const loginScreen = document.getElementById('loginScreen');
const projectContent = document.getElementById('projectContent');
const welcomeBar = document.getElementById('welcomeBar');
const welcomeName = document.getElementById('welcomeName');

function extractNameFromEmail(email) {
  const localPart = email.split('@')[0] || 'Sayohatchi';
  return localPart
    .replace(/[._\d]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ') || 'Sayohatchi';
}

function showProjectPage(userEmail) {
  const name = extractNameFromEmail(userEmail);
  welcomeName.textContent = name;
  loginScreen.hidden = true;
  projectContent.hidden = false;
  welcomeBar.hidden = false;
  loginMessage.textContent = '';
  localStorage.setItem('sayohatUser', userEmail);
}
function showLoginPage() {
  loginScreen.hidden = false;
  projectContent.hidden = true;
  welcomeBar.hidden = true;
  loginPassword.value = '';
  loginMessage.textContent = 'Iltimos, tizimga qayta kiring.';
  loginMessage.style.color = '#f3f7ff';
  localStorage.removeItem('sayohatUser');
}

function validateLoginInput(email, password) {
  if (!email || !password) {
    return 'Email va parol kiriting.';
  }
  if (!email.includes('@') || !email.includes('.')) {
    return 'Iltimos haqiqiy email kiriting.';
  }
  if (password.length < 4) {
    return 'Parol kamida 4 belgidan iborat bo‘lishi kerak.';
  }
  return '';
}

function startProjectFunctions() {
  const localUser = localStorage.getItem('sayohatUser');
  if (localUser) {
    showProjectPage(localUser);
  }
}

function displayLoginMessage(text, isError = false) {
  loginMessage.textContent = text;
  loginMessage.style.color = isError ? '#ff6b6b' : '#a5f3fc';
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  const error = validateLoginInput(email, password);
  if (error) {
    displayLoginMessage(error, true);
    return;
  }

  displayLoginMessage('Kirish muvaffaqiyatli. Loyihani ochyapmiz...', false);
  setTimeout(() => {
    showProjectPage(email);
  }, 500);
}

function addProjectShortcuts() {
  const cardLinks = document.querySelectorAll('.card');
  cardLinks.forEach((card) => {
    card.addEventListener('mouseover', () => {
      card.style.transform = 'scale(1.02)';
    });
    card.addEventListener('mouseout', () => {
      card.style.transform = '';
    });
  });
}

function initializeLoginPage() {
  loginForm?.addEventListener('submit', handleLoginSubmit);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !projectContent.hidden) {
      return;
    }
  });
  addProjectShortcuts();
  startProjectFunctions();
}

initializeLoginPage();

// Demo playback: highlight header button, auto-type email/password and submit
const demoLoginBtn = document.getElementById('demoLoginBtn');

function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

function highlightEl(el, ms = 800) {
  if (!el) return;
  el.classList.add('highlight');
  setTimeout(() => el.classList.remove('highlight'), ms);
}

async function typeText(el, text, delay = 80) {
  el.focus();
  el.value = '';
  for (let i = 0; i < text.length; i++) {
    el.value += text[i];
    await sleep(delay);
  }
}

async function playDemo() {
  try {
    // highlight demo button
    highlightEl(demoLoginBtn, 900);
    await sleep(900);

    // click demo button to focus login
    demoLoginBtn?.click();
    await sleep(300);

    // auto-type email and password
    await typeText(loginEmail, 'test.user@example.com', 60);
    await sleep(300);
    await typeText(loginPassword, 'demo1234', 80);
    await sleep(400);

    // submit form programmatically
    loginForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  } catch (e) {
    console.error('Demo error', e);
  }
}

// start demo automatically when user not signed in
if (!localStorage.getItem('sayohatUser')) {
  setTimeout(() => {
    playDemo();
  }, 1200);
}

// clicking demo button will replay demo
demoLoginBtn?.addEventListener('click', (e) => {
  // if user holds Alt while clicking, replay demo
  if (e.altKey) playDemo();
});
