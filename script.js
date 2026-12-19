const heroCard = document.getElementById('heroCard');
const heroCardLabel = document.getElementById('heroCardLabel');
const heroCardTitle = document.getElementById('heroCardTitle');
const heroCardList = document.getElementById('heroCardList');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const placeModalOverlay = document.getElementById('placeModalOverlay');
const modalClose = document.getElementById('modalClose');
const modalMainImage = document.getElementById('modalMainImage');
const modalThumbs = document.getElementById('modalThumbs');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalBackButton = document.getElementById('modalBack');
const modalRouteButton = document.getElementById('modalRoute');
const modalTaxiButton = document.getElementById('modalTaxi');
const infoCards = document.querySelectorAll('.info-card');

const offers = [
  {
    label: 'Bugungi taklif',
    title: 'Orol dengizi safari',
    items: [
      '3 kunlik yo\u2019lovchi komforti',
      'Har kuni yangi manzil',
      '24/7 qo\u2019llab-quvvatlash'
    ]
  },
  {
    label: 'Yangi marshrut',
    title: 'Samarqanddan Shahrisabzgacha',
    items: [
      'Zamonaviy avtobus xizmati',
      'Muzey va tarixiy manzillar',
      'Mahalliy taomlar va ekskursiyalar'
    ]
  },
  {
    label: 'Sevimli tur',
    title: 'Buxoro va Xiva bo\u2019ylab',
    items: [
      'Klassik 2-kunlik sayohat',
      'Gid bilan ekskursiya',
      'Qulay mehmonxona tanlovi'
    ]
  },
  {
    label: 'Tabiat taklifi',
    title: 'Chimgan va Qorako\u2019l',
    items: [
      'Dam olish va fotosessiya',
      'Tabiatga yaqin manzil',
      'Kechasi chiroyli manzara'
    ]
  }
];

let index = 0;

function renderOffer() {
  if (!heroCard || !heroCardLabel || !heroCardTitle || !heroCardList) return;

  const offer = offers[index];
  heroCardLabel.textContent = offer.label;
  heroCardTitle.textContent = offer.title;
  heroCardList.innerHTML = offer.items.map(item => `<li>${item}</li>`).join('');
  heroCard.className = `hero-card variant-${index + 1}`;
  index = (index + 1) % offers.length;
}

if (heroCard) {
  heroCard.addEventListener('click', renderOffer);
  heroCard.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      renderOffer();
    }
  });
  renderOffer();
}

let activeRoute = '';
let activeTaxi = '';
let activeImages = [];
let activeImageIndex = 0;

function closeModal() {
  if (placeModalOverlay) {
    placeModalOverlay.hidden = true;
    document.body.style.overflow = '';
  }
}

function openModal(card) {
  if (!placeModalOverlay || !modalTitle || !modalDescription || !modalMainImage || !modalThumbs) return;

  const title = card.dataset.title || 'Sayohat manzili';
  const description = card.dataset.description || 'Bu joy haqida batafsil ma’lumot';
  const images = (card.dataset.images || '').split(',').filter(Boolean);
  activeImages = images;
  activeRoute = card.dataset.route || title;
  activeTaxi = card.dataset.taxi || '+998901234567';
  activeImageIndex = 0;

  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modalMainImage.src = images[0] || '';
  modalMainImage.alt = title;

  modalThumbs.innerHTML = images.map((image, index) => `
    <button class="thumb-btn ${index === 0 ? 'active' : ''}" type="button" data-index="${index}" aria-label="Rasm ${index + 1}">
      <img src="${image}" alt="${title} ${index + 1}">
    </button>
  `).join('');

  placeModalOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
}

function setActiveImage(index) {
  if (!modalMainImage || !modalThumbs) return;
  activeImageIndex = index;
  modalMainImage.src = activeImages[index] || '';
  modalMainImage.alt = modalTitle.textContent;

  modalThumbs.querySelectorAll('.thumb-btn').forEach((button, buttonIndex) => {
    button.classList.toggle('active', buttonIndex === index);
  });
}

if (placeModalOverlay) {
  placeModalOverlay.addEventListener('click', (event) => {
    if (event.target === placeModalOverlay) closeModal();
  });
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modalBackButton) {
  modalBackButton.addEventListener('click', closeModal);
}

if (modalRouteButton) {
  modalRouteButton.addEventListener('click', () => {
    if (!window.SayohatAccount.requireLogin()) return;

    const query = encodeURIComponent(activeRoute || 'O‘zbekiston sayohat');
    window.SayohatAccount.recordActivity('Marshrut xaritasi ochildi', activeRoute);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener,noreferrer');
  });
}

if (modalTaxiButton) {
  modalTaxiButton.addEventListener('click', () => {
    if (!window.SayohatAccount.requireLogin()) return;

    window.SayohatAccount.recordActivity('Taksi chaqirildi', modalTitle?.textContent || '');
    window.location.href = `tel:${activeTaxi}`;
  });
}

if (modalThumbs) {
  modalThumbs.addEventListener('click', (event) => {
    const button = event.target.closest('.thumb-btn');
    if (button) {
      setActiveImage(Number(button.dataset.index));
    }
  });
}

infoCards.forEach((card) => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openModal(card);
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && placeModalOverlay && !placeModalOverlay.hidden) {
    closeModal();
  }
});

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!(await window.SayohatAccount.requireLogin())) return;

    const formData = new FormData(contactForm);
    const name = formData.get('name')?.toString().trim() || 'Mijoz';
    formMessage.textContent = `${name}, xabaringiz qabul qilindi. Tez orada siz bilan bog'lanamiz!`;
    window.SayohatAccount.recordActivity('Murojaat yubordi');
    contactForm.reset();
  });
}

const authOverlay = document.getElementById('authOverlay');
const authOpenBtn = document.getElementById('authOpenBtn');
const authLoginBtn = document.getElementById('authLoginBtn');
const authUserBtn = document.getElementById('authUserBtn');
const authCloseBtn = document.getElementById('authCloseBtn');
const authTitle = document.getElementById('authTitle');
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const registerMessage = document.getElementById('registerMessage');
const loginMessage = document.getElementById('loginMessage');
const authTabs = document.querySelectorAll('.auth-tab');

function getPostAuthDestination() {
  const returnPath = sessionStorage.getItem('sayohatReturnPath');
  sessionStorage.removeItem('sayohatReturnPath');
  return returnPath && returnPath.startsWith('/') && !returnPath.startsWith('//')
    ? returnPath
    : 'kirish.html';
}

function setAuthMessage(element, text, success = false) {
  element.textContent = text;
  element.classList.toggle('success', success);
}

function openAuth(mode = 'register') {
  if (!authOverlay) return;
  switchAuthMode(mode);
  authOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
  const activeForm = mode === 'login' ? loginForm : registerForm;
  setTimeout(() => activeForm?.querySelector('input')?.focus(), 50);
}

function closeAuth() {
  if (!authOverlay) return;
  authOverlay.hidden = true;
  document.body.style.overflow = '';
  setAuthMessage(registerMessage, '');
  setAuthMessage(loginMessage, '');
}

function switchAuthMode(mode) {
  const isLogin = mode === 'login';
  authTabs.forEach((tab) => {
    const active = tab.dataset.authMode === mode;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  registerForm.hidden = isLogin;
  loginForm.hidden = !isLogin;
  authTitle.textContent = isLogin
    ? 'Hisobingizga kiring'
    : 'Sayohatchi akkauntini yarating';
}

function updateAuthHeader() {
  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem('sayohatCurrentUser') || 'null');
  } catch (error) {
    console.error(error);
  }
  if (!authOpenBtn || !authUserBtn) return;

  if (currentUser) {
    authOpenBtn.hidden = true;
    authLoginBtn.hidden = true;
    authUserBtn.hidden = false;
    authUserBtn.textContent = `${currentUser.name} | Profil`;
  } else {
    authOpenBtn.hidden = false;
    authLoginBtn.hidden = false;
    authUserBtn.hidden = true;
  }
}

if (authOpenBtn) authOpenBtn.addEventListener('click', () => openAuth('register'));
if (authLoginBtn) authLoginBtn.addEventListener('click', () => openAuth('login'));
if (authCloseBtn) authCloseBtn.addEventListener('click', closeAuth);

if (authOverlay) {
  authOverlay.addEventListener('click', (event) => {
    if (event.target === authOverlay) closeAuth();
  });
}

authTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchAuthMode(tab.dataset.authMode));
});

if (registerForm) {
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(registerForm);
    const name = formData.get('name')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim().toLowerCase() || '';
    const password = formData.get('password')?.toString() || '';
    const passwordConfirm = formData.get('passwordConfirm')?.toString() || '';

    if (name.length < 2) {
      setAuthMessage(registerMessage, 'Iltimos, ism familiyangizni kiriting.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setAuthMessage(registerMessage, 'Haqiqiy email manzil kiriting.');
      return;
    }
    if (password.length < 6) {
      setAuthMessage(registerMessage, 'Parol kamida 6 belgidan iborat bo‘lishi kerak.');
      return;
    }
    if (password !== passwordConfirm) {
      setAuthMessage(registerMessage, 'Parollar bir xil emas.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('sayohatUsers') || '[]');
    if (users.some((user) => user.email === email)) {
      setAuthMessage(registerMessage, 'Bu email bilan allaqachon hisob bor.');
      return;
    }

    const user = { name, email, password, role: 'user' };
    users.push(user);
    localStorage.setItem('sayohatUsers', JSON.stringify(users));
    localStorage.setItem('sayohatCurrentUser', JSON.stringify({ name, email, role: 'user' }));
    localStorage.setItem('sayohatUser', email);
    setAuthMessage(registerMessage, 'Ro‘yxatdan o‘tish muvaffaqiyatli!', true);
    updateAuthHeader();
    setTimeout(() => {
      closeAuth();
      window.location.href = getPostAuthDestination();
    }, 700);
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    const email = formData.get('email')?.toString().trim().toLowerCase() || '';
    const password = formData.get('password')?.toString() || '';
    const users = JSON.parse(localStorage.getItem('sayohatUsers') || '[]');
    const user = users.find((item) => item.email === email && item.password === password);
    if (!user) {
      setAuthMessage(loginMessage, 'Email yoki parol noto‘g‘ri.');
      return;
    }
    localStorage.setItem('sayohatCurrentUser', JSON.stringify({
      name: user.name,
      email: user.email,
      role: user.role
    }));
    localStorage.setItem('sayohatUser', user.email);
    setAuthMessage(loginMessage, 'Kirish muvaffaqiyatli!', true);
    updateAuthHeader();
    setTimeout(() => {
      closeAuth();
      window.location.href = getPostAuthDestination();
    }, 500);
  });
}

if (authUserBtn) {
  authUserBtn.addEventListener('click', () => {
    window.location.href = 'profile.html';
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && authOverlay && !authOverlay.hidden) closeAuth();
});

updateAuthHeader();

const requestedAuthMode = new URLSearchParams(window.location.search).get('auth');
if (requestedAuthMode === 'login' || requestedAuthMode === 'register') {
  openAuth(requestedAuthMode);
}

const publicTestimonials = document.getElementById('publicTestimonials');
const testimonialForm = document.getElementById('testimonialForm');
const testimonialText = document.getElementById('testimonialText');
const testimonialMessage = document.getElementById('testimonialMessage');

async function loadPublicTestimonials() {
  if (!publicTestimonials) return;
  let comments = [];
  try {
    comments = JSON.parse(localStorage.getItem('sayohatTestimonials') || '[]');
  } catch (error) {
    comments = [];
  }
  const approved = comments.filter((item) => item.status === 'approved');
  if (!approved.length) return;

  publicTestimonials.replaceChildren();
  approved.slice().reverse().slice(0, 6).forEach((item) => {
    const card = document.createElement('div');
    card.className = 'review-card';
    const text = document.createElement('p');
    text.textContent = `“${item.text}”`;
    const author = document.createElement('h4');
    author.textContent = `— ${item.name}`;
    card.append(text, author);
    publicTestimonials.appendChild(card);
  });
}

testimonialForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('sayohatCurrentUser') || 'null');
  } catch (error) {
    user = null;
  }

  if (!user) {
    sessionStorage.setItem(
      'sayohatReturnPath',
      `${window.location.pathname}${window.location.search}${window.location.hash}`
    );
    openAuth('register');
    return;
  }

  const text = testimonialText.value.trim();
  if (text.length < 2) {
    testimonialMessage.textContent = 'Izoh kamida 2 belgidan iborat bo‘lsin.';
    return;
  }
  let comments = [];
  try {
    comments = JSON.parse(localStorage.getItem('sayohatTestimonials') || '[]');
  } catch (error) {
    comments = [];
  }
  const status = localStorage.getItem('sayohatAutoApprove') === '1'
    ? 'approved'
    : 'pending';
  comments.push({
    id: Date.now(),
    name: user.name,
    email: user.email,
    text,
    status,
    createdAt: Date.now()
  });
  localStorage.setItem('sayohatTestimonials', JSON.stringify(comments));
  testimonialMessage.textContent = status === 'approved'
    ? 'Izohingiz avtomatik tasdiqlandi.'
    : 'Izohingiz tekshiruvga yuborildi.';
  testimonialForm.reset();
  loadPublicTestimonials();
});

loadPublicTestimonials();
