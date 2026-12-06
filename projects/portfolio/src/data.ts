// Language-independent data: tech names, links, contact.
// Everything here comes from the owner's resume.

export const CONTACT_EMAIL = 'maukenovbekzan@gmail.com';
export const GITHUB_URL = 'https://github.com/Bekzhanym';

export type ProjectId =
  | 'digitalInclusion'
  | 'eldukeni'
  | 'elseller'
  | 'freeFood'
  | 'jetoo'
  | 'qmed'
  | 'talaply'
  | 'qalan'
  | 'master'
  | 'bdplant'
  | 'plantest';

export const PROJECT_STACK: Record<ProjectId, string[]> = {
  digitalInclusion: ['Flutter', 'BLoC', 'Clean Architecture', 'Yandex Maps', 'Google Maps'],
  eldukeni: ['Flutter', 'BLoC', 'Mapbox', 'WebSocket', 'LiveKit', 'Airba Pay', 'A*'],
  elseller: ['Flutter', 'BLoC', 'REST API', 'Clean Architecture'],
  freeFood: ['Flutter', 'BLoC', 'REST API', 'Yandex Maps'],
  jetoo: ['Flutter', 'Firebase', 'React'],
  qmed: ['Flutter', 'REST API', 'AI Agents', 'Push'],
  talaply: ['Flutter', 'Firebase', 'FastAPI', 'PostgreSQL', 'Docker'],
  qalan: ['Flutter', 'WebView', 'WebSocket', 'CRM'],
  master: ['Flutter', 'REST', 'GraphQL', 'WebSocket', 'BLoC'],
  bdplant: ['React', 'TypeScript', 'Vite', 'Firebase', 'Maps API'],
  plantest: ['React', 'TypeScript', 'Firebase', 'FoxPro/DBF'],
};

export type SkillGroupId =
  | 'mobile'
  | 'backend'
  | 'maps'
  | 'realtime'
  | 'payments'
  | 'ai'
  | 'languages'
  | 'web'
  | 'devops';

export const SKILLS: Record<SkillGroupId, string[]> = {
  mobile: ['Flutter', 'Dart', 'BLoC', 'Cubit', 'Provider', 'Clean Architecture', 'SOLID', 'Hive', 'Method Channels', 'App Store', 'Google Play'],
  backend: ['REST API', 'GraphQL', 'WebSocket', 'Firebase Auth', 'JWT', 'FastAPI'],
  maps: ['Mapbox SDK', 'Yandex Maps SDK', 'Google Maps SDK', 'Geolocation', 'A*'],
  realtime: ['WebSocket', 'LiveKit', 'VoIP', 'P2P', 'Streams'],
  payments: ['Airba Pay', 'ERPPay', 'In-app purchases', 'Subscriptions'],
  ai: ['LLM', 'AI Agents', 'Google Analytics', 'Firebase Analytics'],
  languages: ['Dart', 'Python', 'JavaScript', 'TypeScript', 'C++'],
  web: ['React', 'TypeScript', 'TailwindCSS', 'Vite'],
  devops: ['Docker', 'CI/CD', 'PostgreSQL', 'Firestore', 'Git', 'Figma'],
};
