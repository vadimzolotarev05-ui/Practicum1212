// ═══════════════════════════════════════════════════════
// СИСТЕМА ПЕРЕВОДОВ ДЛЯ ВСЕГО САЙТА
// ═══════════════════════════════════════════════════════

const TRANSLATIONS = {
  ru: {
    // Интерфейс
    'interface.title': 'LEGO WeDo 2.0',
    'interface.subtitle': 'Электронный практикум по робототехнике для начинающих',
    'interface.search': 'Поиск по практикуму...',
    'interface.theme.light': '🌙 Тёмная',
    'interface.theme.dark': '☀️ Светлая',
    'interface.lang': '🌐 EN',
    'interface.scrollTop': 'Наверх',
    
    // Главная страница
    'main.welcome': 'Добро пожаловать в мир робототехники!',
    'main.sections': '8 разделов',
    'main.sections.desc': 'Теория от основ до проектов',
    'main.tasks': '8 заданий',
    'main.tasks.desc': 'Практикум с пошаговыми подсказками',
    'main.tests': '8 тестов',
    'main.tests.desc': 'Проверь знания с разбором ошибок',
    'main.glossary': 'Глоссарий',
    'main.glossary.desc': '50+ терминов по робототехнике',
    'main.progress': '📊 Мой прогресс',
    'main.reset': '🔄 Сбросить прогресс',
    'main.start': '🚀 Начать обучение',
    
    // Навигация
    'nav.main': 'Главная',
    'nav.annotation': 'Аннотация',
    'nav.theory': 'Теория',
    'nav.practice': 'Практика',
    'nav.tests': 'Тесты',
    'nav.trainers': 'Тренажёры',
    'nav.glossary': 'Глоссарий',
    'nav.sources': 'Источники',
    
    // Кнопки навигации
    'btn.back': '← Назад',
    'btn.next': 'Вперед →',
    'btn.hint': '💡 Подсказка',
    'btn.check': '✓ Проверить',
    'btn.retry': '🔄 Попробовать снова',
    'btn.continue': 'Продолжить',
    
    // Общие фразы
    'common.loading': 'Загрузка...',
    'common.error': 'Ошибка',
    'common.success': 'Успешно!',
    'common.correct': 'Правильно!',
    'common.incorrect': 'Неправильно',
    'common.completed': 'Выполнено',
    'common.notStarted': 'Не начато',
  },
  
  en: {
    // Interface
    'interface.title': 'LEGO WeDo 2.0',
    'interface.subtitle': 'Electronic Robotics Workshop for Beginners',
    'interface.search': 'Search in workshop...',
    'interface.theme.light': '🌙 Dark',
    'interface.theme.dark': '☀️ Light',
    'interface.lang': '🌐 RU',
    'interface.scrollTop': 'Top',
    
    // Main page
    'main.welcome': 'Welcome to the World of Robotics!',
    'main.sections': '8 Sections',
    'main.sections.desc': 'Theory from basics to projects',
    'main.tasks': '8 Tasks',
    'main.tasks.desc': 'Workshop with step-by-step hints',
    'main.tests': '8 Tests',
    'main.tests.desc': 'Check your knowledge with error analysis',
    'main.glossary': 'Glossary',
    'main.glossary.desc': '50+ robotics terms',
    'main.progress': '📊 My Progress',
    'main.reset': '🔄 Reset Progress',
    'main.start': '🚀 Start Learning',
    
    // Navigation
    'nav.main': 'Home',
    'nav.annotation': 'Annotation',
    'nav.theory': 'Theory',
    'nav.practice': 'Practice',
    'nav.tests': 'Tests',
    'nav.trainers': 'Trainers',
    'nav.glossary': 'Glossary',
    'nav.sources': 'Sources',
    
    // Navigation buttons
    'btn.back': '← Back',
    'btn.next': 'Next →',
    'btn.hint': '💡 Hint',
    'btn.check': '✓ Check',
    'btn.retry': '🔄 Try Again',
    'btn.continue': 'Continue',
    
    // Common phrases
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success!',
    'common.correct': 'Correct!',
    'common.incorrect': 'Incorrect',
    'common.completed': 'Completed',
    'common.notStarted': 'Not Started',
  }
};

// Словарь для автоматического перевода текста
const TEXT_REPLACEMENTS = {
  en: {
    // Общие слова
    'Добро пожаловать': 'Welcome',
    'Начать обучение': 'Start Learning',
    'Перейти': 'Go to',
    'Назад': 'Back',
    'Вперед': 'Next',
    'Подсказка': 'Hint',
    'Проверить': 'Check',
    'Попробовать снова': 'Try Again',
    'Продолжить': 'Continue',
    'Загрузка': 'Loading',
    'Ошибка': 'Error',
    'Правильно': 'Correct',
    'Неправильно': 'Incorrect',
    'Выполнено': 'Completed',
    'Сбросить прогресс': 'Reset Progress',
    'Мой прогресс': 'My Progress',
    
    // Разделы
    'Теория': 'Theory',
    'Практика': 'Practice',
    'Тесты': 'Tests',
    'Тренажёры': 'Trainers',
    'Глоссарий': 'Glossary',
    'Источники': 'Sources',
    'Аннотация': 'Annotation',
    'Главная': 'Home',
    
    // Описания
    'разделов': 'sections',
    'заданий': 'tasks',
    'тестов': 'tests',
    'терминов': 'terms',
    'от основ до проектов': 'from basics to projects',
    'с пошаговыми подсказками': 'with step-by-step hints',
    'Проверь знания с разбором ошибок': 'Check your knowledge with error analysis',
    'по робототехнике': 'on robotics',
    
    // Робототехника
    'робототехника': 'robotics',
    'робот': 'robot',
    'датчик': 'sensor',
    'мотор': 'motor',
    'программа': 'program',
    'алгоритм': 'algorithm',
    'конструктор': 'constructor',
    'модель': 'model',
    'проект': 'project',
  }
};

// Текущий язык
let currentLang = localStorage.getItem('lang') || 'ru';

// Получить перевод
function t(key) {
  return TRANSLATIONS[currentLang][key] || key;
}

// Автоматический перевод текста
function translateText(text) {
  if (currentLang === 'ru' || !text) return text;
  
  let translated = text;
  const replacements = TEXT_REPLACEMENTS[currentLang];
  
  if (replacements) {
    // Сортируем по длине (длинные фразы первыми)
    const sortedKeys = Object.keys(replacements).sort((a, b) => b.length - a.length);
    
    for (const key of sortedKeys) {
      const regex = new RegExp(key, 'gi');
      translated = translated.replace(regex, replacements[key]);
    }
  }
  
  return translated;
}

// Применить переводы ко всем элементам с data-i18n
function applyTranslations() {
  // Переводим элементы с data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = translation;
    } else {
      el.textContent = translation;
    }
  });
  
  // Переводим title атрибуты
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
  });
  
  // Автоматический перевод всего текстового контента
  if (currentLang !== 'ru') {
    translatePageContent();
  }
}

// Перевод всего контента страницы
function translatePageContent() {
  const container = document.getElementById('contentContainer');
  if (!container) return;
  
  // Переводим текстовые узлы
  const walker = document.createTreeWalker(
    container,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        // Пропускаем пустые узлы и узлы внутри script/style
        if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );
  
  const textNodes = [];
  let node;
  while (node = walker.nextNode()) {
    textNodes.push(node);
  }
  
  // Переводим каждый текстовый узел
  textNodes.forEach(node => {
    const originalText = node.textContent;
    const translatedText = translateText(originalText);
    if (translatedText !== originalText) {
      node.textContent = translatedText;
    }
  });
  
  // Переводим placeholder и title атрибуты
  container.querySelectorAll('[placeholder]').forEach(el => {
    el.placeholder = translateText(el.placeholder);
  });
  
  container.querySelectorAll('[title]').forEach(el => {
    el.title = translateText(el.title);
  });
}

// Установить язык
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  
  // Обновляем интерфейс
  document.querySelector('.header h1').innerHTML = `<span></span> ${t('interface.title')}`;
  document.querySelector('.header p').textContent = t('interface.subtitle');
  document.getElementById('searchInput').placeholder = t('interface.search');
  document.getElementById('scrollTopBtn').title = t('interface.scrollTop');
  document.getElementById('langBtn').textContent = t('interface.lang');
  
  // Обновляем текст кнопки темы
  const isDark = document.body.classList.contains('dark');
  document.getElementById('themeBtn').textContent = isDark ? t('interface.theme.dark') : t('interface.theme.light');
  
  // Применяем переводы к текущему контенту
  applyTranslations();
  
  // Перезагружаем текущую секцию для применения переводов
  if (typeof currentSection !== 'undefined' && currentSection) {
    const section = currentSection;
    setTimeout(() => {
      if (typeof show === 'function') {
        show(section);
      }
    }, 50);
  }
}

// Инициализация при загрузке
window.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
});

console.log('[TRANSLATIONS] Система переводов загружена');
