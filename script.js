/**
 * nuar.dev — Editorial Studio Portfolio Client Script
 * Features:
 * 1. Interactive 3D MacBook Pro showcase (cursor tilt + dynamic specular glare + drag-to-rotate/swipe + 3D swivel on case switch)
 * 2. Scroll choreography: progress hairline, hero parallax, MacBook 3D unfold, staggered spring reveals
 * 3. Spring-physics swaying lanyard ID badge with pointer reaction, drag-to-fling & 3D flip
 * 4. Editorial archive index synced with the MacBook stage + Lightbox + live Bratsk (UTC+8) clock
 */

const PROJECTS = [
  {
    id: 'kohi',
    slug: '// kohi-roastery',
    title: 'КОХИ — КОФЕЙНЯ И ОБЖАРКА',
    shortName: 'КОХИ Кофе',
    categories: ['web'],
    categoryLabel: 'БРЕНД И МАГАЗИН',
    stack: 'NEXT.JS · FRAMER MOTION · КАТАЛОГ · КОРЗИНА',
    year: '2026',
    image: 'assets/projects/kohi-roastery-concept.png?v=8',
    summary:
      'Атмосферный лендинг спешелти-кофейни и микрообжарщика: журнальная типографика, карточка дегустационного профиля лота недели, меню и быстрый заказ свежего зерна.',
    highlight:
      'Сочная журнальная подача с контрастной палитрой эспрессо и карамели, продуманная до конверсии в подписку.',
    primaryLink: { label: 'Заказать такой сайт ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'sverh',
    slug: '// sverh-3d-studio',
    title: 'СВЕРХ // 26 — 3D-СТУДИЯ',
    shortName: 'СВЕРХ 3D',
    categories: ['web'],
    categoryLabel: '3D И ИНТЕРАКТИВ',
    stack: 'THREE.JS · WEBGL · REACT · АНИМАЦИИ 60 FPS',
    year: '2026',
    image: 'assets/projects/kinetic-studio-concept.png?v=8',
    summary:
      'Концепт-сайт креативной digital-студии с глянцевыми 3D-сферами, объёмным освещением, стеклянными карточками и живыми переходами 60 кадров в секунду.',
    highlight:
      'Визуал уровня Awwwards для технологичных брендов, SaaS-запусков и ярких промо-кампаний.',
    primaryLink: { label: 'Обсудить 3D-сайт ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'monolith',
    slug: '// monolith-bureau',
    title: 'МОНОЛИТ — АРХИТЕКТУРА',
    shortName: 'МОНОЛИТ',
    categories: ['web'],
    categoryLabel: 'АРХИТЕКТУРА И ПРЕМИУМ',
    stack: 'NEXT.JS · ПЛАВНЫЙ СКРОЛЛ · РЕДАКЦИОННАЯ СЕТКА',
    year: '2026',
    image: 'assets/projects/monolith-arch-concept.png?v=8',
    summary:
      'Премиальный сайт архитектурного бюро: полноэкранная подача частных резиденций, крупная типографика, паспорт объекта с метражом и плавная галерея проектов.',
    highlight:
      'Чистая архитектурная сетка, фокус на фотоконтент и высокий чек лидов из премиум-сегмента.',
    primaryLink: { label: 'Заказать концепт ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'velour',
    slug: '// velour-beauty',
    title: 'ВЕЛЮР — УХОДОВАЯ КОСМЕТИКА',
    shortName: 'ВЕЛЮР Уход',
    categories: ['web'],
    categoryLabel: 'ИНТЕРНЕТ-МАГАЗИН',
    stack: 'NEXT.JS · КАТАЛОГ · КОРЗИНА · ОНЛАЙН-ОПЛАТА',
    year: '2026',
    image: 'assets/projects/velour-beauty-concept.png?v=8',
    summary:
      'Светлый журнальный интернет-магазин натуральной косметики: подбор ухода по типу кожи, карточка хита сезона, подробный состав и быстрое оформление заказа.',
    highlight:
      'Мягкая премиальная эстетика, акцент на продукте и удобная карточка покупки в один клик.',
    primaryLink: { label: 'Заказать магазин ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'vostok',
    slug: '// vostok-electro',
    title: 'ВОСТОК — ЭЛЕКТРОКАРЫ',
    shortName: 'ВОСТОК Авто',
    categories: ['web'],
    categoryLabel: 'АВТО И ПРОМО',
    stack: 'REACT · КОНФИГУРАТОР · ЗАПИСЬ НА ТЕСТ-ДРАЙВ',
    year: '2026',
    image: 'assets/projects/vostok-auto-concept.png?v=8',
    summary:
      'Флагманский промо-сайт шоурума электромобилей: тёмная студийная подача, ключевые характеристики в один взгляд, сравнение комплектаций и онлайн-запись на тест-драйв.',
    highlight:
      'Высококонтрастный авто-лендинг с мгновенной подачей цифр и формой бронирования визита.',
    primaryLink: { label: 'Заказать промо-сайт ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'forma',
    slug: '// forma-wellness',
    title: 'ФОРМА — ФИТНЕС И СПА',
    shortName: 'ФОРМА Клуб',
    categories: ['web'],
    categoryLabel: 'ВЕЛНЕС И СЕРВИС',
    stack: 'NEXT.JS · РАСПИСАНИЕ · ОНЛАЙН-АБОНЕМЕНТЫ',
    year: '2026',
    image: 'assets/projects/forma-fitness-concept.png?v=8',
    summary:
      'Сайт премиального фитнес-клуба и СПА-пространства: интерактивное расписание групповых тренировок, презентация бассейна и оформление клубной карты онлайн.',
    highlight:
      'Энергичная тёмная палитра с тёплым коралловым акцентом и понятным тарифом полного доступа.',
    primaryLink: { label: 'Обсудить проект ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'adbot',
    slug: '// adbot-marketplace',
    title: 'ADBOT MARKETPLACE',
    shortName: 'AdBot TMA',
    categories: ['tma', 'backend'],
    categoryLabel: 'TELEGRAM MINI APP',
    stack: 'NEXT.JS 14 · NESTJS · POSTGRESQL · BULLMQ · ЮKASSA',
    year: '2026',
    image: 'assets/projects/adbot-miniapp-platform.png?v=2',
    summary:
      'Комплексная биржа рекламы в Telegram-каналах: реактивный Web App внутри мессенджера, финансовый процессинг со сделками Escrow и фоновые очереди проверки публикаций.',
    highlight:
      'Безопасная сделка (Escrow) с автоматической заморозкой, проверкой выхода поста и выплатой через эквайринг.',
    primaryLink: { label: 'Обсудить проект ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'yoorel',
    slug: '// yoorel-winter-book',
    title: 'YOOREL CONFIGURATOR',
    shortName: 'Yoorel',
    categories: ['web', 'automation'],
    categoryLabel: 'E-COMMERCE & 3D',
    stack: '5-STEP CONFIGURATOR · YANDEX.DISK API · TILDA ST100',
    year: '2026',
    image: 'assets/projects/yoorel-winter-book.png',
    summary:
      'Интерактивный промо-сайт и 5-шаговый конфигуратор персонализированной книги рецептов: живая примерка имени на обложке, квиз вкусов и облачная выгрузка фото.',
    highlight:
      'Прямая загрузка фото клиентов на Яндекс.Диск и бесшовная передача параметров в корзину Тильды (0.2 ms).',
    primaryLink: { label: 'Открыть сайт ↗', url: 'https://yoorel.tilda.ws/' },
    secondaryLink: { label: 'GitHub', url: 'https://github.com/urasokolik/yoorel' },
  },
  {
    id: 'brew',
    slug: '// brew-specialty-coffee',
    title: 'BREW. 3D COFFEE',
    shortName: 'brew. 3D',
    categories: ['web'],
    categoryLabel: '3D & SCROLLYTELLING',
    stack: 'REACT 19 · THREE.JS · TYPESCRIPT · TAILWIND 4 · FRAMER',
    year: '2026',
    image: 'assets/projects/brew-coffee-landing.png',
    summary:
      'Лендинг спешелти-кофейни с интерактивной 3D-сценой: чашка рендерится в Three.js, при скролле раскрывается латте-арт и вылетают вкусовые ноты. Меню, корзина и бронь столика.',
    highlight:
      'Интерактивная Three.js сцена в связке со scrollytelling-раскадровкой и анимациями на Framer Motion.',
    primaryLink: { label: 'Открыть сайт ↗', url: 'https://urasokolik.github.io/brew-coffee/' },
    secondaryLink: { label: 'GitHub', url: 'https://github.com/urasokolik/brew-coffee' },
  },
  {
    id: 'confucius',
    slug: '// academy-confucius',
    title: 'АКАДЕМИЯ «КОНФУЦИЙ»',
    shortName: 'Конфуций',
    categories: ['web'],
    categoryLabel: 'EDTECH & ГОСТ',
    stack: 'TILDA · ES6+ · ГОСТ Р 52872-2019 · WEB SPEECH API',
    year: '2026',
    image: 'assets/projects/confucius-academy-accessibility.png',
    summary:
      'Образовательный портал школы китайского языка на 34 страницы с курсами HSK/ЕГЭ и автономным модулем версии для слабовидящих по ГОСТ Р 52872-2019.',
    highlight:
      '5 контрастных схем ГОСТ, адаптация Zero Block без сдвига слоёв и встроенный синтезатор речи.',
    primaryLink: { label: 'Открыть сайт ↗', url: 'https://academyconfucius.ru' },
    secondaryLink: { label: 'GitHub', url: 'https://github.com/urasokolik/tilda-accessibility-gost' },
  },
  {
    id: 'glas-dobra',
    slug: '// glas-dobra-cms',
    title: 'АНО «ГЛАС ДОБРА»',
    shortName: 'Глас Добра',
    categories: ['web'],
    categoryLabel: 'PORTAL & CUSTOM CMS',
    stack: 'HTML5 · CSS3 · VANILLA JS · CUSTOM CMS · 152-ФЗ',
    year: '2025',
    image: 'assets/projects/glas-dobra-landing.png',
    summary:
      'Официальный портал некоммерческой организации с собственной автономной CMS для редактирования контента, модерации отзывов и обработки заявок волонтёров.',
    highlight:
      'Zero-framework стек с откликом < 0.4s, встроенной админкой и полным соответствием 7-ФЗ / 152-ФЗ.',
    primaryLink: { label: 'Открыть сайт ↗', url: 'https://glas-dobra-ano.netlify.app' },
    secondaryLink: { label: 'CMS-панель', url: 'https://glas-dobra-ano.netlify.app/admin' },
  },
  {
    id: 'filebrowser',
    slug: '// filebrowser-cloud',
    title: 'FILEBROWSER CLOUD',
    shortName: 'FileBrowser',
    categories: ['backend', 'automation'],
    categoryLabel: 'CLOUD & ENTERPRISE',
    stack: 'GOLANG · VUE 3 · PDF.JS · LIBREOFFICE CLI · NGINX',
    year: '2026',
    image: 'assets/projects/enterprise-filebrowser-cloud.png?v=2',
    summary:
      'Корпоративное файловое хранилище с фоновой headless-конвертацией офисных документов и чертежей в PDF, встроенным просмотрщиком, аннотациями и защищённым шарингом.',
    highlight:
      'Конвертация DOCX/XLSX в PDF на лету через headless LibreOffice и встроенный PDF Overlay Editor.',
    primaryLink: { label: 'Обсудить решение ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'autocad',
    slug: '// autocad-pro',
    title: 'AUTOCAD.PRO',
    shortName: 'AutoCAD.PRO',
    categories: ['web'],
    categoryLabel: 'COMMERCIAL WEB',
    stack: 'HTML5 · CSS3 · JAVASCRIPT · ISOMETRIC UI',
    year: '2025',
    image: 'assets/projects/autocad-pro-landing.png',
    summary:
      'Промо-сайт очного инженерного курса в Краснодаре в эстетике САПР-систем: чёткая модульная компоновка, визуализация строительных чертежей и воронка записи.',
    highlight:
      'Мгновенная загрузка без тяжёлых фреймворков и сфокусированная воронка на пробные занятия.',
    primaryLink: { label: 'Заказать лендинг ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'bg-clicker',
    slug: '// background-clicker',
    title: 'BACKGROUND CLICKER',
    shortName: 'BG Clicker',
    categories: ['automation'],
    categoryLabel: 'DESKTOP WIN32 TOOL',
    stack: 'PYTHON 3.12 · WIN32 API · TKINTER · PYINSTALLER',
    year: '2025',
    image: 'assets/projects/bg-clicker-desktop.jpg',
    summary:
      'Десктопная утилита с GUI для фоновой автоматизации кликов на втором мониторе через низкоуровневые Win32-сообщения без захвата курсора и потери фокуса.',
    highlight:
      'PostMessage-эмуляция, 4 независимых сценария, глобальные хоткеи и автономный .exe.',
    primaryLink: { label: 'GitHub профиль ↗', url: 'https://github.com/urasokolik' },
    secondaryLink: null,
  },
  {
    id: 'musicstore',
    slug: '// musicstore-db',
    title: 'MUSICSTORE DB',
    shortName: 'MusicStore DB',
    categories: ['backend'],
    categoryLabel: 'DATABASE DESIGN',
    stack: 'POSTGRESQL · PL/PGSQL · 3NF · TRIGGERS · PG_DUMP',
    year: '2025',
    image: 'assets/projects/music-shop-database.png?v=2',
    summary:
      'Промышленная реляционная СУБД для интернет-магазина: 14 таблиц в 3-й нормальной форме, хранимые процедуры, триггеры складского учёта и аудит операций.',
    highlight:
      'Бизнес-логика на уровне СУБД (PL/pgSQL) и автоматизированные сценарии резервного копирования.',
    primaryLink: { label: 'Заказать БД ↗', url: 'https://t.me/Nuar010' },
    secondaryLink: null,
  },
  {
    id: 'centralny',
    slug: '// centralny-bar-shop',
    title: 'БАР «ЦЕНТРАЛЬНЫЙ»',
    shortName: 'Центральный',
    categories: ['web'],
    categoryLabel: 'E-COMMERCE WEB',
    stack: 'HTML5 · CSS3 · JAVASCRIPT · CATALOG & ADMIN',
    year: '2025',
    image: 'assets/projects/centralny-bar-shop.png',
    summary:
      'Сайт магазина-бара крафтовых напитков и кухни в Щёлково: фильтруемый интерактивный каталог меню, панель управления позициями для персонала и гео-маршрут.',
    highlight:
      'Быстрая фильтрация каталога напитков и полная адаптация под смартфоны посетителей.',
    primaryLink: { label: 'Репозиторий ↗', url: 'https://github.com/urasokolik/centralny-beer-shop' },
    secondaryLink: null,
  },
  {
    id: 'epoha',
    slug: '// epoha-veshchey',
    title: 'ЭПОХА ВЕЩЕЙ СССР',
    shortName: 'Эпоха вещей',
    categories: ['web'],
    categoryLabel: 'JAMSTACK CATALOG',
    stack: 'HTML5 · CSS3 · NETLIFY CMS · VINTAGE UI',
    year: '2025',
    image: 'assets/projects/epoha-veshchey-vintage.png',
    summary:
      'Семейный интернет-магазин советского винтажа с Netlify CMS: владелец самостоятельно добавляет лоты, обновляет цены и ведёт заметки без затрат на сервер.',
    highlight:
      'Авторский винтажный стиль, фильтрация по категориям и нулевые расходы на хостинг.',
    primaryLink: { label: 'Репозиторий ↗', url: 'https://github.com/urasokolik/epoha-veshchey-site' },
    secondaryLink: null,
  },
  {
    id: 'lexify',
    slug: '// lexify-school',
    title: 'LEXIFY ENGLISH',
    shortName: 'Lexify',
    categories: ['web'],
    categoryLabel: 'EDUCATION LANDING',
    stack: 'HTML5 · CSS3 · RESPONSIVE UI · GITHUB PAGES',
    year: '2025',
    image: 'assets/projects/lexify-english-school.png',
    summary:
      'Адаптивный промо-лендинг онлайн-школы английского языка: карточки уровней подготовки, блок преподавателей и лаконичная форма записи на пробный урок.',
    highlight:
      'Чистая типографика, лёгкая вёрстка и мгновенная загрузка на статическом хостинге.',
    primaryLink: { label: 'Открыть сайт ↗', url: 'https://urasokolik.github.io/lexify-landing-page/' },
    secondaryLink: null,
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const showcaseApi = initCaseShowcase();
  initMacBook3DInteraction(showcaseApi);
  initLanyardPhysics();
  initScrollChoreography();
  initNavigationAndClock();
});

/* ==========================================================================
   1. CASE STUDY STAGE + 3D SWIVEL TRANSITION + FILMSTRIP + ARCHIVE + LIGHTBOX
   ========================================================================== */

function initCaseShowcase() {
  let filtered = [...PROJECTS];
  let currentIndex = 0;
  let activePrevAnim = null;
  let activeNextAnim = null;
  let activeRigAnim = null;

  const els = {
    counter: document.getElementById('stage-counter'),
    slug: document.getElementById('case-slug'),
    summary: document.getElementById('case-summary'),
    highlight: document.getElementById('case-highlight'),
    image: document.getElementById('case-image'),
    imagePrev: document.getElementById('case-image-prev'),
    title: document.getElementById('case-title'),
    categoryLabel: document.getElementById('case-category-label'),
    stack: document.getElementById('case-stack'),
    year: document.getElementById('case-year'),
    actions: document.getElementById('case-actions'),
    copyBlock: document.getElementById('case-copy-block'),
    specCard: document.getElementById('pinned-spec-card'),
    macbookRig: document.getElementById('macbook-rig'),
    prevBtn: document.getElementById('btn-prev-case'),
    nextBtn: document.getElementById('btn-next-case'),
    filmstrip: document.getElementById('filmstrip-track'),
    archiveTable: document.getElementById('archive-table'),
    filters: document.querySelectorAll('.filter-chip'),
    macbookScreen: document.getElementById('macbook-screen'),
    lightbox: document.getElementById('lightbox'),
    lightboxBackdrop: document.getElementById('lightbox-backdrop'),
    lightboxClose: document.getElementById('lightbox-close'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxTitle: document.getElementById('lightbox-title'),
  };

  const pad = (num) => String(num).padStart(2, '0');

  function renderFilmstrip() {
    els.filmstrip.innerHTML = '';
    filtered.forEach((proj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'film-item' + (idx === currentIndex ? ' is-active' : '');
      btn.setAttribute('aria-label', `Показать кейс ${proj.title}`);
      btn.innerHTML = `
        <div class="film-thumb">
          <img src="${proj.image}" alt="${proj.shortName}" loading="lazy">
        </div>
        <div class="film-meta">
          <span class="film-num">${pad(idx + 1)}</span>
          <span class="film-name">${proj.shortName}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (idx !== currentIndex) {
          const dir = idx > currentIndex ? 1 : -1;
          currentIndex = idx;
          renderCurrentCase(true, dir);
        }
      });
      els.filmstrip.appendChild(btn);
    });
  }

  function renderArchive() {
    els.archiveTable.innerHTML = '';
    const activeId = filtered[currentIndex]?.id;

    PROJECTS.forEach((proj, idx) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'archive-row' + (proj.id === activeId ? ' is-current' : '');
      row.innerHTML = `
        <span class="arch-num">${pad(idx + 1)}</span>
        <span class="arch-title">${proj.title}</span>
        <span class="arch-cat">${proj.categoryLabel}</span>
        <span class="arch-stack">${proj.stack}</span>
        <span class="arch-open">В витрину ↑</span>
      `;
      row.addEventListener('click', () => {
        let targetIdx = filtered.findIndex((p) => p.id === proj.id);
        if (targetIdx === -1) {
          setFilter('all', false);
          targetIdx = filtered.findIndex((p) => p.id === proj.id);
        }
        currentIndex = Math.max(0, targetIdx);
        renderCurrentCase(true, 1);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      els.archiveTable.appendChild(row);
    });
  }

  function applyCaseData(proj) {
    els.counter.textContent = `${pad(currentIndex + 1)} / ${pad(filtered.length)}`;
    els.slug.textContent = proj.slug;
    els.summary.textContent = proj.summary;
    els.highlight.textContent = proj.highlight;
    els.image.src = proj.image;
    els.image.alt = proj.title;
    els.title.textContent = proj.title;
    els.categoryLabel.textContent = proj.categoryLabel;
    els.stack.textContent = proj.stack;
    els.year.textContent = proj.year;

    let actionsHtml = '';
    if (proj.primaryLink) {
      actionsHtml += `<a href="${proj.primaryLink.url}" target="_blank" rel="noopener noreferrer" class="spec-btn spec-btn-primary">${proj.primaryLink.label}</a>`;
    }
    if (proj.secondaryLink) {
      actionsHtml += `<a href="${proj.secondaryLink.url}" target="_blank" rel="noopener noreferrer" class="spec-btn spec-btn-secondary">${proj.secondaryLink.label}</a>`;
    }
    els.actions.innerHTML = actionsHtml;

    const filmItems = els.filmstrip.querySelectorAll('.film-item');
    filmItems.forEach((item, idx) => {
      const isAct = idx === currentIndex;
      item.classList.toggle('is-active', isAct);
      if (isAct && els.filmstrip) {
        // Scroll ONLY the horizontal filmstrip container — never the vertical page!
        const targetLeft =
          item.offsetLeft - els.filmstrip.clientWidth / 2 + item.clientWidth / 2;
        els.filmstrip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    });

    renderArchive();
  }

  function renderCurrentCase(animate = false, direction = 1) {
    const proj = filtered[currentIndex];
    if (!proj) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || prefersReduced || !els.image.animate) {
      applyCaseData(proj);
      return;
    }

    // Cancel any in-flight animations cleanly
    if (activePrevAnim) activePrevAnim.cancel();
    if (activeNextAnim) activeNextAnim.cancel();
    if (activeRigAnim) activeRigAnim.cancel();

    // Freeze current visible image on the back layer for seamless zero-jump slide
    const oldSrc = els.image.currentSrc || els.image.src;
    if (els.imagePrev && oldSrc) {
      els.imagePrev.src = oldSrc;
    }

    // Softly animate side editorial copy & pinned card
    els.copyBlock.classList.add('is-switching');
    els.specCard.classList.add('is-switching');

    // Update DOM data immediately (new image enters smoothly over old image)
    applyCaseData(proj);

    const enterFrom = direction >= 0 ? '100%' : '-100%';
    const exitTo = direction >= 0 ? '-28%' : '28%';
    const tiltDeg = direction >= 0 ? -5.5 : 5.5;

    // 1. Old screen slides gently away & dims
    if (els.imagePrev) {
      activePrevAnim = els.imagePrev.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
          { transform: `translate3d(${exitTo}, 0, 0) scale(0.94)`, opacity: 0 },
        ],
        { duration: 560, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
    }

    // 2. New screen glides smoothly into place (zero jump, zero squish!)
    activeNextAnim = els.image.animate(
      [
        { transform: `translate3d(${enterFrom}, 0, 0) scale(1.03)`, opacity: 0.75 },
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
      ],
      { duration: 580, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    // 3. Subtle realistic 3D momentum tilt on the whole MacBook Pro
    activeRigAnim = els.macbookRig.animate(
      [
        { transform: 'rotateY(0deg) rotateX(0deg) scale(1)' },
        { transform: `rotateY(${tiltDeg}deg) rotateX(2deg) scale(0.992)`, offset: 0.35 },
        { transform: 'rotateY(0deg) rotateX(0deg) scale(1)' },
      ],
      { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.copyBlock.classList.remove('is-switching');
        els.specCard.classList.remove('is-switching');
      });
    });
  }

  function setFilter(filterKey, animate = true) {
    els.filters.forEach((btn) => {
      const isMatch = btn.dataset.filter === filterKey;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    filtered =
      filterKey === 'all'
        ? [...PROJECTS]
        : PROJECTS.filter((p) => p.categories.includes(filterKey));
    currentIndex = 0;
    renderFilmstrip();
    renderCurrentCase(animate, 1);
  }

  function stepCase(delta) {
    if (!filtered.length) return;
    currentIndex = (currentIndex + delta + filtered.length) % filtered.length;
    renderCurrentCase(true, delta);
  }

  els.filters.forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter, true));
  });

  els.prevBtn?.addEventListener('click', () => stepCase(-1));
  els.nextBtn?.addEventListener('click', () => stepCase(1));

  document.addEventListener('keydown', (e) => {
    if (els.lightbox.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      return;
    }
    if (e.key === 'ArrowRight') stepCase(1);
    if (e.key === 'ArrowLeft') stepCase(-1);
  });

  function openLightbox() {
    const proj = filtered[currentIndex];
    if (!proj) return;
    els.lightboxImg.src = proj.image;
    els.lightboxImg.alt = proj.title;
    els.lightboxTitle.textContent = `${proj.title} — ${proj.categoryLabel}`;
    els.lightbox.classList.add('is-open');
    els.lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    els.lightbox.classList.remove('is-open');
    els.lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  els.macbookScreen?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox();
    }
  });
  els.lightboxBackdrop?.addEventListener('click', closeLightbox);
  els.lightboxClose?.addEventListener('click', closeLightbox);

  renderFilmstrip();
  renderCurrentCase(false);

  return { stepCase, openLightbox };
}

/* ==========================================================================
   2. INTERACTIVE 3D MACBOOK PRO (HOVER TILT, GLARE, DRAG-TO-ROTATE & SWIPE)
   ========================================================================== */

function initMacBook3DInteraction(showcaseApi) {
  const rig = document.getElementById('macbook-rig');
  const screen = document.getElementById('macbook-screen');
  const glare = document.querySelector('.screen-glare');
  if (!rig || !screen) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let dragDeltaX = 0;
  let moved = false;

  // Hover 3D tilt + specular glare tracking
  rig.addEventListener('pointermove', (e) => {
    if (prefersReduced) return;
    const rect = rig.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    if (glare) {
      glare.style.setProperty('--glare-x', `${((normX + 0.5) * 100).toFixed(1)}%`);
      glare.style.setProperty('--glare-y', `${((normY + 0.5) * 100).toFixed(1)}%`);
    }

    if (isDragging) {
      dragDeltaX = e.clientX - startX;
      const dragDeltaY = e.clientY - startY;
      if (Math.abs(dragDeltaX) > 7 || Math.abs(dragDeltaY) > 7) moved = true;
      const rotY = Math.max(-26, Math.min(26, dragDeltaX * 0.14));
      const rotX = Math.max(-10, Math.min(10, -dragDeltaY * 0.06));
      rig.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(1.015)`;
      return;
    }

    if (rig.classList.contains('is-closing')) return;

    const tiltY = normX * 11;
    const tiltX = -normY * 7;
    rig.style.transform = `rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg)`;
  });

  rig.addEventListener('pointerleave', () => {
    if (!isDragging) {
      rig.style.transform = '';
    }
  });

  rig.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    dragDeltaX = 0;
    rig.classList.add('is-dragging');
    rig.setPointerCapture(e.pointerId);
  });

  const finishDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    rig.classList.remove('is-dragging');
    rig.style.transform = '';

    if (Math.abs(dragDeltaX) > 65) {
      // Swipe left -> next case, swipe right -> prev case
      showcaseApi.stepCase(dragDeltaX < 0 ? 1 : -1);
    } else if (!moved) {
      // Clean click on screen -> open lightbox
      showcaseApi.openLightbox();
    }
    dragDeltaX = 0;
  };

  rig.addEventListener('pointerup', finishDrag);
  rig.addEventListener('pointercancel', finishDrag);
}

/* ==========================================================================
   3. SCROLL CHOREOGRAPHY (PROGRESS BAR, HERO PARALLAX, STAGGERED REVEALS)
   ========================================================================== */

function initScrollChoreography() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const heroWordmark = document.querySelector('.hero-wordmark-wrap');
  const heroPhoto = document.querySelector('.hero-photo');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll progress bar & subtle hero parallax
  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

    if (!prefersReduced && window.scrollY < window.innerHeight * 1.2) {
      const y = window.scrollY;
      if (heroWordmark) heroWordmark.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
      if (heroPhoto) heroPhoto.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Staggered spring reveals for editorial sections
  if (prefersReduced || !('IntersectionObserver' in window)) return;

  const revealTargets = [
    ...document.querySelectorAll('.editorial-header'),
    ...document.querySelectorAll('.pinned-sheet'),
    ...document.querySelectorAll('.stack-row'),
    ...document.querySelectorAll('.workflow-step'),
    ...document.querySelectorAll('.contact-ticket'),
  ];

  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal-on-scroll');
    if (el.classList.contains('pinned-sheet') || el.classList.contains('contact-ticket')) {
      el.classList.add('reveal-pin');
    }
    el.style.setProperty('--reveal-delay', `${(idx % 4) * 75}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   4. SPRING-PHYSICS SWINGING LANYARD ID CARD
   ========================================================================== */

function initLanyardPhysics() {
  const pendulum = document.getElementById('lanyard-pendulum');
  const cardScene = document.getElementById('id-card-scene');
  const card = document.getElementById('id-card');
  if (!pendulum || !cardScene || !card) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let wasDragged = false;

  cardScene.addEventListener('click', (e) => {
    if (e.target.closest('a') || wasDragged) return;
    card.classList.toggle('is-flipped');
  });

  cardScene.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('is-flipped');
    }
  });

  if (prefersReduced) return;

  let angle = 0;
  let velocity = 0;
  let targetOffset = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragMoved = 0;
  let time = 0;

  pendulum.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a')) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragMoved = 0;
    wasDragged = false;
    pendulum.setPointerCapture(e.pointerId);
  });

  pendulum.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    if (dragMoved > 8) wasDragged = true;
    targetOffset = Math.max(-24, Math.min(24, -dx * 0.15));
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    velocity += (0 - angle) * 0.09;
    targetOffset = 0;
    setTimeout(() => {
      wasDragged = false;
    }, 60);
  };

  pendulum.addEventListener('pointerup', endDrag);
  pendulum.addEventListener('pointercancel', endDrag);

  window.addEventListener(
    'mousemove',
    (e) => {
      if (isDragging || window.scrollY > window.innerHeight) return;
      const normX = e.clientX / window.innerWidth - 0.5;
      targetOffset = -normX * 3.0;
    },
    { passive: true }
  );

  function tick() {
    time += 0.024;
    const idleSway = Math.sin(time) * 2.5 + Math.sin(time * 0.45) * 0.95;
    const target = isDragging ? targetOffset : idleSway + targetOffset;

    const stiffness = isDragging ? 0.18 : 0.045;
    const damping = isDragging ? 0.72 : 0.88;

    velocity = (velocity + (target - angle) * stiffness) * damping;
    angle += velocity;

    pendulum.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   5. FLOATING NAV, MOBILE DRAWER & LIVE BRATSK CLOCK (UTC+8)
   ========================================================================== */

function initNavigationAndClock() {
  const nav = document.getElementById('studio-nav');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const clockEl = document.getElementById('local-clock');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 90);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  if (clockEl) {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('ru-RU', {
          timeZone: 'Asia/Irkutsk',
          hour: '2-digit',
          minute: '2-digit',
        }).format(now);
        clockEl.textContent = `${formatted} · UTC+8`;
      } catch {
        clockEl.textContent = 'UTC+8';
      }
    };
    updateClock();
    setInterval(updateClock, 30000);
  }
}
