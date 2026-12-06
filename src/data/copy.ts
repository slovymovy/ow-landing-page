import { languages, translationLanguages, type LanguageSlug, type LocaleCode } from './site';

export const homeCopy = {
  en: {
    title: 'OpenWords - Vocabulary app for English, German, French, Dutch, Polish and Russian',
    description: 'Look up any word, save the exact meaning in one tap, and review it with spaced repetition. Free vocabulary app for English, German, French, Dutch, Polish, and Russian.',
    navDownload: 'Download',
    eyebrow: 'Available on iOS & Android',
    heroEyebrow: 'Dictionary & flashcards',
    h1: 'Build vocabulary from words you actually meet.',
    heroH1Em: 'actually meet.',
    heroH1Html: 'Look up any word.<br>Save it.<br><em>Remember it.</em>',
    heroTagline: 'Free · No account required · Works offline',
    subtitle: 'Remember the words you usually forget by tomorrow. OpenWords is a dictionary and flashcard app for English, German, French, Dutch, Polish, and Russian. Look up a word you just met, save its exact meaning in one tap, and it comes back as a flashcard until it sticks.',
    problemTitle: 'You already look words up. You already forget them. That\'s not your fault.',
    problemTitleEm: 'That\'s not your fault.',
    problem: 'Forgetting is how memory works — a word you meet once is supposed to fade. The fix isn\'t more discipline. It\'s seeing the word again at the right moment, in different ways. OpenWords closes that loop: the lookup is the flashcard, the review schedule runs itself, and each word comes back as a different kind of card so it sticks from more than one angle.',
    problemTitleHtml: 'The word you looked up yesterday<br>is <em>already fading.</em>',
    problemLead: 'It\'s not a memory flaw — it\'s just how the brain works. A word you only see once will fade. The fix is seeing it again at the exact right moment.',
    beforeLabel: 'Without OpenWords',
    beforeText: 'You look up a word today — and forget it by next week.',
    afterLabel: 'With OpenWords',
    afterText: 'Save it in one tap. Review it until it sticks.',
    loopTitle: 'Look up any word in seconds.',
    loop: 'Look up a word you just read or heard. OpenWords shows all its meanings — not just one generic translation. Pick the definition that matches your context and tap save.',
    loop2: 'You might already ask AI what a word means — but that answer vanishes the moment you close the chat. Here, every lookup is one tap away from being saved and mastered.',
    dictionaryTitle: 'A dictionary that teaches, not just translates.',
    dictionary: 'Every entry shows meanings, examples, CEFR level, frequency, and word family. So you know what the word means, how it\'s used, whether it\'s worth learning now, and which related forms come with it.',
    srsTitle: 'Reviewed the way memory works.',
    srs: 'Spaced repetition brings each word back right before you\'d forget it. And each word comes back as a different kind of card — recognition, recall, in context — so it sets from more than one angle.',
    trackTitle: 'Watch it stick.',
    track: 'A calendar marks every day you reviewed. A streak tracks consecutive days. Word counts show how your library grows. Nothing to configure — the schedule runs itself.',
    howItWorksEyebrow: 'How it works',
    howItWorksTitle: "From a word you look up to a word you'll keep.",
    howItWorksSub: 'No setup. No deck building. No manual card creation. The dictionary is the flashcard.',
    howStepChips: ['01 Look up', '02 Save', '03 Study', '04 Track'],
    cardTypesEyebrow: '5 card formats',
    cardTypesTitle: 'Words come back differently — so they stick from more than one angle.',
    formeEyebrow: 'Who it\'s for',
    formeTitle: 'Is OpenWords for you?',
    formeItems: [
      { lead: 'If you are at any level', desc: 'Save and learn the exact words you need, from beginner to fluent.' },
      { lead: 'If you want real vocabulary growth', desc: 'OpenWords focuses on moving words from your passive memory into your active vocabulary.' },
      { lead: 'If you prefer practice over play', desc: 'Get a clean tool dedicated to study, not a game designed to hook you.' },
      { lead: 'If you are disappointed with superficial apps', desc: 'Get a tool with all the information you need, without hidden paywalls or ads.' }
    ],
    trustTitle: 'Free. No account. Offline.',
    trust: 'OpenWords is built for serious learners who want less friction: no registration, no email, and no internet required for core study.',
    languagesEyebrow: 'Supported Languages',
    learnVerb: 'Learn',
    languagesTitle: 'Pick a language to build your vocabulary.',
    languagesSubtitle: 'Every language ships with a curated set of common words. Search anything beyond that and we prepare the entry for you.',
    faqTitle: 'Questions learners ask',
    finalCta: 'Start building your own wordbook.',
    ctaSub: "Learning new words shouldn't be a struggle. And with OpenWords, it won't be.",
    footerTagline: 'Build vocabulary from words you actually meet.',
    facts: [
      ['Free.', 'No subscriptions, no paywalls.'],
      ['No account.', 'No email, no sign-up.'],
      ['Offline.', 'Works without internet.']
    ],
    footerLearn: 'Learn',
    footerLegal: 'Legal',
    footerAbout: 'About',
    footerRoadmap: 'Roadmap',
    footerContact: 'Contact',
    footerBottom: 'Made by language learners, for language learners.',
    privacy: 'Privacy Policy',
    sitemap: 'Sitemap',
    ui: {
      mainNavigation: 'Main navigation',
      languageVersions: 'Language versions',
      changeLang: 'Change language',
      language: 'Language',
      mobileNavigation: 'Mobile navigation',
      mobileLanguageVersions: 'Mobile language versions',
      openMenu: 'Open menu',
      drawerLearnLabel: 'Learn vocabulary',
      drawerWordListsLabel: 'Word lists',
      navLearn: 'Learn',
      navWordLists: 'Word lists',
      drawerLocaleLabel: 'Language version',
      supportedLanguages: 'Supported languages',
      searchMascotAlt: 'OpenWords mascot searching vocabulary',
      savedMascotAlt: 'OpenWords mascot with saved vocabulary',
      searchScreenAlt: 'OpenWords search screen',
      meaningCardAlt: 'OpenWords word meaning card',
      savedScreenAlt: 'OpenWords saved words screen',
      savedCardsAlt: 'OpenWords saved word cards',
      statsScreenAlt: 'OpenWords progress screen with calendar and streak'
    }
  },
  pl: {
    title: 'OpenWords – aplikacja do nauki słownictwa (angielski, niemiecki, francuski, niderlandzki, polski, rosyjski)',
    description: 'Sprawdzaj słówka, zapisuj ich dokładne znaczenie jednym kliknięciem i powtarzaj je metodą powtórek interwałowych. Darmowa aplikacja bez logowania i offline.',
    navDownload: 'Pobierz',
    eyebrow: 'Dostępne na iOS i Androida',
    heroEyebrow: 'Słownik i fiszki',
    h1: 'Buduj bogate słownictwo na bazie słów, które naprawdę napotykasz.',
    heroH1Em: 'naprawdę napotykasz.',
    heroH1Html: 'Znajdź słowo.<br>Zapisz je.<br><em>Zapamiętaj.</em>',
    heroTagline: 'Całkowicie za darmo · Bez zakładania konta · Działa offline',
    subtitle: 'Zapamiętaj słowa, które zwykle zapominasz już do jutra. OpenWords to słownik i aplikacja do fiszek dla języka angielskiego, niemieckiego, francuskiego, niderlandzkiego, polskiego i rosyjskiego. Zapisz dokładne znaczenie nowego słowa jednym kliknięciem i powtarzaj je na fiszkach, aż na dobre zapadnie Ci w pamięć.',
    problemTitle: 'I tak już sprawdzasz nowe słówka. I tak zaraz je zapominasz. To nie Twoja wina.',
    problemTitleEm: 'To nie Twoja wina.',
    problem: 'Zapominanie to naturalny mechanizm pamięci – słowo usłyszane tylko raz ma prawo ulecieć. Rozwiązaniem nie jest większa dyscyplina, lecz ponowne zetknięcie się ze słowem we właściwym momencie i na różne sposoby. OpenWords zamyka to błędne koło: samo wyszukiwanie staje się fiszką, harmonogram powtórek steruje się sam, a każde słowo wraca w formie różnych ćwiczeń, dzięki czemu utrwala się w pamięci z wielu stron.',
    problemTitleHtml: 'Słowo, które sprawdziłeś wczoraj,<br><em>już zaczyna zacierać się w pamięci.</em>',
    problemLead: 'To nie wina złej pamięci — tak po prostu działa mózg. Słowo, które zobaczysz tylko raz, nie zapadnie Ci w pamięć. Rozwiązaniem jest powtórzyć je w idealnym momencie.',
    beforeLabel: 'Bez OpenWords',
    beforeText: 'Sprawdzasz dzisiaj słowo — i zapominasz je już w przyszłym tygodniu.',
    afterLabel: 'Z OpenWords',
    afterText: 'Zapisz słowo jednym kliknięciem. Powtarzaj je na fiszkach, aż na dobre zapadnie Ci w pamięć.',
    loopTitle: 'Wyszukaj dowolne słowo w kilka sekund.',
    loop: 'Wpisz słowo, które właśnie przeczytałeś lub usłyszałeś. OpenWords pokazuje wszystkie jego znaczenia — a nie jedno ogólne tłumaczenie. Wybierz definicję, która pasuje do Twojego kontekstu, i stuknij „zapisz”.',
    loop2: 'Być może pytasz już sztuczną inteligencję o znaczenie słów — ale ta odpowiedź znika po zamknięciu czatu. Tutaj każde znalezione słowo dzieli tylko jedno kliknięcie od zapisania i zapamiętania na dobre.',
    dictionaryTitle: 'Słownik, który uczy, a nie tylko tłumaczy.',
    dictionary: 'Każde hasło zawiera definicje, przykłady użycia, poziom CEFR, częstotliwość występowania oraz rodzinę wyrazów. Dzięki temu wiesz, co słowo oznacza, jak go używać, czy warto się go teraz uczyć i jakie formy pokrewne mu towarzyszą.',
    srsTitle: 'Powtórki zgodne z mechaniką ludzkiej pamięci.',
    srs: 'System powtórek interwałowych przypomina Ci każde słowo tuż przed tym, jak miałbyś je zapomnieć. Dodatkowo każde hasło wraca jako inny typ zadania – rozpoznawanie, przywoływanie z pamięci, uzupełnianie w kontekście – by utrwalić je pod każdym kątem.',
    trackTitle: 'Zobacz, jak wiedza zostaje w głowie.',
    track: 'Kalendarz rejestruje każdy dzień Twojej nauki, a licznik serii motywuje do regularności. Statystyki pokazują, jak rośnie Twoja osobista biblioteka. Nie musisz niczego ustawiać – harmonogram działa całkowicie automatycznie.',
    howItWorksEyebrow: 'Jak to działa',
    howItWorksTitle: 'Od nowego słowa do pełnej swobody.',
    howItWorksSub: 'Zero konfiguracji. Bez tworzenia talii. Bez ręcznego klepania fiszek. Słownik sam staje się fiszką.',
    howStepChips: ['01 Wyszukaj', '02 Zapisz', '03 Ćwicz', '04 Zobacz postępy'],
    cardTypesEyebrow: '5 formatów fiszek',
    cardTypesTitle: 'Słowa wracają w różnych formach – dzięki czemu zapamiętujesz je z wielu stron.',
    formeEyebrow: 'Dla kogo',
    formeTitle: 'Czy OpenWords jest dla Ciebie?',
    formeItems: [
      { lead: 'Niezależnie od Twojego poziomu', desc: 'Zapisuj i ucz się dokładnie tych słów, których potrzebujesz – od początkującego do zaawansowanego.' },
      { lead: 'Jeśli zależy Ci na realnym rozwoju słownictwa', desc: 'Aplikacja pomaga przenosić słowa z pamięci pasywnej do aktywnego zasobu słownictwa.' },
      { lead: 'Jeśli wolisz praktykę zamiast zabawy', desc: 'To aplikacja stworzona do nauki, a nie kolejna gra mobilna zaprojektowana tylko po to, by przykuć Cię do ekranu.' },
      { lead: 'Jeśli masz dość powierzchownych aplikacji', desc: 'Otrzymujesz wszystko, czego potrzebujesz, bez reklam, ukrytych subskrypcji i płatnych blokad.' }
    ],
    trustTitle: 'Za darmo. Bez konta. Offline.',
    trust: 'OpenWords jest dla osób, które chcą mniej tarcia: bez rejestracji, bez e-maila i bez internetu do podstawowej nauki.',
    languagesEyebrow: 'Obsługiwane języki',
    learnVerb: 'Ucz się',
    languagesTitle: 'Wybierz język i buduj słownictwo.',
    languagesSubtitle: 'Każdy język na start oferuje starannie dobrany pakiet najpopularniejszych słów. Jeśli wyszukasz cokolwiek spoza tej listy, natychmiast przygotujemy dla Ciebie pełny wpis.',
    faqTitle: 'Pytania użytkowników',
    finalCta: 'Zacznij tworzyć własny słownik.',
    ctaSub: 'Zapamiętywanie nowych słów nie musi być problemem. Z OpenWords ten problem masz z głowy.',
    footerTagline: 'Buduj słownictwo na bazie słów, które naprawdę napotykasz.',
    facts: [
      ['Za darmo.', 'Bez subskrypcji i ukrytych opłat.'],
      ['Bez konta.', 'Bez podawania e-maila i rejestracji.'],
      ['Offline.', 'Działa idealnie bez internetu.']
    ],
    footerLearn: 'Nauka',
    footerLegal: 'Informacje',
    footerAbout: 'O nas',
    footerRoadmap: 'Plan rozwoju',
    footerContact: 'Kontakt',
    footerBottom: 'Stworzone przez pasjonatów języków – dla wszystkich, którzy się ich uczą.',
    privacy: 'Polityka prywatności',
    sitemap: 'Mapa strony',
    ui: {
      mainNavigation: 'Główna nawigacja',
      languageVersions: 'Wersje językowe',
      changeLang: 'Zmień język',
      language: 'Język',
      mobileNavigation: 'Nawigacja mobilna',
      mobileLanguageVersions: 'Mobilne wersje językowe',
      openMenu: 'Otwórz menu',
      drawerLearnLabel: 'Nauka słownictwa',
      drawerWordListsLabel: 'Listy słów',
      navLearn: 'Nauka',
      navWordLists: 'Listy słów',
      drawerLocaleLabel: 'Wersja językowa',
      supportedLanguages: 'Obsługiwane języki',
      searchMascotAlt: 'Maskotka OpenWords wyszukująca słownictwo',
      savedMascotAlt: 'Maskotka OpenWords z zapisanym słownictwem',
      searchScreenAlt: 'Ekran wyszukiwania w OpenWords',
      meaningCardAlt: 'Karta znaczenia słowa w OpenWords',
      savedScreenAlt: 'Ekran zapisanych słów w OpenWords',
      savedCardsAlt: 'Zapisane fiszki w OpenWords',
      statsScreenAlt: 'Ekran postępów OpenWords z kalendarzem i serią'
    }
  },
  nl: {
    title: 'OpenWords – woordenschat-app voor Engels, Duits, Frans, Nederlands, Pools en Russisch',
    description: 'Zoek woorden op, bewaar de exacte betekenis met één tik en leer met gespreide herhaling. Gratis woordenschat-app zonder account en offline te gebruiken.',
    navDownload: 'Download',
    eyebrow: 'Beschikbaar voor iOS & Android',
    heroEyebrow: 'Woordenboek & flashcards',
    h1: 'Bouw je woordenschat op met woorden die je echt tegenkomt.',
    heroH1Em: 'echt tegenkomt.',
    heroH1Html: 'Zoek elk woord op.<br>Sla het op.<br><em>Onthoud het.</em>',
    heroTagline: 'Volledig gratis · Geen account nodig · Werkt offline',
    subtitle: 'Onthoud de woorden die je normaal morgen alweer vergeet. OpenWords is een woordenboek- en flitskaarten-app voor Engels, Duits, Frans, Nederlands, Pools en Russisch. Vind de exacte betekenis van een nieuw woord met één tik, sla het op, en het komt terug als flitskaart totdat het blijft hangen.',
    problemTitle: 'Je zoekt woorden nu ook al op. En je vergeet ze net zo snel weer. Dat is niet jouw schuld.',
    problemTitleEm: 'Dat is niet jouw schuld.',
    problem: 'Vergeten is simpelweg hoe ons geheugen werkt – een woord dat je maar één keer tegenkomt, hoort te vervagen. Meer discipline is niet de oplossing. Wat wel helpt, is het woord opnieuw tegenkomen op het juiste moment én op verschillende manieren. OpenWords doorbreekt deze cirkel: de zoekopdracht wordt direct een flashcard, het herhaalschema regelt zichzelf en elk woord komt in een andere vorm terug. Zo blijft het vanuit meerdere invalshoeken hangen.',
    problemTitleHtml: 'Het woord dat je gisteren opzocht,<br><em>vervaagt nu al.</em>',
    problemLead: 'Het ligt niet aan je geheugen — dit is gewoon hoe het brein werkt. Een woord dat je maar één keer ziet, vervaagt. De oplossing is om het op het exacte juiste moment opnieuw te zien.',
    beforeLabel: 'Zonder OpenWords',
    beforeText: 'Je zoekt vandaag een woord op — en bent het volgende week alweer vergeten.',
    afterLabel: 'Met OpenWords',
    afterText: 'Sla het op met één tik. Herhaal het totdat het blijft hangen.',
    loopTitle: 'Zoek elk woord binnen enkele seconden op.',
    loop: 'Zoek naar een woord dat je net hebt gelezen of gehoord. OpenWords toont alle betekenissen — niet slechts één generieke vertaling. Kies de definitie die bij je context past en tik op opslaan.',
    loop2: 'Misschien vraag je AI al wat een woord betekent — maar dat antwoord verdwijnt zodra je de chat sluit. Hier is elke zoekopdracht slechts één tik verwijderd van opslaan en definitief onthouden.',
    dictionaryTitle: 'Een woordenboek dat je helpt leren, niet alleen vertalen.',
    dictionary: 'Elk resultaat toont definities, voorbeeldzinnen, het CEFR-niveau, de gebruiksfrequentie en de woordfamilie. Zo weet je meteen wat het betekent, hoe je het gebruikt, of het nu al de moeite waard is om te leren en welke verwante woordvormen erbij horen.',
    srsTitle: 'Herhalen op het ritme van je geheugen.',
    srs: 'Gespreide herhaling (spaced repetition) brengt elk woord weer in beeld vlak voordat je het zou vergeten. Elk woord komt terug in een andere vorm – herkenning, actieve herinnering of binnen een context – zodat het écht goed blijft hangen.',
    trackTitle: 'Zie je vooruitgang zwart op wit.',
    track: 'Een kalender houdt elke dag bij dat je hebt geoefend en een streak-teller meet je opeenvolgende dagen. Woordtellers laten zien hoe je persoonlijke bibliotheek groeit. Je hoeft niets in te stellen – het schema loopt volledig vanzelf.',
    howItWorksEyebrow: 'Hoe het werkt',
    howItWorksTitle: 'Van een woord dat je opzoekt tot een woord dat je onthoudt.',
    howItWorksSub: 'Geen configuratie. Geen decks bouwen. Geen handmatige flashcards maken. Het woordenboek is de flashcard.',
    howStepChips: ['01 Opzoeken', '02 Opslaan', '03 Studeren', '04 Bijhouden'],
    cardTypesEyebrow: '5 flashcard-varianten',
    cardTypesTitle: 'Woorden komen op verschillende manieren terug – zodat ze vanuit elke hoek blijven hangen.',
    formeEyebrow: 'Voor wie het is',
    formeTitle: 'Is OpenWords voor jou?',
    formeItems: [
      { lead: 'Wat je niveau ook is', desc: 'Sla de exacte woorden op die jij nodig hebt en leer ze, van beginner tot vloeiend.' },
      { lead: 'Als je échte woordenschat wilt opbouwen', desc: 'OpenWords richt zich op het omzetten van woorden uit je passieve geheugen naar je actieve woordenschat.' },
      { lead: 'Als je liever oefent dan speelt', desc: 'Kies voor een overzichtelijke tool die bedoeld is om te studeren, niet voor een game die je probeert te verslaven.' },
      { lead: 'Als je klaar bent met oppervlakkige apps', desc: 'Je krijgt een tool met alle informatie die je nodig hebt, zonder verborgen betaalmuren of advertenties.' }
    ],
    trustTitle: 'Gratis. Geen account. Offline.',
    trust: 'OpenWords is gemaakt voor serieuze leerders die minder gedoe willen: geen registratie, geen e-mail en geen internet nodig voor de basis.',
    languagesEyebrow: 'Ondersteunde talen',
    learnVerb: 'Leren',
    languagesTitle: 'Kies een taal en bouw je woordenschat op.',
    languagesSubtitle: 'Elke taal bevat standaard een zorgvuldig samengestelde set van de meest voorkomende woorden. Zoek je een woord dat daarbuiten valt? Dan genereren we de database-invoer direct voor je.',
    faqTitle: 'Veelgestelde vragen',
    finalCta: 'Begin met het bouwen van je eigen woordenboek.',
    ctaSub: 'Nieuwe woorden onthouden hoort geen moeite te kosten. En met OpenWords hoeft dat ook niet.',
    footerTagline: 'Bouw je woordenschat op met woorden die je echt tegenkomt.',
    facts: [
      ['Gratis.', 'Geen abonnementen, geen betaalmuren.'],
      ['Geen account.', 'Geen e-mailadres, geen registratie.'],
      ['Offline.', 'Werkt perfect zonder internet.']
    ],
    footerLearn: 'Leren',
    footerLegal: 'Informatie',
    footerAbout: 'Over ons',
    footerRoadmap: 'Roadmap',
    footerContact: 'Contact',
    footerBottom: 'Gemaakt door taalmoedigen en -leerders, voor iedereen die een taal leert.',
    privacy: 'Privacybeleid',
    sitemap: 'Sitemap',
    ui: {
      mainNavigation: 'Hoofdnavigatie',
      languageVersions: 'Taalversies',
      changeLang: 'Taal wijzigen',
      language: 'Taal',
      mobileNavigation: 'Mobiele navigatie',
      mobileLanguageVersions: 'Mobiele taalversies',
      openMenu: 'Menu openen',
      drawerLearnLabel: 'Woordenschat leren',
      drawerWordListsLabel: 'Woordenlijsten',
      navLearn: 'Leren',
      navWordLists: 'Woordenlijsten',
      drawerLocaleLabel: 'Taalversie',
      supportedLanguages: 'Ondersteunde talen',
      searchMascotAlt: 'OpenWords-mascotte die woordenschat zoekt',
      savedMascotAlt: 'OpenWords-mascotte met opgeslagen woordenschat',
      searchScreenAlt: 'Zoekscherm van OpenWords',
      meaningCardAlt: 'Betekeniskaart in OpenWords',
      savedScreenAlt: 'Scherm met opgeslagen woorden in OpenWords',
      savedCardsAlt: 'Opgeslagen woordkaarten in OpenWords',
      statsScreenAlt: 'Voortgangsscherm van OpenWords met kalender en reeks'
    }
  },
  ru: {
    title: 'OpenWords — приложение для изучения слов (английский, немецкий, французский, нидерландский, польский, русский)',
    description: 'Ищите слова, сохраняйте точное значение в один тап и закрепляйте их в памяти по методу интервальных повторений. Бесплатное приложение без регистрации и офлайн.',
    navDownload: 'Скачать',
    eyebrow: 'Доступно на iOS и Android',
    heroEyebrow: 'Словарь и карточки',
    h1: 'Учите те слова, которые вы действительно встречаете в жизни.',
    heroH1Em: 'действительно встречаете в жизни.',
    heroH1Html: 'Ищите любые слова.<br>Сохраняйте их.<br><em>Запоминайте.</em>',
    heroTagline: 'Полностью бесплатно · Без регистрации · Работает офлайн',
    subtitle: 'Запоминайте слова, которые обычно забываете уже к завтрашнему дню. OpenWords — это словарь и приложение с карточками для изучения английского, немецкого, французского, нидерландского, польского и русского языков. Сохраняйте точное значение нового слова в один тап и повторяйте его по карточкам, пока оно не закрепится в памяти.',
    problemTitle: 'Вы уже ищете новые слова в словаре. И вы всё равно их забываете. Это не ваша вина.',
    problemTitleEm: 'Это не ваша вина.',
    problem: 'Забывание — естественный механизм памяти. Слово, которое вы встретили всего один раз, просто обязано стереться. И дело здесь не в нехватке дисциплины. Решение в том, чтобы снова столкнуться со словом вовремя и в разных форматах. OpenWords замыкает этот круг: сам поиск слова превращается в готовую карточку, расписание повторений подстраивается автоматически, а каждое слово возвращается в разных типах заданий. Так оно закрепляется в памяти со всех сторон.',
    problemTitleHtml: 'Слово, которое вы искали вчера,<br><em>уже забывается.</em>',
    problemLead: 'Дело не в плохой памяти — просто так устроен мозг. Слово, которое вы увидели всего один раз, не запомнится. Решение — повторить его в самый подходящий момент.',
    beforeLabel: 'Без OpenWords',
    beforeText: 'Вы ищете слово сегодня — и забываете его уже на следующей неделе.',
    afterLabel: 'С OpenWords',
    afterText: 'Сохраняйте слово в один тап. Повторяйте его по карточкам, пока оно не закрепится в памяти.',
    loopTitle: 'Ищите любые слова за секунды.',
    loop: 'Найдите слово, которое вы только что прочитали или услышали. OpenWords показывает все его значения, а не один общий перевод. Выберите толкование, которое подходит к вашему контексту, и нажмите «сохранить».',
    loop2: 'Возможно, вы уже спрашиваете у нейросети, что значит слово — но этот ответ исчезает, стоит вам закрыть чат. Здесь же любое найденное слово можно в один тап сохранить и закрепить в памяти.',
    dictionaryTitle: 'Словарь, который учит, а не просто переводит.',
    dictionary: 'Каждая словарная статья содержит значения, примеры контекста, уровень CEFR, частотность употребления и однокоренные слова. Вы сразу понимаете, что слово значит, как его использовать, стоит ли тратить на него время сейчас и какие связанные формы у него есть.',
    srsTitle: 'Повторения по законам работы мозга.',
    srs: 'Система интервальных повторений возвращает каждое слово как раз в тот момент, когда вы готовы его забыть. При этом слово появляется в разных форматах — на узнавание, на перевод по памяти или в контексте, чтобы закрепить материал со всех ракурсов.',
    trackTitle: 'Следите за тем, как слова остаются в памяти.',
    track: 'Интуитивный календарь отмечает каждый день ваших занятий, а трекер серий мотивирует сохранять регулярность. Счётчик слов наглядно показывает, как растёт ваша личная библиотека. Настраивать ничего не нужно — алгоритм всё делает сам.',
    howItWorksEyebrow: 'Как это работает',
    howItWorksTitle: 'От нового слова до уверенного знания.',
    howItWorksSub: 'Ноль настроек. Без создания колод. Без ручного добавления карточек. Словарь сам становится вашей карточкой.',
    howStepChips: ['01 Найти', '02 Сохранить', '03 Повторить', '04 Увидеть прогресс'],
    cardTypesEyebrow: '5 форматов карточек',
    cardTypesTitle: 'Слова возвращаются в разных форматах — чтобы надежно закрепиться в памяти.',
    formeEyebrow: 'Для кого',
    formeTitle: 'Подходит ли вам OpenWords?',
    formeItems: [
      { lead: 'У вас может быть любой уровень', desc: 'Сохраняйте и учите только то, что нужно вам — от начального уровня до продвинутого владения.' },
      { lead: 'Если вам важно расширять словарный запас', desc: 'Приложение помогает переводить слова из пассивного запаса в активный.' },
      { lead: 'Если вам нужна практика, а не игры', desc: 'Это приложение для учебы, а не очередная мобильная игра ради удержания внимания.' },
      { lead: 'Если вам надоели бесполезные приложения', desc: 'Вы получите всё необходимое без рекламы, скрытых подписок и платных ограничений.' }
    ],
    trustTitle: 'Бесплатно. Без аккаунта. Офлайн.',
    trust: 'OpenWords создан для тех, кто хочет меньше барьеров: без регистрации, без email и без интернета для основной учебы.',
    languagesEyebrow: 'Поддерживаемые языки',
    learnVerb: 'Учить',
    languagesTitle: 'Выберите язык и пополняйте словарный запас.',
    languagesSubtitle: 'Каждый язык со старта содержит базу самых популярных слов. Если вы ищете редкое слово за её пределами, мы мгновенно сгенерируем карточку и подготовим её для вас.',
    faqTitle: 'Вопросы пользователей',
    finalCta: 'Начните создавать свой личный словарь.',
    ctaSub: 'Запоминание новых слов не должно быть проблемой. С OpenWords этот вопрос решен.',
    footerTagline: 'Учите слова, которые вы действительно встречаете в жизни.',
    facts: [
      ['Бесплатно.', 'Без подписок и скрытых платежей.'],
      ['Без аккаунта.', 'Без ввода email и регистрации.'],
      ['Офлайн.', 'Работает идеально даже без интернета.']
    ],
    footerLearn: 'Учить',
    footerLegal: 'Информация',
    footerAbout: 'О нас',
    footerRoadmap: 'Планы развития',
    footerContact: 'Контакт',
    footerBottom: 'Создано теми, кто любит языки, для тех, кто их учит.',
    privacy: 'Политика конфиденциальности',
    sitemap: 'Карта сайта',
    ui: {
      mainNavigation: 'Основная навигация',
      languageVersions: 'Языковые версии',
      changeLang: 'Сменить язык',
      language: 'Язык',
      mobileNavigation: 'Мобильная навигация',
      mobileLanguageVersions: 'Мобильные языковые версии',
      openMenu: 'Открыть меню',
      drawerLearnLabel: 'Учить слова',
      drawerWordListsLabel: 'Списки слов',
      navLearn: 'Учить',
      navWordLists: 'Списки слов',
      drawerLocaleLabel: 'Версия языка',
      supportedLanguages: 'Поддерживаемые языки',
      searchMascotAlt: 'Маскот OpenWords ищет слова',
      savedMascotAlt: 'Маскот OpenWords с сохраненными словами',
      searchScreenAlt: 'Экран поиска в OpenWords',
      meaningCardAlt: 'Карточка значения слова в OpenWords',
      savedScreenAlt: 'Экран сохраненных слов в OpenWords',
      savedCardsAlt: 'Сохраненные карточки в OpenWords',
      statsScreenAlt: 'Экран прогресса OpenWords с календарём и серией'
    }
  },
  it: {
    title: 'OpenWords – app di vocabolario per inglese, tedesco, francese, olandese, polacco e russo',
    description: 'Cerca qualsiasi parola, salva il significato esatto con un tocco e ripassalo con la ripetizione dilazionata. App di vocabolario gratuita per inglese, tedesco, francese, olandese, polacco e russo.',
    navDownload: 'Scarica',
    eyebrow: 'Disponibile su iOS e Android',
    heroEyebrow: 'Dizionario e flashcard',
    h1: 'Costruisci il vocabolario partendo dalle parole che incontri davvero.',
    heroH1Em: 'incontri davvero.',
    heroH1Html: 'Cerca qualsiasi parola.<br>Salvala.<br><em>Ricordala.</em>',
    heroTagline: 'Gratis · Nessun account richiesto · Funziona offline',
    subtitle: 'Ricorda le parole che di solito dimentichi entro domani. OpenWords è un\'app di dizionario e flashcard per inglese, tedesco, francese, olandese, polacco e russo. Cerca una parola che hai appena incontrato, salvane il significato esatto con un tocco, e tornerà come flashcard finché non ti resta in mente.',
    problemTitle: 'Cerchi già le parole nel dizionario. E le dimentichi comunque. Non è colpa tua.',
    problemTitleEm: 'Non è colpa tua.',
    problem: 'Dimenticare è il modo in cui funziona la memoria: una parola incontrata una sola volta è destinata a svanire. La soluzione non è più disciplina. È rivedere la parola al momento giusto, in modi diversi. OpenWords chiude questo cerchio: la ricerca diventa la flashcard, il programma di ripasso si gestisce da solo e ogni parola torna in una forma diversa, così si fissa da più angolazioni.',
    problemTitleHtml: 'La parola che hai cercato ieri<br>sta <em>già svanendo.</em>',
    problemLead: 'Non è un difetto della memoria: è semplicemente come funziona il cervello. Una parola vista una volta sola svanisce. La soluzione è rivederla nel momento esatto giusto.',
    beforeLabel: 'Senza OpenWords',
    beforeText: 'Oggi cerchi una parola — e la settimana prossima l\'hai già dimenticata.',
    afterLabel: 'Con OpenWords',
    afterText: 'Salvala con un tocco. Ripassala finché non ti resta in mente.',
    loopTitle: 'Cerca qualsiasi parola in pochi secondi.',
    loop: 'Cerca una parola che hai appena letto o sentito. OpenWords ne mostra tutti i significati — non una sola traduzione generica. Scegli la definizione adatta al tuo contesto e tocca salva.',
    loop2: 'Forse chiedi già all\'IA cosa significa una parola — ma quella risposta svanisce nel momento in cui chiudi la chat. Qui, ogni ricerca è a un solo tocco dall\'essere salvata e memorizzata.',
    dictionaryTitle: 'Un dizionario che insegna, non solo traduce.',
    dictionary: 'Ogni voce mostra significati, esempi, livello CEFR, frequenza e famiglia di parole. Così sai cosa significa la parola, come si usa, se vale la pena impararla ora e quali forme correlate la accompagnano.',
    srsTitle: 'Ripassi nel modo in cui funziona la memoria.',
    srs: 'La ripetizione dilazionata riporta ogni parola proprio prima che tu la dimentichi. E ogni parola torna in un formato diverso — riconoscimento, richiamo, in contesto — così si fissa da più angolazioni.',
    trackTitle: 'Guardala fissarsi.',
    track: 'Un calendario segna ogni giorno in cui hai ripassato. Una serie tiene il conto dei giorni consecutivi. I contatori di parole mostrano come cresce la tua libreria. Niente da configurare — il programma si gestisce da solo.',
    howItWorksEyebrow: 'Come funziona',
    howItWorksTitle: 'Da una parola che cerchi a una parola che terrai.',
    howItWorksSub: 'Nessuna configurazione. Nessun mazzo da creare. Nessuna scheda da scrivere a mano. Il dizionario è la flashcard.',
    howStepChips: ['01 Cerca', '02 Salva', '03 Studia', '04 Monitora'],
    cardTypesEyebrow: '5 formati di scheda',
    cardTypesTitle: 'Le parole tornano in modi diversi — così si fissano da più angolazioni.',
    formeEyebrow: 'Per chi è',
    formeTitle: 'OpenWords fa per te?',
    formeItems: [
      { lead: 'Se sei a qualsiasi livello', desc: 'Salva e impara esattamente le parole che ti servono, dal principiante al fluente.' },
      { lead: 'Se vuoi una crescita reale del vocabolario', desc: 'OpenWords si concentra sul portare le parole dalla memoria passiva al tuo vocabolario attivo.' },
      { lead: 'Se preferisci la pratica al gioco', desc: 'Hai uno strumento pulito dedicato allo studio, non un gioco progettato per agganciarti.' },
      { lead: 'Se sei deluso dalle app superficiali', desc: 'Hai uno strumento con tutte le informazioni che ti servono, senza paywall nascosti o pubblicità.' }
    ],
    trustTitle: 'Gratis. Nessun account. Offline.',
    trust: 'OpenWords è pensato per chi studia seriamente e vuole meno attriti: nessuna registrazione, nessuna email e nessuna connessione necessaria per lo studio di base.',
    languagesEyebrow: 'Lingue supportate',
    learnVerb: 'Impara',
    languagesTitle: 'Scegli una lingua e costruisci il tuo vocabolario.',
    languagesSubtitle: 'Ogni lingua include una raccolta curata di parole comuni. Cerca qualsiasi cosa oltre a quella e prepariamo la voce per te.',
    faqTitle: 'Le domande di chi studia',
    finalCta: 'Inizia a costruire il tuo vocabolario personale.',
    ctaSub: 'Imparare parole nuove non dovrebbe essere una lotta. E con OpenWords non lo sarà.',
    footerTagline: 'Costruisci il vocabolario partendo dalle parole che incontri davvero.',
    facts: [
      ['Gratis.', 'Nessun abbonamento, nessun paywall.'],
      ['Nessun account.', 'Nessuna email, nessuna registrazione.'],
      ['Offline.', 'Funziona senza internet.']
    ],
    footerLearn: 'Impara',
    footerLegal: 'Note legali',
    footerAbout: 'Chi siamo',
    footerRoadmap: 'Roadmap',
    footerContact: 'Contatti',
    footerBottom: 'Fatto da chi impara le lingue, per chi impara le lingue.',
    privacy: 'Informativa sulla privacy',
    sitemap: 'Mappa del sito',
    ui: {
      mainNavigation: 'Navigazione principale',
      languageVersions: 'Versioni linguistiche',
      changeLang: 'Cambia lingua',
      language: 'Lingua',
      mobileNavigation: 'Navigazione mobile',
      mobileLanguageVersions: 'Versioni linguistiche mobile',
      openMenu: 'Apri il menu',
      drawerLearnLabel: 'Impara il vocabolario',
      drawerWordListsLabel: 'Liste di parole',
      navLearn: 'Impara',
      navWordLists: 'Liste di parole',
      drawerLocaleLabel: 'Versione linguistica',
      supportedLanguages: 'Lingue supportate',
      searchMascotAlt: 'La mascotte di OpenWords cerca il vocabolario',
      savedMascotAlt: 'La mascotte di OpenWords con il vocabolario salvato',
      searchScreenAlt: 'Schermata di ricerca di OpenWords',
      meaningCardAlt: 'Scheda del significato di una parola in OpenWords',
      savedScreenAlt: 'Schermata delle parole salvate in OpenWords',
      savedCardsAlt: 'Schede di parole salvate in OpenWords',
      statsScreenAlt: 'Schermata dei progressi di OpenWords con calendario e serie'
    }
  },
  es: {
    title: 'OpenWords – app de vocabulario para inglés, alemán, francés, neerlandés, polaco y ruso',
    description: 'Busca cualquier palabra, guarda su significado exacto con un toque y repásalo con repetición espaciada. App de vocabulario gratuita para inglés, alemán, francés, neerlandés, polaco y ruso.',
    navDownload: 'Descargar',
    eyebrow: 'Disponible en iOS y Android',
    heroEyebrow: 'Diccionario y tarjetas',
    h1: 'Construye vocabulario a partir de las palabras que realmente encuentras.',
    heroH1Em: 'realmente encuentras.',
    heroH1Html: 'Busca cualquier palabra.<br>Guárdala.<br><em>Recuérdala.</em>',
    heroTagline: 'Gratis · Sin cuenta · Funciona sin conexión',
    subtitle: 'Recuerda las palabras que sueles olvidar para mañana. OpenWords es una app de diccionario y tarjetas para inglés, alemán, francés, neerlandés, polaco y ruso. Busca una palabra que acabas de encontrar, guarda su significado exacto con un toque, y volverá como tarjeta hasta que se quede grabada.',
    problemTitle: 'Ya buscas las palabras. Y aun así las olvidas. No es culpa tuya.',
    problemTitleEm: 'No es culpa tuya.',
    problem: 'Olvidar es como funciona la memoria: una palabra que ves una sola vez está destinada a desvanecerse. La solución no es más disciplina. Es volver a ver la palabra en el momento adecuado, de distintas maneras. OpenWords cierra ese ciclo: la búsqueda es la tarjeta, el calendario de repaso se gestiona solo y cada palabra vuelve en un formato distinto para que se fije desde más de un ángulo.',
    problemTitleHtml: 'La palabra que buscaste ayer<br>ya se <em>está desvaneciendo.</em>',
    problemLead: 'No es un fallo de tu memoria: simplemente así funciona el cerebro. Una palabra que ves una sola vez se desvanece. La solución es volver a verla en el momento exacto.',
    beforeLabel: 'Sin OpenWords',
    beforeText: 'Hoy buscas una palabra — y la semana que viene ya la has olvidado.',
    afterLabel: 'Con OpenWords',
    afterText: 'Guárdala con un toque. Repásala hasta que se quede grabada.',
    loopTitle: 'Busca cualquier palabra en segundos.',
    loop: 'Busca una palabra que acabas de leer o escuchar. OpenWords muestra todos sus significados, no una sola traducción genérica. Elige la definición que encaja con tu contexto y toca guardar.',
    loop2: 'Puede que ya le preguntes a la IA qué significa una palabra, pero esa respuesta desaparece en cuanto cierras el chat. Aquí, cada búsqueda está a un toque de quedar guardada y dominada.',
    dictionaryTitle: 'Un diccionario que enseña, no solo traduce.',
    dictionary: 'Cada entrada muestra significados, ejemplos, nivel CEFR, frecuencia y familia de palabras. Así sabes qué significa la palabra, cómo se usa, si vale la pena aprenderla ahora y qué formas relacionadas la acompañan.',
    srsTitle: 'Repasas como funciona la memoria.',
    srs: 'La repetición espaciada trae cada palabra de vuelta justo antes de que la olvides. Y cada palabra vuelve en un formato distinto —reconocimiento, evocación, en contexto— para que se fije desde más de un ángulo.',
    trackTitle: 'Mira cómo se fija.',
    track: 'Un calendario marca cada día que repasaste. Una racha cuenta los días consecutivos. Los contadores de palabras muestran cómo crece tu biblioteca. Nada que configurar: el calendario se gestiona solo.',
    howItWorksEyebrow: 'Cómo funciona',
    howItWorksTitle: 'De una palabra que buscas a una palabra que conservas.',
    howItWorksSub: 'Sin configuración. Sin crear mazos. Sin escribir tarjetas a mano. El diccionario es la tarjeta.',
    howStepChips: ['01 Busca', '02 Guarda', '03 Estudia', '04 Sigue'],
    cardTypesEyebrow: '5 formatos de tarjeta',
    cardTypesTitle: 'Las palabras vuelven de formas distintas, para que se fijen desde más de un ángulo.',
    formeEyebrow: 'Para quién es',
    formeTitle: '¿Es OpenWords para ti?',
    formeItems: [
      { lead: 'Si estás en cualquier nivel', desc: 'Guarda y aprende exactamente las palabras que necesitas, de principiante a fluido.' },
      { lead: 'Si quieres un crecimiento real del vocabulario', desc: 'OpenWords se centra en llevar las palabras de tu memoria pasiva a tu vocabulario activo.' },
      { lead: 'Si prefieres la práctica al juego', desc: 'Tienes una herramienta limpia dedicada al estudio, no un juego diseñado para engancharte.' },
      { lead: 'Si estás decepcionado con las apps superficiales', desc: 'Tienes una herramienta con toda la información que necesitas, sin muros de pago ocultos ni anuncios.' }
    ],
    trustTitle: 'Gratis. Sin cuenta. Sin conexión.',
    trust: 'OpenWords está hecho para quienes estudian en serio y quieren menos fricción: sin registro, sin email y sin internet para el estudio básico.',
    languagesEyebrow: 'Idiomas disponibles',
    learnVerb: 'Aprende',
    languagesTitle: 'Elige un idioma y construye tu vocabulario.',
    languagesSubtitle: 'Cada idioma viene con una selección cuidada de palabras comunes. Busca cualquier cosa más allá de eso y preparamos la entrada para ti.',
    faqTitle: 'Preguntas de quienes aprenden',
    finalCta: 'Empieza a construir tu propio vocabulario.',
    ctaSub: 'Aprender palabras nuevas no debería ser una lucha. Y con OpenWords no lo será.',
    footerTagline: 'Construye vocabulario a partir de las palabras que realmente encuentras.',
    facts: [
      ['Gratis.', 'Sin suscripciones, sin muros de pago.'],
      ['Sin cuenta.', 'Sin email, sin registro.'],
      ['Sin conexión.', 'Funciona sin internet.']
    ],
    footerLearn: 'Aprende',
    footerLegal: 'Legal',
    footerAbout: 'Sobre nosotros',
    footerRoadmap: 'Hoja de ruta',
    footerContact: 'Contacto',
    footerBottom: 'Hecho por quienes aprenden idiomas, para quienes aprenden idiomas.',
    privacy: 'Política de privacidad',
    sitemap: 'Mapa del sitio',
    ui: {
      mainNavigation: 'Navegación principal',
      languageVersions: 'Versiones de idioma',
      changeLang: 'Cambiar idioma',
      language: 'Idioma',
      mobileNavigation: 'Navegación móvil',
      mobileLanguageVersions: 'Versiones de idioma móviles',
      openMenu: 'Abrir el menú',
      drawerLearnLabel: 'Aprender vocabulario',
      drawerWordListsLabel: 'Listas de palabras',
      navLearn: 'Aprender',
      navWordLists: 'Listas de palabras',
      drawerLocaleLabel: 'Versión de idioma',
      supportedLanguages: 'Idiomas disponibles',
      searchMascotAlt: 'La mascota de OpenWords buscando vocabulario',
      savedMascotAlt: 'La mascota de OpenWords con vocabulario guardado',
      searchScreenAlt: 'Pantalla de búsqueda de OpenWords',
      meaningCardAlt: 'Tarjeta de significado de una palabra en OpenWords',
      savedScreenAlt: 'Pantalla de palabras guardadas en OpenWords',
      savedCardsAlt: 'Tarjetas de palabras guardadas en OpenWords',
      statsScreenAlt: 'Pantalla de progreso de OpenWords con calendario y racha'
    }
  },
  de: {
    title: 'OpenWords – Vokabel-App für Englisch, Deutsch, Französisch, Niederländisch, Polnisch und Russisch',
    description: 'Schlage jedes Wort nach, speichere die exakte Bedeutung mit einem Tippen und wiederhole sie mit verteilter Wiederholung. Kostenlose Vokabel-App für Englisch, Deutsch, Französisch, Niederländisch, Polnisch und Russisch.',
    navDownload: 'Herunterladen',
    eyebrow: 'Verfügbar für iOS und Android',
    heroEyebrow: 'Wörterbuch und Karteikarten',
    h1: 'Baue deinen Wortschatz aus Wörtern auf, denen du wirklich begegnest.',
    heroH1Em: 'wirklich begegnest.',
    heroH1Html: 'Schlage jedes Wort nach.<br>Speichere es.<br><em>Merke es dir.</em>',
    heroTagline: 'Kostenlos · Kein Konto nötig · Funktioniert offline',
    subtitle: 'Merke dir die Wörter, die du sonst bis morgen vergisst. OpenWords ist eine Wörterbuch- und Karteikarten-App für Englisch, Deutsch, Französisch, Niederländisch, Polnisch und Russisch. Schlage ein Wort nach, dem du gerade begegnet bist, speichere seine exakte Bedeutung mit einem Tippen, und es kommt als Karteikarte zurück, bis es sitzt.',
    problemTitle: 'Du schlägst Wörter ohnehin schon nach. Und vergisst sie trotzdem. Das ist nicht deine Schuld.',
    problemTitleEm: 'Das ist nicht deine Schuld.',
    problem: 'Vergessen ist genau die Art, wie das Gedächtnis funktioniert — ein Wort, dem du nur einmal begegnest, soll verblassen. Die Lösung ist nicht mehr Disziplin. Es ist, dem Wort zum richtigen Zeitpunkt wieder zu begegnen, auf verschiedene Weise. OpenWords schließt diesen Kreis: Das Nachschlagen wird zur Karteikarte, der Wiederholungsplan läuft von selbst, und jedes Wort kommt in einer anderen Form zurück, damit es aus mehreren Richtungen sitzt.',
    problemTitleHtml: 'Das Wort, das du gestern nachgeschlagen hast,<br><em>verblasst schon.</em>',
    problemLead: 'Es ist kein Fehler deines Gedächtnisses — so funktioniert das Gehirn einfach. Ein Wort, das du nur einmal siehst, verblasst. Die Lösung ist, es im genau richtigen Moment wiederzusehen.',
    beforeLabel: 'Ohne OpenWords',
    beforeText: 'Du schlägst heute ein Wort nach — und hast es nächste Woche schon vergessen.',
    afterLabel: 'Mit OpenWords',
    afterText: 'Speichere es mit einem Tippen. Wiederhole es, bis es sitzt.',
    loopTitle: 'Schlage jedes Wort in Sekunden nach.',
    loop: 'Schlage ein Wort nach, das du gerade gelesen oder gehört hast. OpenWords zeigt alle Bedeutungen — nicht nur eine generische Übersetzung. Wähle die Definition, die zu deinem Kontext passt, und tippe auf Speichern.',
    loop2: 'Vielleicht fragst du schon eine KI, was ein Wort bedeutet — aber diese Antwort verschwindet, sobald du den Chat schließt. Hier ist jedes Nachschlagen nur ein Tippen davon entfernt, gespeichert und gemeistert zu werden.',
    dictionaryTitle: 'Ein Wörterbuch, das lehrt, nicht nur übersetzt.',
    dictionary: 'Jeder Eintrag zeigt Bedeutungen, Beispiele, CEFR-Niveau, Häufigkeit und Wortfamilie. So weißt du, was das Wort bedeutet, wie es verwendet wird, ob es sich jetzt zu lernen lohnt und welche verwandten Formen dazugehören.',
    srsTitle: 'Wiederholt, wie das Gedächtnis arbeitet.',
    srs: 'Verteilte Wiederholung bringt jedes Wort genau dann zurück, bevor du es vergessen würdest. Und jedes Wort kommt in einem anderen Kartenformat zurück — Erkennen, Abrufen, im Kontext — damit es aus mehreren Richtungen sitzt.',
    trackTitle: 'Sieh zu, wie es sitzt.',
    track: 'Ein Kalender markiert jeden Tag, an dem du wiederholt hast. Eine Serie zählt aufeinanderfolgende Tage. Wortzähler zeigen, wie deine Bibliothek wächst. Nichts einzurichten — der Plan läuft von selbst.',
    howItWorksEyebrow: 'So funktioniert es',
    howItWorksTitle: 'Von einem Wort, das du nachschlägst, zu einem Wort, das du behältst.',
    howItWorksSub: 'Keine Einrichtung. Kein Erstellen von Stapeln. Kein manuelles Anlegen von Karten. Das Wörterbuch ist die Karteikarte.',
    howStepChips: ['01 Nachschlagen', '02 Speichern', '03 Lernen', '04 Verfolgen'],
    cardTypesEyebrow: '5 Kartenformate',
    cardTypesTitle: 'Wörter kommen unterschiedlich zurück — damit sie aus mehreren Richtungen sitzen.',
    formeEyebrow: 'Für wen es ist',
    formeTitle: 'Ist OpenWords das Richtige für dich?',
    formeItems: [
      { lead: 'Egal auf welchem Niveau du bist', desc: 'Speichere und lerne genau die Wörter, die du brauchst, vom Anfänger bis zum fließenden Niveau.' },
      { lead: 'Wenn du echten Wortschatzzuwachs willst', desc: 'OpenWords konzentriert sich darauf, Wörter aus deinem passiven Gedächtnis in deinen aktiven Wortschatz zu bringen.' },
      { lead: 'Wenn du Übung dem Spiel vorziehst', desc: 'Du bekommst ein klares Werkzeug zum Lernen, kein Spiel, das dich fesseln soll.' },
      { lead: 'Wenn dich oberflächliche Apps enttäuscht haben', desc: 'Du bekommst ein Werkzeug mit allen Informationen, die du brauchst, ohne versteckte Bezahlschranken oder Werbung.' }
    ],
    trustTitle: 'Kostenlos. Kein Konto. Offline.',
    trust: 'OpenWords ist für ernsthafte Lernende gemacht, die weniger Reibung wollen: keine Registrierung, keine E-Mail und kein Internet für das grundlegende Lernen.',
    languagesEyebrow: 'Unterstützte Sprachen',
    learnVerb: 'Lernen',
    languagesTitle: 'Wähle eine Sprache und baue deinen Wortschatz auf.',
    languagesSubtitle: 'Jede Sprache kommt mit einer kuratierten Auswahl gängiger Wörter. Suche alles darüber hinaus und wir bereiten den Eintrag für dich vor.',
    faqTitle: 'Fragen von Lernenden',
    finalCta: 'Beginne, dein eigenes Wörterbuch aufzubauen.',
    ctaSub: 'Neue Wörter zu lernen sollte kein Kampf sein. Und mit OpenWords ist es das nicht.',
    footerTagline: 'Baue deinen Wortschatz aus Wörtern auf, denen du wirklich begegnest.',
    facts: [
      ['Kostenlos.', 'Keine Abos, keine Bezahlschranken.'],
      ['Kein Konto.', 'Keine E-Mail, keine Anmeldung.'],
      ['Offline.', 'Funktioniert ohne Internet.']
    ],
    footerLearn: 'Lernen',
    footerLegal: 'Rechtliches',
    footerAbout: 'Über uns',
    footerRoadmap: 'Roadmap',
    footerContact: 'Kontakt',
    footerBottom: 'Gemacht von Sprachlernenden, für Sprachlernende.',
    privacy: 'Datenschutzerklärung',
    sitemap: 'Sitemap',
    ui: {
      mainNavigation: 'Hauptnavigation',
      languageVersions: 'Sprachversionen',
      changeLang: 'Sprache ändern',
      language: 'Sprache',
      mobileNavigation: 'Mobile Navigation',
      mobileLanguageVersions: 'Mobile Sprachversionen',
      openMenu: 'Menü öffnen',
      drawerLearnLabel: 'Wortschatz lernen',
      drawerWordListsLabel: 'Wortlisten',
      navLearn: 'Lernen',
      navWordLists: 'Wortlisten',
      drawerLocaleLabel: 'Sprachversion',
      supportedLanguages: 'Unterstützte Sprachen',
      searchMascotAlt: 'OpenWords-Maskottchen sucht Vokabeln',
      savedMascotAlt: 'OpenWords-Maskottchen mit gespeicherten Vokabeln',
      searchScreenAlt: 'Suchbildschirm von OpenWords',
      meaningCardAlt: 'Bedeutungskarte eines Worts in OpenWords',
      savedScreenAlt: 'Bildschirm mit gespeicherten Wörtern in OpenWords',
      savedCardsAlt: 'Gespeicherte Wortkarten in OpenWords',
      statsScreenAlt: 'Fortschrittsbildschirm von OpenWords mit Kalender und Serie'
    }
  },
  fr: {
    title: 'OpenWords – Application de vocabulaire pour l\'anglais, l\'allemand, le français, le néerlandais, le polonais et le russe',
    description: 'Recherchez n\'importe quel mot, enregistrez son sens exact d\'un simple clic et révisez-le grâce à la répétition espacée. Application de vocabulaire gratuite pour l\'anglais, l\'allemand, le français, le néerlandais, le polonais et le russe.',
    navDownload: 'Télécharger',
    eyebrow: 'Disponible sur iOS et Android',
    heroEyebrow: 'Dictionnaire et cartes mémoire',
    h1: 'Enrichissez votre vocabulaire grâce aux mots que vous croisez réellement.',
    heroH1Em: 'que vous croisez réellement.',
    heroH1Html: 'Recherchez n\'importe quel mot.<br>Enregistrez-le.<br><em>Retenez-le.</em>',
    heroTagline: 'Gratuit · Sans compte · Fonctionne hors ligne',
    subtitle: 'Retenez les mots que vous oublieriez normalement dès le lendemain. OpenWords est une application de dictionnaire et de cartes mémoire pour l\'anglais, l\'allemand, le français, le néerlandais, le polonais et le russe. Recherchez un mot que vous venez de croiser, enregistrez son sens exact d\'un simple clic, et il réapparaîtra sous forme de carte jusqu\'à ce qu\'il soit définitivement assimilé.',
    problemTitle: 'Vous recherchez déjà des mots. Vous les oubliez déjà. Et ce n\'est pas votre faute.',
    problemTitleEm: 'Ce n\'est pas votre faute.',
    problem: 'L\'oubli est un mécanisme naturel de la mémoire — un mot croisé une seule fois finit inévitablement par s\'effacer. La solution ne réside pas dans une discipline de fer, mais dans le fait de revoir ce mot au bon moment et sous différentes formes. OpenWords ferme la boucle : la recherche devient une carte mémoire, le calendrier de révision se gère tout seul, et chaque mot revient sous une forme différente pour s\'ancrer durablement sous tous les angles.',
    problemTitleHtml: 'Le mot recherché hier<br><em>s\'efface déjà de votre mémoire.</em>',
    problemLead: 'Ce n\'est pas un problème de mémoire, c\'est simplement le fonctionnement naturel du cerveau. Un mot vu une seule fois finit par s\'oublier. La solution ? Le revoir exactement au bon moment.',
    beforeLabel: 'Sans OpenWords',
    beforeText: 'Vous recherchez un mot aujourd\'hui — et vous l\'avez déjà oublié la semaine suivante.',
    afterLabel: 'Avec OpenWords',
    afterText: 'Enregistrez-le d\'un simple clic. Révisez-le jusqu\'à ce qu\'il soit parfaitement assimilé.',
    loopTitle: 'Recherchez n\'importe quel mot en quelques secondes.',
    loop: 'Recherchez un mot que vous venez de lire ou d\'entendre. OpenWords en affiche toutes les significations, et pas seulement une traduction générique. Choisissez la définition qui correspond à votre contexte et enregistrez-la d\'un simple clic.',
    loop2: 'Vous demandez peut-être déjà à une IA de vous expliquer un mot — mais sa réponse disparaît dès que vous fermez le chat. Avec OpenWords, il suffit d\'un simple clic pour enregistrer et assimiler chaque mot recherché.',
    dictionaryTitle: 'Un dictionnaire qui enseigne, au-delà de la simple traduction.',
    dictionary: 'Chaque fiche affiche les différentes significations, des exemples, le niveau CECR, la fréquence d\'usage et la famille de mots. Vous découvrez ainsi le sens exact du mot, comment l\'employer, s\'il est pertinent de l\'apprendre maintenant et quelles sont ses formes dérivées.',
    srsTitle: 'Des révisions calquées sur le fonctionnement de la mémoire.',
    srs: 'Le système de répétition espacée vous réaffiche chaque mot juste avant qu\'il ne s\'efface de votre mémoire. De plus, chaque mot revient sous un format différent — reconnaissance, rappel, mise en contexte — pour s\'ancrer durablement sous tous les angles.',
    trackTitle: 'Voyez vos connaissances s\'ancrer au fil des jours.',
    track: 'Le calendrier enregistre chaque jour de révision, tandis qu\'un compteur suit votre série de jours consécutifs. Le nombre de mots vous montre comment votre bibliothèque s\'agrandit. Vous n\'avez rien à configurer : le programme s\'occupe de tout.',
    howItWorksEyebrow: 'Comment ça marche',
    howItWorksTitle: 'Passez d\'un mot recherché à un mot définitivement acquis.',
    howItWorksSub: 'Pas de configuration. Pas de paquets à créer. Pas de cartes à remplir à la main. Le dictionnaire devient lui-même votre carte mémoire.',
    howStepChips: ['01 Rechercher', '02 Enregistrer', '03 Étudier', '04 Suivre'],
    cardTypesEyebrow: '5 formats de cartes',
    cardTypesTitle: 'Les mots réapparaissent sous différentes formes pour s\'ancrer durablement sous tous les angles.',
    formeEyebrow: 'Pour qui ?',
    formeTitle: 'OpenWords est-il fait pour vous ?',
    formeItems: [
      { lead: 'Quel que soit votre niveau', desc: 'Enregistrez et apprenez exactement les mots dont vous avez besoin, du niveau débutant au niveau courant.' },
      { lead: 'Pour enrichir réellement votre vocabulaire', desc: 'OpenWords se concentre sur le passage des mots de votre mémoire passive à votre vocabulaire actif.' },
      { lead: 'Si vous préférez la pratique au jeu', desc: 'Profitez d\'un outil épuré dédié à l\'apprentissage, et non d\'un jeu conçu pour vous rendre dépendant.' },
      { lead: 'Si les applications superficielles vous ont déçu', desc: 'Accédez à toutes les informations dont vous avez besoin, sans paywall caché ni publicité.' }
    ],
    trustTitle: 'Gratuit. Sans compte. Hors ligne.',
    trust: 'OpenWords a été conçu pour les apprenants sérieux qui veulent éviter toute friction : pas d\'inscription, pas d\'e-mail requis, et aucune connexion Internet nécessaire pour vos révisions de base.',
    languagesEyebrow: 'Langues disponibles',
    learnVerb: 'Apprendre',
    languagesTitle: 'Choisissez une langue pour enrichir votre vocabulaire.',
    languagesSubtitle: 'Chaque langue inclut une sélection de mots courants pour commencer. Pour tout autre mot recherché, nous préparons instantanément sa fiche pour vous.',
    faqTitle: 'Questions fréquentes',
    finalCta: 'Commencez à créer votre propre carnet de vocabulaire.',
    ctaSub: 'Apprendre de nouveaux mots ne devrait pas être une corvée. Avec OpenWords, ce ne sera plus le cas.',
    footerTagline: 'Enrichissez votre vocabulaire grâce aux mots que vous croisez réellement.',
    facts: [
      ['Gratuit.', 'Aucun abonnement, aucun paywall.'],
      ['Sans compte.', 'Pas besoin d\'e-mail ni d\'inscription.'],
      ['Hors ligne.', 'Fonctionne sans connexion Internet.']
    ],
    footerLearn: 'Apprendre',
    footerLegal: 'Mentions légales',
    footerAbout: 'À propos',
    footerRoadmap: 'Feuille de route',
    footerContact: 'Contact',
    footerBottom: 'Développé par des passionnés de langues, pour des passionnés de langues.',
    privacy: 'Politique de confidentialité',
    sitemap: 'Plan du site',
    ui: {
      mainNavigation: 'Navigation principale',
      languageVersions: 'Versions linguistiques',
      changeLang: 'Changer de langue',
      language: 'Langue',
      mobileNavigation: 'Navigation mobile',
      mobileLanguageVersions: 'Versions linguistiques mobiles',
      openMenu: 'Ouvrir le menu',
      drawerLearnLabel: 'Apprendre le vocabulaire',
      drawerWordListsLabel: 'Listes de mots',
      navLearn: 'Apprendre',
      navWordLists: 'Listes de mots',
      drawerLocaleLabel: 'Version linguistique',
      supportedLanguages: 'Langues prises en charge',
      searchMascotAlt: 'Mascotte d\'OpenWords en train de rechercher un mot',
      savedMascotAlt: 'Mascotte d\'OpenWords avec des mots enregistrés',
      searchScreenAlt: 'Écran de recherche d\'OpenWords',
      meaningCardAlt: 'Carte mémoire du sens d\'un mot dans OpenWords',
      savedScreenAlt: 'Écran des mots enregistrés dans OpenWords',
      savedCardsAlt: 'Cartes mémoire des mots enregistrés dans OpenWords',
      statsScreenAlt: 'Écran de progression d\'OpenWords avec calendrier et série de jours'
    }
  },
  cs: {
    title: 'OpenWords – Slovníková aplikace pro angličtinu, němčinu, francouzštinu, nizozemštinu, polštinu a ruštinu',
    description: 'Vyhledejte jakékoli slovo, jedním ťuknutím uložte jeho přesný význam a díky rozloženému opakování si ho zafixujte. Bezplatná aplikace na slovní zásobu pro angličtinu, němčinu, francouzštinu, nizozemštinu, polštinu a ruštinu.',
    navDownload: 'Stáhnout',
    eyebrow: 'Dostupné pro iOS a Android',
    heroEyebrow: 'Slovník a kartičky',
    h1: 'Rozšiřujte si slovní zásobu o slova, na která doopravdy narazíte.',
    heroH1Em: 'doopravdy narazíte.',
    heroH1Html: 'Vyhledejte jakékoli slovo.<br>Uložte si ho.<br><em>Zapamatujte si ho.</em>',
    heroTagline: 'Zdarma · Bez účtu · Funguje offline',
    subtitle: 'Zapamatujte si slova, která byste jinak do zítřka zapomněli. OpenWords je slovníková aplikace s kartičkami pro angličtinu, němčinu, francouzštinu, nizozemštinu, polštinu a ruštinu. Vyhledejte slovo, na které jste právě narazili, a uložte jeho přesný význam jedním ťuknutím. Aplikace vám ho pak bude vracet jako kartičku, dokud vám neutkví v paměti.',
    problemTitle: 'Slova si stejně vyhledáváte. A stejně je zapomínáte. Není to vaše chyba.',
    problemTitleEm: 'Není to vaše chyba.',
    problem: 'Zapomínání je přesně to, jak funguje paměť — slovo, na které narazíte jen jednou, se má z paměti vytratit. Řešením není víc disciplíny, ale připomenout si slovo ve správnou chvíli, a to různými způsoby. OpenWords tento okruh uzavírá: vyhledání se stává kartičkou, plán opakování běží sám a každé slovo se vrací v jiné podobě, aby vám utkvělo v paměti ze všech stran.',
    problemTitleHtml: 'Slovo, které jste si včera vyhledali,<br><em>už vám bledne v paměti.</em>',
    problemLead: 'Není to chyba paměti — takhle prostě funguje mozek. Slovo, které uvidíte jen jednou, z paměti vyprchá. Řešením je připomenout si ho přesně ve správnou chvíli.',
    beforeLabel: 'Bez OpenWords',
    beforeText: 'Dnes si slovo vyhledáte — a do týdne ho zapomenete.',
    afterLabel: 'S OpenWords',
    afterText: 'Uložte si ho jedním ťuknutím. Opakujte si ho, dokud vám neutkví v paměti.',
    loopTitle: 'Vyhledejte jakékoli slovo za pár vteřin.',
    loop: 'Vyhledejte slovo, které jste právě četli nebo slyšeli. OpenWords zobrazí všechny jeho významy — nejen jeden obecný překlad. Vyberte definici, která odpovídá vašemu kontextu, a jedním ťuknutím ho uložte.',
    loop2: 'Možná se už ptáte AI, co dané slovo znamená — jenže její odpověď zmizí, jakmile chat zavřete. V OpenWords stačí jediné ťuknutí, abyste si slovo uložili a nadobro si ho osvojili.',
    dictionaryTitle: 'Slovník, který učí, nejen překládá.',
    dictionary: 'Každé heslo ukazuje významy, příklady, úroveň CEFR, frekvenci a slovní rodinu. Dovíte se tak, co slovo znamená, jak se používá, zda se vyplatí se ho učit zrovna teď a jaké tvary k němu patří.',
    srsTitle: 'Opakování přesně podle toho, jak funguje paměť.',
    srs: 'Rozložené opakování vám každé slovo připomene právě včas, abyste ho nezapomněli. Každé slovo se navíc vrací v jiném typu kartičky — procvičíte si rozpoznání, vybavení i použití v kontextu — aby vám utkvělo v paměti ze všech stran.',
    trackTitle: 'Sledujte, jak vám slova utkví v paměti.',
    track: 'Kalendář zaznamená každý den, kdy jste si opakovali. Série vám počítá dny v řadě a počet slov ukazuje, jak vaše knihovna roste. Nemusíte nic nastavovat — plán běží sám.',
    howItWorksEyebrow: 'Jak to funguje',
    howItWorksTitle: 'Od slov, která si vyhledáte, k těm, která už nezapomenete.',
    howItWorksSub: 'Žádné nastavování. Žádné stavění balíčků. Žádné ruční vytváření kartiček. Slovník je kartička.',
    howStepChips: ['01 Vyhledat', '02 Uložit', '03 Učit se', '04 Sledovat'],
    cardTypesEyebrow: '5 formátů kartiček',
    cardTypesTitle: 'Slova se vracejí pokaždé jinak — aby vám utkvěla v paměti ze všech stran.',
    formeEyebrow: 'Pro koho to je',
    formeTitle: 'Je OpenWords pro vás?',
    formeItems: [
      { lead: 'Ať už jste na jakékoli úrovni', desc: 'Ukládejte a učte se přesně ta slova, která potřebujete – od úplných začátků až po plynulou úroveň.' },
      { lead: 'Pokud chcete, aby vaše slovní zásoba skutečně rostla', desc: 'OpenWords se zaměřuje na přesun slov z pasivní slovní zásoby do té aktivní.' },
      { lead: 'Pokud dáváte přednost studiu před hrami', desc: 'Získáte přehledný nástroj určený k učení, nikoli hru, která vás má jen udržet u obrazovky.' },
      { lead: 'Pokud vás zklamaly povrchní aplikace', desc: 'Získáte nástroj se všemi informacemi, které potřebujete, a to bez skrytých poplatků a reklam.' }
    ],
    trustTitle: 'Zdarma. Bez účtu. Offline.',
    trust: 'OpenWords je vytvořen pro ty, kdo to s učením myslí vážně a chtějí méně překážek: žádná registrace, žádný e-mail a k základnímu učení není potřeba internet.',
    languagesEyebrow: 'Podporované jazyky',
    learnVerb: 'Učit se',
    languagesTitle: 'Vyberte si jazyk a rozšiřujte svou slovní zásobu.',
    languagesSubtitle: 'Každý jazyk už v základu obsahuje výběr nejčastějších slov. Vyhledejte cokoli dalšího a my pro vás heslo okamžitě připravíme.',
    faqTitle: 'Časté otázky',
    finalCta: 'Začněte budovat svůj vlastní slovníček.',
    ctaSub: 'Učení nových slov nemusí být dřina. S OpenWords to půjde samo.',
    footerTagline: 'Rozšiřujte si slovní zásobu díky slovům, na která doopravdy narazíte.',
    facts: [
      ['Zdarma.', 'Žádná předplatná, žádné placené zdi.'],
      ['Bez účtu.', 'Žádný e-mail, žádná registrace.'],
      ['Offline.', 'Funguje bez internetu.']
    ],
    footerLearn: 'Učit se',
    footerLegal: 'Právní informace',
    footerAbout: 'O nás',
    footerRoadmap: 'Plán rozvoje',
    footerContact: 'Kontakt',
    footerBottom: 'Vytvořeno lidmi, co se učí jazyky, pro ty, co se je učí.',
    privacy: 'Zásady ochrany osobních údajů',
    sitemap: 'Mapa webu',
    ui: {
      mainNavigation: 'Hlavní navigace',
      languageVersions: 'Jazykové verze',
      changeLang: 'Změnit jazyk',
      language: 'Jazyk',
      mobileNavigation: 'Mobilní navigace',
      mobileLanguageVersions: 'Mobilní jazykové verze',
      openMenu: 'Otevřít menu',
      drawerLearnLabel: 'Učit se slovní zásobu',
      drawerWordListsLabel: 'Seznamy slov',
      navLearn: 'Učit se',
      navWordLists: 'Seznamy slov',
      drawerLocaleLabel: 'Jazyková verze',
      supportedLanguages: 'Podporované jazyky',
      searchMascotAlt: 'Maskot OpenWords hledá slovíčka',
      savedMascotAlt: 'Maskot OpenWords s uloženými slovíčky',
      searchScreenAlt: 'Vyhledávací obrazovka OpenWords',
      meaningCardAlt: 'Kartička s významem slova v OpenWords',
      savedScreenAlt: 'Obrazovka uložených slov v OpenWords',
      savedCardsAlt: 'Uložené kartičky se slovy v OpenWords',
      statsScreenAlt: 'Obrazovka pokroku OpenWords s kalendářem a sérií'
    }
  },
  tr: {
    title: 'OpenWords – İngilizce, Almanca, Fransızca, Felemenkçe, Lehçe ve Rusça Kelime Öğrenme Uygulaması',
    description: 'İstediğin kelimeyi ara, anlamını tek dokunuşla kaydet ve aralıklı tekrar sistemiyle hafızana kazı. İngilizce, Almanca, Fransızca, Felemenkçe, Lehçe ve Rusça için ücretsiz kelime öğrenme uygulaması.',
    navDownload: 'İndir',
    eyebrow: 'iOS ve Android için',
    heroEyebrow: 'Sözlük ve kelime kartları',
    h1: 'Kelime dağarcığını gerçekten karşına çıkan kelimelerle geliştir.',
    heroH1Em: 'gerçekten karşına çıkan kelimelerle',
    heroH1Html: 'Kelime ara.<br>Kaydet.<br><em>Hafızanda tut.</em>',
    heroTagline: 'Ücretsiz · Üyelik gerekmez · Çevrimdışı çalışır',
    subtitle: 'Normalde ertesi güne unutacağın kelimeleri hafızanda tut. OpenWords; İngilizce, Almanca, Fransızca, Felemenkçe, Lehçe ve Rusça dilleri için bir sözlük ve kelime kartı uygulamasıdır. Karşına çıkan bir kelimeyi ara, tam anlamını tek dokunuşla kaydet; kelime, zihnine iyice yerleşene kadar bir kart olarak karşına çıkmaya devam etsin.',
    problemTitle: 'Kelimeleri zaten arıyorsun. Sonra da unutuyorsun. Bu senin suçun değil.',
    problemTitleEm: 'Bu senin suçun değil.',
    problem: 'Unutmak, hafızanın doğal bir çalışma şeklidir — sadece bir kez gördüğün bir kelimenin zihninden uçup gitmesi çok normal. Çözüm daha fazla disiplin değil; kelimeyi tam doğru zamanda ve farklı formatlarda yeniden görmektir. OpenWords bu döngüyü senin için tamamlar: arama bir kelime kartına dönüşür, tekrar planı kendi kendine işler ve her kelime farklı bir formatta karşına çıkar, böylece zihnine her açıdan tam olarak yerleşir.',
    problemTitleHtml: 'Dün aradığın o kelime<br><em>hafızandan çoktan silinmeye başladı bile.</em>',
    problemLead: 'Bu bir hafıza sorunu değil, beynin çalışma şekli böyledir. Sadece bir kez gördüğün bir kelime hafızandan uçup gider. Çözüm, onu tam doğru zamanda yeniden görmektir.',
    beforeLabel: 'OpenWords olmadan',
    beforeText: 'Bugün bir kelime ararsın — ve bir hafta sonra çoktan unutmuş olursun.',
    afterLabel: 'OpenWords ile',
    afterText: 'Tek dokunuşla kaydet. Hafızana yerleşene kadar tekrar et.',
    loopTitle: 'İstediğin kelimeyi saniyeler içinde ara.',
    loop: 'Daha yeni okuduğun veya duyduğun bir kelimeyi ara. OpenWords sana sadece tek bir genel çeviri sunmakla kalmaz, kelimenin tüm anlamlarını gösterir. Karşına çıkan bağlama en uygun tanımı seç ve tek dokunuşla kaydet.',
    loop2: 'Belki de bir kelimenin anlamını zaten yapay zekaya soruyorsundur — ama o cevap, sohbet penceresini kapattığın an uçup gider. OpenWords\'te ise her arama, kelimeyi kaydedip hafızana kazımaya sadece bir dokunuş uzaklıkta.',
    dictionaryTitle: 'Sadece çeviren değil, gerçekten öğreten bir sözlük.',
    dictionary: 'Arama yaptığın her kelimede anlamları, örnek cümleleri, CEFR seviyesini, kullanım sıklığını ve kelime ailesini görebilirsin. Böylece kelimenin ne anlama geldiğini, nasıl kullanıldığını, şu an öğrenmeye değip değmeyeceğini ve hangi türevleri olduğunu hemen öğrenirsin.',
    srsTitle: 'Hafızanın çalışma şekline göre tekrar.',
    srs: 'Aralıklı tekrar sistemi, her kelimeyi tam unutmak üzereyken karşına çıkarır. Üstelik kelimeler her seferinde farklı bir kart formatında gelir — tanıma, hatırlama ve bağlam içinde kullanma — böylece zihnine her açıdan tam olarak yerleşir.',
    trackTitle: 'Kelimelerin hafızana yerleştiğini gör.',
    track: 'Uygulamadaki takvim, tekrar yaptığın her günü kaydeder. Seri özelliği, üst üste kaç gün çalıştığını sayar. Kelime sayaçları ise kelime kütüphanenin ne kadar büyüdüğünü gösterir. Ayarlarla uğraşmana hiç gerek yok — plan kendi kendine işler.',
    howItWorksEyebrow: 'Nasıl Çalışır?',
    howItWorksTitle: 'Aratıp geçtiğin kelimelerden, hafızana kazınan kelimelere.',
    howItWorksSub: 'Kurulum yok. Deste hazırlamak yok. Elle kart oluşturmak yok. Sözlüğün kendisi zaten bir kelime kartı.',
    howStepChips: ['01 Ara', '02 Kaydet', '03 Öğren', '04 Takip Et'],
    cardTypesEyebrow: '5 Farklı Kart Formatı',
    cardTypesTitle: 'Kelimeler karşına her seferinde farklı şekillerde çıkar — böylece zihnine her açıdan tam olarak yerleşir.',
    formeEyebrow: 'Kimler İçin?',
    formeTitle: 'OpenWords sana göre mi?',
    formeItems: [
      { lead: 'Hangi seviyede olursan ol', desc: 'Başlangıçtan ileri düzeye kadar, tam da ihtiyacın olan kelimeleri kaydet ve öğren.' },
      { lead: 'Kelime dağarcığını gerçekten geliştirmek istiyorsan', desc: 'OpenWords, kelimeleri pasif hafızandan aktif kelime dağarcığına taşımaya odaklanır.' },
      { lead: 'Oyun oynamak yerine gerçekten öğrenmeye odaklanmak istiyorsan', desc: 'Seni ekrana bağımlı hale getirmek için tasarlanmış bir oyun değil, sadece öğrenmeye adanmış sade bir araca sahip olursun.' },
      { lead: 'Yüzeysel uygulamalardan sıkıldıysan', desc: 'Gizli ödeme duvarları veya reklamlar olmadan, ihtiyacın olan tüm bilgileri içeren bir araca sahip olursun.' }
    ],
    trustTitle: 'Ücretsiz. Hesapsız. Çevrimdışı.',
    trust: 'OpenWords, karşısına pürüzler çıksın istemeyen ve dil öğrenmeyi ciddiye alanlar için tasarlandı: Kayıt olmak yok, e-posta derdi yok ve temel tekrar özellikleri için internet gerekmez.',
    languagesEyebrow: 'Desteklenen Diller',
    learnVerb: 'Öğren',
    languagesTitle: 'Kelime dağarcığını geliştirmek için bir dil seç.',
    languagesSubtitle: 'Her dil, en sık kullanılan kelimelerden oluşan özel bir seçkiyle gelir. Bunun dışındaki herhangi bir kelimeyi arat, kartını senin için anında hazırlayalım.',
    faqTitle: 'Sıkça Sorulan Sorular',
    finalCta: 'Kendi kelime defterini oluşturmaya başla.',
    ctaSub: 'Yeni kelimeler öğrenmek bir çile olmak zorunda değil. OpenWords ile her şey çok daha kolay olacak.',
    footerTagline: 'Gerçekten karşına çıkan kelimelerle kelime dağarcığını geliştir.',
    facts: [
      ['Ücretsiz.', 'Abonelik yok, ödeme duvarı yok.'],
      ['Hesap Gerekmez.', 'E-posta yok, kayıt olmak yok.'],
      ['Çevrimdışı.', 'İnternet olmadan da çalışır.']
    ],
    footerLearn: 'Öğren',
    footerLegal: 'Yasal',
    footerAbout: 'Hakkımızda',
    footerRoadmap: 'Yol haritası',
    footerContact: 'İletişim',
    footerBottom: 'Dil öğrenenler tarafından, dil öğrenenler için geliştirildi.',
    privacy: 'Gizlilik Politikası',
    sitemap: 'Site haritası',
    ui: {
      mainNavigation: 'Ana gezinme',
      languageVersions: 'Dil sürümleri',
      changeLang: 'Dili değiştir',
      language: 'Dil',
      mobileNavigation: 'Mobil gezinme',
      mobileLanguageVersions: 'Mobil dil sürümleri',
      openMenu: 'Menüyü aç',
      drawerLearnLabel: 'Kelime öğren',
      drawerWordListsLabel: 'Kelime listeleri',
      navLearn: 'Öğren',
      navWordLists: 'Kelime listeleri',
      drawerLocaleLabel: 'Dil sürümü',
      supportedLanguages: 'Desteklenen diller',
      searchMascotAlt: 'Kelime arayan OpenWords maskotu',
      savedMascotAlt: 'Kaydedilmiş kelimelerle OpenWords maskotu',
      searchScreenAlt: 'OpenWords arama ekranı',
      meaningCardAlt: 'OpenWords kelime anlamı kartı',
      savedScreenAlt: 'OpenWords kaydedilen kelimeler ekranı',
      savedCardsAlt: 'OpenWords kaydedilen kelime kartları',
      statsScreenAlt: 'Takvim ve seri içeren OpenWords ilerleme ekranı'
    }
  }
} as const;

// Locale-aware demo content for the "5 card formats" band. The learner's
// target language is English on every locale except the English site (which
// demos Dutch). The target word, cloze sentence and code arrows are shared
// across the non-English locales; only the one-word translation and the
// microcopy change per locale. `translation` may contain inline <br>.
export type CardDemo = {
  word: string;
  translation: string;
  clozeBefore: string;
  clozeAfter: string;
  targetCode: string;
  locCode: string;
  translatePrompt: string;
  fillInChip: string;
  listenChip: string;
  monoChip: string;
  thinkIn: string;
};

const enTarget = {
  word: 'reliable',
  clozeBefore: 'You can always count on a',
  clozeAfter: ' friend.',
  targetCode: 'EN'
};

export const cardDemo: Record<LocaleCode, CardDemo> = {
  en: {
    word: 'gezellig',
    translation: 'pleasant,<br>cozy',
    clozeBefore: 'De avond was erg',
    clozeAfter: '.',
    targetCode: 'NL',
    locCode: 'EN',
    translatePrompt: 'Translate to Dutch',
    fillInChip: 'Fill in',
    listenChip: 'Listen',
    monoChip: 'NL only',
    thinkIn: 'think in Dutch'
  },
  cs: {
    ...enTarget,
    translation: 'spolehlivý',
    locCode: 'CS',
    translatePrompt: 'Přeložte do angličtiny',
    fillInChip: 'Doplňte',
    listenChip: 'Poslech',
    monoChip: 'Jen EN',
    thinkIn: 'myslete anglicky'
  },
  de: {
    ...enTarget,
    translation: 'zuverlässig',
    locCode: 'DE',
    translatePrompt: 'Ins Englische übersetzen',
    fillInChip: 'Lücke füllen',
    listenChip: 'Hören',
    monoChip: 'Nur EN',
    thinkIn: 'auf Englisch denken'
  },
  es: {
    ...enTarget,
    translation: 'fiable',
    locCode: 'ES',
    translatePrompt: 'Traducir al inglés',
    fillInChip: 'Completar',
    listenChip: 'Escuchar',
    monoChip: 'Solo EN',
    thinkIn: 'piensa en inglés'
  },
  fr: {
    ...enTarget,
    translation: 'fiable',
    locCode: 'FR',
    translatePrompt: 'Traduire en anglais',
    fillInChip: 'À compléter',
    listenChip: 'Écouter',
    monoChip: 'EN uniquement',
    thinkIn: 'pensez en anglais'
  },
  it: {
    ...enTarget,
    translation: 'affidabile',
    locCode: 'IT',
    translatePrompt: 'Traduci in inglese',
    fillInChip: 'Completa',
    listenChip: 'Ascolta',
    monoChip: 'Solo EN',
    thinkIn: 'pensa in inglese'
  },
  nl: {
    ...enTarget,
    translation: 'betrouwbaar',
    locCode: 'NL',
    translatePrompt: 'Vertaal naar het Engels',
    fillInChip: 'Invullen',
    listenChip: 'Luisteren',
    monoChip: 'Alleen EN',
    thinkIn: 'denk in het Engels'
  },
  pl: {
    ...enTarget,
    translation: 'niezawodny',
    locCode: 'PL',
    translatePrompt: 'Przetłumacz na angielski',
    fillInChip: 'Uzupełnij',
    listenChip: 'Słuchaj',
    monoChip: 'Tylko EN',
    thinkIn: 'myśl po angielsku'
  },
  ru: {
    ...enTarget,
    translation: 'надёжный',
    locCode: 'RU',
    translatePrompt: 'Переведите на английский',
    fillInChip: 'Заполните',
    listenChip: 'Прослушать',
    monoChip: 'Только EN',
    thinkIn: 'думайте по-английски'
  },
  tr: {
    ...enTarget,
    translation: 'güvenilir',
    locCode: 'TR',
    translatePrompt: 'İngilizceye çevir',
    fillInChip: 'Boşluğu doldur',
    listenChip: 'Dinle',
    monoChip: 'Yalnızca EN',
    thinkIn: 'İngilizce düşün'
  }
};

export function learnCopy(locale: LocaleCode, language: LanguageSlug) {
  const appLanguage = languages[language];
  // Number of pills the "Every meaning, in your language" band shows for this
  // learn language — mirrors the filter in the learn pages.
  const translationCount = translationLanguages.filter(
    (l) => l.exclude !== language && (!l.only || l.only === language)
  ).length;
  const localLanguage = appLanguage.localName[locale];
  const displayLanguage = appLanguage.displayName[locale];
  const vocabPhrase = appLanguage.vocabPhrase[locale];
  const audience = appLanguage.learners[locale];
  const name = appLanguage.name;

  // Czech case/adjective forms of the language name that the shared `localName`
  // (genitive, e.g. "angličtiny") doesn't cover. Used only by the Czech template.
  const csForm = {
    adjAcc: { english: 'anglickou', dutch: 'nizozemskou', polish: 'polskou', russian: 'ruskou' }[language],
    nameAcc: { english: 'angličtinu', dutch: 'nizozemštinu', polish: 'polštinu', russian: 'ruštinu' }[language],
    nameLoc: { english: 'angličtině', dutch: 'nizozemštině', polish: 'polštině', russian: 'ruštině' }[language]
  };

  // Turkish accusative of the language name (vowel harmony), used in the
  // "How many words to be fluent in X?" heading of the Turkish template.
  const trForm = {
    nameAcc: { english: 'İngilizceyi', dutch: 'Felemenkçeyi', polish: 'Lehçeyi', russian: 'Rusçayı' }[language]
  };

  // French article/elision forms the bare `localName` doesn't carry:
  // deLang for "dictionnaire d'anglais / de néerlandais", leLang for
  // "apprennent l'anglais / le néerlandais".
  const frForm = {
    deLang: { english: "d'anglais", dutch: 'de néerlandais', polish: 'de polonais', russian: 'de russe' }[language],
    leLang: { english: "l'anglais", dutch: 'le néerlandais', polish: 'le polonais', russian: 'le russe' }[language]
  };

  type Sense = { level: string; pos: string; definition: string; example: string };
  type HowStep = { h3: string; body: string };
  type LangSection = {
    eyebrow: string;
    h2: string;
    body: string[];
    gridLabel: string;
    gridPairs: [string, string][];
    gridNote: string;
  };

  const templates = {
    en: {
      title: `Learn ${name} Vocabulary — Deep Dictionary + Spaced Repetition | OpenWords`,
      description: `Build ${name} vocabulary with a deep dictionary, one-tap flashcards, and spaced repetition. Save the exact meaning you need and review it before you forget. Free, no account, works offline.`,
      h1: `Learn ${name} vocabulary\nthat sticks.`,
      heroH1Em: 'that sticks.',
      heroNote: 'Free · No account required · Works offline',
      breadcrumb: `${name} vocabulary`,
      heroEyebrow: `${name} vocabulary app`,
      subtitle: `OpenWords is a comprehensive ${name} dictionary app with one-tap flashcards and spaced repetition. Save the words you look up while reading, working, or studying — and review them just before you forget them.`,
      howEyebrow: 'How it works',
      howH2: 'Look up, save, review.\nNo setup.',
      howSteps: [
        { h3: 'Look it up.', body: `Search any ${name} word and get every meaning it carries, with CEFR level and example sentence.` },
        { h3: 'Save the meaning you met.', body: 'One tap, no typing. That exact meaning becomes a flashcard.' },
        { h3: 'Review before you forget.', body: 'Spaced repetition brings each word back at the right moment. Five card formats so the word sets from every angle.' }
      ] as HowStep[],
      vocabFactsEyebrow: `${name} vocabulary research`,
      vocabFactsH2: `How many words do you need to be fluent in ${name}?`,
      vocabFactsBody: `Vocabulary researchers measure size in word families — a root word and its common forms. The CEFR levels map roughly to these thresholds, based on studies by Nation, Milton, and others.`,
      vocabFactsCallout: `The jump from B1 to B2 means learning roughly <strong>2,000 more word families</strong>. At 5 new words a day, that's about a year — if you review consistently and don't forget what you've already learned.`,
      langSection: null as LangSection | null,
      whoTitle: `Made for ${name} learners who want to expand their vocabulary.`,
      who: `OpenWords starts from the words you run into and turns each one into a flashcard at the moment you look it up.`,
      whoItems: [
        `Speaking, reading, or working in ${name}`,
        `Building vocabulary for an exam`,
        `Advanced learners who keep forgetting the same words`,
        `Anyone who found Anki too much work to set up`
      ] as string[],
      faqTitle: `${name} vocabulary questions`,
      langsBandH2Html: 'Every meaning, in <em>your language.</em>',
      langsBandSub: `Definitions and example sentences are translated into ${translationCount} languages — so you understand every new ${name} word from the very first tap.`,
      wordCardCaption: 'Tap a meaning to expand',
      ctaEyebrow: 'Available on iOS & Android',
      cta: `Start learning ${name} vocabulary with OpenWords.`,
      ctaSub: `Every ${name.toLowerCase()} word you look up is one tap away from becoming a flashcard.`,
      otherLangsLabel: 'Also available for',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    pl: {
      title: `Nauka ${vocabPhrase} z OpenWords — Słownik i powtórki interwałowe`,
      description: `Ucz się słownictwa ${localLanguage} z głębokim słownikiem, fiszkami jednym dotknięciem i powtórkami interwałowymi. Bezpłatnie, bez konta, działa offline.`,
      h1: `Nauka ${vocabPhrase},\nktóre zostaje w głowie.`,
      heroH1Em: 'które zostaje w głowie.',
      heroNote: 'Całkowicie bezpłatnie · Bez konta · Działa offline',
      breadcrumb: `Słownictwo ${displayLanguage.toLowerCase().replace(/ki$/, 'kie')}`,
      heroEyebrow: `Aplikacja do słownictwa ${localLanguage}`,
      subtitle: `OpenWords to kompleksowa aplikacja-słownik ${localLanguage} z fiszkami tworzonymi jednym dotknięciem i powtórkami interwałowymi. Zapisuj słowa, które sprawdzasz podczas czytania, pracy lub nauki — i powtarzaj je tuż przed tym, jak wypadną Ci z głowy.`,
      howEyebrow: 'Jak to działa',
      howH2: 'Wyszukaj, zapisz, powtarzaj.\nBez konfiguracji.',
      howSteps: [
        { h3: 'Wyszukaj słowo.', body: `Wyszukaj dowolne słowo i poznaj każde jego znaczenie — z poziomem CEFR i przykładem zdania.` },
        { h3: 'Zapisz napotkane znaczenie.', body: 'Jedno dotknięcie, bez wpisywania. To dokładne znaczenie staje się fiszką.' },
        { h3: 'Powtarzaj zanim zapomnisz.', body: 'Powtórki interwałowe zwracają każde słowo we właściwym momencie. Pięć formatów kart — słowo utrwala się z wielu stron.' }
      ] as HowStep[],
      vocabFactsEyebrow: `Badania nad językiem ${localLanguage.replace('ego', 'im')}`,
      vocabFactsH2: `Ile słów potrzebujesz, by płynnie mówić po ${displayLanguage.toLowerCase().replace(/i$/, 'u')}?`,
      vocabFactsBody: `Badacze słownictwa mierzą rozmiar zasobu słownikowego w rodzinach wyrazów — słowie podstawowym i jego pochodnych. Poziomy CEFR odpowiadają mniej więcej poniższym progom, opartym na badaniach Nation, Miltona i innych.`,
      vocabFactsCallout: `Skok z B1 na B2 oznacza naukę około <strong>2000 dodatkowych rodzin wyrazów</strong>. Przy 5 nowych słowach dziennie to mniej więcej rok — jeśli będziesz regularnie powtarzać.`,
      langSection: null as LangSection | null,
      whoTitle: `Stworzone dla osób uczących się ${localLanguage}, które chcą poszerzyć swoje słownictwo.`,
      who: `Ta strona powstała z myślą o ${audience}. Skupiamy się na praktycznym słownictwie – wyrazach, które realnie napotykasz podczas czytania, słuchania, w pracy, szkole i życiu codziennym.`,
      whoItems: [
        `Osoby uczące się ${localLanguage} do pracy, podróży lub nauki`,
        `Przygotowujący się do egzaminów językowych`,
        `Zaawansowani uczący się, którzy wciąż zapominają te same słowa`,
        `Osoby, które uznały Anki za zbyt pracochłonne`
      ] as string[],
      faqTitle: `Najczęstsze pytania o naukę słownictwa ${localLanguage}`,
      langsBandH2Html: 'Każde znaczenie w <em>Twoim języku.</em>',
      langsBandSub: `Definicje i przykładowe zdania są tłumaczone na ${translationCount} języków — dzięki czemu rozumiesz każde nowe słowo już od pierwszego stuknięcia.`,
      wordCardCaption: 'Stuknij znaczenie, aby je rozwinąć',
      ctaEyebrow: 'Dostępne na iOS i Androida',
      cta: `Zacznij rozwijać swoje ${localLanguage.replace('ego', 'ie')} słownictwo z OpenWords.`,
      ctaSub: `Każde napotkane słowo to jedno dotknięcie od stania się fiszką.`,
      otherLangsLabel: 'Dostępne też dla',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    nl: {
      title: `${vocabPhrase} leren — Uitgebreid woordenboek + Gespreide herhaling | OpenWords`,
      description: `Bouw ${vocabPhrase} met een uitgebreid woordenboek, flashcards met een tik en gespreide herhaling. Gratis, geen account, werkt offline.`,
      h1: `${vocabPhrase} leren\ndie echt blijft hangen.`,
      heroH1Em: 'die echt blijft hangen.',
      heroNote: 'Volledig gratis · Geen account · Werkt offline',
      breadcrumb: vocabPhrase,
      heroEyebrow: `${vocabPhrase}-app`,
      subtitle: `OpenWords is een uitgebreide woordenboek-app voor ${displayLanguage} met flashcards in één tik en gespreide herhaling. Sla de woorden op die je opzoekt tijdens het lezen, werken of studeren — en herhaal ze net voordat je ze vergeet.`,
      howEyebrow: 'Hoe het werkt',
      howH2: 'Opzoeken, opslaan, herhalen.\nGeen configuratie.',
      howSteps: [
        { h3: 'Zoek het op.', body: `Zoek elk woord op en ontdek elke betekenis die het draagt — met CEFR-niveau en voorbeeldzin.` },
        { h3: 'Bewaar de betekenis die je tegenkwam.', body: 'Eén tik, geen typen. Die exacte betekenis wordt een flashcard.' },
        { h3: 'Herhaal voordat je vergeet.', body: 'Gespreide herhaling brengt elk woord terug op het juiste moment. Vijf kaartformaten zodat het vanuit meerdere kanten blijft hangen.' }
      ] as HowStep[],
      vocabFactsEyebrow: `Onderzoek naar de ${vocabPhrase}`,
      vocabFactsH2: `Hoeveel woorden heb je nodig om vloeiend ${displayLanguage} te spreken?`,
      vocabFactsBody: `Taalonderzoekers meten woordenschat in woordfamilies — een basiswoord en zijn veelgebruikte afleidingen. De CEFR-niveaus corresponderen met de onderstaande drempelwaarden.`,
      vocabFactsCallout: `De sprong van B1 naar B2 betekent het leren van ongeveer <strong>2.000 woordfamilies meer</strong>. Bij 5 nieuwe woorden per dag duurt dat ongeveer een jaar.`,
      langSection: null as LangSection | null,
      whoTitle: `Gemaakt voor iedereen die ${displayLanguage} leert en een grotere woordenschat wil opbouwen.`,
      who: `Deze pagina is voor ${audience}. We richten ons specifiek op de praktijk: woorden die je echt tegenkomt tijdens het lezen, luisteren, op je werk of in het dagelijks leven.`,
      whoItems: [
        `${displayLanguage} leren voor werk, studie of het dagelijks leven`,
        `Voorbereiding op een taalexamen`,
        `Gevorderde leerders die steeds dezelfde woorden vergeten`,
        `Iedereen voor wie Anki te veel werk was`
      ] as string[],
      faqTitle: `Veelgestelde vragen over de ${vocabPhrase}`,
      langsBandH2Html: 'Elke betekenis, in <em>jouw taal.</em>',
      langsBandSub: `Definities en voorbeeldzinnen zijn vertaald in ${translationCount} talen — zodat je elk nieuw woord vanaf de allereerste tik begrijpt.`,
      wordCardCaption: 'Tik op een betekenis om uit te klappen',
      ctaEyebrow: 'Beschikbaar voor iOS & Android',
      cta: `Begin met het leren van de ${vocabPhrase} in OpenWords.`,
      ctaSub: `Elk woord dat je opzoekt is één tik verwijderd van een flashcard.`,
      otherLangsLabel: 'Ook beschikbaar voor',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    ru: {
      title: `Учить ${vocabPhrase} — Словарь и интервальные повторения | OpenWords`,
      description: `Учите ${vocabPhrase} с глубоким словарём, карточками в одно нажатие и интервальными повторениями. Бесплатно, без регистрации, работает офлайн.`,
      h1: `Учите ${vocabPhrase},\nтак, чтобы они оставались в памяти.`,
      heroH1Em: 'так, чтобы они оставались в памяти.',
      heroNote: 'Полностью бесплатно · Без регистрации · Работает офлайн',
      breadcrumb: `${displayLanguage} словарь`,
      heroEyebrow: `${displayLanguage} словарь и карточки`,
      subtitle: `OpenWords — это приложение-словарь ${localLanguage.replace(/ий$/, 'ого')} с карточками в одно нажатие и интервальными повторениями. Сохраняйте слова, которые вы ищете во время чтения, работы или учёбы, — и повторяйте их как раз перед тем, как они начнут забываться.`,
      howEyebrow: 'Как это работает',
      howH2: 'Найдите, сохраните, повторяйте.\nНоль настроек.',
      howSteps: [
        { h3: 'Найдите слово.', body: `Ищите любое слово и получайте все значения, которые оно несёт — с уровнем CEFR и примером предложения.` },
        { h3: 'Сохраните встреченное значение.', body: 'Одно нажатие, без ввода текста. Это точное значение становится карточкой.' },
        { h3: 'Повторяйте до того, как забудете.', body: 'Интервальные повторения возвращают каждое слово в нужный момент. Пять форматов карточек — слово закрепляется с разных сторон.' }
      ] as HowStep[],
      vocabFactsEyebrow: 'Исследования словарного запаса',
      vocabFactsH2: `Сколько слов нужно знать, чтобы свободно говорить на ${localLanguage.replace(/ий$/, 'ом')}?`,
      vocabFactsBody: `Исследователи словарного запаса измеряют его размер в словарных семьях — корневом слове и его распространённых формах. Уровни CEFR примерно соответствуют приведённым порогам.`,
      vocabFactsCallout: `Переход с B1 на B2 означает изучение примерно <strong>2 000 дополнительных словарных семей</strong>. При 5 новых словах в день это около года.`,
      langSection: null as LangSection | null,
      whoTitle: `Создано для тех, кто учит ${localLanguage} и хочет расширить свой словарный запас.`,
      who: `Эта страница создана для ${audience}. Мы фокусируемся на практике: словах, которые вы реально встречаете в текстах, аудио, на рабочем месте и в повседневной жизни.`,
      whoItems: [
        `Изучение ${localLanguage.replace(/ий$/, 'ого')} для работы, учёбы или жизни`,
        `Подготовка к языковому экзамену`,
        `Продвинутые учащиеся, которые постоянно забывают одни и те же слова`,
        `Те, кому Anki показался слишком трудоёмким`
      ] as string[],
      faqTitle: `Вопросы об изучении ${localLanguage.replace(/ий$/, 'их')} слов`,
      langsBandH2Html: 'Каждое значение — на <em>вашем языке.</em>',
      langsBandSub: `Определения и примеры предложений переведены на ${translationCount} языков — чтобы вы понимали каждое новое слово с первого же тапа.`,
      wordCardCaption: 'Нажмите на значение, чтобы развернуть',
      ctaEyebrow: 'Доступно на iOS и Android',
      cta: `Начните учить ${vocabPhrase} в OpenWords.`,
      ctaSub: `Каждое слово, которое вы ищете, — одно нажатие от того, чтобы стать карточкой.`,
      otherLangsLabel: 'Также доступно для',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    it: {
      title: `Imparare il ${vocabPhrase} — Dizionario completo e ripetizione dilazionata | OpenWords`,
      description: `Costruisci il ${vocabPhrase} con un dizionario completo, flashcard con un tocco e ripetizione dilazionata. Gratis, senza account, funziona offline.`,
      h1: `Impara il ${vocabPhrase}\nche resta in mente.`,
      heroH1Em: 'che resta in mente.',
      heroNote: 'Gratis · Senza account · Funziona offline',
      breadcrumb: `Vocabolario ${displayLanguage.toLowerCase()}`,
      heroEyebrow: `App di vocabolario ${displayLanguage.toLowerCase()}`,
      subtitle: `OpenWords è un'app dizionario completa per il ${localLanguage} con flashcard con un tocco e ripetizione dilazionata. Salva le parole che cerchi mentre leggi, lavori o studi — e ripassale poco prima di dimenticarle.`,
      howEyebrow: 'Come funziona',
      howH2: 'Cerca, salva, ripassa.\nNessuna configurazione.',
      howSteps: [
        { h3: 'Cercala.', body: `Cerca qualsiasi parola e ottieni ogni significato che porta con sé — con livello CEFR e frase d'esempio.` },
        { h3: 'Salva il significato che hai incontrato.', body: 'Un tocco, senza digitare. Quel significato esatto diventa una flashcard.' },
        { h3: 'Ripassa prima di dimenticare.', body: 'La ripetizione dilazionata riporta ogni parola al momento giusto. Cinque formati di scheda, così la parola si fissa da ogni angolazione.' }
      ] as HowStep[],
      vocabFactsEyebrow: `Ricerca sul ${vocabPhrase}`,
      vocabFactsH2: `Quante parole servono per essere fluenti in ${displayLanguage.toLowerCase()}?`,
      vocabFactsBody: `I ricercatori del vocabolario ne misurano la dimensione in famiglie di parole — una parola radice e le sue forme comuni. I livelli CEFR corrispondono all'incirca a queste soglie, basate sugli studi di Nation, Milton e altri.`,
      vocabFactsCallout: `Il salto da B1 a B2 significa imparare circa <strong>2.000 famiglie di parole in più</strong>. A 5 parole nuove al giorno, è circa un anno — se ripassi con costanza.`,
      langSection: null as LangSection | null,
      whoTitle: `Pensato per chi studia ${localLanguage} e vuole ampliare il proprio vocabolario.`,
      who: `Questa pagina è pensata per ${audience}. Ci concentriamo sulla pratica: le parole che incontri davvero leggendo, ascoltando, al lavoro e nella vita di tutti i giorni.`,
      whoItems: [
        `Chi studia ${localLanguage} per lavoro, viaggi o studio`,
        `Chi si prepara a un esame di lingua`,
        `Studenti avanzati che continuano a dimenticare le stesse parole`,
        `Chi ha trovato Anki troppo laborioso da configurare`
      ] as string[],
      faqTitle: `Domande sull'apprendimento del ${vocabPhrase}`,
      langsBandH2Html: 'Ogni significato, nella <em>tua lingua.</em>',
      langsBandSub: `Definizioni e frasi d'esempio sono tradotte in ${translationCount} lingue — così capisci ogni nuova parola fin dal primo tocco.`,
      wordCardCaption: 'Tocca un significato per espanderlo',
      ctaEyebrow: 'Disponibile su iOS e Android',
      cta: `Inizia a imparare il ${vocabPhrase} con OpenWords.`,
      ctaSub: `Ogni parola che cerchi è a un tocco dal diventare una flashcard.`,
      otherLangsLabel: 'Disponibile anche per',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    es: {
      title: `Aprender ${vocabPhrase} — Diccionario completo y repetición espaciada | OpenWords`,
      description: `Construye ${vocabPhrase} con un diccionario completo, tarjetas con un toque y repetición espaciada. Gratis, sin cuenta, funciona sin conexión.`,
      h1: `Aprende ${vocabPhrase}\nque se queda grabado.`,
      heroH1Em: 'que se queda grabado.',
      heroNote: 'Gratis · Sin cuenta · Funciona sin conexión',
      breadcrumb: `Vocabulario ${displayLanguage.toLowerCase()}`,
      heroEyebrow: `App de vocabulario ${displayLanguage.toLowerCase()}`,
      subtitle: `OpenWords es una app de diccionario completa de ${localLanguage} con tarjetas con un toque y repetición espaciada. Guarda las palabras que buscas mientras lees, trabajas o estudias, y repásalas justo antes de olvidarlas.`,
      howEyebrow: 'Cómo funciona',
      howH2: 'Busca, guarda, repasa.\nSin configuración.',
      howSteps: [
        { h3: 'Búscala.', body: `Busca cualquier palabra y obtén todos los significados que tiene, con nivel CEFR y frase de ejemplo.` },
        { h3: 'Guarda el significado que encontraste.', body: 'Un toque, sin escribir. Ese significado exacto se convierte en una tarjeta.' },
        { h3: 'Repasa antes de olvidar.', body: 'La repetición espaciada trae cada palabra en el momento justo. Cinco formatos de tarjeta para que la palabra se fije desde cada ángulo.' }
      ] as HowStep[],
      vocabFactsEyebrow: `Investigación sobre el ${vocabPhrase}`,
      vocabFactsH2: `¿Cuántas palabras necesitas para hablar ${displayLanguage.toLowerCase()} con fluidez?`,
      vocabFactsBody: `Los investigadores del vocabulario miden su tamaño en familias de palabras: una palabra raíz y sus formas comunes. Los niveles CEFR corresponden aproximadamente a estos umbrales, basados en estudios de Nation, Milton y otros.`,
      vocabFactsCallout: `El salto de B1 a B2 supone aprender unas <strong>2000 familias de palabras más</strong>. A 5 palabras nuevas al día, es alrededor de un año, si repasas con constancia.`,
      langSection: null as LangSection | null,
      whoTitle: `Hecho para quienes aprenden ${localLanguage} y quieren ampliar su vocabulario.`,
      who: `Esta página es para ${audience}. Nos centramos en la práctica: las palabras que realmente encuentras al leer, escuchar, en el trabajo y en la vida diaria.`,
      whoItems: [
        `Quienes aprenden ${localLanguage} para el trabajo, los viajes o el estudio`,
        `Quienes se preparan para un examen de idioma`,
        `Estudiantes avanzados que siguen olvidando las mismas palabras`,
        `Quienes encontraron Anki demasiado laborioso de configurar`
      ] as string[],
      faqTitle: `Preguntas sobre el aprendizaje del ${vocabPhrase}`,
      langsBandH2Html: 'Cada significado, en <em>tu idioma.</em>',
      langsBandSub: `Las definiciones y las frases de ejemplo están traducidas a ${translationCount} idiomas, para que entiendas cada palabra nueva desde el primer toque.`,
      wordCardCaption: 'Toca un significado para ampliarlo',
      ctaEyebrow: 'Disponible en iOS y Android',
      cta: `Empieza a aprender ${vocabPhrase} con OpenWords.`,
      ctaSub: `Cada palabra que buscas está a un toque de convertirse en una tarjeta.`,
      otherLangsLabel: 'También disponible para',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    de: {
      title: `${displayLanguage}-Wortschatz lernen — Umfassendes Wörterbuch und verteilte Wiederholung | OpenWords`,
      description: `Baue deinen ${displayLanguage}-Wortschatz mit einem umfassenden Wörterbuch, Karteikarten mit einem Tippen und verteilter Wiederholung auf. Kostenlos, kein Konto, funktioniert offline.`,
      h1: `${displayLanguage}-Wortschatz lernen,\nder wirklich sitzt.`,
      heroH1Em: 'der wirklich sitzt.',
      heroNote: 'Kostenlos · Kein Konto · Funktioniert offline',
      breadcrumb: `${displayLanguage}-Wortschatz`,
      heroEyebrow: `${displayLanguage}-Vokabel-App`,
      subtitle: `OpenWords ist eine umfassende ${displayLanguage}-Wörterbuch-App mit Karteikarten mit einem Tippen und verteilter Wiederholung. Speichere die Wörter, die du beim Lesen, Arbeiten oder Lernen nachschlägst — und wiederhole sie kurz bevor du sie vergisst.`,
      howEyebrow: 'So funktioniert es',
      howH2: 'Nachschlagen, speichern, wiederholen.\nKeine Einrichtung.',
      howSteps: [
        { h3: 'Schlag es nach.', body: `Schlage jedes Wort nach und erhalte jede Bedeutung, die es trägt — mit CEFR-Niveau und Beispielsatz.` },
        { h3: 'Speichere die Bedeutung, der du begegnet bist.', body: 'Ein Tippen, kein Abtippen. Genau diese Bedeutung wird zur Karteikarte.' },
        { h3: 'Wiederhole, bevor du vergisst.', body: 'Verteilte Wiederholung bringt jedes Wort zum richtigen Zeitpunkt zurück. Fünf Kartenformate, damit das Wort aus jeder Richtung sitzt.' }
      ] as HowStep[],
      vocabFactsEyebrow: `Forschung zum ${displayLanguage}-Wortschatz`,
      vocabFactsH2: `Wie viele Wörter brauchst du, um ${displayLanguage} fließend zu sprechen?`,
      vocabFactsBody: `Wortschatzforscher messen die Größe in Wortfamilien — einem Stammwort und seinen gängigen Formen. Die CEFR-Niveaus entsprechen ungefähr diesen Schwellen, basierend auf Studien von Nation, Milton und anderen.`,
      vocabFactsCallout: `Der Sprung von B1 zu B2 bedeutet, rund <strong>2.000 weitere Wortfamilien</strong> zu lernen. Bei 5 neuen Wörtern pro Tag ist das etwa ein Jahr — wenn du regelmäßig wiederholst.`,
      langSection: null as LangSection | null,
      whoTitle: `Gemacht für ${displayLanguage}-Lernende, die ihren Wortschatz erweitern wollen.`,
      who: `Diese Seite ist für ${audience}. Wir konzentrieren uns auf die Praxis: Wörter, denen du wirklich begegnest — beim Lesen, Hören, bei der Arbeit und im Alltag.`,
      whoItems: [
        `${displayLanguage} für Beruf, Reisen oder Studium lernen`,
        `Vorbereitung auf eine Sprachprüfung`,
        `Fortgeschrittene, die immer wieder dieselben Wörter vergessen`,
        `Alle, denen Anki zu aufwendig einzurichten war`
      ] as string[],
      faqTitle: `Fragen zum ${displayLanguage}-Wortschatz`,
      langsBandH2Html: 'Jede Bedeutung, in <em>deiner Sprache.</em>',
      langsBandSub: `Definitionen und Beispielsätze werden in ${translationCount} Sprachen übersetzt — damit du jedes neue Wort vom ersten Tippen an verstehst.`,
      wordCardCaption: 'Tippe auf eine Bedeutung, um sie aufzuklappen',
      ctaEyebrow: 'Verfügbar für iOS und Android',
      cta: `Beginne, ${displayLanguage}-Wortschatz mit OpenWords zu lernen.`,
      ctaSub: `Jedes Wort, das du nachschlägst, ist ein Tippen davon entfernt, eine Karteikarte zu werden.`,
      otherLangsLabel: 'Ebenfalls verfügbar für',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    fr: {
      title: `Apprendre le vocabulaire ${localLanguage} — Dictionnaire complet et répétition espacée | OpenWords`,
      description: `Développez votre vocabulaire ${localLanguage} avec un dictionnaire complet, des cartes mémoire créées en un clic et la répétition espacée. Gratuit, sans compte, fonctionne hors ligne.`,
      h1: `Apprenez du vocabulaire ${localLanguage}\nqui reste vraiment en mémoire.`,
      heroH1Em: 'qui reste vraiment en mémoire.',
      heroNote: 'Gratuit · Sans compte · Fonctionne hors ligne',
      breadcrumb: `Vocabulaire ${localLanguage}`,
      heroEyebrow: `Application de vocabulaire ${localLanguage}`,
      subtitle: `OpenWords est une application de dictionnaire ${frForm.deLang} complète, associant des cartes mémoire créées en un clic et un système de répétition espacée. Enregistrez les mots que vous recherchez en lisant, en travaillant ou en étudiant — et révisez-les juste avant de les oublier.`,
      howEyebrow: 'Comment ça marche',
      howH2: 'Recherchez, enregistrez, révisez.\nSans aucune configuration.',
      howSteps: [
        { h3: 'Recherchez un mot.', body: `Trouvez n'importe quel mot et découvrez toutes ses nuances de sens, avec son niveau CECR et une phrase d'exemple.` },
        { h3: 'Enregistrez le sens exact.', body: 'Un simple clic, sans rien avoir à taper. Ce sens précis se transforme instantanément en carte mémoire.' },
        { h3: 'Révisez avant d\'oublier.', body: 'Le système de répétition espacée vous réaffiche chaque mot au bon moment. Grâce à nos cinq formats de cartes, le mot s\'ancre durablement sous tous les angles.' }
      ] as HowStep[],
      vocabFactsEyebrow: 'Données scientifiques sur le vocabulaire',
      vocabFactsH2: `Combien de mots faut-il maîtriser pour parler ${localLanguage} couramment ?`,
      vocabFactsBody: `Les linguistes mesurent l'étendue du vocabulaire en "familles de mots" (un mot racine et ses différentes formes dérivées). Les niveaux du CECR correspondent approximativement à ces paliers, d'après les études de Paul Nation, James Milton et d'autres chercheurs.`,
      vocabFactsCallout: `Passer du niveau B1 au niveau B2 demande d'apprendre environ <strong>2 000 familles de mots supplémentaires</strong>. À raison de 5 nouveaux mots par jour, cela prend environ un an — à condition de réviser régulièrement.`,
      langSection: null as LangSection | null,
      whoTitle: `Conçu pour tous ceux qui souhaitent enrichir leur vocabulaire ${localLanguage}.`,
      who: `Cette application est pensée pour ${audience}. Notre approche est 100 % pratique : nous nous concentrons sur les mots que vous croisez réellement en lisant, en écoutant, au travail et dans la vie de tous les jours.`,
      whoItems: [
        `Pour ceux qui apprennent ${frForm.leLang} pour le travail, les voyages ou les études`,
        `Pour se préparer à un examen de langue`,
        `Pour les apprenants avancés qui oublient systématiquement les mêmes mots`,
        `Pour tous ceux qui ont trouvé la configuration d'Anki trop complexe`
      ] as string[],
      faqTitle: 'Questions fréquentes',
      langsBandH2Html: 'Chaque sens, dans <em>votre langue.</em>',
      langsBandSub: `Les définitions et les phrases d'exemple sont traduites en ${translationCount} langues — pour vous permettre de comprendre chaque nouveau mot dès le premier clic.`,
      wordCardCaption: 'Cliquez sur un sens pour le développer',
      ctaEyebrow: 'Disponible sur iOS et Android',
      cta: `Commencez à enrichir votre vocabulaire ${localLanguage} avec OpenWords.`,
      ctaSub: `Chaque mot que vous recherchez est à un simple clic de se transformer en carte mémoire.`,
      otherLangsLabel: 'Également disponible pour :',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    cs: {
      title: `Slovní zásoba ${localLanguage} — Rozsáhlý slovník a rozložené opakování | OpenWords`,
      description: `Budujte ${csForm.adjAcc} slovní zásobu s rozsáhlým slovníkem, kartičkami na jedno ťuknutí a rozloženým opakováním. Zdarma, bez účtu, funguje offline.`,
      h1: `Učte se ${csForm.adjAcc} slovní zásobu,\nkterá vám opravdu zůstane v hlavě.`,
      heroH1Em: 'která vám opravdu zůstane v hlavě.',
      heroNote: 'Zdarma · Bez účtu · Funguje offline',
      breadcrumb: `Slovní zásoba ${localLanguage}`,
      heroEyebrow: `Aplikace pro ${csForm.adjAcc} slovní zásobu`,
      subtitle: `OpenWords je propracovaná slovníková aplikace pro ${csForm.nameAcc} s kartičkami na jedno ťuknutí a chytrým rozloženým opakováním. Ukládejte si slova, která si vyhledáte při čtení, práci nebo studiu – a opakujte si je těsně předtím, než je zapomenete.`,
      howEyebrow: 'Jak to funguje',
      howH2: 'Vyhledat, uložit, zopakovat.\nNulové nastavování.',
      howSteps: [
        { h3: 'Vyhledejte ho.', body: `Vyhledejte jakékoli slovo a okamžitě uvidíte všechny jeho významy, včetně úrovně CEFR a příkladových vět.` },
        { h3: 'Uložte si význam, na který jste narazili.', body: 'Stačí jedno ťuknutí, žádné zdlouhavé vypisování. Přesně tento konkrétní význam se promění v kartičku.' },
        { h3: 'Opakujte si je dřív, než je zapomenete.', body: 'Rozložené opakování vám každé slovo připomene přesně ve správnou chvíli. Díky pěti formátům kartiček vám slovo utkví v paměti ze všech stran.' }
      ] as HowStep[],
      vocabFactsEyebrow: 'Výzkum v oblasti slovní zásoby',
      vocabFactsH2: `Kolik slov potřebujete k plynulé ${csForm.nameLoc}?`,
      vocabFactsBody: `Vědci měří rozsah slovní zásoby v takzvaných slovních rodinách – tedy podle základního slova a jeho běžných tvarů. Úrovně CEFR zhruba odpovídají těmto milníkům, což potvrzují i studie lingvistů, jako jsou Paul Nation, James Milton a další.`,
      vocabFactsCallout: `Skok z úrovně B1 na B2 znamená osvojit si zhruba <strong>2 000 dalších slovních rodin</strong>. Pokud se naučíte 5 nových slov denně, zabere vám to asi rok – ale pouze v případě, že je budete pravidelně opakovat.`,
      langSection: null as LangSection | null,
      whoTitle: `Vytvořeno pro všechny, kdo si chtějí rozšířit ${csForm.adjAcc} slovní zásobu.`,
      who: `Tato aplikace je ideální pro ${audience}. Zaměřujeme se čistě na praxi – na slova, se kterými se opravdu setkáváte při čtení, poslechu, v zaměstnání i v běžném životě.`,
      whoItems: [
        `Pro ty, kteří studují ${csForm.nameAcc} kvůli práci, cestování nebo škole`,
        `Pro lidi připravující se na jazykové zkoušky`,
        `Pro pokročilé, kteří neustále zapomínají stejná slovíčka dokola`,
        `Pro všechny, kterým přišlo nastavení Anki příliš komplikované`
      ] as string[],
      faqTitle: 'Časté otázky',
      langsBandH2Html: 'Každý význam ve <em>vašem rodném jazyce.</em>',
      langsBandSub: `Definice a příkladové věty jsou přeloženy do ${translationCount} jazyků, abyste každému novému slovu porozuměli hned od prvního ťuknutí.`,
      wordCardCaption: 'Ťuknutím význam rozbalíte',
      ctaEyebrow: 'Dostupné pro iOS a Android',
      cta: `Začněte si rozšiřovat ${csForm.adjAcc} slovní zásobu s OpenWords.`,
      ctaSub: `Z každého slova, které si vyhledáte, uděláte kartičku jediným ťuknutím.`,
      otherLangsLabel: 'Dostupné také pro',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    },
    tr: {
      title: `${displayLanguage} Kelime Dağarcığı — Kapsamlı Sözlük ve Aralıklı Tekrar | OpenWords`,
      description: `İstediğin ${displayLanguage} kelimeyi ara, anlamını tek dokunuşla kaydet ve aralıklı tekrarla hafızana kazı. Ücretsiz, üyelik gerekmez, çevrimdışı çalışır.`,
      h1: `${displayLanguage} kelimeleri\nkalıcı olarak hafızana kazı.`,
      heroH1Em: 'kalıcı olarak hafızana kazı.',
      heroNote: 'Ücretsiz · Üyelik gerekmez · Çevrimdışı çalışır',
      breadcrumb: `${displayLanguage} Kelime Dağarcığı`,
      heroEyebrow: `${displayLanguage} Kelime Öğrenme Uygulaması`,
      subtitle: `OpenWords; tek dokunuşla kelime kartları oluşturabileceğin ve aralıklı tekrar sisteminden yararlanabileceğin kapsamlı bir ${displayLanguage} sözlük uygulamasıdır. Okurken, çalışırken veya ders çalışırken karşına çıkan kelimeleri kaydet — ve onları tam unutmak üzereyken tekrar et.`,
      howEyebrow: 'Nasıl Çalışır?',
      howH2: 'Ara, kaydet, tekrar et.\nKurulumla uğraşmak yok.',
      howSteps: [
        { h3: 'Ara.', body: `İstediğin ${displayLanguage} kelimeyi ara; CEFR seviyesi ve örnek cümleleriyle birlikte kelimenin taşıdığı tüm anlamları gör.` },
        { h3: 'Karşına çıkan anlamı kaydet.', body: 'Tek dokunuş yeter, yazmakla uğraşma. Kelimenin tam da o anlamı anında bir kart formatına dönüşür.' },
        { h3: 'Unutmadan önce tekrar et.', body: 'Aralıklı tekrar sistemi, her kelimeyi tam doğru zamanda karşına çıkarır. 5 farklı kart formatı sayesinde kelime zihnine her açıdan yerleşir.' }
      ] as HowStep[],
      vocabFactsEyebrow: 'Kelime Dağarcığı Araştırmaları',
      vocabFactsH2: `${trForm.nameAcc} akıcı konuşabilmek için kaç kelime bilmek gerekir?`,
      vocabFactsBody: `Dil araştırmacıları, kelime dağarcığının genişliğini "kelime aileleri" (bir kök kelime ve onun yaygın türevleri) üzerinden ölçer. CEFR seviyeleri; Paul Nation, James Milton ve diğer bilim insanlarının çalışmalarına göre kabaca bu eşiklere karşılık gelir.`,
      vocabFactsCallout: `B1 seviyesinden B2'ye geçmek, yaklaşık <strong>2.000 yeni kelime ailesi</strong> öğrenmek anlamına gelir. Günde 5 yeni kelimeyle bu süreç yaklaşık bir yıl sürer — tabii düzenli olarak tekrar edersen.`,
      langSection: null as LangSection | null,
      whoTitle: `${displayLanguage} kelime dağarcığını büyütmek isteyen herkes için tasarlandı.`,
      who: `Bu uygulama; ${audience} için hazırlandı. Biz tamamen pratiğe odaklanıyoruz: Okurken, dinlerken, işte ve günlük hayatta gerçekten karşına çıkan kelimeleri öğrenmeni sağlıyoruz.`,
      whoItems: [
        `İş, seyahat veya eğitim için ${displayLanguage} öğrenenler`,
        `Dil sınavlarına hazırlananlar`,
        `Aynı kelimeleri tekrar tekrar unutan ileri düzey öğrenciler`,
        `Anki'nin kurulumunu ve ayarlarını çok karmaşık bulan herkes`
      ] as string[],
      faqTitle: 'Sıkça Sorulan Sorular',
      langsBandH2Html: 'Her anlam, <em>kendi ana dilinde.</em>',
      langsBandSub: `Tanımlar ve örnek cümleler ${translationCount} farklı dile çevrilir — böylece her yeni kelimeyi daha ilk dokunuşta kolayca anlarsın.`,
      wordCardCaption: 'Detayları görmek için anlama dokun',
      ctaEyebrow: 'iOS ve Android için',
      cta: `OpenWords ile ${displayLanguage} kelime dağarcığını geliştirmeye başla.`,
      ctaSub: `Arattığın her kelime, bir karta dönüşmeye sadece bir dokunuş uzaklıkta.`,
      otherLangsLabel: 'Diğer desteklenen diller:',
      previewWord: null as string | null,
      previewWordFamily: null as string[] | null,
      previewSenses: null as Sense[] | null
    }
  };

  const overrides: Partial<Record<LanguageSlug, Partial<Record<LocaleCode, Partial<typeof templates.en>>>>> = {
    english: {
      en: {
        title: 'Learn English Vocabulary — Deep Dictionary + Spaced Repetition | OpenWords',
        description: 'Build English vocabulary with a deep dictionary, one-tap flashcards, and spaced repetition. Save the exact meaning you need and review it before you forget. Free, no account, works offline.',
        h1: 'Learn English vocabulary\nthat sticks.',
        heroH1Em: 'that sticks.',
        subtitle: 'OpenWords is a comprehensive English dictionary app with one-tap flashcards and spaced repetition. Save the words you look up while reading, working, or studying — and review them just before you forget them.',
        howSteps: [
          { h3: 'Look it up.', body: 'Search any English word. Every meaning it carries — with CEFR level, frequency, and example. Run has dozens of senses. Get has more.' },
          { h3: 'Save the meaning you met.', body: 'One tap, no typing. That exact meaning becomes a flashcard.' },
          { h3: 'Review before you forget.', body: 'Spaced repetition brings each word back at the right moment. Five card formats so the word sets from every angle.' }
        ],
        vocabFactsEyebrow: 'English vocabulary research',
        vocabFactsH2: 'How many words do you need to be fluent in English?',
        vocabFactsBody: 'Vocabulary researchers measure size in word families — a root word and its common forms. The CEFR levels map roughly to these thresholds, based on studies by Nation, Milton, and others.',
        vocabFactsCallout: 'The jump from B1 to B2 means learning roughly <strong>2,000 more word families</strong>. At 5 new words a day, that\'s about a year — if you review consistently and don\'t forget what you\'ve already learned.',
        whoTitle: 'Made for English learners who want to expand their vocabulary.',
        who: 'Most English vocabulary apps teach the same thousand words everyone already knows. OpenWords starts from the words you run into — in articles, in meetings, in lectures, in books — and turns each one into a flashcard at the moment you look it up.',
        whoItems: [
          'Non-native speakers building everyday, academic, or professional English',
          'IELTS, TOEFL, or Cambridge exam candidates who need CEFR-levelled word lists',
          'Advanced readers who keep meeting C1–C2 words they half-know and keep forgetting',
          'Anyone who\'s tried Anki and found it too much work to set up'
        ],
        faqTitle: 'English vocabulary questions',
        cta: 'Start learning English vocabulary with OpenWords.',
        ctaSub: 'Every English word you look up is one tap away from becoming a flashcard.',
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      pl: {
        whoItems: [
          'Osoby uczące się angielskiego do pracy, podróży lub nauki',
          'Kandydaci na egzaminy IELTS, TOEFL lub Cambridge',
          'Zaawansowani czytelnicy, którzy ciągle spotykają słowa C1–C2 i wciąż je zapominają',
          'Każdy, kto próbował Anki i uznał konfigurację za zbyt pracochłonną'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      nl: {
        whoItems: [
          'Engels leren voor werk, studie of het dagelijks leven',
          'IELTS-, TOEFL- of Cambridge-examenkandidaten',
          'Gevorderde lezers die C1–C2-woorden blijven tegenkomen en vergeten',
          'Iedereen die Anki heeft geprobeerd maar het te veel werk vond'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      ru: {
        whoItems: [
          'Изучение английского для работы, учёбы или жизни',
          'Кандидаты на экзамены IELTS, TOEFL или Cambridge',
          'Продвинутые читатели, которые постоянно встречают слова C1–C2 и забывают их',
          'Те, кто пробовал Anki, но нашёл его слишком сложным в настройке'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      it: {
        whoItems: [
          'Chi studia l\'inglese per lavoro, viaggi o studio',
          'Candidati agli esami IELTS, TOEFL o Cambridge',
          'Lettori avanzati che continuano a incontrare parole C1–C2 e a dimenticarle',
          'Chi ha provato Anki e l\'ha trovato troppo laborioso da configurare'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      es: {
        whoItems: [
          'Quienes aprenden inglés para el trabajo, los viajes o el estudio',
          'Candidatos a los exámenes IELTS, TOEFL o Cambridge',
          'Lectores avanzados que siguen encontrando palabras C1–C2 y olvidándolas',
          'Quienes probaron Anki y lo encontraron demasiado laborioso de configurar'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      de: {
        whoItems: [
          'Englisch für Beruf, Reisen oder Studium lernen',
          'Kandidaten für IELTS-, TOEFL- oder Cambridge-Prüfungen',
          'Fortgeschrittene Leser, die immer wieder C1–C2-Wörter treffen und vergessen',
          'Alle, die Anki ausprobiert haben und die Einrichtung zu aufwendig fanden'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      fr: {
        whoItems: [
          'Les personnes non natives qui souhaitent développer un anglais courant, académique ou professionnel',
          'Les candidats aux examens de l\'IELTS, du TOEFL ou de Cambridge ayant besoin de listes de vocabulaire triées par niveau CECR',
          'Les lecteurs avancés qui croisent sans cesse des mots de niveau C1-C2, les connaissent à moitié et finissent par les oublier',
          'Tous ceux qui ont testé Anki mais ont trouvé sa configuration trop fastidieuse'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      cs: {
        whoItems: [
          'Pro lidi, kteří si chtějí vybudovat spolehlivou obecnou, akademickou nebo profesní angličtinu',
          'Pro ty, kteří se připravují na zkoušky IELTS, TOEFL nebo Cambridge a potřebují slovíčka roztříděná podle úrovní CEFR',
          'Pro pokročilé studenty, kteří neustále narážejí na slova úrovně C1–C2, znají je jen zběžně a rychle je zapomínají',
          'Pro každého, kdo vyzkoušel Anki, ale odradilo ho příliš složité nastavování'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      },
      tr: {
        whoItems: [
          'Günlük, akademik veya profesyonel İngilizcesini geliştirmek isteyenler',
          'CEFR seviyelerine göre sıralanmış kelime listelerine ihtiyaç duyan IELTS, TOEFL veya Cambridge adayları',
          'Karşılarına sürekli çıkan C1-C2 seviyesindeki kelimeleri sadece kulak aşinalığıyla bilen ve hızla unutan ileri düzey okuyucular',
          'Anki\'yi deneyip karmaşık ayarlarından dolayı kullanmayı bırakan herkes'
        ],
        previewWord: 'approach',
        previewWordFamily: ['approachable', 'unapproachable', 'approachability'],
        previewSenses: [
          { level: 'A2', pos: 'verb', definition: 'To come near or nearer to something or someone in space, time, quality, or amount.', example: 'The train began to approach the station slowly.' },
          { level: 'B1', pos: 'verb', definition: 'To speak to someone for the first time about a proposal, request, or offer.', example: 'She decided to approach her boss about a pay rise.' },
          { level: 'B2', pos: 'noun', definition: 'A way of dealing with something or doing something.', example: 'We need to try a different approach to solve this puzzle.' },
          { level: 'C1', pos: 'verb', definition: 'To be almost the same as something; to come close to a particular quality or state.', example: 'His performance approached perfection during the final act.' }
        ]
      }
    },
    dutch: {
      en: {
        title: 'Learn Dutch Vocabulary — Deep Dictionary + Spaced Repetition | OpenWords',
        description: 'Build Dutch vocabulary with a deep dictionary, one-tap flashcards, and spaced repetition. Save the exact meaning you need and review it before you forget. Free, no account, works offline.',
        h1: 'Learn Dutch vocabulary\nthat sticks.',
        heroH1Em: 'that sticks.',
        subtitle: 'OpenWords is a comprehensive Dutch dictionary app with one-tap flashcards and spaced repetition. Save the words you look up while reading, working, or studying — and review them just before you forget them.',
        howSteps: [
          { h3: 'Look it up.', body: 'Search any Dutch word — including separable verbs, compound nouns, and conjugated forms. Every meaning it carries, with CEFR level and example sentence.' },
          { h3: 'Save the meaning you met.', body: 'One tap, no typing. That exact meaning becomes a flashcard.' },
          { h3: 'Review before you forget.', body: 'Spaced repetition brings each word back at the right moment. Five card formats so the word sets from every angle.' }
        ],
        vocabFactsEyebrow: 'Dutch vocabulary research',
        vocabFactsH2: 'How many words do you need to be fluent in Dutch?',
        vocabFactsBody: 'Vocabulary researchers measure Dutch word size in word families — a root word and its common derived forms. The CEFR thresholds below reflect research by Schrooten, Vermeer, and Nation adapted to Dutch.',
        vocabFactsCallout: 'The jump from B1 to B2 in Dutch means roughly <strong>2,000 more word families</strong>. At 5 new words a day, that\'s about a year — if you review consistently and don\'t forget what you\'ve already learned.',
        langSection: {
          eyebrow: 'Dutch for English speakers',
          h2: 'The good news: Dutch and English are cousins.',
          body: [
            'Both Dutch and English come from the same West Germanic branch. Over the centuries, English borrowed hundreds of Dutch words — boss, cookie, landscape, yacht, and many more — and the core vocabulary still shows the family resemblance.',
            'The real challenge isn\'t getting started; it\'s retention. Familiar-looking words carry unexpected meanings, and learners often re-look the same words repeatedly without them sticking. That\'s where building a personal wordbook pays off.'
          ],
          gridLabel: 'Shared roots — you already know these',
          gridPairs: [
            ['water', 'water'], ['hand', 'hand'], ['arm', 'arm'], ['open', 'open'],
            ['naam', 'name'], ['winter', 'winter'], ['boek', 'book'], ['oud', 'old'],
            ['groen', 'green'], ['huis', 'house'], ['goed', 'good'], ['melk', 'milk']
          ] as [string, string][],
          gridNote: "Dutch has thousands more that don't share English roots — and even familiar words often mean something unexpected. That's where building a personal wordbook pays off."
        },
        whoTitle: 'Made for Dutch learners who want to expand their vocabulary.',
        who: 'Whether you\'re in the NT2 system, working in a Dutch company, watching Dutch TV without subtitles, or just tired of re-looking up the same words — OpenWords turns every word you look up into a flashcard at the moment you look it up.',
        whoItems: [
          'NT2 learners and inburgering exam candidates',
          'Expats working or living in the Netherlands or Belgium',
          'Daily life learners building vocabulary from TV, podcasts, and conversation',
          'Heritage speakers reconnecting with the language'
        ],
        faqTitle: 'Dutch vocabulary questions',
        cta: 'Start learning Dutch vocabulary with OpenWords.',
        ctaSub: 'Every Dutch word you look up is one tap away from becoming a flashcard.',
        previewWord: 'afspraak',
        previewWordFamily: ['afspreken', 'afgesproken', 'afspraakje'],
        previewSenses: [
          { level: 'A2', pos: 'noun', definition: 'A planned meeting with someone at a set time and place.', example: 'Ik heb een afspraak bij de dokter om drie uur.' },
          { level: 'A2', pos: 'noun', definition: 'A date or social get-together with someone.', example: 'Hebben jullie een afspraak vanavond?' },
          { level: 'B1', pos: 'noun', definition: 'An arrangement or deal reached by agreement.', example: 'We hebben een afspraak gemaakt over de huurprijs.' },
          { level: 'B2', pos: 'noun', definition: 'A convention or agreed rule between people.', example: 'Dat is niet de afspraak die we hadden gemaakt.' }
        ]
      }
    },
    polish: {
      en: {
        title: 'Learn Polish Vocabulary — Deep Dictionary + Spaced Repetition | OpenWords',
        description: 'Build Polish vocabulary with a deep dictionary, one-tap flashcards, and spaced repetition. Save the exact meaning you need and review it before you forget. Free, no account, works offline.',
        h1: 'Learn Polish vocabulary\nthat sticks.',
        heroH1Em: 'that sticks.',
        subtitle: 'OpenWords is a comprehensive Polish dictionary app with one-tap flashcards and spaced repetition. Save the words you look up while reading, working, or studying — and review them just before you forget them.',
        howSteps: [
          { h3: 'Look it up.', body: 'Search any Polish word — including inflected forms, aspects, and derivatives. Every meaning it carries, with CEFR level and example sentence.' },
          { h3: 'Save the meaning you met.', body: 'One tap, no typing. That exact meaning becomes a flashcard.' },
          { h3: 'Review before you forget.', body: 'Spaced repetition brings each word back at the right moment. Five card formats so the word sets from every angle.' }
        ],
        vocabFactsEyebrow: 'Polish vocabulary research',
        vocabFactsH2: 'How many words do you need to be fluent in Polish?',
        vocabFactsBody: 'Vocabulary researchers measure Polish word size in word families — a root word and its inflected and derived forms. Polish is a highly inflected language, so a single family can include many surface forms.',
        vocabFactsCallout: 'The jump from B1 to B2 in Polish means roughly <strong>2,000 more word families</strong>. With consistent daily review, that\'s about a year — if you don\'t forget what you\'ve already learned.',
        langSection: {
          eyebrow: 'Polish for English speakers',
          h2: 'The challenge: Polish and English don\'t share roots.',
          body: [
            'Polish is a Slavic language — a completely different branch from English. There are no shared Germanic roots to lean on. However, thousands of Latin, French, and English loanwords have entered Polish, and many of those are immediately readable.',
            'The core Slavic vocabulary has no English parallel. You\'ll meet it constantly — and look it up repeatedly — until you build a system for retaining it.'
          ],
          gridLabel: 'International words — readable from day one',
          gridPairs: [
            ['komputer', 'computer'], ['telefon', 'telephone'], ['problem', 'problem'], ['student', 'student'],
            ['hotel', 'hotel'], ['muzyka', 'music'], ['film', 'film'], ['sport', 'sport'],
            ['park', 'park'], ['centrum', 'centre'], ['kultura', 'culture'], ['forma', 'form']
          ] as [string, string][],
          gridNote: "The core Slavic vocabulary has no English parallel. You'll meet it constantly — and look it up repeatedly — until you build a system for retaining it."
        },
        whoTitle: 'Made for Polish learners who want to expand their vocabulary.',
        who: 'Whether you\'re a heritage speaker reconnecting with the language, preparing for a Polish certificate, or working in a Polish environment — OpenWords turns every word you look up into a flashcard at the moment you look it up.',
        whoItems: [
          'Heritage speakers reconnecting with the language',
          'Polish language certificate (B1/B2) candidates',
          'Work, family, or immersion learners',
          'Advanced readers building precise, active vocabulary'
        ],
        faqTitle: 'Polish vocabulary questions',
        cta: 'Start learning Polish vocabulary with OpenWords.',
        ctaSub: 'Every Polish word you look up is one tap away from becoming a flashcard.',
        previewWord: 'zamek',
        previewWordFamily: ['zamknąć', 'zamknięty', 'zameczek'],
        previewSenses: [
          { level: 'A2', pos: 'noun', definition: 'A large medieval building or group of buildings fortified against attack.', example: 'Wawel to słynny zamek w Krakowie.' },
          { level: 'A2', pos: 'noun', definition: 'A device for fastening a door or container, typically operated by a key.', example: 'Klucz nie pasuje do tego zamka.' },
          { level: 'A2', pos: 'noun', definition: 'A fastener with two rows of teeth closed or opened by sliding a tab; a zip.', example: 'Zsuń zamek w kurtce, bo jest zimno.' },
          { level: 'B1', pos: 'noun', definition: 'The locking mechanism of a firearm.', example: 'Zamek strzelby był zardzewiały.' }
        ]
      },
      pl: {
        subtitle: 'Zapisuj słowa jako fiszki jednym dotknięciem. OpenWords pomaga skutecznie uczyć się polskiego słownictwa w kontekście i z wykorzystaniem powtórek interwałowych.',
        who: 'Ta strona powstała z myślą o uczniach, studentach oraz wszystkich tych, którzy chcą świadomie i precyzyjnie poszerzać swój zasób słownictwa w języku polskim. Skupiamy się na bogactwie językowym – słowach, które realnie napotykasz podczas czytania, słuchania, w pracy, szkole i życiu codziennym.',
      }
    },
    russian: {
      en: {
        title: 'Learn Russian Vocabulary — Deep Dictionary + Spaced Repetition | OpenWords',
        description: 'Build Russian vocabulary with a deep dictionary, one-tap flashcards, and spaced repetition. Save the exact meaning you need and review it before you forget. Free, no account, works offline.',
        h1: 'Learn Russian vocabulary\nthat sticks.',
        heroH1Em: 'that sticks.',
        subtitle: 'OpenWords is a comprehensive Russian dictionary app with one-tap flashcards and spaced repetition. Save the words you look up while reading, working, or studying — and review them just before you forget them.',
        howSteps: [
          { h3: 'Look it up.', body: 'Search any Russian word — including conjugated and inflected forms. Every meaning it carries, with CEFR level and example sentence.' },
          { h3: 'Save the meaning you met.', body: 'One tap, no typing. That exact meaning becomes a flashcard.' },
          { h3: 'Review before you forget.', body: 'Spaced repetition brings each word back at the right moment. Five card formats so the word sets from every angle.' }
        ],
        vocabFactsEyebrow: 'Russian vocabulary research',
        vocabFactsH2: 'How many words do you need to be fluent in Russian?',
        vocabFactsBody: 'Vocabulary researchers measure Russian word size in word families — a root word and its derived and inflected forms. Russian is a highly inflected language, meaning a single word family can include many surface forms with different endings.',
        vocabFactsCallout: 'The jump from B1 to B2 in Russian means roughly <strong>2,000 more word families</strong>. With consistent daily review, that\'s about a year — if you don\'t forget what you\'ve already learned.',
        langSection: {
          eyebrow: 'Russian for English speakers',
          h2: 'The challenge: Russian and English don\'t share roots.',
          body: [
            'Russian is an East Slavic language — a different branch from English. However, thousands of international loanwords (компьютер, телефон, проблема…) are recognisable once you know the Cyrillic alphabet. Learning Cyrillic takes roughly a week.',
            'Once you know Cyrillic, international words become immediately readable. The core Slavic vocabulary has no English parallel and needs to be built from scratch through consistent review.'
          ],
          gridLabel: 'International words — readable once you know Cyrillic',
          gridPairs: [
            ['компьютер', 'computer'], ['телефон', 'telephone'], ['проблема', 'problem'], ['студент', 'student'],
            ['отель', 'hotel'], ['музыка', 'music'], ['фильм', 'film'], ['спорт', 'sport'],
            ['парк', 'park'], ['центр', 'centre'], ['культура', 'culture'], ['форма', 'form']
          ] as [string, string][],
          gridNote: "The core Slavic vocabulary has no English parallel. You'll meet it constantly — and look it up repeatedly — until you build a system for retaining it."
        },
        whoTitle: 'Made for Russian learners who want to expand their vocabulary.',
        who: 'Whether you\'re a heritage speaker, preparing for the TORFL exam, working in a Russian-speaking environment, or following Russian media — OpenWords turns every word you look up into a flashcard at the moment you look it up.',
        whoItems: [
          'Heritage speakers reconnecting with the language',
          'TORFL (ТРКИ) exam candidates',
          'Work, family, or media learners',
          'Advanced readers building precise, active vocabulary'
        ],
        faqTitle: 'Russian vocabulary questions',
        cta: 'Start learning Russian vocabulary with OpenWords.',
        ctaSub: 'Every Russian word you look up is one tap away from becoming a flashcard.',
        previewWord: 'мир',
        previewWordFamily: ['мирный', 'мировой', 'примирение'],
        previewSenses: [
          { level: 'A2', pos: 'noun', definition: 'A state of peace and the absence of war or conflict.', example: 'Все хотят жить в мире.' },
          { level: 'A2', pos: 'noun', definition: 'The earth together with all its countries, peoples, and natural features.', example: 'Она объехала весь мир за два года.' },
          { level: 'B1', pos: 'noun', definition: 'A particular sphere of activity, interest, or experience.', example: 'Мир науки требует точности и терпения.' },
          { level: 'B2', pos: 'noun', definition: 'A historical peasant commune in pre-revolutionary Russia.', example: 'Крестьяне решали споры на общем собрании мира.' }
        ]
      }
    }
  };

  const base = templates[locale];
  const override = overrides[language]?.[locale];
  return override ? { ...base, ...override } : base;
}

export function homeFaq(locale: LocaleCode) {
  const faqs = {
    en: [
      ['What is OpenWords?', 'A vocabulary app for English, German, French, Dutch, Polish, and Russian. You look up a word, save the exact meaning in one tap, and the app brings it back at the right moment so you actually remember it.'],
      ['Is OpenWords good for beginners?', 'OpenWords works for any level — beginners included. Start with the most common words, save what you encounter, and build from there. It\'s not a substitute for grammar lessons or speaking practice — OpenWords is your vocabulary partner.'],
      ['Is it really free?', 'Yes. No subscriptions, no paywalls, no premium tier waiting behind a feature.'],
      ['Do I need an account?', 'No. No email, no sign-up. Your saved words live on your phone.'],
      ['Does it work offline?', 'Review works offline — once a word is saved, you can study it anywhere. Looking up new words needs internet.'],
      ['Where does the dictionary data come from?', 'From Wiktionary\'s open multilingual dictionary, via kaikki.org, cleaned and completed with AI — so entries are deep, multilingual, and completely free.'],
      ['How is OpenWords different from Anki?', 'Anki is great and powerful, but you build everything yourself — or rely on someone else\'s decks. OpenWords takes care of that. Look up a word, tap save, it\'s in your queue. Multiple review formats, FSRS scheduling, zero setup.'],
      ['How is OpenWords different from Quizlet?', 'Quizlet gives you other people\'s flashcards. OpenWords starts with a real dictionary: full definitions, examples, usage notes — then turns what you save into smart, scheduled review. Multiple card formats, not just front-back drills — you practice exactly what you saved.'],
      ['How is OpenWords different from Google Translate?', 'Google Translate is great for texts, sentences, and photo translation. OpenWords is for vocabulary building: every meaning, level, forms, and usage — save a word once, remember it through repetition.']
    ],
    pl: [
      ['Czym jest OpenWords?', 'To nowoczesna aplikacja do słownictwa dla języka angielskiego, niemieckiego, francuskiego, niderlandzkiego, polskiego i rosyjskiego. Wyszukujesz słowo, zapisujesz jego dokładne znaczenie jednym dotknięciem, a aplikacja przypomina Ci je w optymalnym momencie, aby naprawdę zapadło w pamięć.'],
      ['Czy OpenWords jest odpowiedni dla początkujących?', 'OpenWords działa na każdym poziomie — także dla początkujących. Zacznij od najczęstszych słów, zapisuj to, co napotykasz, i buduj od tego miejsca. To nie zastępstwo dla lekcji gramatyki ani praktyki mówienia — OpenWords to twój partner do nauki słownictwa.'],
      ['Czy aplikacja jest naprawdę darmowa?', 'Tak. Nie ma tu subskrypcji, paywalli ani funkcji premium ukrytych za ścianą płatności.'],
      ['Czy muszę zakładać konto?', 'Nie. Nie wymagamy e-maila ani rejestracji. Wszystkie zapisane słówka są przechowywane bezpiecznie na Twoim telefonie.'],
      ['Czy aplikacja działa offline?', 'Sesje powtórek działają offline – raz zapisane słowo możesz powtarzać w dowolnym miejscu na świecie. Połączenie z internetem jest potrzebne jedynie do wyszukiwania nowych słówek w słowniku.'],
      ['Skąd pochodzą dane słownikowe?', 'Ze słownika Wiktionary, otwartego wielojęzycznego słownika, przez kaikki.org, oczyszczone i uzupełnione przez AI — tak że wpisy są szczegółowe, wielojęzyczne i całkowicie bezpłatne.'],
      ['Czym OpenWords różni się od Anki?', 'Anki jest świetne i potężne, ale wszystko budujesz sam — albo korzystasz z cudzych talii. OpenWords robi to za ciebie. Wyszukaj słowo, dotknij zapisz — i trafia do kolejki powtórek. Wiele formatów, harmonogram FSRS, zero konfiguracji.'],
      ['Czym OpenWords różni się od Quizlet?', 'Quizlet daje cudze fiszki. OpenWords zaczyna od prawdziwego słownika: pełne definicje, przykłady, uwagi o użyciu — i zamienia zapisane słowa w inteligentne, zaplanowane powtórki. Kilka formatów ćwiczeń, nie tylko „słowo — tłumaczenie" — praktyka dokładnie tego, co zostało zapisane.'],
      ['Czym OpenWords różni się od Google Translate?', 'Google Translate świetnie radzi sobie z tekstami, zdaniami i tłumaczeniem zdjęć. OpenWords służy do budowania słownictwa: każde znaczenie, poziom, formy i użycie — zapisz słowo raz i zapamiętaj je przez powtarzanie.']
    ],
    nl: [
      ['Wat is OpenWords?', 'Een effectieve woordenschat-app voor Engels, Duits, Frans, Nederlands, Pools en Russisch. Je zoekt een woord op, slaat de exacte betekenis op met één tik, en de app herinnert je er op het juiste moment aan zodat je het ook echt onthoudt.'],
      ['Is OpenWords geschikt voor beginners?', 'OpenWords werkt voor elk niveau — ook voor beginners. Begin met de meest voorkomende woorden, sla op wat je tegenkomt en bouw van daaruit verder. Het is geen vervanging voor grammaticalessen of spreekoefeningen — OpenWords is jouw woordenschatpartner.'],
      ['Is het echt gratis?', 'Ja. Er zijn geen abonnementen, geen betaalmuren en er zitten geen premium-functies achter een slotje verborgen.'],
      ['Heb ik een account nodig?', 'Nee. Geen e-mailadres, geen registratie. Je opgeslagen woorden blijven veilig op je eigen telefoon staan.'],
      ['Werkt de app offline?', 'Woorden herhalen en studeren werkt volledig offline – eenmaal opgeslagen kun je overal aan de slag. Alleen voor het opzoeken van nieuwe woorden is een internetverbinding nodig.'],
      ['Waar komen de woordenboekgegevens vandaan?', 'Van Wiktionary\'s open meertalige woordenboek, via kaikki.org, opgeschoond en aangevuld met AI — zodat woorden diepgaand, meertalig en volledig gratis zijn.'],
      ['Hoe verschilt OpenWords van Anki?', 'Anki is geweldig en krachtig, maar je bouwt alles zelf — of je gebruikt de decks van iemand anders. OpenWords regelt dat voor je. Zoek een woord op, tik op opslaan, en het staat in je wachtrij. Meerdere oefenvormen, FSRS-planning, geen gedoe.'],
      ['Hoe verschilt OpenWords van Quizlet?', 'Quizlet geeft je de flashcards van anderen. OpenWords begint met een echt woordenboek: volledige definities, voorbeelden, gebruiksnotities — en zet wat je opslaat om in slimme, geplande herhaling. Meerdere oefenvormen, niet alleen voor-achterkant — je oefent precies wat je hebt opgeslagen.'],
      ['Hoe verschilt OpenWords van Google Translate?', 'Google Translate is geweldig voor teksten, zinnen en fotovertaling. OpenWords is voor woordenschatopbouw: elke betekenis, niveau, vormen en gebruik — sla een woord één keer op en onthoud het door herhaling.']
    ],
    ru: [
      ['Что такое OpenWords?', 'Это удобное приложение для изучения слов в английском, немецком, французском, нидерландском, польском и русском языках. Вы ищете слово, сохраняете его точный перевод в один тап, а приложение напоминает его в нужный момент, чтобы вы действительно его запомнили.'],
      ['Подходит ли OpenWords для начинающих?', 'OpenWords работает на любом уровне — в том числе для начинающих. Начни с самых частотных слов, сохраняй то, что встречается, и постепенно расширяй словарный запас. Это не замена урокам грамматики или разговорной практике — OpenWords это твой партнёр по словарному запасу.'],
      ['Приложение правда бесплатное?', 'Да. Здесь нет подписок, ограничений функционала (paywall) или скрытых премиум-тарифов.'],
      ['Нужен ли аккаунт?', 'Нет. Мы не требуем email или регистрацию. Все ваши сохранённые слова хранятся локально на вашем телефоне.'],
      ['Работает ли приложение без интернета?', 'Повторение слов отлично работает офлайн — вы можете учить сохранённые карточки где угодно. Подключение к сети требуется только для поиска новых слов в словаре.'],
      ['Откуда берутся данные для словаря?', 'Из открытого многоязычного словаря Wiktionary, через kaikki.org, очищено и дополнено с помощью ИИ — записи подробные, многоязычные и полностью бесплатные.'],
      ['Чем OpenWords отличается от Anki?', 'Anki — отличный и мощный инструмент, но всё приходится строить самому — или использовать чужие колоды. OpenWords берёт это на себя. Найди слово, нажми «сохранить» — и оно уже в очереди на повторение. Несколько форматов, планирование по FSRS, никаких лишних усилий.'],
      ['Чем OpenWords отличается от Quizlet?', 'Quizlet даёт чужие карточки. OpenWords начинается с настоящего словаря: полные определения, примеры, пометки об употреблении — и превращает сохранённые слова в умные, запланированные повторения. Несколько форматов упражнений, не только «слово — перевод» — отрабатываешь именно то, что сохранил.'],
      ['Чем OpenWords отличается от Google Translate?', 'Google Переводчик отлично справляется с текстами, предложениями и переводом с фото. OpenWords — для пополнения словарного запаса: все значения, уровень, формы и употребление — сохрани слово один раз и запомни через повторение.']
    ],
    it: [
      ['Cos\'è OpenWords?', 'Un\'app di vocabolario per inglese, tedesco, francese, olandese, polacco e russo. Cerchi una parola, ne salvi il significato esatto con un tocco e l\'app te la ripropone al momento giusto, così la ricordi davvero.'],
      ['OpenWords è adatto ai principianti?', 'OpenWords funziona a qualsiasi livello, principianti inclusi. Inizia dalle parole più comuni, salva ciò che incontri e prosegui da lì. Non sostituisce le lezioni di grammatica o la pratica orale: OpenWords è il tuo compagno per il vocabolario.'],
      ['È davvero gratis?', 'Sì. Nessun abbonamento, nessun paywall, nessun livello premium nascosto dietro una funzione.'],
      ['Mi serve un account?', 'No. Nessuna email, nessuna registrazione. Le tue parole salvate restano sul tuo telefono.'],
      ['Funziona offline?', 'Il ripasso funziona offline: una volta salvata una parola, puoi studiarla ovunque. Per cercare parole nuove serve internet.'],
      ['Da dove provengono i dati del dizionario?', 'Dal dizionario aperto e multilingue di Wiktionary, tramite kaikki.org, ripuliti e completati con l\'IA — così le voci sono ricche, multilingue e completamente gratuite.'],
      ['In cosa OpenWords è diverso da Anki?', 'Anki è ottimo e potente, ma costruisci tutto da solo — o ti affidi ai mazzi di altri. OpenWords se ne occupa per te. Cerca una parola, tocca salva, ed è nella tua coda. Più formati di ripasso, pianificazione FSRS, zero configurazione.'],
      ['In cosa OpenWords è diverso da Quizlet?', 'Quizlet ti dà le flashcard di altri. OpenWords parte da un vero dizionario: definizioni complete, esempi, note d\'uso — poi trasforma ciò che salvi in ripassi intelligenti e programmati. Più formati di scheda, non solo fronte-retro: eserciti esattamente ciò che hai salvato.'],
      ['In cosa OpenWords è diverso da Google Translate?', 'Google Translate è ottimo per testi, frasi e traduzione da foto. OpenWords serve a costruire il vocabolario: ogni significato, livello, forma e uso — salva una parola una volta e ricordala con la ripetizione.']
    ],
    es: [
      ['¿Qué es OpenWords?', 'Una app de vocabulario para inglés, alemán, francés, neerlandés, polaco y ruso. Buscas una palabra, guardas su significado exacto con un toque y la app te la trae de vuelta en el momento justo para que la recuerdes de verdad.'],
      ['¿OpenWords es bueno para principiantes?', 'OpenWords funciona en cualquier nivel, principiantes incluidos. Empieza con las palabras más comunes, guarda lo que encuentres y avanza desde ahí. No sustituye a las clases de gramática ni a la práctica oral: OpenWords es tu compañero de vocabulario.'],
      ['¿Es realmente gratis?', 'Sí. Sin suscripciones, sin muros de pago, sin un nivel premium escondido detrás de una función.'],
      ['¿Necesito una cuenta?', 'No. Sin email, sin registro. Tus palabras guardadas viven en tu teléfono.'],
      ['¿Funciona sin conexión?', 'El repaso funciona sin conexión: una vez guardada una palabra, puedes estudiarla en cualquier lugar. Buscar palabras nuevas necesita internet.'],
      ['¿De dónde salen los datos del diccionario?', 'Del diccionario abierto y multilingüe de Wiktionary, a través de kaikki.org, depurados y completados con IA — así las entradas son completas, multilingües y totalmente gratuitas.'],
      ['¿En qué se diferencia OpenWords de Anki?', 'Anki es genial y potente, pero lo construyes todo tú mismo — o dependes de los mazos de otros. OpenWords se encarga de eso. Busca una palabra, toca guardar y ya está en tu cola. Varios formatos de repaso, programación FSRS, cero configuración.'],
      ['¿En qué se diferencia OpenWords de Quizlet?', 'Quizlet te da las tarjetas de otros. OpenWords parte de un diccionario real: definiciones completas, ejemplos, notas de uso — y luego convierte lo que guardas en repaso inteligente y programado. Varios formatos de tarjeta, no solo anverso-reverso: practicas exactamente lo que guardaste.'],
      ['¿En qué se diferencia OpenWords de Google Translate?', 'Google Translate es genial para textos, frases y traducción por foto. OpenWords es para construir vocabulario: cada significado, nivel, forma y uso — guarda una palabra una vez y recuérdala con la repetición.']
    ],
    de: [
      ['Was ist OpenWords?', 'Eine Vokabel-App für Englisch, Deutsch, Französisch, Niederländisch, Polnisch und Russisch. Du schlägst ein Wort nach, speicherst die exakte Bedeutung mit einem Tippen, und die App bringt es zum richtigen Zeitpunkt zurück, damit du es wirklich behältst.'],
      ['Ist OpenWords für Anfänger geeignet?', 'OpenWords funktioniert auf jedem Niveau, auch für Anfänger. Beginne mit den häufigsten Wörtern, speichere, was dir begegnet, und baue von dort aus auf. Es ersetzt keinen Grammatikunterricht und keine Sprechpraxis — OpenWords ist dein Wortschatz-Partner.'],
      ['Ist es wirklich kostenlos?', 'Ja. Keine Abos, keine Bezahlschranken, keine Premium-Stufe, die hinter einer Funktion wartet.'],
      ['Brauche ich ein Konto?', 'Nein. Keine E-Mail, keine Anmeldung. Deine gespeicherten Wörter bleiben auf deinem Telefon.'],
      ['Funktioniert es offline?', 'Das Wiederholen funktioniert offline — sobald ein Wort gespeichert ist, kannst du es überall lernen. Für das Nachschlagen neuer Wörter brauchst du Internet.'],
      ['Woher stammen die Wörterbuchdaten?', 'Aus dem offenen mehrsprachigen Wörterbuch von Wiktionary, über kaikki.org, bereinigt und mit KI vervollständigt — so sind die Einträge umfassend, mehrsprachig und völlig kostenlos.'],
      ['Wie unterscheidet sich OpenWords von Anki?', 'Anki ist großartig und mächtig, aber du baust alles selbst — oder verlässt dich auf die Stapel anderer. OpenWords übernimmt das. Wort nachschlagen, auf Speichern tippen, schon ist es in deiner Warteschlange. Mehrere Wiederholungsformate, FSRS-Planung, null Einrichtung.'],
      ['Wie unterscheidet sich OpenWords von Quizlet?', 'Quizlet gibt dir die Karteikarten anderer. OpenWords beginnt mit einem echten Wörterbuch: vollständige Definitionen, Beispiele, Verwendungshinweise — und macht aus dem, was du speicherst, intelligente, geplante Wiederholung. Mehrere Kartenformate, nicht nur Vorder- und Rückseite — du übst genau das, was du gespeichert hast.'],
      ['Wie unterscheidet sich OpenWords von Google Übersetzer?', 'Google Übersetzer ist großartig für Texte, Sätze und Fotoübersetzung. OpenWords dient dem Wortschatzaufbau: jede Bedeutung, jedes Niveau, jede Form und Verwendung — speichere ein Wort einmal und merke es dir durch Wiederholung.']
    ],
    fr: [
      ['Qu\'est-ce qu\'OpenWords ?', 'Une application d\'apprentissage du vocabulaire pour l\'anglais, l\'allemand, le français, le néerlandais, le polonais et le russe. Vous recherchez un mot, vous enregistrez son sens exact d\'un simple clic, et l\'application vous le réaffiche au bon moment pour que vous le reteniez vraiment.'],
      ['OpenWords convient-il aux débutants ?', 'Oui, OpenWords s\'adresse à tous les niveaux, y compris les débutants. Commencez par les mots les plus fréquents, enregistrez ceux que vous croisez et progressez à votre rythme. L\'application ne remplace pas les cours de grammaire ou la pratique orale, mais elle est votre alliée idéale pour enrichir votre vocabulaire.'],
      ['Est-ce vraiment gratuit ?', 'Oui. Il n\'y a aucun abonnement, aucun paywall, ni aucune fonctionnalité premium payante.'],
      ['Faut-il créer un compte ?', 'Non. Aucun e-mail ni aucune inscription ne sont nécessaires. Tous les mots que vous enregistrez restent stockés en toute sécurité sur votre téléphone.'],
      ['L\'application fonctionne-t-elle hors ligne ?', 'Vos révisions fonctionnent parfaitement hors ligne : une fois un mot enregistré, vous pouvez l\'étudier n\'importe où. Seule la recherche de nouveaux mots nécessite une connexion Internet.'],
      ['D\'où proviennent les données du dictionnaire ?', 'Elles proviennent du dictionnaire multilingue libre Wiktionary (via kaikki.org). Ces données sont ensuite nettoyées et enrichies par notre IA pour vous proposer des définitions complètes, multilingues et entièrement gratuites.'],
      ['En quoi OpenWords est-il différent d\'Anki ?', 'Anki est un outil formidable et puissant, mais vous devez tout configurer vous-même ou dépendre de paquets créés par d\'autres utilisateurs. OpenWords s\'occupe de tout pour vous. Recherchez un mot, cliquez sur enregistrer, et il rejoint instantanément votre liste de révision. Vous bénéficiez de plusieurs formats de cartes et de l\'algorithme de planification FSRS, le tout sans aucune configuration.'],
      ['En quoi OpenWords est-il différent de Quizlet ?', 'Quizlet se base généralement sur des cartes créées par d\'autres utilisateurs. OpenWords, de son côté, s\'appuie sur un véritable dictionnaire complet (définitions détaillées, exemples, notes d\'usage) et transforme automatiquement vos recherches en révisions intelligentes et planifiées. Grâce à nos différents formats de cartes, vous ne faites pas du simple recto-verso : vous travaillez le mot dans son contexte exact.'],
      ['En quoi OpenWords est-il différent de Google Traduction ?', 'Google Traduction est idéal pour traduire des textes complets, des phrases ou des photos. OpenWords, en revanche, est conçu spécifiquement pour enrichir votre vocabulaire de manière durable en vous montrant chaque nuance, niveau, forme et usage. Vous enregistrez un mot une fois, et vous le retenez définitivement grâce aux révisions.']
    ],
    cs: [
      ['Co je OpenWords?', 'Aplikace pro výuku slovní zásoby pro angličtinu, němčinu, francouzštinu, nizozemštinu, polštinu a ruštinu. Vyhledáte slovo, jedním ťuknutím uložíte jeho přesný význam a aplikace vám ho připomene přesně ve správnou chvíli, abyste si ho doopravdy zapamatovali.'],
      ['Je OpenWords pro začátečníky?', 'Ano, OpenWords se hodí pro jakoukoli úroveň – včetně úplných začátečníků. Můžete začít s nejčastějšími slovy, ukládat si to, na co zrovna narazíte, a postupně se posouvat dál. Nenahrazuje sice výuku gramatiky ani konverzaci, ale je to váš ideální parťák pro budování slovní zásoby.'],
      ['Je to opravdu zdarma?', 'Ano. Nečekají vás žádná předplatná, žádné paywally ani prémiové funkce schované za poplatky.'],
      ['Potřebuji účet?', 'Ne. Žádný e-mail, žádná registrace. Vaše uložená slova zůstávají bezpečně ve vašem telefonu.'],
      ['Funguje aplikace offline?', 'Opakování funguje offline – jakmile máte slovo uložené, můžete se ho učit kdekoli. Pouze vyhledávání nových slov vyžaduje připojení k internetu.'],
      ['Odkud pocházejí slovníková data?', 'Z otevřeného vícejazyčného slovníku Wiktionary (prostřednictvím projektu kaikki.org). Data jsou následně vyčištěna a doplněna pomocí AI, takže jsou hesla podrobná, vícejazyčná a zcela zdarma.'],
      ['Čím se OpenWords liší od Anki?', 'Anki je skvělý a mocný nástroj, ale všechno si v něm musíte stavět sami, případně se spoléhat na hotové balíčky od jiných uživatelů. OpenWords to dělá za vás. Stačí vyhledat slovo, ťuknout a okamžitě se zařadí do fronty. Získáte několik formátů procvičování, plánování pomocí prověřeného algoritmu FSRS a nulové starosti s nastavováním.'],
      ['Čím se OpenWords liší od Quizletu?', 'Quizlet se spoléhá na sady kartiček vytvořené uživateli. OpenWords naopak vychází ze skutečného, komplexního slovníku, takže nabízí kompletní definice, příklady z praxe i poznámky k použití. Z toho, co si uložíte, pak automaticky vytváří chytré, časově naplánované opakování. Navíc nabízí několik různých formátů kartiček, nejen klasickou přední a zadní stranu, abyste procvičovali opravdu do hloubky.'],
      ['Čím se OpenWords liší od Překladače Google?', 'Překladač Google je skvělý na rychlé překlady textů, celých vět nebo nápisů z fotek. OpenWords se ale zaměřuje na skutečné budování a dlouhodobé uchování slovní zásoby. U každého hesla vidíte všechny významy, úroveň obtížnosti, správné tvary i použití – slovo si jednoduše uložíte a díky chytrému opakování už ho nezapomenete.']
    ],
    tr: [
      ['OpenWords nedir?', 'İngilizce, Almanca, Fransızca, Felemenkçe, Lehçe ve Rusça dilleri için geliştirilmiş bir kelime öğrenme uygulamasıdır. İstediğin bir kelimeyi arar, anlamını tek dokunuşla kaydedersin; uygulama da onu tam doğru zamanda karşına çıkarır, böylece kelimeler hafızana gerçekten kazınır.'],
      ['OpenWords yeni başlayanlar için uygun mu?', 'Evet, OpenWords yeni başlayanlar da dahil olmak üzere her seviyeye uygundur. En sık kullanılan kelimelerle başlayabilir, günlük hayatta karşına çıkanları kaydedebilir ve adım adım ilerleyebilirsin. Dil bilgisi derslerinin veya konuşma pratiğinin yerini tutmaz — OpenWords, kelime dağarcığını geliştirirken senin en büyük yardımcındır.'],
      ['Gerçekten ücretsiz mi?', 'Evet. Abonelik yok, ödeme duvarı (paywall) yok, gizli ücretlerin arkasına saklanmış premium özellikler yok.'],
      ['Üyelik gerekiyor mu?', 'Hayır. E-posta derdi yok, kayıt olmak yok. Kaydettiğin tüm kelimeler tamamen senin telefonunda güvenle saklanır.'],
      ['Çevrimdışı çalışır mı?', 'Kelime tekrarı özelliği çevrimdışı da çalışır — bir kelimeyi kaydettikten sonra internetin olmasa bile her yerde çalışabilirsin. Sadece yeni kelimeler aratmak için aktif bir internet bağlantısı gerekir.'],
      ['Sözlük verileri nereden geliyor?', 'Wiktionary\'nin açık kaynaklı ve çok dilli sözlüğünden (kaikki.org aracılığıyla) geliyor. Bu veriler yapay zeka ile düzenlenip zenginleştiriliyor; böylece karşına çıkan tanımlar hem çok dilli hem kapsamlı hem de tamamen ücretsiz oluyor.'],
      ['OpenWords Anki\'den nasıl farklı?', 'Anki harika ve güçlü bir araçtır ancak her şeyi kendin kurmak veya başkalarının hazır destelerine güvenmek zorundasın. OpenWords ise bu yükü senin üzerinden alır. Sadece kelimeyi ara, kaydet butonuna dokun ve kelime anında tekrar sırana eklensin. Üstelik farklı tekrar formatları ve gelişmiş FSRS algoritmasıyla gelir, hiçbir ayar yapmana gerek kalmaz.'],
      ['OpenWords Quizlet\'ten nasıl farklı?', 'Quizlet sana genellikle başkaları tarafından oluşturulmuş hazır kart destelerini sunar. OpenWords ise doğrudan gerçek ve kapsamlı bir sözlük altyapısıyla çalışır: Eksiksiz tanımlar, örnek cümleler ve kullanım ipuçları içerir. Kaydettiğin kelimeleri otomatik olarak akıllı ve planlı bir tekrar sistemine dönüştürür. Sadece ön ve arka yüzden oluşan klasik kartlar yerine, farklı kart formatlarıyla kelimeyi tam olarak kaydettiğin bağlamda çalışırsın.'],
      ['OpenWords Google Çeviri\'den nasıl farklı?', 'Google Çeviri; uzun metinleri, cümleleri veya fotoğraflardaki yazıları çevirmek için harikadır. OpenWords ise kelime dağarcığını kalıcı olarak geliştirmek için tasarlanmıştır. Kelimelerin tüm anlamlarını, seviyelerini, türevlerini ve doğru kullanımlarını gösterir. Bir kelimeyi bir kez kaydedersin ve düzenli tekrarlarla onu bir daha hiç unutmazsın.']
    ]
  };

  return faqs[locale].map(([question, answer]) => ({ question, answer }));
}

export function learnFaq(locale: LocaleCode, language: LanguageSlug) {
  const name = languages[language].name;
  const vocabPhrase = languages[language].vocabPhrase[locale];

  const faqsByLanguage: Record<LanguageSlug, Record<LocaleCode, [string, string][]>> = {
    english: {
      en: [
        ['What\'s the best way to learn English vocabulary?', 'Read and listen to things you find interesting, save the words you don\'t know in their exact meaning, and review them before you forget. That\'s the loop OpenWords runs for you.'],
        ['Does it work for IELTS, TOEFL, or academic English?', 'Yes. Entries carry CEFR levels up to C2 and frequency data, so you can focus on the words that matter for academic reading, exam prep, or professional writing.'],
        ['Can I study English vocabulary offline?', 'Review works offline — once a word is saved, you can study it anywhere. Looking up new words needs internet.'],
        ['What does CEFR mean?', 'The European scale for language levels, from A1 (beginner) to C2 (near-native). Every entry in OpenWords carries one, so you know what\'s worth learning at your level.'],
        ['Is OpenWords free?', 'Yes. No subscriptions, no paywalls. Free to download, free to use, no account required.'],
        ['How is OpenWords different from Anki?', 'Anki is powerful but you build everything yourself — decks, cards, schedules. OpenWords does that work for you. Look up a word, tap save, and it joins your review queue automatically.']
      ],
      pl: [
        ['Jak najlepiej uczyć się słownictwa angielskiego?', 'Czytaj i słuchaj tego, co cię interesuje, zapisuj nieznane słowa w ich dokładnym znaczeniu i powtarzaj je zanim zapomnisz. To właśnie robi za ciebie OpenWords.'],
        ['Czy działa do IELTS, TOEFL lub angielskiego akademickiego?', 'Tak. Każde hasło ma poziom CEFR do C2 i dane o częstotliwości, więc możesz skupić się na słowach istotnych do egzaminu lub pracy zawodowej.'],
        ['Czy mogę uczyć się offline?', 'Powtórki działają offline — po zapisaniu słowa możesz uczyć się go wszędzie. Wyszukiwanie nowych słów wymaga internetu.'],
        ['Co oznacza CEFR?', 'Europejska skala poziomów językowych od A1 (początkujący) do C2 (biegły). Każde hasło w OpenWords ma przypisany poziom.'],
        ['Czy OpenWords jest bezpłatny?', 'Tak. Bez subskrypcji, bez płatnych murów. Bezpłatny do pobrania i użytkowania, bez konta.'],
        ['Czym OpenWords różni się od Anki?', 'Anki jest potężne, ale wszystko budujesz sam — talie, fiszki, harmonogramy. OpenWords robi to za ciebie. Wyszukaj słowo, dotknij zapisz, trafi automatycznie do kolejki powtórek.']
      ],
      nl: [
        ['Wat is de beste manier om Engelse woordenschat te leren?', 'Lees en luister naar dingen die je interesseren, sla onbekende woorden op in hun exacte betekenis en herhaal ze voordat je ze vergeet. Dat is de lus die OpenWords voor je draait.'],
        ['Werkt het voor IELTS, TOEFL of academisch Engels?', 'Ja. Inzendingen bevatten CEFR-niveaus tot C2 en frequentiegegevens, zodat je je kunt richten op woorden die belangrijk zijn voor academisch lezen of examenvoorbereiding.'],
        ['Kan ik offline studeren?', 'Herhalen werkt offline — zodra een woord is opgeslagen, kun je het overal studeren. Nieuwe woorden opzoeken heeft internet nodig.'],
        ['Wat betekent CEFR?', 'De Europese schaal voor taalniveaus, van A1 (beginner) tot C2 (near-native). Elke inzending in OpenWords heeft er een.'],
        ['Is OpenWords gratis?', 'Ja. Geen abonnementen, geen betaalmuren. Gratis te downloaden en te gebruiken, geen account vereist.'],
        ['Hoe verschilt OpenWords van Anki?', 'Anki is krachtig, maar je bouwt alles zelf — kaartspellen, kaarten, schema\'s. OpenWords doet dat werk voor je. Zoek een woord op, tik op opslaan, en het gaat automatisch je herhaalwachtrij in.']
      ],
      ru: [
        ['Как лучше всего учить английскую лексику?', 'Читайте и слушайте то, что вас интересует, сохраняйте незнакомые слова в их точном значении и повторяйте до того, как забудете. Именно этот цикл OpenWords запускает за вас.'],
        ['Подходит ли для IELTS, TOEFL или академического английского?', 'Да. Каждая запись содержит уровень CEFR до C2 и данные о частотности, чтобы вы могли сосредоточиться на словах, важных для академического чтения или экзаменов.'],
        ['Можно ли учиться офлайн?', 'Повторения работают офлайн — сохранённые слова можно изучать где угодно. Поиск новых слов требует интернета.'],
        ['Что значит CEFR?', 'Европейская шкала языковых уровней от A1 (начинающий) до C2 (почти носитель). Каждая запись в OpenWords содержит уровень.'],
        ['OpenWords бесплатный?', 'Да. Без подписок, без платных барьеров. Бесплатно для загрузки и использования, без аккаунта.'],
        ['Чем OpenWords отличается от Anki?', 'Anki мощный, но всё приходится строить самому — колоды, карточки, расписания. OpenWords делает это за вас. Найдите слово, нажмите сохранить — и оно автоматически попадёт в очередь повторений.']
      ],
      it: [
        ['Qual è il modo migliore per imparare il vocabolario inglese?', 'Leggi e ascolta cose che ti interessano, salva le parole che non conosci nel loro significato esatto e ripassale prima di dimenticarle. È il ciclo che OpenWords gestisce per te.'],
        ['Funziona per IELTS, TOEFL o inglese accademico?', 'Sì. Le voci riportano i livelli CEFR fino al C2 e i dati di frequenza, così puoi concentrarti sulle parole che contano per la lettura accademica, la preparazione agli esami o la scrittura professionale.'],
        ['Posso studiare il vocabolario inglese offline?', 'Il ripasso funziona offline: una volta salvata una parola, puoi studiarla ovunque. Per cercare parole nuove serve internet.'],
        ['Cosa significa CEFR?', 'La scala europea dei livelli linguistici, da A1 (principiante) a C2 (quasi madrelingua). Ogni voce in OpenWords ne ha uno, così sai cosa vale la pena imparare al tuo livello.'],
        ['OpenWords è gratis?', 'Sì. Nessun abbonamento, nessun paywall. Gratis da scaricare e da usare, senza account.'],
        ['In cosa OpenWords è diverso da Anki?', 'Anki è potente, ma costruisci tutto da solo — mazzi, schede, programmi. OpenWords fa quel lavoro per te. Cerca una parola, tocca salva, ed entra automaticamente nella coda di ripasso.']
      ],
      es: [
        ['¿Cuál es la mejor forma de aprender vocabulario inglés?', 'Lee y escucha cosas que te interesen, guarda las palabras que no conoces en su significado exacto y repásalas antes de olvidarlas. Ese es el ciclo que OpenWords ejecuta por ti.'],
        ['¿Funciona para IELTS, TOEFL o inglés académico?', 'Sí. Las entradas incluyen niveles CEFR hasta C2 y datos de frecuencia, para que te centres en las palabras que importan para la lectura académica, la preparación de exámenes o la escritura profesional.'],
        ['¿Puedo estudiar vocabulario inglés sin conexión?', 'El repaso funciona sin conexión: una vez guardada una palabra, puedes estudiarla en cualquier lugar. Buscar palabras nuevas necesita internet.'],
        ['¿Qué significa CEFR?', 'La escala europea de niveles de idioma, de A1 (principiante) a C2 (casi nativo). Cada entrada en OpenWords tiene uno, así sabes qué vale la pena aprender a tu nivel.'],
        ['¿OpenWords es gratis?', 'Sí. Sin suscripciones, sin muros de pago. Gratis para descargar y usar, sin cuenta.'],
        ['¿En qué se diferencia OpenWords de Anki?', 'Anki es potente, pero lo construyes todo tú mismo — mazos, tarjetas, calendarios. OpenWords hace ese trabajo por ti. Busca una palabra, toca guardar y se une automáticamente a tu cola de repaso.']
      ],
      de: [
        ['Wie lernt man englischen Wortschatz am besten?', 'Lies und höre Dinge, die dich interessieren, speichere unbekannte Wörter in ihrer exakten Bedeutung und wiederhole sie, bevor du sie vergisst. Genau diesen Kreislauf übernimmt OpenWords für dich.'],
        ['Funktioniert es für IELTS, TOEFL oder akademisches Englisch?', 'Ja. Die Einträge enthalten CEFR-Niveaus bis C2 und Häufigkeitsdaten, damit du dich auf die Wörter konzentrieren kannst, die für akademisches Lesen, Prüfungsvorbereitung oder berufliches Schreiben zählen.'],
        ['Kann ich englischen Wortschatz offline lernen?', 'Das Wiederholen funktioniert offline — sobald ein Wort gespeichert ist, kannst du es überall lernen. Für das Nachschlagen neuer Wörter brauchst du Internet.'],
        ['Was bedeutet CEFR?', 'Die europäische Skala für Sprachniveaus, von A1 (Anfänger) bis C2 (nahezu muttersprachlich). Jeder Eintrag in OpenWords hat eines, damit du weißt, was sich auf deinem Niveau zu lernen lohnt.'],
        ['Ist OpenWords kostenlos?', 'Ja. Keine Abos, keine Bezahlschranken. Kostenlos herunterzuladen und zu nutzen, kein Konto erforderlich.'],
        ['Wie unterscheidet sich OpenWords von Anki?', 'Anki ist mächtig, aber du baust alles selbst — Stapel, Karten, Zeitpläne. OpenWords erledigt diese Arbeit für dich. Wort nachschlagen, auf Speichern tippen, und es landet automatisch in deiner Wiederholungs-Warteschlange.']
      ],
      fr: [
        ['Quelle est la meilleure façon d\'apprendre le vocabulaire anglais ?', 'Lisez et écoutez des contenus qui vous intéressent vraiment. Enregistrez les mots inconnus selon leur sens exact et révisez-les juste avant de les oublier. C\'est précisément ce cycle d\'apprentissage qu\'OpenWords automatise pour vous.'],
        ['Est-ce utile pour l\'IELTS, le TOEFL ou l\'anglais académique ?', 'Oui. Les fiches indiquent le niveau CECR (jusqu\'au C2) ainsi que des données de fréquence, ce qui vous permet de vous concentrer sur les mots essentiels pour la lecture académique, la préparation aux examens ou la rédaction professionnelle.'],
        ['Puis-je étudier le vocabulaire anglais hors ligne ?', 'Vos révisions fonctionnent parfaitement hors ligne : une fois un mot enregistré, vous pouvez l\'étudier n\'importe où. Seule la recherche de nouveaux mots nécessite une connexion Internet.'],
        ['Que signifie CECR ?', 'C\'est le Cadre européen commun de référence pour les langues, une échelle qui va du niveau A1 (débutant) au niveau C2 (maîtrise totale / niveau natif). Chaque fiche OpenWords affiche ce niveau pour vous aider à cibler les mots les plus pertinents pour votre progression.'],
        ['OpenWords est-il gratuit ?', 'Oui. Aucun abonnement, aucun paywall. L\'application est entièrement gratuite à télécharger et à utiliser, sans aucun compte requis.'],
        ['En quoi OpenWords est-il différent d\'Anki ?', 'Anki est puissant, mais vous construisez tout vous-même — paquets, cartes, calendriers. OpenWords fait ce travail pour vous. Cherchez un mot, touchez enregistrer, et il rejoint automatiquement votre file de révision.']
      ],
      cs: [
        ['Jak se nejlépe učit slovní zásobu angličtiny?', 'Čtěte a poslouchejte to, co vás opravdu zajímá. Ukládejte si neznámá slova v jejich přesném významu a opakujte si je dřív, než je zapomenete. OpenWords se o celý tento cyklus postará za vás.'],
        ['Funguje aplikace pro zkoušky IELTS, TOEFL nebo akademickou angličtinu?', 'Ano. U každého hesla najdete úroveň CEFR až po C2 a údaje o frekvenci slova, takže se můžete soustředit na slovíčka důležitá pro akademické čtení, přípravu na zkoušky nebo profesní psaní.'],
        ['Mohu se učit anglickou slovní zásobu offline?', 'Opakování funguje offline – jakmile máte slovo uložené, můžete se ho učit kdekoli. Pouze vyhledávání nových slov vyžaduje připojení k internetu.'],
        ['Co znamená zkratka CEFR?', 'Jde o společný evropský referenční rámec pro jazyky od úrovně A1 (začátečník) až po C2 (pokročilý mluvčí na úrovni rodilého mluvčího). V OpenWords najdete tuto úroveň u každého hesla, takže přesně víte, která slova se vám na vaší úrovni vyplatí učit.'],
        ['Je OpenWords zdarma?', 'Ano. Nečekají vás žádná předplatná ani paywally. Aplikace je zcela zdarma ke stažení i používání a nepotřebujete k ní žádný účet.'],
        ['Čím se OpenWords liší od Anki?', 'Anki je mocné, ale všechno si stavíte sami — balíčky, kartičky, plány. OpenWords tuto práci dělá za vás. Vyhledejte slovo, ťukněte na uložit a automaticky se přidá do fronty opakování.']
      ],
      tr: [
        ['İngilizce kelime dağarcığını geliştirmenin en iyi yolu nedir?', 'İlgini çeken içerikleri oku ve dinle. Bilmediğin kelimeleri tam anlamıyla kaydet ve daha unutmadan tekrar et. OpenWords bu döngüyü senin için zahmetsizce yönetir.'],
        ['IELTS, TOEFL veya akademik İngilizce için işe yarar mı?', 'Evet. Kelime kartları C2 seviyesine kadar CEFR düzeyleri ve kullanım sıklığı verilerini içerir; böylece akademik okuma, sınav hazırlığı veya profesyonel yazım için en kritik kelimelere odaklanabilirsin.'],
        ['İngilizce kelime dağarcığını çevrimdışı da çalışabilir miyim?', 'Kelime tekrarı özelliği çevrimdışı çalışır — bir kelimeyi kaydettikten sonra internetin olmasa bile her yerde çalışabilirsin. Sadece yeni kelimeler aratmak için aktif bir internet bağlantısı gerekir.'],
        ['CEFR ne demek?', 'A1 (başlangıç) ile C2 (ileri düzey / ana dile yakın) arasındaki Avrupa ortak dil kriterleri ölçeğidir. OpenWords\'teki her kelime bir seviye etiketi taşır; böylece kendi seviyene göre hangi kelimeleri öğrenmeye değer olduğunu hemen bilirsin.'],
        ['OpenWords ücretsiz mi?', 'Evet. Abonelik yok, ödeme duvarı (paywall) yok. İndirmesi de kullanması da tamamen ücretsizdir, üyelik gerekmez.'],
        ['OpenWords Anki\'den nasıl farklı?', 'Anki güçlüdür, ama her şeyi kendiniz kurarsınız — desteler, kartlar, planlar. OpenWords bu işi sizin için yapar. Bir kelime arayın, kaydet\'e dokunun, otomatik olarak tekrar sıranıza eklensin.']
      ]
    },
    dutch: {
      en: [
        ['What\'s the best way to learn Dutch vocabulary?', 'Read and listen to Dutch that interests you — news, podcasts, subtitled TV. Save the words you don\'t know in their exact meaning and review them before you forget. OpenWords builds that loop around the dictionary lookup.'],
        ['Does it help with NT2 and the inburgering exam?', 'Yes. NT2 vocabulary is mapped to CEFR levels. OpenWords shows you the level of every entry, so you can focus on A2–B1 words for inburgering, or push to B2 for NT2-2.'],
        ['Can I study Dutch vocabulary offline?', 'Review works offline — once a word is saved, you can study it anywhere. Looking up new words needs internet.'],
        ['What\'s the difference between NT2-1 and NT2-2?', 'NT2-1 targets roughly B1 level (around 2,000 word families), NT2-2 targets B2 (around 4,000 word families). The CEFR bar chart on this page shows the approximate word counts for each level.'],
        ['Is OpenWords free?', 'Yes. No subscriptions, no paywalls. Free to download, free to use, no account required.'],
        ['How is OpenWords different from other Dutch vocabulary apps?', 'Most Dutch apps focus on preset word lists. OpenWords starts from the dictionary: you save the Dutch words you actually meet, in the exact meaning they appeared in, and review them with spaced repetition.']
      ],
      pl: [
        ['Jak najlepiej uczyć się słownictwa niderlandzkiego?', 'Czytaj i słuchaj niderlandzkiego, który cię interesuje. Zapisuj nieznane słowa i powtarzaj je zanim zapomnisz. OpenWords buduje tę pętlę wokół wyszukiwania w słowniku.'],
        ['Czy pomaga w egzaminie NT2 i inburgering?', 'Tak. Słownictwo NT2 jest mapowane na poziomy CEFR. OpenWords pokazuje poziom każdego hasła, abyś mógł skupić się na słowach A2–B1 do inburgering lub na B2 do NT2-2.'],
        ['Czy mogę uczyć się offline?', 'Powtórki działają offline — po zapisaniu słowa możesz uczyć się go wszędzie. Wyszukiwanie nowych słów wymaga internetu.'],
        ['Co oznacza CEFR?', 'Europejska skala poziomów językowych od A1 (początkujący) do C2 (biegły). Każde hasło w OpenWords ma przypisany poziom.'],
        ['Czy OpenWords jest bezpłatny?', 'Tak. Bez subskrypcji, bez płatnych murów. Bezpłatny do pobrania i użytkowania, bez konta.'],
        ['Czym OpenWords różni się od innych aplikacji do niderlandzkiego?', 'Większość aplikacji skupia się na gotowych listach słów. OpenWords zaczyna od słownika: zapisujesz słowa, które naprawdę napotykasz, w dokładnym znaczeniu, w jakim się pojawiły.']
      ],
      nl: [
        ['Wat is de beste manier om Nederlandse woordenschat te leren?', 'Lees en luister naar Nederlands dat je interesseert — nieuws, podcasts, tv. Sla onbekende woorden op in hun exacte betekenis en herhaal ze voordat je ze vergeet. OpenWords bouwt die lus rondom het woordenboek.'],
        ['Helpt het bij NT2 en het inburgeringsexamen?', 'Ja. NT2-woordenschat is gekoppeld aan CEFR-niveaus. OpenWords toont het niveau van elk woord, zodat je je kunt richten op A2–B1 voor inburgering, of naar B2 voor NT2-2.'],
        ['Kan ik offline studeren?', 'Herhalen werkt offline — zodra een woord is opgeslagen, kun je het overal studeren. Nieuwe woorden opzoeken heeft internet nodig.'],
        ['Wat is het verschil tussen NT2-1 en NT2-2?', 'NT2-1 richt zich op ongeveer B1 (ca. 2.000 woordfamilies), NT2-2 op B2 (ca. 4.000 woordfamilies). De CEFR-staafgrafiek op deze pagina toont de aantallen per niveau.'],
        ['Is OpenWords gratis?', 'Ja. Geen abonnementen, geen betaalmuren. Gratis te downloaden en te gebruiken, geen account vereist.'],
        ['Hoe verschilt OpenWords van andere Nederlandse woordenschat-apps?', 'De meeste apps focussen op vaste woordenlijsten. OpenWords begint bij het woordenboek: je slaat de woorden op die je echt tegenkomt, in de exacte betekenis, en herhaalt ze met gespreide herhaling.']
      ],
      ru: [
        ['Как лучше всего учить нидерландскую лексику?', 'Читайте и слушайте нидерландский, который вам интересен. Сохраняйте незнакомые слова и повторяйте до того, как забудете. OpenWords строит этот цикл вокруг поиска в словаре.'],
        ['Помогает ли при подготовке к NT2 и inburgering?', 'Да. Лексика NT2 привязана к уровням CEFR. OpenWords показывает уровень каждого слова, чтобы вы могли сосредоточиться на A2–B1 для inburgering или на B2 для NT2-2.'],
        ['Можно ли учиться офлайн?', 'Повторения работают офлайн — сохранённые слова можно изучать где угодно. Поиск новых слов требует интернета.'],
        ['Что значит CEFR?', 'Европейская шкала языковых уровней от A1 до C2. Каждая запись в OpenWords содержит уровень.'],
        ['OpenWords бесплатный?', 'Да. Без подписок, без платных барьеров. Бесплатно для загрузки и использования, без аккаунта.'],
        ['Чем OpenWords отличается от других приложений для нидерландского?', 'Большинство приложений фокусируются на готовых списках слов. OpenWords начинается со словаря: вы сохраняете слова, которые реально встречаете, в точном значении, в котором они появились.']
      ],
      it: [
        ['Qual è il modo migliore per imparare il vocabolario olandese?', 'Leggi e ascolta olandese che ti interessa — notizie, podcast, TV. Salva le parole che non conosci nel loro significato esatto e ripassale prima di dimenticarle. OpenWords costruisce questo ciclo attorno alla ricerca nel dizionario.'],
        ['Aiuta con NT2 e l\'esame di inburgering?', 'Sì. Il vocabolario NT2 è mappato sui livelli CEFR. OpenWords mostra il livello di ogni voce, così puoi concentrarti sulle parole A2–B1 per l\'inburgering o spingerti al B2 per NT2-2.'],
        ['Posso studiare il vocabolario olandese offline?', 'Il ripasso funziona offline: una volta salvata una parola, puoi studiarla ovunque. Per cercare parole nuove serve internet.'],
        ['Cosa significa CEFR?', 'La scala europea dei livelli linguistici, da A1 (principiante) a C2 (quasi madrelingua). Ogni voce in OpenWords ne ha uno.'],
        ['OpenWords è gratis?', 'Sì. Nessun abbonamento, nessun paywall. Gratis da scaricare e da usare, senza account.'],
        ['In cosa OpenWords è diverso dalle altre app di vocabolario olandese?', 'La maggior parte delle app si concentra su liste di parole predefinite. OpenWords parte dal dizionario: salvi le parole olandesi che incontri davvero, nel significato esatto in cui sono apparse, e le ripassi con la ripetizione dilazionata.']
      ],
      es: [
        ['¿Cuál es la mejor forma de aprender vocabulario neerlandés?', 'Lee y escucha neerlandés que te interese — noticias, pódcasts, televisión. Guarda las palabras que no conoces en su significado exacto y repásalas antes de olvidarlas. OpenWords construye ese ciclo en torno a la búsqueda en el diccionario.'],
        ['¿Ayuda con NT2 y el examen de inburgering?', 'Sí. El vocabulario de NT2 está vinculado a los niveles CEFR. OpenWords muestra el nivel de cada entrada, para que te centres en palabras A2–B1 para inburgering, o avances a B2 para NT2-2.'],
        ['¿Puedo estudiar vocabulario neerlandés sin conexión?', 'El repaso funciona sin conexión: una vez guardada una palabra, puedes estudiarla en cualquier lugar. Buscar palabras nuevas necesita internet.'],
        ['¿Qué significa CEFR?', 'La escala europea de niveles de idioma, de A1 (principiante) a C2 (casi nativo). Cada entrada en OpenWords tiene uno.'],
        ['¿OpenWords es gratis?', 'Sí. Sin suscripciones, sin muros de pago. Gratis para descargar y usar, sin cuenta.'],
        ['¿En qué se diferencia OpenWords de otras apps de vocabulario neerlandés?', 'La mayoría de las apps se centran en listas de palabras predefinidas. OpenWords parte del diccionario: guardas las palabras neerlandesas que realmente encuentras, en el significado exacto en que aparecieron, y las repasas con repetición espaciada.']
      ],
      de: [
        ['Wie lernt man niederländischen Wortschatz am besten?', 'Lies und höre Niederländisch, das dich interessiert — Nachrichten, Podcasts, Fernsehen. Speichere unbekannte Wörter in ihrer exakten Bedeutung und wiederhole sie, bevor du sie vergisst. OpenWords baut diesen Kreislauf rund um das Nachschlagen im Wörterbuch.'],
        ['Hilft es bei NT2 und der Inburgering-Prüfung?', 'Ja. Der NT2-Wortschatz ist den CEFR-Niveaus zugeordnet. OpenWords zeigt das Niveau jedes Eintrags, damit du dich für Inburgering auf A2–B1 konzentrieren oder für NT2-2 auf B2 hocharbeiten kannst.'],
        ['Kann ich niederländischen Wortschatz offline lernen?', 'Das Wiederholen funktioniert offline — sobald ein Wort gespeichert ist, kannst du es überall lernen. Für das Nachschlagen neuer Wörter brauchst du Internet.'],
        ['Was bedeutet CEFR?', 'Die europäische Skala für Sprachniveaus, von A1 (Anfänger) bis C2 (nahezu muttersprachlich). Jeder Eintrag in OpenWords hat eines.'],
        ['Ist OpenWords kostenlos?', 'Ja. Keine Abos, keine Bezahlschranken. Kostenlos herunterzuladen und zu nutzen, kein Konto erforderlich.'],
        ['Wie unterscheidet sich OpenWords von anderen niederländischen Vokabel-Apps?', 'Die meisten Apps setzen auf feste Wortlisten. OpenWords beginnt beim Wörterbuch: Du speicherst die niederländischen Wörter, denen du wirklich begegnest, in der exakten Bedeutung, in der sie vorkamen, und wiederholst sie mit verteilter Wiederholung.']
      ],
      fr: [
        ['Quelle est la meilleure façon d\'apprendre le vocabulaire néerlandais ?', 'Lisez et écoutez du néerlandais qui vous intéresse (actualités, podcasts, émissions de télévision). Enregistrez les mots inconnus selon leur sens exact et révisez-les avant de les oublier. OpenWords a conçu tout son système autour de cette boucle de recherche dans le dictionnaire.'],
        ['Est-ce utile pour le NT2 et l\'examen d\'inburgering ?', 'Oui. Le vocabulaire du NT2 est directement associé aux niveaux du CECR. OpenWords affiche le niveau de chaque mot pour vous permettre de cibler les termes A2–B1 requis pour l\'inburgering, ou de viser le niveau B2 pour le NT2-2.'],
        ['Puis-je étudier le vocabulaire néerlandais hors ligne ?', 'Vos révisions fonctionnent parfaitement hors ligne : une fois un mot enregistré, vous pouvez l\'étudier n\'importe où. Seule la recherche de nouveaux mots nécessite une connexion Internet.'],
        ['Que signifie CECR ?', 'C\'est le Cadre européen commun de référence pour les langues, une échelle qui va du niveau A1 (débutant) au niveau C2 (maîtrise totale / niveau natif). Chaque fiche OpenWords affiche ce niveau.'],
        ['OpenWords est-il gratuit ?', 'Oui. Aucun abonnement, aucun paywall. L\'application est entièrement gratuite à télécharger et à utiliser, sans aucun compte requis.'],
        ['En quoi OpenWords est-il différent des autres applications de vocabulaire néerlandais ?', 'La plupart des applications s\'appuient sur des listes de mots prédéfinies. OpenWords part du dictionnaire : vous enregistrez les mots néerlandais que vous rencontrez vraiment, dans le sens exact où ils sont apparus, et vous les révisez avec la répétition espacée.']
      ],
      cs: [
        ['Jak se nejlépe učit slovní zásobu nizozemštiny?', 'Čtěte a poslouchejte nizozemštinu, která vás baví – zprávy, podcasty nebo televizní pořady. Ukládejte si neznámá slova v jejich přesném významu a opakujte si je dřív, než je zapomenete. OpenWords celý tento proces staví přímo kolem vyhledávání ve slovníku.'],
        ['Pomáhá aplikace s NT2 a zkouškou inburgering?', 'Ano. Slovní zásoba pro NT2 odpovídá úrovním CEFR. OpenWords ukazuje úroveň u každého hesla, takže se můžete soustředit na slovíčka úrovně A2–B1 pro zkoušku inburgering, nebo se posunout na úroveň B2 pro NT2-2.'],
        ['Mohu se učit nizozemskou slovní zásobu offline?', 'Opakování funguje offline – jakmile máte slovo uložené, můžete se ho učit kdekoli. Pouze vyhledávání nových slov vyžaduje připojení k internetu.'],
        ['Co znamená zkratka CEFR?', 'Jde o společný evropský referenční rámec pro jazyky od úrovně A1 (začátečník) až po C2 (pokročilý mluvčí na úrovni rodilého mluvčího). V OpenWords najdete tuto úroveň u každého hesla.'],
        ['Je OpenWords zdarma?', 'Ano. Nečekají vás žádná předplatná ani paywally. Aplikace je zcela zdarma ke stažení i používání a nepotřebujete k ní žádný účet.'],
        ['Čím se OpenWords liší od jiných aplikací na nizozemštinu?', 'Většina aplikací staví na pevných seznamech slov. OpenWords vychází ze slovníku: ukládáte slova, která skutečně potkáváte, v přesném významu, v jakém se objevila, a opakujete je s rozloženým opakováním.']
      ],
      tr: [
        ['Felemenkçe kelime dağarcığını geliştirmenin en iyi yolu nedir?', 'İlgini çeken Felemenkçe içerikleri oku ve dinle — haberler, podcast\'ler, televizyon programları... Bilmediğin kelimeleri tam anlamıyla kaydet ve daha unutmadan tekrar et. OpenWords bu döngüyü doğrudan sözlük aramasının etrafına kurar.'],
        ['NT2 ve Inburgering sınavlarına yardımcı olur mu?', 'Evet. NT2 kelime dağarcığı CEFR seviyeleriyle doğrudan eşleşir. OpenWords her kelimenin seviyesini gösterir; böylece Inburgering sınavı için A2–B1 seviyesindeki kelimelerine odaklanabilir veya NT2-2 sınavı için B2 seviyesine yükselebilirsin.'],
        ['Felemenkçe kelime dağarcığını çevrimdışı da çalışabilir miyim?', 'Kelime tekrarı özelliği çevrimdışı çalışır — bir kelimeyi kaydettikten sonra internetin olmasa bile her yerde çalışabilirsin. Sadece yeni kelimeler aratmak için aktif bir internet bağlantısı gerekir.'],
        ['CEFR ne demek?', 'A1 (başlangıç) ile C2 (ileri düzey / ana dile yakın) arasındaki Avrupa ortak dil kriterleri ölçeğidir. OpenWords\'teki her kelime bir seviye etiketi taşır.'],
        ['OpenWords ücretsiz mi?', 'Evet. Abonelik yok, ödeme duvarı (paywall) yok. İndirmesi de kullanması da tamamen ücretsizdir, üyelik gerekmez.'],
        ['OpenWords diğer Felemenkçe kelime uygulamalarından nasıl farklı?', 'Çoğu uygulama hazır kelime listelerine dayanır. OpenWords sözlükten başlar: gerçekten karşılaştığınız Felemenkçe kelimeleri, göründükleri tam anlamıyla kaydeder ve aralıklı tekrarla gözden geçirirsiniz.']
      ]
    },
    polish: {
      en: [
        ['What\'s the best way to learn Polish vocabulary?', 'Immerse yourself in real Polish — books, podcasts, films — and save every unknown word at the moment you look it up. With spaced repetition, each word comes back at the right moment before you\'d forget it.'],
        ['Does it help with Polish language certificates?', 'Yes. Entries include CEFR levels, so you can target B1 or B2 vocabulary specifically. The certificate exams test active vocabulary use — OpenWords helps you build and retain that.'],
        ['Can I study Polish vocabulary offline?', 'Review works offline — once a word is saved, you can study it anywhere. Looking up new words needs internet.'],
        ['Is Polish hard for English speakers?', 'The grammar is complex, but vocabulary-building is the most time-intensive part. Polish has thousands of international loanwords you\'ll recognise immediately, and OpenWords helps you systematically build the core Slavic vocabulary that has no English parallel.'],
        ['Is OpenWords free?', 'Yes. No subscriptions, no paywalls. Free to download, free to use, no account required.'],
        ['How is OpenWords different from other Polish vocabulary apps?', 'Most Polish apps use preset word lists. OpenWords starts from the dictionary: you save the Polish words you actually meet, in the exact meaning they appeared in, and review them with spaced repetition.']
      ],
      pl: [
        ['Jak najlepiej uczyć się słownictwa polskiego?', 'Zanurz się w prawdziwym polskim — książki, podcasty, filmy — i zapisuj każde nieznane słowo w momencie, gdy je wyszukujesz. Powtórki interwałowe zwracają każde słowo we właściwym momencie.'],
        ['Czy pomaga w certyfikatach językowych?', 'Tak. Hasła mają poziomy CEFR, więc możesz celować w słownictwo B1 lub B2. Egzaminy certyfikatowe testują aktywne użycie słów — OpenWords pomaga je zbudować i utrwalić.'],
        ['Czy mogę uczyć się offline?', 'Powtórki działają offline — po zapisaniu słowa możesz uczyć się go wszędzie. Wyszukiwanie nowych słów wymaga internetu.'],
        ['Czy polski jest trudny dla angielskojęzycznych?', 'Gramatyka jest złożona, ale budowanie słownictwa jest najbardziej czasochłonne. Tysiące zapożyczeń jest od razu rozpoznawalnych, a OpenWords pomaga systematycznie budować podstawowe słownictwo słowiańskie.'],
        ['Czy OpenWords jest bezpłatny?', 'Tak. Bez subskrypcji, bez płatnych murów. Bezpłatny do pobrania i użytkowania, bez konta.'],
        ['Czym OpenWords różni się od innych aplikacji do polskiego?', 'Większość aplikacji skupia się na gotowych listach słów. OpenWords zaczyna od słownika: zapisujesz słowa, które naprawdę napotykasz, w dokładnym znaczeniu, w jakim się pojawiły.']
      ],
      nl: [
        ['Wat is de beste manier om Poolse woordenschat te leren?', 'Dompel jezelf onder in echt Pools — boeken, podcasts, films — en sla elk onbekend woord op het moment dat je het opzoekt op.'],
        ['Helpt het bij Poolse taalcertificaten?', 'Ja. Inzendingen bevatten CEFR-niveaus, zodat je specifiek B1- of B2-woordenschat kunt targeten.'],
        ['Kan ik offline studeren?', 'Herhalen werkt offline — zodra een woord is opgeslagen, kun je het overal studeren. Nieuwe woorden opzoeken heeft internet nodig.'],
        ['Is Pools moeilijk voor Engelssprekenden?', 'De grammatica is complex, maar woordenschatopbouw is het meest tijdrovende deel. OpenWords helpt je de kern van de Slavische woordenschat systematisch op te bouwen.'],
        ['Is OpenWords gratis?', 'Ja. Geen abonnementen, geen betaalmuren. Gratis te downloaden en te gebruiken, geen account vereist.'],
        ['Hoe verschilt OpenWords van andere Poolse apps?', 'De meeste apps gebruiken vaste woordenlijsten. OpenWords begint bij het woordenboek: je slaat de woorden op die je echt tegenkomt, in de exacte betekenis.']
      ],
      ru: [
        ['Как лучше всего учить польскую лексику?', 'Погружайтесь в настоящий польский — книги, подкасты, фильмы — и сохраняйте каждое незнакомое слово в момент поиска. Интервальные повторения возвращают каждое слово в нужный момент.'],
        ['Помогает ли при подготовке к языковым сертификатам?', 'Да. Записи содержат уровни CEFR, чтобы вы могли целенаправленно работать над лексикой B1 или B2.'],
        ['Можно ли учиться офлайн?', 'Повторения работают офлайн — сохранённые слова можно изучать где угодно. Поиск новых слов требует интернета.'],
        ['Сложен ли польский для носителей английского?', 'Грамматика сложная, но построение словарного запаса — самое трудоёмкое. OpenWords помогает систематически строить базовую славянскую лексику.'],
        ['OpenWords бесплатный?', 'Да. Без подписок, без платных барьеров. Бесплатно для загрузки и использования, без аккаунта.'],
        ['Чем OpenWords отличается от других приложений для польского?', 'Большинство приложений используют готовые списки слов. OpenWords начинается со словаря: вы сохраняете слова, которые реально встречаете, в точном значении.']
      ],
      it: [
        ['Qual è il modo migliore per imparare il vocabolario polacco?', 'Immergiti nel polacco reale — libri, podcast, film — e salva ogni parola sconosciuta nel momento in cui la cerchi. Con la ripetizione dilazionata, ogni parola torna al momento giusto, prima che tu la dimentichi.'],
        ['Aiuta con i certificati di lingua polacca?', 'Sì. Le voci includono i livelli CEFR, così puoi puntare specificamente al vocabolario B1 o B2. Gli esami di certificazione verificano l\'uso attivo del vocabolario — OpenWords ti aiuta a costruirlo e a fissarlo.'],
        ['Posso studiare il vocabolario polacco offline?', 'Il ripasso funziona offline: una volta salvata una parola, puoi studiarla ovunque. Per cercare parole nuove serve internet.'],
        ['Il polacco è difficile?', 'La grammatica è complessa, ma costruire il vocabolario è la parte che richiede più tempo. Il polacco ha migliaia di prestiti internazionali riconoscibili da subito, e OpenWords ti aiuta a costruire sistematicamente il vocabolario slavo di base che non ha equivalenti.'],
        ['OpenWords è gratis?', 'Sì. Nessun abbonamento, nessun paywall. Gratis da scaricare e da usare, senza account.'],
        ['In cosa OpenWords è diverso dalle altre app di vocabolario polacco?', 'La maggior parte delle app usa liste di parole predefinite. OpenWords parte dal dizionario: salvi le parole polacche che incontri davvero, nel significato esatto in cui sono apparse, e le ripassi con la ripetizione dilazionata.']
      ],
      es: [
        ['¿Cuál es la mejor forma de aprender vocabulario polaco?', 'Sumérgete en polaco real — libros, pódcasts, películas — y guarda cada palabra desconocida en el momento en que la buscas. Con la repetición espaciada, cada palabra vuelve en el momento justo, antes de que la olvides.'],
        ['¿Ayuda con los certificados de idioma polaco?', 'Sí. Las entradas incluyen niveles CEFR, para que apuntes específicamente al vocabulario B1 o B2. Los exámenes de certificación evalúan el uso activo del vocabulario — OpenWords te ayuda a construirlo y retenerlo.'],
        ['¿Puedo estudiar vocabulario polaco sin conexión?', 'El repaso funciona sin conexión: una vez guardada una palabra, puedes estudiarla en cualquier lugar. Buscar palabras nuevas necesita internet.'],
        ['¿Es difícil el polaco?', 'La gramática es compleja, pero construir el vocabulario es la parte que más tiempo lleva. El polaco tiene miles de préstamos internacionales que reconocerás de inmediato, y OpenWords te ayuda a construir sistemáticamente el vocabulario eslavo básico que no tiene equivalente.'],
        ['¿OpenWords es gratis?', 'Sí. Sin suscripciones, sin muros de pago. Gratis para descargar y usar, sin cuenta.'],
        ['¿En qué se diferencia OpenWords de otras apps de vocabulario polaco?', 'La mayoría de las apps usan listas de palabras predefinidas. OpenWords parte del diccionario: guardas las palabras polacas que realmente encuentras, en el significado exacto en que aparecieron, y las repasas con repetición espaciada.']
      ],
      de: [
        ['Wie lernt man polnischen Wortschatz am besten?', 'Tauche in echtes Polnisch ein — Bücher, Podcasts, Filme — und speichere jedes unbekannte Wort in dem Moment, in dem du es nachschlägst. Mit verteilter Wiederholung kommt jedes Wort zum richtigen Zeitpunkt zurück, bevor du es vergisst.'],
        ['Hilft es bei polnischen Sprachzertifikaten?', 'Ja. Die Einträge enthalten CEFR-Niveaus, sodass du gezielt den B1- oder B2-Wortschatz ansteuern kannst. Die Zertifikatsprüfungen testen den aktiven Wortschatzgebrauch — OpenWords hilft dir, ihn aufzubauen und zu behalten.'],
        ['Kann ich polnischen Wortschatz offline lernen?', 'Das Wiederholen funktioniert offline — sobald ein Wort gespeichert ist, kannst du es überall lernen. Für das Nachschlagen neuer Wörter brauchst du Internet.'],
        ['Ist Polnisch schwer?', 'Die Grammatik ist komplex, aber der Wortschatzaufbau ist der zeitaufwendigste Teil. Polnisch hat Tausende internationaler Lehnwörter, die du sofort erkennst, und OpenWords hilft dir, den slawischen Grundwortschatz ohne Entsprechung systematisch aufzubauen.'],
        ['Ist OpenWords kostenlos?', 'Ja. Keine Abos, keine Bezahlschranken. Kostenlos herunterzuladen und zu nutzen, kein Konto erforderlich.'],
        ['Wie unterscheidet sich OpenWords von anderen polnischen Vokabel-Apps?', 'Die meisten Apps verwenden feste Wortlisten. OpenWords beginnt beim Wörterbuch: Du speicherst die polnischen Wörter, denen du wirklich begegnest, in der exakten Bedeutung, und wiederholst sie mit verteilter Wiederholung.']
      ],
      fr: [
        ['Quelle est la meilleure façon d\'apprendre le vocabulaire polonais ?', 'Plongez au cœur du polonais authentique (livres, podcasts, films) et enregistrez chaque mot inconnu au moment même où vous le recherchez. Grâce à la répétition espacée, chaque mot réapparaît au bon moment, juste avant que vous ne l\'oubliiez.'],
        ['Est-ce utile pour les certificats de langue polonaise ?', 'Oui. Les fiches incluent les niveaux du CECR, ce qui vous permet de cibler précisément le vocabulaire requis pour les niveaux B1 ou B2. Les examens de certification évaluent l\'utilisation active du vocabulaire, et OpenWords vous aide justement à le développer et à le retenir durablement.'],
        ['Puis-je étudier le vocabulaire polonais hors ligne ?', 'Vos révisions fonctionnent parfaitement hors ligne : une fois un mot enregistré, vous pouvez l\'étudier n\'importe où. Seule la recherche de nouveaux mots nécessite une connexion Internet.'],
        ['Le polonais est-il difficile ?', 'Sa grammaire est complexe, mais c\'est l\'assimilation du vocabulaire qui demande le plus de temps. Le polonais compte des milliers de mots d\'emprunt internationaux que vous reconnaîtrez immédiatement. OpenWords vous aide à bâtir méthodiquement ce vocabulaire slave de base si unique.'],
        ['OpenWords est-il gratuit ?', 'Oui. Aucun abonnement, aucun paywall. L\'application est entièrement gratuite à télécharger et à utiliser, sans aucun compte requis.'],
        ['En quoi OpenWords est-il différent des autres applications de vocabulaire polonais ?', 'La plupart des applications utilisent des listes de mots prédéfinies. OpenWords part du dictionnaire : vous enregistrez les mots polonais que vous rencontrez vraiment, dans le sens exact où ils sont apparus, et vous les révisez avec la répétition espacée.']
      ],
      cs: [
        ['Jak se nejlépe učit slovní zásobu polštiny?', 'Ponořte se do živé polštiny – čtěte knihy, poslouchejte podcasty nebo sledujte filmy. Ukládejte si každé neznámé slovo hned, jakmile si ho vyhledáte. Díky rozloženému opakování vám aplikace každé slovo připomene dřív, než ho stihnete zapomenout.'],
        ['Pomáhá aplikace s přípravou na certifikáty z polštiny?', 'Ano. U každého hesla najdete úroveň CEFR, takže můžete cíleně mířit na slovní zásobu pro úrovně B1 nebo B2. Certifikační zkoušky ověřují aktivní používání slovní zásoby a OpenWords vám ji pomůže efektivně vybudovat i dlouhodobě udržet v paměti.'],
        ['Mohu se učit polskou slovní zásobu offline?', 'Opakování funguje offline – jakmile máte slovo uložené, můžete se ho učit kdekoli. Pouze vyhledávání nových slov vyžaduje připojení k internetu.'],
        ['Je polština těžká?', 'Gramatika je sice složitá, ale nejvíc času zabere právě budování slovní zásoby. Polština má tisíce mezinárodních přejatých slov, která hned poznáte. OpenWords vám pak pomůže systematicky a efektivně vybudovat pevný základ slovanské slovní zásoby.'],
        ['Je OpenWords zdarma?', 'Ano. Nečekají vás žádná předplatná ani paywally. Aplikace je zcela zdarma ke stažení i používání a nepotřebujete k ní žádný účet.'],
        ['Čím se OpenWords liší od jiných aplikací na polštinu?', 'Většina aplikací používá pevné seznamy slov. OpenWords vychází ze slovníku: ukládáte slova, která skutečně potkáváte, v přesném významu, v jakém se objevila, a opakujete je s rozloženým opakováním.']
      ],
      tr: [
        ['Lehçe kelime dağarcığını geliştirmenin en iyi yolu nedir?', 'Kendini gerçek Lehçeye bırak — kitaplar oku, podcast\'ler dinle, filmler izle — ve bilmediğin her kelimeyi arattığın anda kaydet. Aralıklı tekrar sistemi sayesinde her kelime, sen daha unutmadan tam doğru zamanda karşına çıkar.'],
        ['Lehçe dil sertifikası sınavlarına yardımcı olur mu?', 'Evet. Kelime kartları CEFR seviyelerini içerir; böylece özellikle B1 veya B2 seviyesindeki kelimeleri hedefleyebilirsin. Sertifika sınavları kelimelerin aktif kullanımını ölçer, OpenWords de bu dağarcığı oluşturmana ve hafızanda tutmana yardımcı olur.'],
        ['Lehçe kelime dağarcığını çevrimdışı da çalışabilir miyim?', 'Kelime tekrarı özelliği çevrimdışı çalışır — bir kelimeyi kaydettikten sonra internetin olmasa bile her yerde çalışabilirsin. Sadece yeni kelimeler aratmak için aktif bir internet bağlantısı gerekir.'],
        ['Lehçe zor mu?', 'Dil bilgisi oldukça karmaşıktır ancak en çok zaman alan kısım aslında kelime dağarcığı oluşturmaktır. Lehçede hemen tanıyacağın binlerce uluslararası ortak kelime vardır. OpenWords ise günlük hayattaki temel Slavca kelime dağarcığını sistematik bir şekilde oluşturmana yardımcı olur.'],
        ['OpenWords ücretsiz mi?', 'Evet. Abonelik yok, ödeme duvarı (paywall) yok. İndirmesi de kullanması da tamamen ücretsizdir, üyelik gerekmez.'],
        ['OpenWords diğer Lehçe kelime uygulamalarından nasıl farklı?', 'Çoğu uygulama hazır kelime listeleri kullanır. OpenWords sözlükten başlar: gerçekten karşılaştığınız Lehçe kelimeleri, göründükleri tam anlamıyla kaydeder ve aralıklı tekrarla gözden geçirirsiniz.']
      ]
    },
    russian: {
      en: [
        ['What\'s the best way to learn Russian vocabulary?', 'Read and listen to Russian at your level, save every unknown word at the moment you look it up, and review with spaced repetition. OpenWords builds that habit into the dictionary lookup itself.'],
        ['Does it help with TORFL (ТРКИ)?', 'Yes. Entries include CEFR levels that correspond roughly to TORFL levels. The vocabulary for each level is well-defined — OpenWords helps you save and retain those words systematically.'],
        ['Can I study Russian vocabulary offline?', 'Review works offline — once a word is saved, you can study it anywhere. Looking up new words needs internet.'],
        ['Is Russian hard for English speakers?', 'The grammar is complex, but Cyrillic takes about a week to learn. After that, thousands of international loanwords (компьютер, телефон, музыка) are immediately readable. The core Slavic vocabulary is where consistent retention work pays off.'],
        ['Is OpenWords free?', 'Yes. No subscriptions, no paywalls. Free to download, free to use, no account required.'],
        ['How is OpenWords different from other Russian vocabulary apps?', 'Most Russian apps use preset word lists. OpenWords starts from the dictionary: you save the Russian words you actually meet, in the exact meaning they appeared in, and review them with spaced repetition.']
      ],
      pl: [
        ['Jak najlepiej uczyć się słownictwa rosyjskiego?', 'Czytaj i słuchaj rosyjskiego na swoim poziomie, zapisuj każde nieznane słowo i powtarzaj z powtórkami interwałowymi. OpenWords buduje ten nawyk wokół wyszukiwania w słowniku.'],
        ['Czy pomaga w egzaminie TORFL (ТРКИ)?', 'Tak. Hasła mają poziomy CEFR odpowiadające mniej więcej poziomom TORFL. OpenWords pomaga zapisywać i utrwalać te słowa systematycznie.'],
        ['Czy mogę uczyć się offline?', 'Powtórki działają offline — po zapisaniu słowa możesz uczyć się go wszędzie. Wyszukiwanie nowych słów wymaga internetu.'],
        ['Czy rosyjski jest trudny dla angielskojęzycznych?', 'Gramatyka jest złożona, ale cyrylicę można opanować w tydzień. Potem tysiące zapożyczeń jest od razu rozpoznawalnych. OpenWords pomaga systematycznie budować podstawowe słownictwo.'],
        ['Czy OpenWords jest bezpłatny?', 'Tak. Bez subskrypcji, bez płatnych murów. Bezpłatny do pobrania i użytkowania, bez konta.'],
        ['Czym OpenWords różni się od innych aplikacji do rosyjskiego?', 'Większość aplikacji skupia się na gotowych listach słów. OpenWords zaczyna od słownika: zapisujesz słowa, które naprawdę napotykasz, w dokładnym znaczeniu.']
      ],
      nl: [
        ['Wat is de beste manier om Russische woordenschat te leren?', 'Lees en luister naar Russisch op jouw niveau, sla elk onbekend woord op en herhaal met gespreide herhaling. OpenWords bouwt die gewoonte in de opzoekfunctie zelf.'],
        ['Helpt het bij TORFL (ТРКИ)?', 'Ja. Inzendingen bevatten CEFR-niveaus die ruwweg overeenkomen met TORFL-niveaus. OpenWords helpt je die woorden systematisch op te slaan en te onthouden.'],
        ['Kan ik offline studeren?', 'Herhalen werkt offline — zodra een woord is opgeslagen, kun je het overal studeren. Nieuwe woorden opzoeken heeft internet nodig.'],
        ['Is Russisch moeilijk voor Engelssprekenden?', 'De grammatica is complex, maar Cyrillisch leer je in een week. Daarna zijn duizenden internationale leenwoorden meteen leesbaar. OpenWords helpt je de kern van de Russische woordenschat systematisch op te bouwen.'],
        ['Is OpenWords gratis?', 'Ja. Geen abonnementen, geen betaalmuren. Gratis te downloaden en te gebruiken, geen account vereist.'],
        ['Hoe verschilt OpenWords van andere Russische apps?', 'De meeste apps gebruiken vaste woordenlijsten. OpenWords begint bij het woordenboek: je slaat de woorden op die je echt tegenkomt, in de exacte betekenis.']
      ],
      ru: [
        ['Как лучше всего учить русскую лексику?', 'Читайте и слушайте русский на своём уровне, сохраняйте каждое незнакомое слово в момент поиска и повторяйте с интервальными повторениями. OpenWords встраивает эту привычку в сам поиск по словарю.'],
        ['Помогает ли при подготовке к ТРКИ?', 'Да. Записи содержат уровни CEFR, примерно соответствующие уровням ТРКИ. OpenWords помогает систематически сохранять и запоминать нужные слова.'],
        ['Можно ли учиться офлайн?', 'Повторения работают офлайн — сохранённые слова можно изучать где угодно. Поиск новых слов требует интернета.'],
        ['Сложен ли русский для носителей английского?', 'Грамматика сложная, но кириллицу можно выучить за неделю. После этого тысячи международных заимствований сразу читаются. OpenWords помогает систематически строить основной словарный запас.'],
        ['OpenWords бесплатный?', 'Да. Без подписок, без платных барьеров. Бесплатно для загрузки и использования, без аккаунта.'],
        ['Чем OpenWords отличается от других приложений для русского?', 'Большинство приложений используют готовые списки слов. OpenWords начинается со словаря: вы сохраняете слова, которые реально встречаете, в точном значении.']
      ],
      it: [
        ['Qual è il modo migliore per imparare il vocabolario russo?', 'Leggi e ascolta russo al tuo livello, salva ogni parola sconosciuta nel momento in cui la cerchi e ripassala con la ripetizione dilazionata. OpenWords integra questa abitudine direttamente nella ricerca del dizionario.'],
        ['Aiuta con il TORFL (ТРКИ)?', 'Sì. Le voci includono i livelli CEFR che corrispondono all\'incirca ai livelli TORFL. OpenWords ti aiuta a salvare e fissare quelle parole in modo sistematico.'],
        ['Posso studiare il vocabolario russo offline?', 'Il ripasso funziona offline: una volta salvata una parola, puoi studiarla ovunque. Per cercare parole nuove serve internet.'],
        ['Il russo è difficile?', 'La grammatica è complessa, ma il cirillico si impara in circa una settimana. Dopodiché migliaia di prestiti internazionali (компьютер, телефон, музыка) sono leggibili da subito. È sul vocabolario slavo di base che ripaga un lavoro di memorizzazione costante.'],
        ['OpenWords è gratis?', 'Sì. Nessun abbonamento, nessun paywall. Gratis da scaricare e da usare, senza account.'],
        ['In cosa OpenWords è diverso dalle altre app di vocabolario russo?', 'La maggior parte delle app usa liste di parole predefinite. OpenWords parte dal dizionario: salvi le parole russe che incontri davvero, nel significato esatto in cui sono apparse, e le ripassi con la ripetizione dilazionata.']
      ],
      es: [
        ['¿Cuál es la mejor forma de aprender vocabulario ruso?', 'Lee y escucha ruso a tu nivel, guarda cada palabra desconocida en el momento en que la buscas y repásala con repetición espaciada. OpenWords integra ese hábito en la propia búsqueda del diccionario.'],
        ['¿Ayuda con el TORFL (ТРКИ)?', 'Sí. Las entradas incluyen niveles CEFR que se corresponden aproximadamente con los niveles TORFL. OpenWords te ayuda a guardar y retener esas palabras de forma sistemática.'],
        ['¿Puedo estudiar vocabulario ruso sin conexión?', 'El repaso funciona sin conexión: una vez guardada una palabra, puedes estudiarla en cualquier lugar. Buscar palabras nuevas necesita internet.'],
        ['¿Es difícil el ruso?', 'La gramática es compleja, pero el cirílico se aprende en aproximadamente una semana. Después, miles de préstamos internacionales (компьютер, телефон, музыка) se leen de inmediato. Es en el vocabulario eslavo básico donde compensa un trabajo constante de retención.'],
        ['¿OpenWords es gratis?', 'Sí. Sin suscripciones, sin muros de pago. Gratis para descargar y usar, sin cuenta.'],
        ['¿En qué se diferencia OpenWords de otras apps de vocabulario ruso?', 'La mayoría de las apps usan listas de palabras predefinidas. OpenWords parte del diccionario: guardas las palabras rusas que realmente encuentras, en el significado exacto en que aparecieron, y las repasas con repetición espaciada.']
      ],
      de: [
        ['Wie lernt man russischen Wortschatz am besten?', 'Lies und höre Russisch auf deinem Niveau, speichere jedes unbekannte Wort in dem Moment, in dem du es nachschlägst, und wiederhole es mit verteilter Wiederholung. OpenWords baut diese Gewohnheit direkt in das Nachschlagen im Wörterbuch ein.'],
        ['Hilft es bei TORFL (ТРКИ)?', 'Ja. Die Einträge enthalten CEFR-Niveaus, die ungefähr den TORFL-Niveaus entsprechen. OpenWords hilft dir, diese Wörter systematisch zu speichern und zu behalten.'],
        ['Kann ich russischen Wortschatz offline lernen?', 'Das Wiederholen funktioniert offline — sobald ein Wort gespeichert ist, kannst du es überall lernen. Für das Nachschlagen neuer Wörter brauchst du Internet.'],
        ['Ist Russisch schwer?', 'Die Grammatik ist komplex, aber Kyrillisch lernst du in etwa einer Woche. Danach sind Tausende internationaler Lehnwörter (компьютер, телефон, музыка) sofort lesbar. Beim slawischen Grundwortschatz zahlt sich konsequentes Wiederholen aus.'],
        ['Ist OpenWords kostenlos?', 'Ja. Keine Abos, keine Bezahlschranken. Kostenlos herunterzuladen und zu nutzen, kein Konto erforderlich.'],
        ['Wie unterscheidet sich OpenWords von anderen russischen Vokabel-Apps?', 'Die meisten Apps verwenden feste Wortlisten. OpenWords beginnt beim Wörterbuch: Du speicherst die russischen Wörter, denen du wirklich begegnest, in der exakten Bedeutung, und wiederholst sie mit verteilter Wiederholung.']
      ],
      fr: [
        ['Quelle est la meilleure façon d\'apprendre le vocabulaire russe ?', 'Lisez et écoutez du russe adapté à votre niveau, enregistrez chaque mot inconnu au moment même de votre recherche et révisez-le grâce à la répétition espacée. OpenWords intègre directement cette habitude au cœur même de l\'utilisation du dictionnaire.'],
        ['Est-ce utile pour le TORFL (ТРКИ) ?', 'Oui. Les fiches intègrent les niveaux du CECR, qui correspondent approximativement aux paliers du TORFL. OpenWords vous accompagne pour enregistrer et mémoriser ces mots de manière systématique.'],
        ['Puis-je étudier le vocabulaire russe hors ligne ?', 'Vos révisions fonctionnent parfaitement hors ligne : une fois un mot enregistré, vous pouvez l\'étudier n\'importe où. Seule la recherche de nouveaux mots nécessite une connexion Internet.'],
        ['Le russe est-il difficile ?', 'Sa grammaire est complexe, mais l\'alphabet cyrillique s\'apprend en une semaine environ. Après cela, des milliers de mots d\'emprunt internationaux (comme компьютер, телефон, музыка) se lisent instantanément. C\'est sur le vocabulaire slave de base qu\'un travail de mémorisation régulier se révèle le plus payant.'],
        ['OpenWords est-il gratuit ?', 'Oui. Aucun abonnement, aucun paywall. L\'application est entièrement gratuite à télécharger et à utiliser, sans aucun compte requis.'],
        ['En quoi OpenWords est-il différent des autres applications de vocabulaire russe ?', 'La plupart des applications utilisent des listes de mots prédéfinies. OpenWords part du dictionnaire : vous enregistrez les mots russes que vous rencontrez vraiment, dans le sens exact où ils sont apparus, et vous les révisez avec la répétition espacée.']
      ],
      cs: [
        ['Jak se nejlépe učit slovní zásobu ruštiny?', 'Čtěte a poslouchejte ruštinu na své úrovni. Ukládejte si neznámá slova hned při vyhledávání a procvičujte je pomocí rozloženého opakování. OpenWords tento návyk propojuje přímo s vyhledáváním ve slovníku.'],
        ['Pomáhá aplikace se zkouškou TORFL (ТРКИ)?', 'Ano. U každého hesla najdete úroveň CEFR, která zhruba odpovídá úrovním zkoušky TORFL. OpenWords vám pomůže tato slovíčka systematicky ukládat a dlouhodobě si je zapamatovat.'],
        ['Mohu se učit ruskou slovní zásobu offline?', 'Opakování funguje offline – jakmile máte slovo uložené, můžete se ho učit kdekoli. Pouze vyhledávání nových slov vyžaduje připojení k internetu.'],
        ['Je ruština těžká?', 'Gramatika je sice složitá, ale azbuku se naučíte zhruba za týden. Pak pro vás budou tisíce mezinárodních přejatých slov (jako компьютер, телефон, музыка) hned srozumitelné. A právě u té typické slovanské slovní zásoby se systematické opakování nejvíc vyplatí.'],
        ['Je OpenWords zdarma?', 'Ano. Nečekají vás žádná předplatná ani paywally. Aplikace je zcela zdarma ke stažení i používání a nepotřebujete k ní žádný účet.'],
        ['Čím se OpenWords liší od jiných aplikací na ruštinu?', 'Většina aplikací používá pevné seznamy slov. OpenWords vychází ze slovníku: ukládáte slova, která skutečně potkáváte, v přesném významu, v jakém se objevila, a opakujete je s rozloženým opakováním.']
      ],
      tr: [
        ['Rusça kelime dağarcığını geliştirmenin en iyi yolu nedir?', 'Kendi seviyene uygun Rusça içerikler oku ve dinle. Bilmediğin her kelimeyi arattığın anda kaydet ve aralıklı tekrar sistemiyle düzenli olarak çalış. OpenWords bu alışkanlığı doğrudan sözlük aramasının içine yerleştirir.'],
        ['TORFL (ТРКИ) sınavına yardımcı olur mu?', 'Evet. Sözlük maddeleri, TORFL seviyelerine kabaca karşılık gelen CEFR düzeylerini içerir. OpenWords bu kelimeleri sistematik bir şekilde kaydetmene ve hafızanda tutmana yardımcı olur.'],
        ['Rusça kelime dağarcığını çevrimdışı da çalışabilir miyim?', 'Kelime tekrarı özelliği çevrimdışı çalışır — bir kelimeyi kaydettikten sonra internetin olmasa bile her yerde çalışabilirsin. Sadece yeni kelimeler aratmak için aktif bir internet bağlantısı gerekir.'],
        ['Rusça zor mu?', 'Dil bilgisi karmaşıktır ancak Kiril alfabesini yaklaşık bir haftada öğrenebilirsin. Alfabeyi çözdükten sonra binlerce uluslararası ortak kelimeyi (компьютер, телефон, музыка gibi) hemen okuyabilirsin. Asıl fark yaratan o temel Slavca kelimelerde ise düzenli tekrar çalışması çok işe yarar.'],
        ['OpenWords ücretsiz mi?', 'Evet. Abonelik yok, ödeme duvarı (paywall) yok. İndirmesi de kullanması da tamamen ücretsizdir, üyelik gerekmez.'],
        ['OpenWords diğer Rusça kelime uygulamalarından nasıl farklı?', 'Çoğu uygulama hazır kelime listeleri kullanır. OpenWords sözlükten başlar: gerçekten karşılaştığınız Rusça kelimeleri, göründükleri tam anlamıyla kaydeder ve aralıklı tekrarla gözden geçirirsiniz.']
      ]
    }
  };

  const base = faqsByLanguage[language][locale]
    .slice(0, -1)
    .map(([question, answer]) => ({ question, answer }));

  // Replace the per-language "other apps" question with the shared
  // Anki / Quizlet / Google Translate comparisons used on the home page.
  const comparisons = homeFaq(locale).slice(-3);

  return [...base, ...comparisons];
}
