export const site = {
  name: 'OpenWords',
  origin: 'https://www.openwords.ai',
  email: 'admin@openwords.ai',
  appStoreUrl: 'https://apps.apple.com/us/app/openwords/id6754798978',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.slovy.slovymovyapp',
  ogImage: '/OG_OW.png',
  gaMeasurementId: 'G-23FWM07P5G'
};

export const locales = {
  en: {
    code: 'en',
    base: '',
    label: 'English',
    nativeLabel: 'English',
    flag: 'GB',
    htmlLang: 'en'
  },
  cs: {
    code: 'cs',
    base: '/cs',
    label: 'Czech',
    nativeLabel: 'Čeština',
    flag: 'CZ',
    htmlLang: 'cs'
  },
  de: {
    code: 'de',
    base: '/de',
    label: 'German',
    nativeLabel: 'Deutsch',
    flag: 'DE',
    htmlLang: 'de'
  },
  es: {
    code: 'es',
    base: '/es',
    label: 'Spanish',
    nativeLabel: 'Español',
    flag: 'ES',
    htmlLang: 'es'
  },
  fr: {
    code: 'fr',
    base: '/fr',
    label: 'French',
    nativeLabel: 'Français',
    flag: 'FR',
    htmlLang: 'fr'
  },
  it: {
    code: 'it',
    base: '/it',
    label: 'Italian',
    nativeLabel: 'Italiano',
    flag: 'IT',
    htmlLang: 'it'
  },
  nl: {
    code: 'nl',
    base: '/nl',
    label: 'Dutch',
    nativeLabel: 'Nederlands',
    flag: 'NL',
    htmlLang: 'nl'
  },
  pl: {
    code: 'pl',
    base: '/pl',
    label: 'Polish',
    nativeLabel: 'Polski',
    flag: 'PL',
    htmlLang: 'pl'
  },
  ru: {
    code: 'ru',
    base: '/ru',
    label: 'Russian',
    nativeLabel: 'Русский',
    flag: 'RU',
    htmlLang: 'ru'
  },
  tr: {
    code: 'tr',
    base: '/tr',
    label: 'Turkish',
    nativeLabel: 'Türkçe',
    flag: 'TR',
    htmlLang: 'tr'
  }
} as const;

export const languages = {
  english: {
    slug: 'english',
    name: 'English',
    flag: '🇬🇧',
    displayName: {
      en: 'English',
      pl: 'Angielski',
      nl: 'Engels',
      ru: 'Английский',
      it: 'Inglese',
      es: 'Inglés',
      de: 'Englisch',
      fr: 'Anglais',
      cs: 'Angličtina',
      tr: 'İngilizce'
    },
    localName: {
      en: 'English',
      pl: 'angielskiego',
      nl: 'Engels',
      ru: 'английский',
      it: 'inglese',
      es: 'inglés',
      de: 'Englisch',
      fr: 'anglais',
      cs: 'angličtiny',
      tr: 'İngilizce'
    },
    vocabPhrase: {
      en: 'English vocabulary',
      pl: 'słownictwa angielskiego',
      nl: 'Engelse woordenschat',
      ru: 'английские слова',
      it: 'vocabolario inglese',
      es: 'vocabulario inglés',
      de: 'englischer Wortschatz',
      fr: 'vocabulaire anglais',
      cs: 'slovní zásoba angličtiny',
      tr: 'İngilizce kelime dağarcığı'
    },
    learners: {
      en: 'non-native speakers building everyday, academic, or professional English vocabulary',
      pl: 'osobach uczących się języka angielskiego na potrzeby pracy, studiów oraz codziennego czytania',
      nl: 'iedereen die de Engelse woordenschat wil opbouwen voor werk, studie of dagelijks lezen',
      ru: 'тех, кто учит английскую лексику для работы, учёбы или чтения литературы в оригинале',
      it: 'chi studia l\'inglese per il lavoro, lo studio o la lettura quotidiana',
      es: 'quienes aprenden inglés para el trabajo, los estudios o la lectura diaria',
      de: 'alle, die ihren englischen Wortschatz für Beruf, Studium oder das tägliche Lesen aufbauen wollen',
      fr: 'ceux qui apprennent l\'anglais pour le travail, les études ou leurs lectures quotidiennes',
      cs: 'ty, kteří se učí anglicky kvůli práci, studiu nebo každodennímu čtení',
      tr: 'iş, eğitim veya günlük okumalar için İngilizce öğrenenler'
    },
    examples: ['approach', 'reliable', 'evidence']
  },
  dutch: {
    slug: 'dutch',
    name: 'Dutch',
    flag: '🇳🇱',
    displayName: {
      en: 'Dutch',
      pl: 'Niderlandzki',
      nl: 'Nederlands',
      ru: 'Нидерландский',
      it: 'Olandese',
      es: 'Neerlandés',
      de: 'Niederländisch',
      fr: 'Néerlandais',
      cs: 'Nizozemština',
      tr: 'Felemenkçe'
    },
    localName: {
      en: 'Dutch',
      pl: 'niderlandzkiego',
      nl: 'Nederlands',
      ru: 'нидерландский',
      it: 'olandese',
      es: 'neerlandés',
      de: 'Niederländisch',
      fr: 'néerlandais',
      cs: 'nizozemštiny',
      tr: 'Felemenkçe'
    },
    vocabPhrase: {
      en: 'Dutch vocabulary',
      pl: 'słownictwa niderlandzkiego',
      nl: 'Nederlandse woordenschat',
      ru: 'нидерландские слова',
      it: 'vocabolario olandese',
      es: 'vocabulario neerlandés',
      de: 'niederländischer Wortschatz',
      fr: 'vocabulaire néerlandais',
      cs: 'slovní zásoba nizozemštiny',
      tr: 'Felemenkçe kelime dağarcığı'
    },
    learners: {
      en: 'Dutch learners, NT2 students, and people living or working in the Netherlands or Belgium',
      pl: 'osobach uczących się języka niderlandzkiego na potrzeby codziennego życia, pracy lub przygotowujących się do egzaminów NT2',
      nl: 'NT2-leerders, expats en iedereen die de Nederlandse woordenschat doelgericht wil oefenen',
      ru: 'студентов курсов NT2, экспатов и всех, кто учит нидерландскую лексику для жизни и работы в стране',
      it: 'chi studia l\'olandese, gli studenti NT2 e chi vive o lavora nei Paesi Bassi o in Belgio',
      es: 'quienes aprenden neerlandés, los estudiantes de NT2 y quienes viven o trabajan en los Países Bajos o Bélgica',
      de: 'Niederländischlernende, NT2-Teilnehmende und alle, die in den Niederlanden oder Belgien leben oder arbeiten',
      fr: 'les apprenants du néerlandais, les candidats à l\'examen NT2 et ceux qui vivent ou travaillent aux Pays-Bas ou en Belgique',
      cs: 'ty, kteří se učí nizozemsky, připravují se na zkoušku NT2 nebo žijí a pracují v Nizozemsku či Belgii',
      tr: 'Felemenkçe öğrenenler, NT2 sınavına hazırlananlar ve Hollanda ya da Belçika\'da yaşayıp çalışan herkes'
    },
    examples: ['afspraak', 'duidelijk', 'omgeving']
  },
  polish: {
    slug: 'polish',
    name: 'Polish',
    flag: '🇵🇱',
    displayName: {
      en: 'Polish',
      pl: 'Polski',
      nl: 'Pools',
      ru: 'Польский',
      it: 'Polacco',
      es: 'Polaco',
      de: 'Polnisch',
      fr: 'Polonais',
      cs: 'Polština',
      tr: 'Lehçe'
    },
    localName: {
      en: 'Polish',
      pl: 'polskiego',
      nl: 'Pools',
      ru: 'польский',
      it: 'polacco',
      es: 'polaco',
      de: 'Polnisch',
      fr: 'polonais',
      cs: 'polštiny',
      tr: 'Lehçe'
    },
    vocabPhrase: {
      en: 'Polish vocabulary',
      pl: 'słownictwa polskiego',
      nl: 'Poolse woordenschat',
      ru: 'польские слова',
      it: 'vocabolario polacco',
      es: 'vocabulario polaco',
      de: 'polnischer Wortschatz',
      fr: 'vocabulaire polonais',
      cs: 'slovní zásoba polštiny',
      tr: 'Lehçe kelime dağarcığı'
    },
    learners: {
      en: 'Polish learners, heritage speakers, and students preparing for language exams',
      pl: 'uczniach, studentach oraz wszystkich tych, którzy chcą świadomie i precyzyjnie poszerzać swój zasób słownictwa w języku polskim',
      nl: 'mensen die Pools leren, erfgoedsprekers (heritage speakers) en studenten die hun actieve woordenschat willen versterken',
      ru: 'тех, кто учит польский язык, а также для билингвов и студентов, которые готовятся к сдаче языковых экзаменов',
      it: 'chi studia il polacco, i parlanti di origine e gli studenti che si preparano agli esami di lingua',
      es: 'quienes aprenden polaco, los hablantes de herencia y los estudiantes que se preparan para exámenes de idioma',
      de: 'Polnischlernende, Herkunftssprecher und alle, die sich auf Sprachprüfungen vorbereiten',
      fr: 'les apprenants du polonais, les personnes d\'origine polonaise et les étudiants qui préparent un examen de langue',
      cs: 'ty, kteří se učí polsky, mají polské kořeny nebo se připravují na jazykové zkoušky',
      tr: 'Lehçe öğrenenler, Lehçe köklerine sahip olanlar ve dil sınavlarına hazırlanan öğrenciler'
    },
    examples: ['znaczenie', 'wymagać', 'przykład']
  },
  russian: {
    slug: 'russian',
    name: 'Russian',
    flag: '🇷🇺',
    displayName: {
      en: 'Russian',
      pl: 'Rosyjski',
      nl: 'Russisch',
      ru: 'Русский',
      it: 'Russo',
      es: 'Ruso',
      de: 'Russisch',
      fr: 'Russe',
      cs: 'Ruština',
      tr: 'Rusça'
    },
    localName: {
      en: 'Russian',
      pl: 'rosyjskiego',
      nl: 'Russisch',
      ru: 'русский',
      it: 'russo',
      es: 'ruso',
      de: 'Russisch',
      fr: 'russe',
      cs: 'ruštiny',
      tr: 'Rusça'
    },
    vocabPhrase: {
      en: 'Russian vocabulary',
      pl: 'słownictwa rosyjskiego',
      nl: 'Russische woordenschat',
      ru: 'русские слова',
      it: 'vocabolario russo',
      es: 'vocabulario ruso',
      de: 'russischer Wortschatz',
      fr: 'vocabulaire russe',
      cs: 'slovní zásoba ruštiny',
      tr: 'Rusça kelime dağarcığı'
    },
    learners: {
      en: 'Russian learners and native speakers who want richer, more precise vocabulary',
      pl: 'osobach uczących się języka rosyjskiego oraz rodzimych użytkownikach (native speakerach), którzy chcą rozwijać bardziej precyzyjne i zaawansowane słownictwo',
      nl: 'iedereen die Russisch leert en voor moedertaalsprekers die een preciezere of geavanceerdere woordenschat willen opbouwen',
      ru: 'тех, кто изучает русский язык как иностранный, а также для носителей языка, желающих расширить свой активный словарный запас',
      it: 'chi studia il russo e i madrelingua che desiderano un vocabolario più ricco e preciso',
      es: 'quienes aprenden ruso y los hablantes nativos que quieren un vocabulario más rico y preciso',
      de: 'Russischlernende und Muttersprachler, die einen reicheren, präziseren Wortschatz aufbauen möchten',
      fr: 'les apprenants du russe et les locuteurs natifs qui souhaitent enrichir et préciser leur vocabulaire',
      cs: 'ty, kteří se učí rusky, i rodilé mluvčí, kteří chtějí bohatší a přesnější slovní zásobu',
      tr: 'Rusça öğrenenler ve daha zengin, daha kesin bir kelime dağarcığı isteyen ana dili Rusça olanlar'
    },
    examples: ['смысл', 'пример', 'точный']
  }
} as const;

// Learning languages the app already supports but that have no /learn page or
// word lists on the website yet (German, French). They appear in the homepage hero chips, the
// language cards and the roadmap's "Available today" list, but generate no
// routes, nav links or sitemap entries. When a language's learn page ships,
// move its entry into `languages` above (and add its copy in copy.ts).
export const appOnlyLanguages = {
  french: {
    slug: 'french',
    name: 'French',
    flag: '🇫🇷',
    displayName: {
      en: 'French',
      pl: 'Francuski',
      nl: 'Frans',
      ru: 'Французский',
      it: 'Francese',
      es: 'Francés',
      de: 'Französisch',
      fr: 'Français',
      cs: 'Francouzština',
      tr: 'Fransızca'
    },
    localName: {
      en: 'French',
      pl: 'francuskiego',
      nl: 'Frans',
      ru: 'французский',
      it: 'francese',
      es: 'francés',
      de: 'Französisch',
      fr: 'français',
      cs: 'francouzštiny',
      tr: 'Fransızca'
    }
  },
  german: {
    slug: 'german',
    name: 'German',
    flag: '🇩🇪',
    displayName: {
      en: 'German',
      pl: 'Niemiecki',
      nl: 'Duits',
      ru: 'Немецкий',
      it: 'Tedesco',
      es: 'Alemán',
      de: 'Deutsch',
      fr: 'Allemand',
      cs: 'Němčina',
      tr: 'Almanca'
    },
    localName: {
      en: 'German',
      pl: 'niemieckiego',
      nl: 'Duits',
      ru: 'немецкий',
      it: 'tedesco',
      es: 'alemán',
      de: 'Deutsch',
      fr: 'allemand',
      cs: 'němčiny',
      tr: 'Almanca'
    }
  }
} as const;

// Languages that definitions + example sentences are translated into, shown in
// the "Every meaning, in your language" band on each /learn page. Names are
// localised to the page's own locale (SEO: single-language content signal).
// `exclude` drops the band entry that matches the page's own learn language.
// `only` restricts an entry to a single learn language (the app translates into
// it only when you study that language); the roadmap flags these as English-only.
export const translationLanguages = [
  { code: 'DE', name: { en: 'German', pl: 'Niemiecki', nl: 'Duits', ru: 'Немецкий', it: 'Tedesco', es: 'Alemán', de: 'Deutsch', fr: 'Allemand', cs: 'Němčina', tr: 'Almanca' } },
  { code: 'EN', exclude: 'english', name: { en: 'English', pl: 'Angielski', nl: 'Engels', ru: 'Английский', it: 'Inglese', es: 'Inglés', de: 'Englisch', fr: 'Anglais', cs: 'Angličtina', tr: 'İngilizce' } },
  { code: 'ES', name: { en: 'Spanish', pl: 'Hiszpański', nl: 'Spaans', ru: 'Испанский', it: 'Spagnolo', es: 'Español', de: 'Spanisch', fr: 'Espagnol', cs: 'Španělština', tr: 'İspanyolca' } },
  { code: 'FR', name: { en: 'French', pl: 'Francuski', nl: 'Frans', ru: 'Французский', it: 'Francese', es: 'Francés', de: 'Französisch', fr: 'Français', cs: 'Francouzština', tr: 'Fransızca' } },
  { code: 'IT', name: { en: 'Italian', pl: 'Włoski', nl: 'Italiaans', ru: 'Итальянский', it: 'Italiano', es: 'Italiano', de: 'Italienisch', fr: 'Italien', cs: 'Italština', tr: 'İtalyanca' } },
  { code: 'NL', exclude: 'dutch', name: { en: 'Dutch', pl: 'Niderlandzki', nl: 'Nederlands', ru: 'Нидерландский', it: 'Olandese', es: 'Neerlandés', de: 'Niederländisch', fr: 'Néerlandais', cs: 'Nizozemština', tr: 'Felemenkçe' } },
  { code: 'PL', exclude: 'polish', name: { en: 'Polish', pl: 'Polski', nl: 'Pools', ru: 'Польский', it: 'Polacco', es: 'Polaco', de: 'Polnisch', fr: 'Polonais', cs: 'Polština', tr: 'Lehçe' } },
  { code: 'TR', name: { en: 'Turkish', pl: 'Turecki', nl: 'Turks', ru: 'Турецкий', it: 'Turco', es: 'Turco', de: 'Türkisch', fr: 'Turc', cs: 'Turečtina', tr: 'Türkçe' } },
  { code: 'CS', name: { en: 'Czech', pl: 'Czeski', nl: 'Tsjechisch', ru: 'Чешский', it: 'Ceco', es: 'Checo', de: 'Tschechisch', fr: 'Tchèque', cs: 'Čeština', tr: 'Çekçe' } },
  { code: 'ZH', name: { en: 'Simplified Chinese', pl: 'Chiński uproszczony', nl: 'Vereenvoudigd Chinees', ru: 'Упрощённый китайский', it: 'Cinese semplificato', es: 'Chino simplificado', de: 'Vereinfachtes Chinesisch', fr: 'Chinois simplifié', cs: 'Zjednodušená čínština', tr: 'Basitleştirilmiş Çince' } },
  { code: 'RU', exclude: 'russian', name: { en: 'Russian', pl: 'Rosyjski', nl: 'Russisch', ru: 'Русский', it: 'Russo', es: 'Ruso', de: 'Russisch', fr: 'Russe', cs: 'Ruština', tr: 'Rusça' } },
  { code: 'JA', only: 'english', name: { en: 'Japanese', pl: 'Japoński', nl: 'Japans', ru: 'Японский', it: 'Giapponese', es: 'Japonés', de: 'Japanisch', fr: 'Japonais', cs: 'Japonština', tr: 'Japonca' } },
  { code: 'PT', only: 'english', name: { en: 'European Portuguese', pl: 'Portugalski europejski', nl: 'Europees Portugees', ru: 'Европейский португальский', it: 'Portoghese europeo', es: 'Portugués europeo', de: 'Europäisches Portugiesisch', fr: 'Portugais européen', cs: 'Evropská portugalština', tr: 'Avrupa Portekizcesi' } }
] as const;

export type LocaleCode = keyof typeof locales;
export type LanguageSlug = keyof typeof languages;
export type AppOnlyLanguageSlug = keyof typeof appOnlyLanguages;

export const localeCodes = Object.keys(locales) as LocaleCode[];
export const languageSlugs = Object.keys(languages) as LanguageSlug[];
export const appOnlyLanguageSlugs = Object.keys(appOnlyLanguages) as AppOnlyLanguageSlug[];

// Display order for "supported languages" lists (hero chips, homepage cards,
// roadmap "Available today"): English first, then German and French, then the rest.
// Keep the prose lists in copy.ts and llms.txt.ts in the same order.
export type SupportedLanguageSlug = LanguageSlug | AppOnlyLanguageSlug;
export const supportedLanguageSlugs: SupportedLanguageSlug[] = ['english', 'german', 'french', 'dutch', 'polish', 'russian'];
export const hasLearnPage = (slug: SupportedLanguageSlug): slug is LanguageSlug => slug in languages;
export const languageInfo = (slug: SupportedLanguageSlug) =>
  hasLearnPage(slug) ? languages[slug] : appOnlyLanguages[slug];

export function localizePath(locale: LocaleCode, path = '/') {
  const cleanPath = path === '/' ? '' : path.replace(/\/$/, '');
  const base = locales[locale].base;
  const full = `${base}${cleanPath}`;
  return full === '' ? '/' : `${full}/`;
}

export function absoluteUrl(path = '/') {
  return `${site.origin}${path}`;
}

export function alternateLinks(path = '/') {
  return localeCodes.map((locale) => ({
    lang: locale,
    href: absoluteUrl(localizePath(locale, path))
  }));
}

// Indexable pages that exist only in English (no locale variants), so they get a
// self-canonical and a bare sitemap entry — no hreflang alternates.
export const standalonePaths = ['/about/', '/roadmap/'];

// Word-list pages teach a language's vocabulary, but the chrome is localized, so
// they exist in every locale with a full hreflang set (paths after the locale
// prefix). Keep these slugs in sync with the registry in `wordLists.ts`.
// (site.ts can't import wordLists.ts — that would be a circular import.)
// Ordered like the learn pages (`languages` above): english, dutch, polish, russian.
export const wordListLanguages = ['english', 'dutch', 'polish', 'russian'] as const;
export const wordListSlugs: Record<(typeof wordListLanguages)[number], string[]> = {
  english: [
    '500-most-common',
    'travel-vocabulary',
    'work-vocabulary',
    'cooking-vocabulary',
    'football-vocabulary',
    'harry-potter-vocabulary',
    'school-vocabulary',
    'emotions-vocabulary',
    'housing-vocabulary'
  ],
  dutch: ['just-arrived', '500-most-common', 'knm-exam', 'supermarket', 'at-the-doctor', 'family'],
  polish: ['administration-and-documents', 'healthcare-and-dentist', 'renting-and-housing', 'home-and-household'],
  russian: [
    'family-and-people',
    'food-and-kitchen',
    'city-and-transport',
    'home-and-housing',
    'shopping-and-money',
    'health-and-body',
    'clothes-and-appearance',
    'weather-and-nature',
    'work-and-career',
    'feelings-and-emotions'
  ]
};
const wordListPaths = wordListLanguages.flatMap((lang) => [
  `/word-lists/${lang}`,
  ...wordListSlugs[lang].map((s) => `/word-lists/${lang}/${s}`)
]);

export function allIndexablePaths() {
  const paths = ['/'];

  for (const lang of languageSlugs) {
    paths.push(`/learn/${lang}/`);
  }

  for (const wl of wordListPaths) {
    paths.push(localizePath('en', wl));
  }

  for (const locale of localeCodes.filter((code) => code !== 'en')) {
    paths.push(localizePath(locale, '/'));
    for (const lang of languageSlugs) {
      paths.push(localizePath(locale, `/learn/${lang}`));
    }
    for (const wl of wordListPaths) {
      paths.push(localizePath(locale, wl));
    }
  }

  return paths;
}
