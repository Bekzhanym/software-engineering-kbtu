import type { ProjectId, SkillGroupId } from '../data';

// Russian dictionary is the reference shape: kk and en must match it (see Dict).
export const ru = {
  meta: {
    title: 'Бекжан Мәукен — Flutter-разработчик',
    description:
      'Персональный сайт Бекжана Мәукена: Flutter-разработчик, студент КБТУ, основатель EdTech-платформы Talaply.',
  },
  nav: {
    skip: 'Перейти к содержимому',
    about: 'Обо мне',
    experience: 'Опыт',
    projects: 'Проекты',
    skills: 'Навыки',
    interests: 'Интересы',
    education: 'Образование',
    contact: 'Контакты',
    menu: 'Меню',
    close: 'Закрыть меню',
    language: 'Язык сайта',
  },
  hero: {
    name: 'Бекжан Мәукен',
    role: 'Flutter-разработчик · студент КБТУ',
    lead: 'Создаю мобильные приложения от MVP до публикации в App Store и Google Play. Основатель EdTech-платформы Talaply.',
    location: 'Алматы, Казахстан',
    ctaContact: 'Написать мне',
    ctaProjects: 'Смотреть проекты',
    photoAlt: 'Бекжан Мәукен у входа в Harvard Business School',
  },
  about: {
    title: 'Обо мне',
    paragraphs: [
      'Flutter-разработчик уровня Middle. Работаю со сложной бизнес-логикой, интеграциями с backend, картами, платежами и real-time коммуникациями.',
      'В работе опираюсь на Clean Architecture, SOLID и BLoC/Cubit, слежу за производительностью и качеством кода. Ценю самостоятельность и продуктовое мышление.',
    ],
    stats: [
      { value: '3 000+', label: 'активных пользователей Talaply' },
      { value: '11', label: 'проектов в портфолио' },
      { value: '2023', label: 'начало учёбы в КБТУ' },
    ],
  },
  experience: {
    title: 'Опыт',
    items: [
      {
        role: 'Flutter-разработчик',
        company: 'Eldukeni',
        period: 'сен 2025 – окт 2026',
        points: [
          'Delivery-приложение с картами на Mapbox SDK и маршрутизацией по алгоритму A*.',
          'Real-time звонки и сообщения на WebSocket и LiveKit, интеграция Airba Pay.',
          'Оптимизация производительности: память снижена примерно на 15 MB.',
        ],
      },
      {
        role: 'Flutter-разработчик',
        company: 'nFactorial Incubator',
        period: 'май 2025 – авг 2025',
        points: [
          'Backend на FastAPI: авторизация, база данных, REST API.',
          'CI/CD, Docker и автоматический деплой.',
          'Функция AI Mentor на базе LLM, Google Analytics.',
        ],
      },
      {
        role: 'Основатель и ведущий Flutter-разработчик',
        company: 'Talaply',
        period: 'мар 2024 – н. в.',
        points: [
          'EdTech-платформа от MVP до production: LMS, симулятор экзамена, CRM и аналитика.',
          'Миграция с Firebase на REST API и Clean Architecture.',
          'Подписки, in-app покупки, релизы в App Store и Google Play; 3 000+ активных пользователей.',
          'Участие в KBTU Accelerator и nFactorial Incubator.',
        ],
      },
      {
        role: 'Intern Flutter-разработчик',
        company: 'Qalan.kz',
        period: 'мар 2024 – май 2025',
        points: [
          'WebView-модуль для связи web и mobile компонентов.',
          'Отправка лидов в CRM и геймификация через cashback.',
        ],
      },
      {
        role: 'Специалист по продажам',
        company: 'Akhzol EDU, JuzEnglish, Qalan.kz',
        period: '2023 – 2024',
        points: [] as string[],
      },
    ],
  },
  projects: {
    title: 'Проекты',
    items: {
      digitalInclusion: {
        name: 'Digital Inclusion',
        tag: 'Акимат г. Алматы',
        text: 'Сбор и отображение геоданных об объектах городской инфраструктуры: интерактивные карты, карточки объектов, загрузка больших объёмов данных.',
      },
      eldukeni: {
        name: 'Eldukeni',
        tag: 'Delivery и marketplace',
        text: 'Карты Mapbox, маршруты по A*, звонки и чаты на LiveKit, оплата через Airba Pay.',
      },
      elseller: {
        name: 'ElSeller',
        tag: 'B2B e-commerce',
        text: 'Приложение для продавцов: каталог, склад и остатки, платежи, личный кабинет.',
      },
      freeFood: {
        name: 'Free Food Delivery',
        tag: 'Акимат г. Алматы',
        text: 'Доставка бесплатного питания от ресторанов жителям города: карта, поиск, корзина, чат.',
      },
      jetoo: {
        name: 'Jetoo Mobile',
        tag: 'Образование',
        text: 'Платформа для поступления в магистратуру: курсы, профориентация, блоги; админ-панель на React.',
      },
      qmed: {
        name: 'qMed AI',
        tag: 'Здравоохранение',
        text: 'Мониторинг пациентов и раннее выявление рисков с AI-агентом и push-уведомлениями.',
      },
      talaply: {
        name: 'Talaply',
        tag: 'EdTech · подготовка к ЕНТ',
        text: 'Мобильное приложение и LMS: курсы, тесты, симулятор экзамена, адаптивная практика, подписки.',
      },
      qalan: {
        name: 'Qalan.kz',
        tag: 'Образование',
        text: 'WebView-модуль, real-time чат ученика и наставника, передача данных в CRM.',
      },
      master: {
        name: 'Master.kg',
        tag: 'Поиск работы',
        text: 'Каталог вакансий, отклики, real-time чат, интеграции REST и GraphQL.',
      },
      bdplant: {
        name: 'BdPlant',
        tag: 'Web · геоданные',
        text: 'Учёт зелёных насаждений на интерактивной карте с поиском, фильтрами, импортом и экспортом.',
      },
      plantest: {
        name: 'PlantEst.kz',
        tag: 'Западный Казахстан',
        text: 'Перенос устаревшей системы на FoxPro/DBF на современный web-стек и Firebase.',
      },
    } satisfies Record<ProjectId, { name: string; tag: string; text: string }>,
  },
  skills: {
    title: 'Навыки',
    groups: {
      mobile: 'Мобильная разработка',
      backend: 'Backend-интеграции',
      maps: 'Карты и геолокация',
      realtime: 'Real-time',
      payments: 'Платежи',
      ai: 'AI и аналитика',
      languages: 'Языки программирования',
      web: 'Frontend',
      devops: 'DevOps и инструменты',
    } satisfies Record<SkillGroupId, string>,
  },
  education: {
    title: 'Образование',
    university: 'Казахстанско-Британский технический университет (КБТУ)',
    degree: 'Бакалавриат, Информационные системы',
    period: '2023 – н. в.',
    schoolTitle: 'Школа',
    school: 'Мақаншы орта мектебі',
    schoolPlace: 'Абайская область',
    achievementsTitle: 'Школьные достижения',
    achievements: ['Чемпион Абайской области по информатике'],
    languagesTitle: 'Языки',
    languages: [
      { name: 'Казахский', level: 'родной' },
      { name: 'Русский', level: 'C1' },
      { name: 'Английский', level: 'C1' },
    ],
  },
  interests: {
    title: 'Интересы и деятельность',
    items: [
      { label: 'Спорт', title: 'Бокс', text: 'Увлекаюсь боксом.' },
      {
        label: 'Внеучебная деятельность',
        title: 'UR school',
        text: 'Сооснователь и коммерческий директор.',
      },
    ],
  },
  contact: {
    title: 'Контакты',
    text: 'Открыт к интересным проектам и сотрудничеству. Напишите на почту или через форму — она откроет ваш почтовый клиент.',
    nameLabel: 'Имя',
    messageLabel: 'Сообщение',
    required: 'обязательно',
    sent: 'Почтовое приложение должно открыться. Если этого не произошло, напишите на',
    send: 'Отправить',
    subject: 'Сообщение с сайта',
    errors: {
      nameRequired: 'Укажите имя',
      messageRequired: 'Напишите сообщение',
      tooLong: 'Сообщение слишком длинное — сократите его',
    },
  },
  footer: {
    rights: 'Бекжан Мәукен',
    top: 'Наверх',
  },
};

export type Dict = typeof ru;
