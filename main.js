const hero = document.querySelector('.hero');
const translations = {
  ru: {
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
    videoDescription: 'Снежная улица ночью'
  },
  uk: {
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
    videoDescription: 'Сніжна вулиця вночі'
  },
  en: {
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
    videoDescription: 'Snowy street at night'
  }
};

function setLanguage(language) {
  const dictionary = translations[language] || translations.ru;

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

if (!matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--x', (e.clientX - r.left) + 'px');
    hero.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--x');
    hero.style.removeProperty('--y');
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.documentElement.classList.add('js');
  document.querySelectorAll('.page').forEach(page => observer.observe(page));
}