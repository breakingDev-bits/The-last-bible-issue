const translations = {
    ru: {
        headerStatus: "Проект в разработке",
        aboutTitle: "О игре",
        aboutText: "The Last Bible: мультиплеерная игра с открытым миром на Godot.",
        download: "Скачать",
        genresTitle: "Жанры",
        genresLabel: "Жанры игры",
        genreOpenWorld: "Открытый мир",
        genreMultiplayer: "Мультиплеер",
        genreSurvival: "Выживание",
        genreSimulator: "Симулятор",
        genreAdventure: "Приключение",
        socialsLabel: "Социальные сети",
        socialsTitle: "Социальные сети",
        projectStatusTitle: "Состояние проекта",
        projectStatus: "В разработке"
    },
    en: {
        headerStatus: "Project in development",
        aboutTitle: "About",
        aboutText: "The Last Bible: a multiplayer open-world game made with Godot.",
        download: "Download",
        genresTitle: "Genres",
        genresLabel: "Game genres",
        genreOpenWorld: "Open world",
        genreMultiplayer: "Multiplayer",
        genreSurvival: "Survival",
        genreSimulator: "Simulator",
        genreAdventure: "Adventure",
        socialsLabel: "Social media",
        socialsTitle: "Social media",
        projectStatusTitle: "Project status",
        projectStatus: "In development"
    },
    uk: {
        headerStatus: "Проєкт у розробці",
        aboutTitle: "Про гру",
        aboutText: "The Last Bible: багатокористувацька гра з відкритим світом на Godot.",
        download: "Завантажити",
        genresTitle: "Жанри",
        genresLabel: "Жанри гри",
        genreOpenWorld: "Відкритий світ",
        genreMultiplayer: "Багатокористувацька",
        genreSurvival: "Виживання",
        genreSimulator: "Симулятор",
        genreAdventure: "Пригоди",
        socialsLabel: "Соціальні мережі",
        socialsTitle: "Соціальні мережі",
        projectStatusTitle: "Стан проєкту",
        projectStatus: "У розробці"
    }
};

const languageButtons = document.querySelectorAll("[data-language]");
const translatedElements = document.querySelectorAll("[data-i18n]");
const ariaElements = document.querySelectorAll("[data-i18n-aria]");
let languageChangeTimer;

function setLanguage(language) {
    document.documentElement.lang = language;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(languageChangeTimer);

    translatedElements.forEach((element) => {
        element.classList.add("language-changing");
    });

    languageChangeTimer = window.setTimeout(() => {
        translatedElements.forEach((element) => {
            const key = element.dataset.i18n;
            element.textContent = translations[language][key];
        });

        ariaElements.forEach((element) => {
            const key = element.dataset.i18nAria;
            element.setAttribute("aria-label", translations[language][key]);
        });

        translatedElements.forEach((element) => {
            element.classList.remove("language-changing");
        });
    }, reduceMotion ? 0 : 280);

    languageButtons.forEach((button) => {
        const isActive = button.dataset.language === language;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    localStorage.setItem("language", language);
}

languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.language);
    });
});

const savedLanguage = localStorage.getItem("language");
setLanguage(savedLanguage === "en" || savedLanguage === "uk" ? savedLanguage : "ru");
