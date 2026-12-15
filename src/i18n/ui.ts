export type Lang = 'ru' | 'en';

export const ui = {
  ru: {
    siteName: 'CosmosX',
    siteTagline: 'Личный сайт Дмитрия Ермолаева: машинное обучение, компьютерное зрение, робототехника, заметки про ИИ и проекты.',
    authorName: 'Дмитрий Ермолаев',
    nav: {
      radar: 'Лабораторный журнал',
      radarShort: 'Журнал',
      indexes: 'Справочник',
      lab: 'Проекты',
      about: 'Обо мне',
      archive: 'Архив 2021–2024'
    },
    categories: {
      all: 'Все',
      robotics: 'Роботы',
      'cv-ml': 'Зрение и ML',
      'ai-tools': 'Инструменты',
      'ai-economics': 'Экономика ИИ'
    },
    verdicts: {
      all: 'Все оценки',
      adopt: 'Использую',
      watch: 'Наблюдаю',
      hype: 'Больше шума'
    },
    domains: {
      robotics: 'Робототехника',
      'cv-ml': 'Компьютерное зрение',
      product: 'Продукт и аналитика',
      embedded: 'Железо'
    },
    common: {
      allRadar: 'Все заметки',
      allLab: 'Все проекты',
      allIndexes: 'Весь справочник',
      backToRadar: '←\u00A0Все заметки',
      backToLab: '←\u00A0Все проекты',
      updated: 'Обновлено',
      minRead: 'минут',
      themeToggle: 'Сменить тему',
      downloadCvRu: 'Резюме\u00A0PDF\u00A0(RU)',
      downloadCvEn: 'CV\u00A0PDF\u00A0(EN)',
      searchPlaceholder: 'Фильтр по названию или стеку...'
    }
  },
  en: {
    siteName: 'CosmosX',
    siteTagline: 'Personal site of Dmitriy Ermolaev: machine learning, computer vision, robotics, AI notes, and engineering projects.',
    authorName: 'Dmitriy Ermolaev',
    nav: {
      radar: 'Lab Journal',
      radarShort: 'Journal',
      indexes: 'Tables',
      lab: 'Projects',
      about: 'About',
      archive: 'Archive 2021–2024'
    },
    categories: {
      all: 'All',
      robotics: 'Robotics',
      'cv-ml': 'Vision & ML',
      'ai-tools': 'Tools',
      'ai-economics': 'AI Economics'
    },
    verdicts: {
      all: 'All',
      adopt: 'In use',
      watch: 'Watching',
      hype: 'Mostly hype'
    },
    domains: {
      robotics: 'Robotics',
      'cv-ml': 'Computer Vision',
      product: 'Product & Analytics',
      embedded: 'Hardware'
    },
    common: {
      allRadar: 'All notes',
      allLab: 'All projects',
      allIndexes: 'All tables',
      backToRadar: '←\u00A0All notes',
      backToLab: '←\u00A0All projects',
      updated: 'Updated',
      minRead: 'min',
      themeToggle: 'Toggle theme',
      downloadCvRu: 'Resume\u00A0PDF\u00A0(RU)',
      downloadCvEn: 'CV\u00A0PDF\u00A0(EN)',
      searchPlaceholder: 'Filter by name or stack...'
    }
  }
} as const;

export function localizedPath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean === '/' || clean.endsWith('/') || /\.[a-z0-9]+$/i.test(clean) ? clean : `${clean}/`;
  if (lang === 'ru') return withSlash;
  return withSlash === '/' ? '/en/' : `/en${withSlash}`;
}

export function switchLangPath(currentPath: string, targetLang: Lang): string {
  const normalized = currentPath.replace(/\/+$/, '') || '/';
  if (normalized === '/404' || normalized === '/404.html') {
    return localizedPath(targetLang, '/');
  }
  const withoutEn = normalized === '/en' ? '/' : normalized.replace(/^\/en(\/|$)/, '/');
  return localizedPath(targetLang, withoutEn);
}

export function formatShortDate(date: Date, lang: Lang): string {
  return formatMonthYear(date, lang);
}

export function formatMonthYear(date: Date, lang: Lang): string {
  const raw = new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    month: 'long',
    year: 'numeric'
  })
    .format(date)
    .replace(/\s*г\.$/, '')
    .replace(/\s+/g, '\u00A0');
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export function formatReadingTime(minutes: number, lang: Lang): string {
  if (lang === 'en') return `${minutes}\u00A0min\u00A0read`;
  const mod10 = minutes % 10;
  const mod100 = minutes % 100;
  if (mod10 === 1 && mod100 !== 11) return `${minutes}\u00A0минута`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${minutes}\u00A0минуты`;
  return `${minutes}\u00A0минут`;
}
