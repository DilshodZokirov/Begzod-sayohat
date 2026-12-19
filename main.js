const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
const favoriteButtons = document.querySelectorAll('.favorite-btn');
const faqItems = document.querySelectorAll('.faq-item');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
const themeToggle = document.getElementById('themeToggle');
const planBtn = document.getElementById('planBtn');
const tripDays = document.getElementById('tripDays');
const tripStyle = document.getElementById('tripStyle');
const tripBudget = document.getElementById('tripBudget');
const tripPriceLevel = document.getElementById('tripPriceLevel');
const plannerOutput = document.getElementById('plannerOutput');
const modalOverlay = document.getElementById('placeModalOverlay');
const modalClose = document.getElementById('modalClose');
const modalMainImage = document.getElementById('modalMainImage');
const modalThumbs = document.getElementById('modalThumbs');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalBackButton = document.getElementById('modalBack');
const modalRouteButton = document.getElementById('modalRoute');
const modalTaxiButton = document.getElementById('modalTaxi');

let activeFilter = 'all';
let activeSearch = '';

const placeImageSets = {
  'Toshkent metropoliteni': [
    'https://upload.wikimedia.org/wikipedia/commons/e/e6/Tashkent_metro_map.svg',
    'https://cdn.uza.uz/2026/02/04/12/08/TA2iHWdEgg63kYc9e8lFafQcYzA6effq_normal.jpg',
    'https://meros.uz/upload/2017/02/d0242e844cda09ce0371946dc71f4fd4-large.jpg',
    'https://www.gazeta.uz/media/img/2026/01/09o3qa6c5sti5q8LSGz17678847493020_l.webp'
  ],
  'O‘zbek oshxonasi': [
    'https://zira.uz/wp-content/uploads/2019/10/sup-s-nutom-1024x683.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9QNui2hcaZ8OJ0-st7EXrcMiJLxYve_qST85MEU6vPe9p-TcTVCcxgDc4&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4FXvICwTIy4UXu36x5Wscufso86YC_LTq5aAFeeNkQrsfTOV5dPPfPt6M&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKeEJQ0FP7HbeB8_ISbksDWHj0f3ZRpTMUK-gDRK7QCm9wRBSPvJQhCgQ&s=10'
  ],
  'Bukhara taomlari': [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzhVyAe0T8BZ-T0c2AMOUn79GBax4_F2HYg4NKR6LKNKPc5npdZqEb44c&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_XLwo_HLBAn8-DGD5STMJirAQ23X-kUffvh9YGwDFdoya9PigTwsBmQ4&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGFd4GNgmf0ZGSIC8WuikDPg_T35LViKtfeIb_mCClR6209n1XAnyNJqY&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Db3RjVRG4t_VosI2o4Cw34gQIOmPnS0iKUdDiN5s74K4LhLlDxVnPnE&s=10'
  ],
  'Tashkent City Mall': [
    'https://upload.wikimedia.org/wikipedia/commons/c/c8/Minnikhanov_on_Vladimir_Putin%27s_state_visit_to_Uzbekistan_%282024-05-27%29_01.jpg',
    'https://data.daryo.uz/media/2024/02/29/img_3981-2048x1536-NENiqTUS.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVjjFnm8GnvjGYYiI7xYt6kB24hb9uHYNzqT2P7-UWwVaVsSokSBuTNOw4&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnFyyDKbKK24QqEWOy5tRLUCXEjHBKjtnOnj9y5VEltPiqqZupJfpu6jnT&s=10'
  ],
  'Magic City': [
    'https://www.afisha.uz/uploads/media/2025/03/a6fb84d8c8996438d157cb8060439330.jpg',
    'https://mdktravel.com/uploads/images/places/org/f2SonmNap12I.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRZDsSn__1upF71k6dR52ph5I6I4uCckz5mlaL5vFnUCKx2-WmiNDjQWQ&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfuKsRdeAYgwopezoVyASWilqI4jgaum9Hp13wcgNvuZovSyYdG8Z5ohdg&s=10'
  ],
  'Islom sivilizatsiyasi markazi': [
    'https://api.dunyo.info/public/uploads/files/1766384660706_9ijsob2864.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFzhDFAtlG3CW8lSI5iJ-hDSVPWBiVur-wk2qkTvEQvb-sUWaZkK2vjCCC&s=10',
    'https://www.afisha.uz/uploads/media/2026/03/ad7807c0a272383e955b6d96371c7db9_m.webp',
    'https://i.ytimg.com/vi/SyYO9Rwlvv0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCyObKUeafD4kPcR7bhC8ZXrgpN9w'
  ],
  'G\'alaba bog\'i': [
    'https://i.ytimg.com/vi/M0lqfs-qKyw/maxresdefault.jpg',
    'https://avatars.mds.yandex.net/get-altay/10700095/2a0000018b1efa28448e1ef83634c8e5c597/L_height',
    'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=900&q=80',
    'https://cdn.beta.qalampir.uz/uploads/ov/f_fVB0X1uqtZC3wInvlXCKDKSjmDSiF6.jpg'
  ],
  'Shahar bo\'ylab avtobusda sayohat': [
    'https://cdn1.img.sputniknews.uz/img/07e9/05/0e/49346809_160:0:1120:960_1920x0_80_0_0_a1ce7b6d78d87cbf5aefe4b2e7cf8582.jpg',
    'https://yuz.uz/imageproxy/980x/https://yuz.uz/file/news/31dc386004396a70c662d169b50ceabe.jpg',
    'https://www.uzdaily.uz/media/filer_public/f4/e4/f4e47511-0a33-4e5f-93cc-1a0060f78353/buhoroavto2904_20260613103350.webp',
    'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/09/f0/27/1a.jpg'
  ],
  'Humson': [
    'https://r-express.ru/imagecache/822_400/2939/20.png',
    'https://www.uzdaily.uz/media/filer_public/8b/41/8b41af9e-dd63-460e-8452-897774063cf9/humsonbuloq_20260613101634.webp',
    'https://uz.humsonbuloq.uz/d/photo_2018-06-07_15-15-15.jpg',
    'https://cdn.worldota.net/t/640x400/content/3f/ac/3fac8f6c30ff90151133fbf056a76de3f4f7d7a9.JPEG'
  ],
  'Chorvoq': [
    'https://anons-backend.alex-its.uz/storage/photos/shares/uploads/2021/06/08/chorvoq-oromgohi_jIXdXLJ.png',
    'https://avatars.mds.yandex.net/i?id=0411b4ff7523704e0d8fc985794e51e4c0ffc1c5-5342409-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=89e5399eff3c35140ca56dd865caf19570ad1010-4748118-images-thumbs&n=13',
    'https://www.centralasia-travel.com/upload/tiles/charvak_piramidi-08.jpg'
  ],
  'Bochka': [
    'https://avatars.mds.yandex.net/get-altay/4824927/2a000001810562cff937d654314ef8b9ca6a/orig',
    'https://i.ytimg.com/vi/W-TiYrBTKcY/hqdefault.jpg',
    'https://avatars.mds.yandex.net/get-vthumb/4439030/5556463a022015c65b4801a6cabb6e65/800x450',
    'https://i.ytimg.com/vi/PTHJ-3OG2Us/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AHUBoAC4AOKAgwIABABGHIgUSgyMA8=&rs=AOn4CLAAqbTBjpv_tX8jWD2EuBCpGL2t3w'
  ],
  'Yusuv hona': [
    'https://frankfurt.apollo.olxcdn.com/v1/files/lr6npdnyqlbb-UZ/image;s=1000x700',
    'https://frankfurt.apollo.olxcdn.com/v1/files/46lq1al9mban1-UZ/image;s=643x359;q=50',
    'https://like-house-yusufkhona-uz-110710.nochi.com/data/Photos/OriginalPhoto/13998/1399801/1399801994/Like-House-Villa-Yusufkhona-Exterior.JPEG',
    'https://bronla.uz/media/__sized__/CountryHouse/785/Images/e0f8f7a5-52cc-4363-8ca2-c80e1157d915-thumbnail-600x600-70.webp'
  ],
  'Chinor kent': [
    'https://avatars.mds.yandex.net/get-altay/217470/2a00000184e83f71380900446df4e7961df5/XXL_height',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/18/24/36/caption.jpg?w=1200',
    'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/687691/RWnlr6uGeYUAxu7RcLgQg.jpg',
    'https://i2023.otzovik.com/2023/11/09/15410964/img/2262078_3516495.jpeg'
  ],
  'Piramida': [
    'https://anons-backend.alex-its.uz/storage/photos/shares/uploads/2021/06/08/chorvoq-oromgohi_jIXdXLJ.png',
    'https://pagetour.org/tashkent/char/piramidy_charvak33.jpg',
    'https://avatars.mds.yandex.net/get-altay/3511135/2a00000178885ba60f237584c2fadead0873/orig',
    'https://img.avs.io/psgr/shutterstock_2390898093_03814d20b9?rs=fill%3A3840%3A2561%3A0'
  ],
  'Akvapark': [
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/ab/4e/05/main-photo.jpg?w=1200',
    'https://www.afisha.uz/sp/13386340/img/tild6632-3837-4737-b561-373133356264___.jpg',
    'https://www.afisha.uz/sp/49717771/img/tild6363-3431-4733-a632-333839656433__d39lfragia.jpg',
    'https://www.centralasia-travel.com/upload/photos/8573.jpg'
  ],
  'Chorsu ovqat bozori': [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmrx-M-W8isf5XNeb0C_wZsgreV-2XlLiIjbvLanrluxZ_nNkdSlOx_Dg&s=10',
    'https://www.gazeta.uz/sp/30897748/img/tild3664-6235-4735-a231-336432663362___mg_2491.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx50xGcbgXeamBMbcBkDt1-H-8itxcFKnP84vtqlKvRRUU5H8pH5sEHah6&s=10',
    'https://www.gazeta.uz/sp/30897748/img/tild3030-3361-4661-a538-383736353335___mg_2530.jpg'
  ],
  'Tarnov restorani': [ 
    'https://avatars.mds.yandex.net/get-altay/14085323/2a00000198e10692df9a8b4282bd12abe55e/orig',
    'https://avatars.mds.yandex.net/get-altay/16136409/2a00000198eaa3d96d7a5ddb3b79ee1121ec/orig',
    'https://cdn.delever.uz/delever/20b6bb29-bebc-4d06-bef5-2b29028a53a2',
    'https://cdn.delever.uz/delever/9a1c8c46-5539-4a5a-934a-9114c6f9d1f8'
  ],
  'Shosh restorani': [
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=90'
  ],
  'Mahalliy choyhona': [
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=90'
  ],
  'Rayhon milliy taomlari': [
    'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=90'
  ],
  'Kamolon milliy taomlari': [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=90'
  ],
  'Osh markazi': [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=90'
  ],
  'Beshqozon': [
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90'
  ],
  'Gumma honim': [
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90'
  ],
  'Nargiza kafesi': [
    'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=90'
  ],
};

function applyFilters() {
  let visibleCount = 0;

  cards.forEach((card) => {
    let categoryMatch = false;
    if (activeFilter === 'all') {
      categoryMatch = true;
    } else if (activeFilter === 'sevimli') {
      const favBtn = card.querySelector('.favorite-btn');
      categoryMatch = favBtn && favBtn.classList.contains('active');
    } else {
      categoryMatch = card.dataset.category === activeFilter;
    }

    const searchText = card.dataset.search.toLowerCase();
    const searchMatch = searchText.includes(activeSearch);
    const matches = categoryMatch && searchMatch;

    card.style.display = matches ? 'block' : 'none';
    if (matches) visibleCount += 1;
  });

  if (resultCount) {
    resultCount.textContent = `${visibleCount} ta joy`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    applyFilters();
  });
});

searchInput?.addEventListener('input', (event) => {
  activeSearch = event.target.value.trim().toLowerCase();
  applyFilters();
});

function getAccountEmail() {
  try {
    const user = JSON.parse(localStorage.getItem('sayohatCurrentUser') || 'null');
    return typeof user?.email === 'string' ? user.email.trim().toLowerCase() : '';
  } catch (error) {
    console.error('Account data parsing error', error);
    return '';
  }
}

const accountEmail = getAccountEmail();
const favoritesStorageKey = accountEmail
  ? `sayohatFavorites:${accountEmail}`
  : 'favorites';

// Load favorites from the active account, or from guest storage.
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem(favoritesStorageKey) || '[]');
} catch (e) {
  console.error("Favorites parsing error", e);
}

// Sahifa yuklanganda sevimli joylarni belgilash
favoriteButtons.forEach((button) => {
  const card = button.closest('.card');
  const title = card?.querySelector('h3')?.textContent;
  if (title && favorites.includes(title)) {
    button.classList.add('active');
    button.textContent = '♥';
  }
});

favoriteButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    if (!(await window.SayohatAccount.requireLogin())) return;

    button.classList.toggle('active');
    button.textContent = button.classList.contains('active') ? '♥' : '♡';

    const card = button.closest('.card');
    const title = card?.querySelector('h3')?.textContent;
    if (title) {
      if (button.classList.contains('active')) {
        if (!favorites.includes(title)) {
          favorites.push(title);
        }
      } else {
        favorites = favorites.filter(fav => fav !== title);
      }
      localStorage.setItem(favoritesStorageKey, JSON.stringify(favorites));
      window.SayohatAccount.recordActivity(
        button.classList.contains('active') ? 'Layk bosildi' : 'Layk olib tashlandi',
        title
      );
    }

    if (activeFilter === 'sevimli') {
      applyFilters();
    }
  });
});

cards.forEach((card) => {
  const cardBody = card.querySelector('.card-body');
  if (!cardBody || cardBody.querySelector('.details-btn')) return;

  const detailsButton = document.createElement('button');
  detailsButton.className = 'details-btn';
  detailsButton.textContent = 'View details';
  cardBody.appendChild(detailsButton);
});

const detailsButtons = document.querySelectorAll('.details-btn');
let activeRoute = '';
let activeTaxi = '';
let activeTaxiTitle = '';
let activeImages = [];
let activeImageIndex = 0;

const taxiCoordinates = {
  'Chorsu ovqat bozori': [41.3269, 69.2345],
  'Toshkent metropoliteni': [41.3112, 69.2407],
  'Amir Temur maydoni': [41.3111, 69.2797],
  'Tarnov restorani': [41.3157, 69.2698],
  'Shosh restorani': [41.3157, 69.2698],
  'Mahalliy choyhona': [41.3116, 69.2786],
  'Rayhon milliy taomlari': [41.3117, 69.2818],
  'Kamolon milliy taomlari': [41.3231, 69.2437],
  'Osh markazi': [41.3271, 69.2261],
  'Beshqozon': [41.3131, 69.2505],
  'Gumma honim': [41.2931, 69.2161],
  'Nargiza kafesi': [41.2905, 69.2471],
  'O‘zbek oshxonasi': [41.2995, 69.2810],
  'Bukhara taomlari': [41.3185, 69.2762],
  'Mustaqillik maydoni': [41.3160, 69.2495],
  'Tashkent City Mall': [41.3183, 69.2458],
  'Magic City': [41.3202, 69.2444],
  'Islom sivilizatsiyasi markazi': [41.3092, 69.2736],
  'G\'alaba bog\'i': [41.3037, 69.2415],
  'Shahar bo\'ylab avtobusda sayohat': [41.3111, 69.2797],
  'Chorvoq': [41.6162, 69.9739],
  'Humson': [41.6045, 70.0916],
  'Bochka': [41.3161, 69.2270],
  'Yusuv hona': [41.3022, 69.2412],
  'Chinor kent': [41.3278, 69.1748],
  'Piramida': [41.3450, 69.2935],
  'Akvapark': [41.3444, 69.2042]
};

function closeModal() {
  if (modalOverlay) {
    modalOverlay.hidden = true;
    document.body.style.overflow = '';
  }
}

function openModal(button) {
  const card = button.closest('.card');
  const title = card?.querySelector('h3')?.textContent || 'Joy';
  const description = card?.querySelector('.card-body > p')?.textContent || 'Bu joy haqida batafsil ma’lumot';
  const location = card?.querySelector('.location')?.textContent?.replace('📍', '') || 'Manzil ma’lum emas';
  const mainImage = card?.querySelector('img')?.src || '';
  const matchedImages = placeImageSets[title] || [];
  const fallbackImages = [
    mainImage,
    'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=90'
  ];
  const selectedImages = matchedImages.length ? matchedImages : fallbackImages;

  activeImages = selectedImages.filter(Boolean);
  if (activeImages.length < 4) {
    fallbackImages.forEach((image) => {
      if (image && !activeImages.includes(image)) {
        activeImages.push(image);
      }
    });
  }
  activeImages = activeImages.slice(0, 4);

  activeRoute = location.trim();
  activeTaxi = location.trim();
  activeTaxiTitle = title;
  activeImageIndex = 0;

  if (!modalOverlay || !modalTitle || !modalDescription || !modalMainImage || !modalThumbs) return;

  modalTitle.textContent = title;
  modalDescription.innerHTML = `${description}<br><br><strong>Manzil:</strong> ${location}`;
  modalMainImage.src = activeImages[0];
  modalMainImage.alt = title;
  modalThumbs.innerHTML = activeImages.map((image, index) => `
    <button class="thumb-btn ${index === 0 ? 'active' : ''}" type="button" data-index="${index}" aria-label="Rasm ${index + 1}">
      <img src="${image}" alt="${title} ${index + 1}">
    </button>
  `).join('');

  modalOverlay.hidden = false;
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

detailsButtons.forEach((button) => {
  button.addEventListener('click', () => openModal(button));
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modalBackButton) {
  modalBackButton.addEventListener('click', closeModal);
}

if (modalRouteButton) {
  modalRouteButton.addEventListener('click', async () => {
    if (!(await window.SayohatAccount.requireLogin())) return;

    const query = (activeRoute || 'Toshkent sayohat').trim();
    if (!query) return;
    window.SayohatAccount.recordActivity('Marshrut xaritasi ochildi', query);
    const safeQuery = encodeURIComponent(query);
    window.open(`https://www.google.com/maps/search/?api=1&query=${safeQuery}`, '_blank', 'noopener,noreferrer');
  });
}

if (modalTaxiButton) {
  modalTaxiButton.addEventListener('click', async () => {
    if (!(await window.SayohatAccount.requireLogin())) return;

    const destinationName = activeTaxiTitle || 'Sayohat manzili';
    const destinationAddress = activeTaxi || 'Toshkent';
    window.SayohatAccount.recordActivity('Taksi chaqirildi', destinationName);
    const coordinates = taxiCoordinates[destinationName];

    function openYandexTaxi(startPosition) {
      const params = new URLSearchParams();

      if (coordinates) {
        params.set('gto', `${coordinates[0]},${coordinates[1]}`);
      } else {
        params.set('gto', destinationAddress);
      }

      if (startPosition?.coords) {
        params.set('gfrom', `${startPosition.coords.latitude},${startPosition.coords.longitude}`);
      }

      const routeUrl = `https://taxi.yandex.uz/ru_uz/?${params.toString()}`;

      window.location.assign(routeUrl);
    }

    if (!navigator.geolocation) {
      openYandexTaxi();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      openYandexTaxi,
      () => openYandexTaxi(),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
    );
  });
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) closeModal();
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

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalOverlay && !modalOverlay.hidden) {
    closeModal();
  }
});

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    faqItems.forEach((faq) => faq.classList.remove('open'));

    if (!isOpen) {
      item.classList.add('open');
    }
  });
});

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((btn) => btn.classList.remove('active'));
    tabPanels.forEach((panel) => panel.classList.remove('active'));

    button.classList.add('active');
    const target = document.getElementById(button.dataset.tab);
    if (target) target.classList.add('active');
  });
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
});

planBtn?.addEventListener('click', async () => {
  if (!(await window.SayohatAccount.requireLogin())) return;

  const days = tripDays?.value || '1 kun';
  const style = tripStyle?.value || 'oilaviy';
  const budgetValue = tripBudget?.value.trim() || '';
  const budget = Number(budgetValue);
  const priceLevel = tripPriceLevel?.value || 'ortacha';

  const plans = {
    oilaviy: `${days}lik oilaviy sayohat uchun markaziy bog‘lar, restoranlar va qulay transportni birlashtirgan reja tayyorlandi.`,
    romantik: `${days}lik romantik sayohat uchun teleminorasi, choyxona va kechki sayr tavsiya etiladi.`,
    madaniy: `${days}lik madaniy sayohat uchun muzey, bozor va tarixiy joylar rejalashtirildi.`,
    faol: `${days}lik faol sayohat uchun park, metro va ko‘p yurish kerak bo‘lgan yo‘nalishlar tanlandi.`
  };

  if (plannerOutput) {
    if (budgetValue && (!Number.isFinite(budget) || budget < 0)) {
      plannerOutput.textContent = 'Budjetni 0 yoki undan katta summa qilib kiriting.';
      tripBudget?.focus();
      return;
    }

    const priceDescriptions = {
      arzon: 'Arzon yo‘nalish: jamoat transporti, hamyonbop ovqatlanish joylari va bepul sayr maskanlari.',
      ortacha: 'O‘rtacha yo‘nalish: qulay transport, o‘rtacha narxdagi restoranlar va mashhur maskanlar.',
      qimmat: 'Qimmat yo‘nalish: shaxsiy transport, yuqori darajadagi restoranlar va premium dam olish maskanlari.'
    };
    const budgetText = budgetValue
      ? ` Budjetingiz: ${new Intl.NumberFormat('uz-UZ').format(budget)} so‘m.`
      : '';

    plannerOutput.textContent = `${plans[style] || plans.oilaviy} ${priceDescriptions[priceLevel] || priceDescriptions.ortacha}${budgetText}`;

    if (accountEmail) {
      const recentKey = `sayohatRecentRoutes:${accountEmail}`;
      let recentRoutes = [];
      try {
        recentRoutes = JSON.parse(localStorage.getItem(recentKey) || '[]');
      } catch (error) {
        console.error('Recent routes parsing error', error);
      }
      const region = new URLSearchParams(window.location.search).get('region') || 'Toshkent';
      recentRoutes.unshift({
        title: `${region} — ${days}, ${style}`,
        description: plannerOutput.textContent,
        savedAt: Date.now()
      });
      localStorage.setItem(recentKey, JSON.stringify(recentRoutes.slice(0, 10)));
    }
    window.SayohatAccount.recordActivity(
      'Marshrut rejasi tuzildi',
      new URLSearchParams(window.location.search).get('region') || 'Toshkent'
    );
  }
});

const counters = document.querySelectorAll('.counter');
const animateCounter = (element) => {
  const target = parseFloat(element.dataset.target || '0');
  const decimals = parseInt(element.dataset.decimals || '0', 10);
  const duration = 1200;
  const startTime = performance.now();

  const step = (currentTime) => {
    const progress = Math.min(1, (currentTime - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;

    element.textContent = value.toFixed(decimals);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = target.toFixed(decimals);
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

applyFilters();
