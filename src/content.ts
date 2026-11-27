export type Language = 'es' | 'en'
export type Localized = Record<Language, string>
export type Category = 'ai' | 'data' | 'iot'

export const github = 'https://github.com/Cesarapcho'
export const site = 'https://cesarapcho.github.io'
export const fullName = 'César Alejandro Aarón Apcho Meneses'
export const university = 'Universidad Peruana Cayetano Heredia'
export const profile = {
  es: 'Desarrollo proyectos académicos de ciencia de datos, inteligencia artificial y prototipado en la UPCH.',
  en: 'I build academic projects in data science, artificial intelligence and prototyping at UPCH.',
}

export const categories: Record<Category, Localized> = {
  ai: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
  data: { es: 'Datos', en: 'Data' },
  iot: { es: 'Sensores e IoT', en: 'Sensors & IoT' },
}

export const projects = [
  {
    id: 'ligura', year: '2026-II', categories: ['ai', 'iot'],
    title: { es: 'LIGURA', en: 'LIGURA' },
    context: { es: 'Proyecto Integrador · UPCH', en: 'Capstone project · UPCH' },
    summary: {
      es: 'Prototipo en equipo que combina señales acústicas y masa para evaluar el interior de la granadilla.',
      en: 'A team prototype that combines acoustic signals and mass to assess the inside of passion fruit.',
    },
    detail: {
      es: 'El proyecto documenta un sistema de sensado no destructivo con ESP32-S3 y procesamiento de señales. Mi rol registrado fue liderazgo del equipo y electrónica.',
      en: 'The project documents a non-destructive sensing system with an ESP32-S3 and signal processing. My documented roles were team lead and electronics.',
    },
    tags: ['ESP32-S3', 'DSP', 'Machine learning'],
    source: github + '/PI_Equipo_03',
  },
  {
    id: 'supply', year: '2026-II', categories: ['ai'],
    title: { es: 'Abastecimiento de suero', en: 'Saline supply planning' },
    context: { es: 'Machine Learning · UPCH', en: 'Machine Learning · UPCH' },
    summary: {
      es: 'Simulación de reabastecimiento con inventario limitado. Compara búsqueda exhaustiva, A* y Hill Climbing.',
      en: 'A replenishment simulation with limited stock that compares exhaustive search, A* and hill climbing.',
    },
    detail: {
      es: 'El notebook modela un escenario académico en Luricocha, Ayacucho, con prioridades de demanda y costos de traslado. Incluye una guía web para explorar el problema.',
      en: 'The notebook models an academic scenario in Luricocha, Ayacucho, with demand priorities and transport costs. An interactive guide explains the problem.',
    },
    tags: ['Python', 'A*', 'Jupyter'],
    source: github + '/Machine_Learning/tree/main/Challenge_1',
    demo: site + '/Machine_Learning/Challenge_1/web/',
  },
  {
    id: 'health', year: '2026-II', categories: ['data', 'ai'],
    title: { es: 'Neumonía infantil en el Perú', en: 'Childhood pneumonia in Peru' },
    context: { es: 'Machine Learning · UPCH', en: 'Machine Learning · UPCH' },
    summary: {
      es: 'Visualización de tendencias en datos históricos del MINSA mediante regresión lineal y un recorrido conceptual con BFS.',
      en: 'A visualization of trends in historical Ministry of Health data using linear regression and a conceptual BFS walkthrough.',
    },
    detail: {
      es: 'El análisis usa NumPy y scikit-learn. La extrapolación es ilustrativa y el recorrido BFS representa una secuencia conceptual de acciones.',
      en: 'The analysis uses NumPy and scikit-learn. The extrapolation is illustrative and the BFS walkthrough represents a conceptual sequence of actions.',
    },
    tags: ['scikit-learn', 'NumPy', 'BFS'],
    source: github + '/Machine_Learning/tree/main/Challenge_2',
    demo: site + '/Machine_Learning/Challenge_2/web/',
  },
  {
    id: 'air', year: '2025-II', categories: ['iot', 'data'],
    title: { es: 'Monitoreo de calidad del aire', en: 'Air quality monitoring' },
    context: { es: 'Fundamentos de Diseño · UPCH', en: 'Design Fundamentals · UPCH' },
    summary: {
      es: 'Proyecto grupal de diseño para monitorear la calidad del aire en Lima, con un rol documentado en programación y electrónica.',
      en: 'A group design project on air quality monitoring in Lima, with a documented programming and electronics role.',
    },
    detail: {
      es: 'El Equipo 9 documenta el planteamiento del problema, el diseño y el desarrollo del prototipo para observar variables ambientales.',
      en: 'Team 9 documents the problem, design and prototype development for observing environmental variables.',
    },
    tags: ['C++', 'Sensores', 'Prototipado'],
    source: github + '/Grupo_9_Fundamentos_de_Disenio',
  },
] satisfies Array<{
  id: string; year: string; categories: Category[]; title: Localized; context: Localized;
  summary: Localized; detail: Localized; tags: string[]; source: string; demo?: string;
}>

export const skills = [
  {
    id: 'data', label: { es: 'Análisis de datos', en: 'Data analysis' },
    summary: {
      es: 'Exploración, modelado y comunicación de resultados con notebooks reproducibles.',
      en: 'Exploration, modeling and communication of results through reproducible notebooks.',
    },
    tools: ['Python', 'Jupyter', 'NumPy', 'scikit-learn'],
    evidence: ['health', 'supply'],
  },
  {
    id: 'ai', label: { es: 'IA y optimización', en: 'AI & optimization' },
    summary: {
      es: 'Formulación de problemas como espacios de estados, comparación de búsquedas y regresión supervisada.',
      en: 'Formulating state-space problems, comparing search methods and applying supervised regression.',
    },
    tools: ['A*', 'BFS', 'Hill Climbing', 'Linear regression'],
    evidence: ['supply', 'health'],
  },
  {
    id: 'iot', label: { es: 'Electrónica y señales', en: 'Electronics & signals' },
    summary: {
      es: 'Trabajo en equipo con sensores, programación, electrónica y procesamiento de señales en prototipos.',
      en: 'Team projects involving sensors, programming, electronics and signal processing in prototypes.',
    },
    tools: ['ESP32-S3', 'DSP', 'C++'],
    evidence: ['ligura', 'air'],
  },
]

export const timeline = [
  {
    id: 'ligura',
    title: { es: 'Proyecto Integrador · LIGURA', en: 'Capstone project · LIGURA' },
    detail: {
      es: 'Liderazgo del Equipo 03 y trabajo en electrónica para el prototipo de evaluación no destructiva de granadilla.',
      en: 'Team 03 leadership and electronics work for the non-destructive passion fruit assessment prototype.',
    },
  },
  {
    id: 'supply',
    title: { es: 'Curso de Machine Learning', en: 'Machine Learning course' },
    detail: {
      es: 'Retos académicos sobre búsqueda, optimización y análisis de series históricas de salud pública.',
      en: 'Course challenges in search, optimization and the analysis of historical public health data.',
    },
  },
  {
    id: 'air',
    title: { es: 'Fundamentos de Diseño · Equipo 9', en: 'Design Fundamentals · Team 9' },
    detail: {
      es: 'Programación y electrónica en un proyecto grupal de monitoreo de calidad del aire.',
      en: 'Programming and electronics in a team project on air quality monitoring.',
    },
  },
]

// Only credentials with a public verification URL belong here.
export const certifications: Array<{
  name: Localized; issuer: string; date: string; url: string;
}> = []

export const copy = {
  es: {
    skip: 'Saltar al contenido', home: 'Inicio', navigation: 'Navegación principal',
    menu: 'Menú', projects: 'Proyectos', skills: 'Habilidades', timeline: 'Trayectoria',
    contact: 'Contacto', focus: 'Ciencia de datos e IA', pdf: 'Descargar CV',
    recruiter: 'Modo reclutador', portfolio: 'Volver al portafolio',
    theme: 'Cambiar a tema claro', dark: 'Cambiar a tema oscuro', language: 'Cambiar a inglés',
    explore: 'Explorar proyectos', selected: 'Proyectos académicos',
    filters: 'Filtrar proyectos', all: 'Todos', count: 'proyectos',
    source: 'Repositorio', demo: 'Ver demo', evidence: 'Evidencia del proyecto',
    details: 'Detalles del proyecto', skillsTitle: 'Habilidades aplicadas',
    skillGroups: 'Áreas de habilidad', evidenceTitle: 'Proyectos relacionados',
    academic: 'Trayectoria académica', education: 'Ingeniería Informática',
    certs: 'Certificaciones', certEmpty: 'Pendiente de enlaces públicos de verificación.',
    verify: 'Verificar credencial', github: 'Actividad en GitHub',
    githubLink: 'Ver perfil en GitHub', repoCount: 'Repositorios públicos',
    followers: 'Seguidores', following: 'Siguiendo',
    snapshot: 'Último registro verificado del 27 nov 2026', live: 'Datos públicos de GitHub',
    command: 'Comando', enterCommand: 'Escribe un comando', execute: 'Ejecutar',
    terminal: 'Terminal del portafolio', terminalIntro: 'Escribe help para ver los comandos.',
    terminalUnknown: 'Comando desconocido. Escribe help para ver los disponibles.',
    terminalNoContact: 'Canal profesional público', terminalHistory: 'Historial de la terminal',
    noEmail: 'Correo profesional pendiente de publicación.',
    summary: 'Resumen académico', work: 'Proyectos y aportes', period: 'Periodo académico',
    site: 'Portafolio interactivo', back: 'Volver arriba',
  },
  en: {
    skip: 'Skip to content', home: 'Home', navigation: 'Main navigation',
    menu: 'Menu', projects: 'Projects', skills: 'Skills', timeline: 'Timeline',
    contact: 'Contact', focus: 'Data science & AI', pdf: 'Download CV',
    recruiter: 'Recruiter mode', portfolio: 'Back to portfolio',
    theme: 'Switch to light theme', dark: 'Switch to dark theme', language: 'Switch to Spanish',
    explore: 'Explore projects', selected: 'Academic projects',
    filters: 'Filter projects', all: 'All', count: 'projects',
    source: 'Repository', demo: 'View demo', evidence: 'Project evidence',
    details: 'Project details', skillsTitle: 'Applied skills',
    skillGroups: 'Skill areas', evidenceTitle: 'Related projects',
    academic: 'Academic timeline', education: 'Computer Engineering',
    certs: 'Certifications', certEmpty: 'Public verification links are pending.',
    verify: 'Verify credential', github: 'GitHub activity',
    githubLink: 'View GitHub profile', repoCount: 'Public repositories',
    followers: 'Followers', following: 'Following',
    snapshot: 'Last verified snapshot, Nov 27, 2026', live: 'Public GitHub data',
    command: 'Command', enterCommand: 'Enter a command', execute: 'Run',
    terminal: 'Portfolio terminal', terminalIntro: 'Type help to see available commands.',
    terminalUnknown: 'Unknown command. Type help to see available commands.',
    terminalNoContact: 'Public professional profile', terminalHistory: 'Terminal history',
    noEmail: 'Professional email pending publication.',
    summary: 'Academic summary', work: 'Projects and contributions', period: 'Academic term',
    site: 'Interactive portfolio', back: 'Back to top',
  },
}

export function projectById(id: string) {
  return projects.find((project) => project.id === id)!
}
