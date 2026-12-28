const hero = document.querySelector('.hero');
const translations = {
  ru: {
    mainTab: 'Главная',
    downloadTab: 'Скачать',
    feedbackTab: 'Обратная связь',
    tagline: 'Ночь здесь по-настоящему тёмная',
    status: 'В разработке',
    downloadButton: 'Скачать тестовую версию',
    worldTitle: 'О мире',
    worldDescription: 'The Last Bible: хоррор-выживание в открытом мире. Песочница на Godot с мультиплеером. Сейчас это ранние тестовые сборки.',
    featuresTitle: 'Возможности',
    existingTitle: 'Уже есть',
    featureMultiplayer: 'Многопользовательский режим',
    plannedTitle: 'В планах',
    featureNights: 'По-настоящему тёмные ночи с медленной адаптацией зрения',
    featureMedicine: 'Глубокая медицина, препараты и их эффекты',
    featureNotes: 'Записки',
    featureCassettes: 'Кассеты',
    featureBuildings: 'Редкие здания',
    featureCreatures: 'Существа',
    featurePeople: 'Другие люди и бандиты',
    featureGoal: 'Одна глобальная цель',
    downloadTitle: 'Загрузка',
    openDownloads: 'Открыть страницу загрузок',
    downloadWarning: 'Ранние тестовые сборки могут содержать ошибки.',
    feedbackTitle: 'Обратная связь',
    feedbackDescription: 'Предложить идею или сообщить о баге',
    feedbackLink: 'Перейти к обсуждениям и ошибкам',
    githubLink: 'Проект на GitHub',
    videoDescription: 'Снежная улица ночью',
    featureMovement: 'Подкаты и почти реалистичное управление',
    featureSurvival: 'Голод, жажда и здоровье (саму еду добавим позже)',
    featureChat: 'Чат. Обсудите с вашим любимым, насколько всё сыро.',
    featureGeneration: 'Процедурная генерация. В том же чате расскажите любимому, как прекрасно меняется поверхность.',
  },
  uk: {
    mainTab: 'Головна',
    downloadTab: 'Завантажити',
    feedbackTab: 'Зворотний зв’язок',
    tagline: 'Ніч тут справді темна',
    status: 'У розробці',
    downloadButton: 'Завантажити тестову версію',
    worldTitle: 'Про світ',
    worldDescription: 'The Last Bible: хорор-виживання у відкритому світі. Пісочниця на Godot із мультиплеєром. Зараз доступні ранні тестові збірки.',
    featuresTitle: 'Можливості',
    existingTitle: 'Вже є',
    featureMultiplayer: 'Мультиплеєр',
    plannedTitle: 'У планах',
    featureNights: 'Справді темні ночі з повільною адаптацією зору',
    featureMedicine: 'Глибока медицина, препарати та їхні ефекти',
    featureNotes: 'Записки',
    featureCassettes: 'Касети',
    featureBuildings: 'Рідкісні будівлі',
    featureCreatures: 'Істоти',
    featurePeople: 'Інші люди та бандити',
    featureGoal: 'Єдина глобальна мета',
    downloadTitle: 'Завантаження',
    openDownloads: 'Відкрити сторінку завантажень',
    downloadWarning: 'Ранні тестові збірки можуть містити помилки.',
    feedbackTitle: 'Зворотний зв’язок',
    feedbackDescription: 'Запропонувати ідею або повідомити про помилку',
    feedbackLink: 'Перейти до обговорень і помилок',
    githubLink: 'Проєкт на GitHub',
    videoDescription: 'Сніжна вулиця вночі',
    featureMovement: 'Підкати та майже реалістичне керування',
    featureSurvival: 'Голод, спрага та здоров’я (саму їжу додамо пізніше)',
    featureChat: 'Чат. Обговоріть із вашим коханим, наскільки все сире.',
    featureGeneration: 'Процедурна генерація. У тому ж чаті розкажіть коханому, як чудово змінюється поверхня.',
  },
  en: {
    mainTab: 'Main',
    downloadTab: 'Download',
    feedbackTab: 'Feedback',
    tagline: 'The night is truly dark here',
    status: 'In development',
    downloadButton: 'Download test version',
    worldTitle: 'About the world',
    worldDescription: 'The Last Bible: an open-world survival horror. A sandbox built in Godot with multiplayer. Early test builds are available now.',
    featuresTitle: 'Features',
    existingTitle: 'Already implemented',
    featureMultiplayer: 'Multiplayer',
    plannedTitle: 'Planned',
    featureNights: 'Truly dark nights with gradual eye adaptation',
    featureMedicine: 'Deep medical system, drugs, and their effects',
    featureNotes: 'Notes',
    featureCassettes: 'Cassettes',
    featureBuildings: 'Rare buildings',
    featureCreatures: 'Creatures',
    featurePeople: 'Other people and bandits',
    featureGoal: 'One global objective',
    downloadTitle: 'Download',
    openDownloads: 'Open downloads page',
    downloadWarning: 'Early test builds may contain bugs.',
    feedbackTitle: 'Feedback',
    feedbackDescription: 'Suggest an idea or report a bug',
    feedbackLink: 'Go to discussions and bug reports',
    githubLink: 'Project on GitHub',
    videoDescription: 'Snowy street at night',
    featureMovement: 'Sliding and near-realistic movement',
    featureSurvival: 'Hunger, thirst and health (actual food coming later)',
    featureChat: 'Chat. Discuss with your beloved just how rough everything is.',
    featureGeneration: 'Procedural generation. In that same chat, tell your beloved how beautifully the terrain changes.',
  }
};

function setLanguage(language) {
  const dictionary = translations[language] || translations.ru;
  const isChanging = document.documentElement.dataset.languageInitialized === 'true';

  if (isChanging) {
    document.body.classList.add('language-changing');
  }

  window.setTimeout(() => {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(element => {
      const key = element.dataset.i18nAria;
      if (dictionary[key]) element.setAttribute('aria-label', dictionary[key]);
    });
    document.querySelectorAll('[data-language]').forEach(button => {
      if (button.dataset.language === language) {
        button.setAttribute('aria-current', 'true');
      } else {
        button.removeAttribute('aria-current');
      }
    });
    document.title = 'The Last Bible';
  }, isChanging ? 160 : 0);

  window.setTimeout(() => {
    document.body.classList.remove('language-changing');
  }, isChanging ? 380 : 0);

  document.documentElement.dataset.languageInitialized = 'true';
  try {
    localStorage.setItem('language', language);
  } catch (_) {
    // Storage may be unavailable in privacy-focused browsers.
  }
}

const savedLanguage = (() => {
  try {
    return localStorage.getItem('language');
  } catch (_) {
    return null;
  }
})();
const initialLanguage = translations[savedLanguage] ? savedLanguage : 'ru';
setLanguage(initialLanguage);

document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

const slider = document.querySelector('.content-slider');
const slideTrack = document.querySelector('.slide-track');
const slides = Array.from(document.querySelectorAll('.slide'));
const slideButtons = Array.from(document.querySelectorAll('.slide-tabs [data-slide-button], .slider-dots [data-slide-button]'));
let currentSlide = 0;

function showSlide(index, shouldScroll = true) {
  currentSlide = Math.max(0, Math.min(slides.length - 1, index));
  slideTrack.style.transform = `translateX(-${currentSlide * (100 / slides.length)}%)`;

  slideButtons.forEach(button => {
    if (Number(button.dataset.slideButton) === currentSlide) {
      button.setAttribute('aria-current', 'true');
    } else {
      button.removeAttribute('aria-current');
    }
  });

  slides.forEach((slide, slideIndex) => {
    slide.setAttribute('aria-hidden', slideIndex === currentSlide ? 'false' : 'true');
  });

  if (shouldScroll) {
    slider.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

document.querySelectorAll('[data-direction]').forEach(button => {
  button.addEventListener('click', () => {
    const direction = Number(button.dataset.direction);
    showSlide(currentSlide + direction);
  });
});

slideButtons.forEach(button => {
  button.addEventListener('click', () => showSlide(Number(button.dataset.slideButton)));
});

document.querySelectorAll('.hero [data-slide-button]').forEach(button => {
  button.addEventListener('click', () => showSlide(Number(button.dataset.slideButton)));
});

document.querySelectorAll('[data-slide]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    showSlide(Number(link.dataset.slide));
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(currentSlide - 1);
  if (event.key === 'ArrowRight') showSlide(currentSlide + 1);
});

let touchStart = null;

slider.addEventListener('touchstart', event => {
  if (event.target.closest('button, a, input, textarea, select')) {
    touchStart = null;
    return;
  }

  if (event.touches.length !== 1) {
    touchStart = null;
    return;
  }

  const touch = event.changedTouches[0];
  touchStart = {
    x: touch.clientX,
    y: touch.clientY,
    time: Date.now()
  };
}, { passive: true });

slider.addEventListener('touchend', event => {
  if (!touchStart || event.changedTouches.length !== 1) {
    touchStart = null;
    return;
  }

  const touch = event.changedTouches[0];
  const distanceX = touch.clientX - touchStart.x;
  const distanceY = touch.clientY - touchStart.y;
  const elapsed = Date.now() - touchStart.time;
  const horizontalThreshold = Math.max(80, window.innerWidth * 0.14);

  touchStart = null;

  const isHorizontalSwipe =
    Math.abs(distanceX) >= horizontalThreshold &&
    Math.abs(distanceX) > Math.abs(distanceY) * 1.8 &&
    elapsed >= 180 &&
    elapsed <= 1200;

  if (isHorizontalSwipe) {
    showSlide(currentSlide + (distanceX < 0 ? 1 : -1));
  }
}, { passive: true });

slider.addEventListener('touchcancel', () => {
  touchStart = null;
}, { passive: true });

showSlide(0, false);