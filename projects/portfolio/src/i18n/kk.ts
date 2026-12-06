import type { Dict } from './ru';

export const kk: Dict = {
  meta: {
    title: 'Бекжан Мәукен — Flutter-әзірлеуші',
    description:
      'Бекжан Мәукеннің жеке сайты: Flutter-әзірлеуші, ҚБТУ студенті, Talaply EdTech-платформасының негізін қалаушы.',
  },
  nav: {
    skip: 'Негізгі мазмұнға өту',
    about: 'Мен туралы',
    experience: 'Тәжірибе',
    projects: 'Жобалар',
    skills: 'Дағдылар',
    interests: 'Қызығушылықтар',
    education: 'Білім',
    contact: 'Байланыс',
    menu: 'Мәзір',
    close: 'Мәзірді жабу',
    language: 'Сайт тілі',
  },
  hero: {
    name: 'Бекжан Мәукен',
    role: 'Flutter-әзірлеуші · ҚБТУ студенті',
    lead: 'Мобильді қосымшаларды MVP-ден бастап App Store мен Google Play-ге шыққанға дейін жасаймын. Talaply EdTech-платформасының негізін қалаушымын.',
    location: 'Алматы, Қазақстан',
    ctaContact: 'Маған жазу',
    ctaProjects: 'Жобаларды көру',
    photoAlt: 'Бекжан Мәукен Harvard Business School кіреберісінде',
  },
  about: {
    title: 'Мен туралы',
    paragraphs: [
      'Middle деңгейіндегі Flutter-әзірлеушімін. Күрделі бизнес-логикамен, backend интеграцияларымен, карталармен, төлем жүйелерімен және real-time байланыспен жұмыс істеймін.',
      'Жұмысымда Clean Architecture, SOLID және BLoC/Cubit тәсілдеріне сүйенемін, өнімділік пен код сапасына мән беремін. Дербестік пен өнімге бағытталған ойлауды бағалаймын.',
    ],
    stats: [
      { value: '3 000+', label: 'Talaply белсенді қолданушысы' },
      { value: '11', label: 'портфолиодағы жоба' },
      { value: '2023', label: 'ҚБТУ-да оқу басталған жыл' },
    ],
  },
  experience: {
    title: 'Тәжірибе',
    items: [
      {
        role: 'Flutter-әзірлеуші',
        company: 'Eldukeni',
        period: 'қыр 2025 – қаз 2026',
        points: [
          'Mapbox SDK картасы мен A* алгоритмі бойынша бағыт құратын жеткізу қосымшасы.',
          'WebSocket пен LiveKit арқылы нақты уақыттағы қоңырау мен хабарламалар, Airba Pay интеграциясы.',
          'Өнімділікті арттыру: жады шамамен 15 MB-қа азайды.',
        ],
      },
      {
        role: 'Flutter-әзірлеуші',
        company: 'nFactorial Incubator',
        period: 'мам 2025 – там 2025',
        points: [
          'FastAPI-дағы backend: авторизация, дерекқор, REST API.',
          'CI/CD, Docker және автоматты деплой.',
          'LLM негізіндегі AI Mentor функциясы, Google Analytics.',
        ],
      },
      {
        role: 'Негізін қалаушы, жетекші Flutter-әзірлеуші',
        company: 'Talaply',
        period: 'нау 2024 – қазір',
        points: [
          'EdTech-платформаны MVP-ден production-ға дейін жеткіздім: LMS, емтихан симуляторы, CRM және аналитика.',
          'Firebase-тен REST API мен Clean Architecture-ға көшу.',
          'Жазылымдар, in-app сатып алу, App Store мен Google Play-ге релиздер; 3 000+ белсенді қолданушы.',
          'KBTU Accelerator мен nFactorial Incubator бағдарламаларына қатыстым.',
        ],
      },
      {
        role: 'Тағылымдамадағы Flutter-әзірлеуші',
        company: 'Qalan.kz',
        period: 'нау 2024 – мам 2025',
        points: [
          'Web және mobile бөліктерін байланыстыратын WebView модулі.',
          'Лидтерді CRM-ге жіберу және cashback арқылы геймификация.',
        ],
      },
      {
        role: 'Сату маманы',
        company: 'Akhzol EDU, JuzEnglish, Qalan.kz',
        period: '2023 – 2024',
        points: [],
      },
    ],
  },
  projects: {
    title: 'Жобалар',
    items: {
      digitalInclusion: {
        name: 'Digital Inclusion',
        tag: 'Алматы қаласының әкімдігі',
        text: 'Қала инфрақұрылымы нысандарының геодеректерін жинау және көрсету: интерактивті карталар, нысан карточкалары, үлкен көлемді деректерді жүктеу.',
      },
      eldukeni: {
        name: 'Eldukeni',
        tag: 'Жеткізу және маркетплейс',
        text: 'Mapbox карталары, A* бойынша бағыттар, LiveKit-тегі қоңырау мен чат, Airba Pay арқылы төлем.',
      },
      elseller: {
        name: 'ElSeller',
        tag: 'B2B e-commerce',
        text: 'Сатушыларға арналған қосымша: каталог, қойма және қалдықтар, төлемдер, жеке кабинет.',
      },
      freeFood: {
        name: 'Free Food Delivery',
        tag: 'Алматы қаласының әкімдігі',
        text: 'Мейрамханалардан қала тұрғындарына тегін тамақ жеткізу: карта, іздеу, себет, чат.',
      },
      jetoo: {
        name: 'Jetoo Mobile',
        tag: 'Білім беру',
        text: 'Магистратураға түсуге арналған платформа: курстар, кәсіби бағдар, блогтар; React-тегі әкімші панелі.',
      },
      qmed: {
        name: 'qMed AI',
        tag: 'Денсаулық сақтау',
        text: 'AI-агент пен push-хабарламалар арқылы пациенттерді бақылау және тәуекелдерді ерте анықтау.',
      },
      talaply: {
        name: 'Talaply',
        tag: 'EdTech · ҰБТ-ға дайындық',
        text: 'Мобильді қосымша және LMS: курстар, тестілер, емтихан симуляторы, бейімделген жаттығулар, жазылымдар.',
      },
      qalan: {
        name: 'Qalan.kz',
        tag: 'Білім беру',
        text: 'WebView модулі, оқушы мен тәлімгердің нақты уақыттағы чаты, деректерді CRM-ге жіберу.',
      },
      master: {
        name: 'Master.kg',
        tag: 'Жұмыс іздеу',
        text: 'Вакансиялар каталогы, өтінімдер, нақты уақыттағы чат, REST және GraphQL интеграциялары.',
      },
      bdplant: {
        name: 'BdPlant',
        tag: 'Web · геодеректер',
        text: 'Жасыл желекті интерактивті картада есепке алу: іздеу, сүзгілер, импорт және экспорт.',
      },
      plantest: {
        name: 'PlantEst.kz',
        tag: 'Батыс Қазақстан',
        text: 'FoxPro/DBF негізіндегі ескі жүйені заманауи web-стек пен Firebase-ке көшіру.',
      },
    },
  },
  skills: {
    title: 'Дағдылар',
    groups: {
      mobile: 'Мобильді әзірлеу',
      backend: 'Backend интеграциялары',
      maps: 'Карталар және геолокация',
      realtime: 'Нақты уақыт',
      payments: 'Төлемдер',
      ai: 'AI және аналитика',
      languages: 'Бағдарламалау тілдері',
      web: 'Frontend',
      devops: 'DevOps және құралдар',
    },
  },
  education: {
    title: 'Білім',
    university: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
    degree: 'Бакалавриат, Ақпараттық жүйелер',
    period: '2023 – қазір',
    schoolTitle: 'Мектеп',
    school: 'Мақаншы орта мектебі',
    schoolPlace: 'Абай облысы',
    achievementsTitle: 'Мектептегі жетістіктер',
    achievements: ['Информатикадан Абай облысының чемпионы'],
    languagesTitle: 'Тілдер',
    languages: [
      { name: 'Қазақ тілі', level: 'ана тілі' },
      { name: 'Орыс тілі', level: 'C1' },
      { name: 'Ағылшын тілі', level: 'C1' },
    ],
  },
  interests: {
    title: 'Қызығушылықтар мен қызмет',
    items: [
      { label: 'Спорт', title: 'Бокс', text: 'Боксқа қызығамын.' },
      {
        label: 'Сабақтан тыс қызмет',
        title: 'UR school',
        text: 'Негізін қалаушылардың бірі әрі коммерциялық директоры.',
      },
    ],
  },
  contact: {
    title: 'Байланыс',
    text: 'Қызықты жобалар мен ынтымақтастыққа ашықпын. Поштаға немесе форма арқылы жазыңыз — ол сіздің пошта қосымшаңызды ашады.',
    nameLabel: 'Атыңыз',
    messageLabel: 'Хабарлама',
    required: 'міндетті',
    sent: 'Пошта қосымшасы ашылуы керек. Ашылмаса, мына мекенжайға жазыңыз:',
    send: 'Жіберу',
    subject: 'Сайттан хабарлама',
    errors: {
      nameRequired: 'Атыңызды жазыңыз',
      messageRequired: 'Хабарлама жазыңыз',
      tooLong: 'Хабарлама тым ұзын — қысқартыңыз',
    },
  },
  footer: {
    rights: 'Бекжан Мәукен',
    top: 'Жоғарыға',
  },
};
