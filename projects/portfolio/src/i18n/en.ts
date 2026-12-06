import type { Dict } from './ru';

export const en: Dict = {
  meta: {
    title: 'Bekzhan Mauken — Flutter Developer',
    description:
      'Personal website of Bekzhan Mauken: Flutter developer, KBTU student and founder of the EdTech platform Talaply.',
  },
  nav: {
    skip: 'Skip to content',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    interests: 'Interests',
    education: 'Education',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close menu',
    language: 'Site language',
  },
  hero: {
    name: 'Bekzhan Mauken',
    role: 'Flutter Developer · KBTU student',
    lead: 'I build mobile apps from MVP to release on the App Store and Google Play. Founder of the EdTech platform Talaply.',
    location: 'Almaty, Kazakhstan',
    ctaContact: 'Get in touch',
    ctaProjects: 'View projects',
    photoAlt: 'Bekzhan Mauken at the entrance of Harvard Business School',
  },
  about: {
    title: 'About',
    paragraphs: [
      'Middle Flutter developer working on complex business logic, backend integrations, maps, payments and real-time communication.',
      'I rely on Clean Architecture, SOLID and BLoC/Cubit, and care about performance and code quality. I value independence and product thinking.',
    ],
    stats: [
      { value: '3,000+', label: 'active Talaply users' },
      { value: '11', label: 'projects in the portfolio' },
      { value: '2023', label: 'started studying at KBTU' },
    ],
  },
  experience: {
    title: 'Experience',
    items: [
      {
        role: 'Flutter Developer',
        company: 'Eldukeni',
        period: 'Sep 2025 – Oct 2026',
        points: [
          'Delivery app with Mapbox SDK maps and A*-based route building.',
          'Real-time calls and messaging with WebSocket and LiveKit; Airba Pay integration.',
          'Performance work that cut memory usage by about 15 MB.',
        ],
      },
      {
        role: 'Flutter Developer',
        company: 'nFactorial Incubator',
        period: 'May 2025 – Aug 2025',
        points: [
          'FastAPI backend: authentication, database, REST API.',
          'CI/CD, Docker and automated deployment.',
          'LLM-powered AI Mentor feature and Google Analytics.',
        ],
      },
      {
        role: 'Founder & Lead Flutter Developer',
        company: 'Talaply',
        period: 'Mar 2024 – present',
        points: [
          'Took an EdTech platform from MVP to production: LMS, exam simulator, CRM and analytics.',
          'Migrated from Firebase to a REST API with Clean Architecture.',
          'Subscriptions, in-app purchases, App Store and Google Play releases; 3,000+ active users.',
          'Took part in KBTU Accelerator and nFactorial Incubator.',
        ],
      },
      {
        role: 'Flutter Developer Intern',
        company: 'Qalan.kz',
        period: 'Mar 2024 – May 2025',
        points: [
          'WebView module connecting web and mobile parts.',
          'Lead delivery to CRM and cashback-based gamification.',
        ],
      },
      {
        role: 'Sales Specialist',
        company: 'Akhzol EDU, JuzEnglish, Qalan.kz',
        period: '2023 – 2024',
        points: [],
      },
    ],
  },
  projects: {
    title: 'Projects',
    items: {
      digitalInclusion: {
        name: 'Digital Inclusion',
        tag: 'Almaty City Akimat',
        text: 'Collecting and displaying geodata on city infrastructure: interactive maps, object cards and efficient loading of large datasets.',
      },
      eldukeni: {
        name: 'Eldukeni',
        tag: 'Delivery & marketplace',
        text: 'Mapbox maps, A* routing, LiveKit calls and chat, Airba Pay payments.',
      },
      elseller: {
        name: 'ElSeller',
        tag: 'B2B e-commerce',
        text: 'App for sellers: catalogue, warehouse and stock, payments, vendor account.',
      },
      freeFood: {
        name: 'Free Food Delivery',
        tag: 'Almaty City Akimat',
        text: 'Free meals from restaurants delivered to city residents: map, search, cart, chat.',
      },
      jetoo: {
        name: 'Jetoo Mobile',
        tag: 'Education',
        text: "Platform for master's admissions: courses, career guidance, blogs; React admin panel.",
      },
      qmed: {
        name: 'qMed AI',
        tag: 'Healthcare',
        text: 'Patient monitoring and early risk detection with an AI agent and push notifications.',
      },
      talaply: {
        name: 'Talaply',
        tag: 'EdTech · UNT prep',
        text: 'Mobile app and LMS: courses, tests, exam simulator, adaptive practice, subscriptions.',
      },
      qalan: {
        name: 'Qalan.kz',
        tag: 'Education',
        text: 'WebView module, real-time student–mentor chat, data delivery to CRM.',
      },
      master: {
        name: 'Master.kg',
        tag: 'Job search',
        text: 'Job catalogue, applications, real-time chat, REST and GraphQL integrations.',
      },
      bdplant: {
        name: 'BdPlant',
        tag: 'Web · geodata',
        text: 'Green-space inventory on an interactive map with search, filters, import and export.',
      },
      plantest: {
        name: 'PlantEst.kz',
        tag: 'West Kazakhstan',
        text: 'Moved a legacy FoxPro/DBF system to a modern web stack and Firebase.',
      },
    },
  },
  skills: {
    title: 'Skills',
    groups: {
      mobile: 'Mobile development',
      backend: 'Backend integrations',
      maps: 'Maps & geolocation',
      realtime: 'Real-time',
      payments: 'Payments',
      ai: 'AI & analytics',
      languages: 'Programming languages',
      web: 'Frontend',
      devops: 'DevOps & tools',
    },
  },
  education: {
    title: 'Education',
    university: 'Kazakh-British Technical University (KBTU)',
    degree: "Bachelor's, Information Systems",
    period: '2023 – present',
    schoolTitle: 'School',
    school: 'Makanshy Secondary School',
    schoolPlace: 'Abai Region',
    achievementsTitle: 'School achievements',
    achievements: ['Abai Region champion in computer science'],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Kazakh', level: 'native' },
      { name: 'Russian', level: 'C1' },
      { name: 'English', level: 'C1' },
    ],
  },
  interests: {
    title: 'Interests & activities',
    items: [
      { label: 'Sport', title: 'Boxing', text: 'I am into boxing.' },
      {
        label: 'Extracurricular',
        title: 'UR school',
        text: 'Co-founder and Commercial Director.',
      },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'Open to interesting projects and collaboration. Email me or use the form — it opens your mail app.',
    nameLabel: 'Name',
    messageLabel: 'Message',
    required: 'required',
    sent: 'Your mail app should open now. If it did not, write to',
    send: 'Send',
    subject: 'Message from the website',
    errors: {
      nameRequired: 'Please enter your name',
      messageRequired: 'Please write a message',
      tooLong: 'The message is too long — please shorten it',
    },
  },
  footer: {
    rights: 'Bekzhan Mauken',
    top: 'Back to top',
  },
};
