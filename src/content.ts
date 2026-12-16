export type Language = 'es' | 'en'
export type Localized = Record<Language, string>
export type Category = 'ai' | 'data' | 'iot' | 'software'

export const github = 'https://github.com/Cesarapcho'
export const site = 'https://cesarapcho.github.io'
export const fullName = 'César Alejandro Aarón Apcho Meneses'
export const university = 'Universidad Peruana Cayetano Heredia'
export const degreePlan = {
  label: { es: 'Plan de estudios 2024 (UPCH)', en: '2024 curriculum (UPCH)' },
  progress: { es: 'Plan 2024 · 6.º ciclo concluido', en: '2024 curriculum · 6th term completed' },
  source: 'https://drive.google.com/file/d/1ZMWsnPJFGXOzAncEvUl0MBbzl-AKyoLZ/view',
}
export const profile = {
  es: 'Desarrollo proyectos académicos de ciencia de datos, aprendizaje automático, desarrollo de software y prototipado en la UPCH.',
  en: 'I build academic projects in data science, machine learning, software development and prototyping at UPCH.',
}

export const categories: Record<Category, Localized> = {
  ai: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
  data: { es: 'Datos', en: 'Data' },
  iot: { es: 'Sensores e IoT', en: 'Sensors & IoT' },
  software: { es: 'Desarrollo de software', en: 'Software development' },
}

type Project = {
  id: string; year: string; categories: Category[]; title: Localized; context: Localized;
  summary: Localized; detail: Localized; contribution?: Localized; tags: string[]; source?: string; demo?: string;
}

export const projects: Project[] = [
  {
    "id": "dia-care",
    "year": "2026-II",
    "categories": [
      "ai",
      "data",
      "software"
    ],
    "title": {
      "es": "DIA Care",
      "en": "DIA Care"
    },
    "context": {
      "es": "Machine Learning · UPCH",
      "en": "Machine Learning · UPCH"
    },
    "summary": {
      "es": "Aplicación académica para explorar perfiles en un conjunto de 100 000 registros sobre diabetes. Los grupos son exploratorios, no categorías clínicas.",
      "en": "An academic app for exploring profiles in a dataset of 100,000 diabetes-related records. The groups are exploratory, not clinical categories."
    },
    "contribution": {
      "es": "Preparé los datos e implementé una comparación reproducible de K-Means y Ward en 12 configuraciones. También mejoré el flujo de importación y comparación de perfiles en Next.js.",
      "en": "I prepared the data and implemented a reproducible comparison of K-Means and Ward clustering across 12 configurations. I also improved the import and profile comparison flow in Next.js."
    },
    "tags": [
      "Python",
      "scikit-learn",
      "Next.js",
      "FastAPI"
    ],
    "detail": {
      "es": "Preparé los datos e implementé una comparación reproducible de K-Means y Ward en 12 configuraciones. También mejoré el flujo de importación y comparación de perfiles en Next.js.",
      "en": "I prepared the data and implemented a reproducible comparison of K-Means and Ward clustering across 12 configurations. I also improved the import and profile comparison flow in Next.js."
    }
  },
  {
    "id": "challenge-3",
    "year": "2026-II",
    "categories": [
      "ai",
      "data"
    ],
    "title": {
      "es": "PCam Vision · Challenge 3",
      "en": "PCam Vision · Challenge 3"
    },
    "context": {
      "es": "Machine Learning · UPCH",
      "en": "Machine Learning · UPCH"
    },
    "summary": {
      "es": "Proyecto en equipo de clasificación supervisada de imágenes histopatológicas con redes convolucionales, presentado en Kaggle.",
      "en": "A team project on supervised classification of histopathology images with convolutional neural networks, submitted to Kaggle."
    },
    "contribution": {
      "es": "Me encargué de explorar y preparar los datos, y documenté los archivos, variables y flujo de carga.",
      "en": "I worked on data exploration and preparation and documented the files, variables and loading workflow."
    },
    "tags": [
      "Python",
      "CNN",
      "Kaggle"
    ],
    "source": "https://github.com/pao25-ing/Challenge3-MachineLearning",
    "demo": "https://pao25-ing.github.io/Challenge3-MachineLearning/",
    "detail": {
      "es": "Me encargué de explorar y preparar los datos, y documenté los archivos, variables y flujo de carga.",
      "en": "I worked on data exploration and preparation and documented the files, variables and loading workflow."
    }
  },
  {
    "id": "kallpacoer",
    "year": "2026",
    "categories": [
      "ai",
      "data"
    ],
    "title": {
      "es": "KallpaCOER",
      "en": "KallpaCOER"
    },
    "context": {
      "es": "Equipo IAlaMichi · Hackathon IA PUCP 2026",
      "en": "IAlaMichi team · PUCP AI Hackathon 2026"
    },
    "summary": {
      "es": "Proyecto de equipo que estima variables meteorológicas a escala local en Áncash, comparando un pronóstico de 27 km con mapas de 3 km.",
      "en": "A team project estimating local weather variables in Áncash, comparing a 27 km forecast with 3 km maps."
    },
    "contribution": {
      "es": "Participé en IAlaMichi y trabajé en la presentación audiovisual que explica la comparación de mapas y el uso del visor en Yungay.",
      "en": "I participated as a member of IAlaMichi and worked on the audiovisual presentation explaining the map comparison and how to use the viewer in Yungay."
    },
    "tags": [
      "Meteorología",
      "Visor 3D"
    ],
    "source": "https://github.com/dariohuerta84/IAlaMichi-PUCP",
    "detail": {
      "es": "Participé en IAlaMichi y trabajé en la presentación audiovisual que explica la comparación de mapas y el uso del visor en Yungay.",
      "en": "I participated as a member of IAlaMichi and worked on the audiovisual presentation explaining the map comparison and how to use the viewer in Yungay."
    }
  },
  {
    "id": "alesar",
    "year": "2026-II",
    "categories": [
      "software"
    ],
    "title": {
      "es": "ALESAR",
      "en": "ALESAR"
    },
    "context": {
      "es": "Ingeniería de Software · UPCH",
      "en": "Software Engineering · UPCH"
    },
    "summary": {
      "es": "Sistema de pedidos para restaurante que conecta los flujos de cliente, cocina y despacho.",
      "en": "A restaurant ordering system connecting customer, kitchen and dispatch workflows."
    },
    "contribution": {
      "es": "Colaboré en el desarrollo por sprints y en la preparación de la demo de los flujos del sistema.",
      "en": "I collaborated on sprint-based development and prepared the demo of the system workflows."
    },
    "tags": [
      "PostgreSQL",
      "GitHub Projects",
      "Scrum"
    ],
    "detail": {
      "es": "Colaboré en el desarrollo por sprints y en la preparación de la demo de los flujos del sistema.",
      "en": "I collaborated on sprint-based development and prepared the demo of the system workflows."
    }
  },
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
    demo: 'https://youtu.be/4uk9VYtpU64',
    contribution: { es: 'Lideré el Equipo 03 y trabajé en la electrónica del prototipo.', en: 'I led Team 03 and worked on the prototype electronics.' },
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
]

type SkillGroup = {
  id: string
  label: Localized
  summary: Localized
  tools: Array<string | Localized>
  courses: Localized
  evidence?: Array<string | { title: Localized; source: string }>
}

export function skillTerm(term: string | Localized, lang: Language) {
  return typeof term === 'string' ? term : term[lang]
}

export const skills: SkillGroup[] = [
  {
    id: 'data', label: { es: 'Análisis y visualización de datos', en: 'Data analysis & visualization' },
    summary: {
      es: 'Preparación y exploración de datos con Python, análisis de tendencias y visualización de resultados en notebooks.',
      en: 'Preparing and exploring data with Python, analyzing trends and visualizing results in notebooks.',
    },
    tools: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    courses: { es: 'Programación para Ciencia de Datos · Machine Learning', en: 'Programming for Data Science · Machine Learning' },
    evidence: ['dia-care', 'challenge-3', 'health'],
  },
  {
    id: 'ai', label: { es: 'IA y optimización', en: 'AI & optimization' },
    summary: {
      es: 'Formulación de problemas como espacios de estados, comparación de búsquedas y regresión supervisada.',
      en: 'Formulating state-space problems, comparing search methods and applying supervised regression.',
    },
    tools: ['scikit-learn', 'K-Means', 'Ward', 'A*', 'BFS', 'Hill Climbing', { es: 'Regresión lineal', en: 'Linear regression' }],
    courses: { es: 'Machine Learning', en: 'Machine Learning' },
    evidence: ['dia-care', 'challenge-3', 'supply', 'health'],
  },
  {
    id: 'db', label: { es: 'Bases de datos', en: 'Databases' },
    summary: {
      es: 'Diseño de esquemas relacionales y consultas SQL en PostgreSQL y MySQL.',
      en: 'Designing relational schemas and writing SQL queries in PostgreSQL and MySQL.',
    },
    tools: ['SQL', 'PostgreSQL', 'MySQL', { es: 'Modelado relacional', en: 'Relational modeling' }],
    courses: { es: 'Bases de Datos I y II · Sistemas de Información', en: 'Databases I and II · Information Systems' },
  },
  {
    id: 'software', label: { es: 'Desarrollo web y colaboración', en: 'Web development & collaboration' },
    summary: { es: 'Desarrollo de aplicaciones académicas y trabajo en equipo por sprints.', en: 'Academic application development and sprint-based collaboration.' },
    tools: ['Next.js', 'React', 'FastAPI', 'Git/GitHub', 'Scrum'],
    courses: { es: 'Ingeniería de Software', en: 'Software Engineering' },
    evidence: ['dia-care', 'alesar'],
  },
  {
    id: 'programming', label: { es: 'Programación y algoritmos', en: 'Programming & algorithms' },
    summary: {
      es: 'Programación orientada a objetos y resolución de problemas con estructuras de datos. Implementación de colas de prioridad y montículos binarios.',
      en: 'Object-oriented programming and problem solving with data structures, including priority queues and binary heaps.',
    },
    tools: ['Java', 'C++', 'Python', { es: 'POO', en: 'OOP' }, { es: 'Colas de prioridad', en: 'Priority queues' }, { es: 'Montículos binarios', en: 'Binary heaps' }],
    courses: {
      es: 'Fundamentos de Programación · Paradigmas de Lenguajes de Programación · Programación Orientada a Objetos · Algoritmos y Estructura de Datos · Análisis y Diseño de Algoritmos',
      en: 'Programming Fundamentals · Programming Language Paradigms · Object-Oriented Programming · Algorithms and Data Structures · Algorithm Analysis and Design',
    },
    evidence: [{
      title: { es: 'Colas de prioridad', en: 'Priority queues' },
      source: github + '/PresentacionPriorityQueue/blob/main/Presentacion/app.py',
    }],
  },
  {
    id: 'systems', label: { es: 'Sistemas operativos y arquitectura', en: 'Operating systems & architecture' },
    summary: {
      es: 'Uso de Linux y simulación en equipo de algoritmos de planificación de CPU. Comparación de estrategias con métricas, diagramas de Gantt y visualizaciones.',
      en: 'Using Linux and simulating CPU scheduling algorithms as a team, comparing strategies with metrics, Gantt charts and visualizations.',
    },
    tools: ['Linux', 'FCFS', 'SJF', 'Round Robin', { es: 'Planificación por prioridades', en: 'Priority scheduling' }],
    courses: { es: 'Sistemas Operativos · Organización y Arquitectura de Computadores', en: 'Operating Systems · Computer Organization and Architecture' },
    evidence: [{
      title: { es: 'Simulador de planificación de CPU', en: 'CPU scheduling simulator' },
      source: github + '/Trabajo-Final-Sistemas-Operativos',
    }],
  },
  {
    id: 'networks', label: { es: 'Redes informáticas', en: 'Computer networking' },
    summary: {
      es: 'Fundamentos de redes, conectividad y comunicación entre sistemas.',
      en: 'Foundations of networking, connectivity and communication between systems.',
    },
    courses: { es: 'Networking & Cloud Computing · 6.º ciclo', en: 'Networking & Cloud Computing · 6th term' },
    tools: [{ es: 'Conectividad', en: 'Connectivity' }, { es: 'Fundamentos de redes', en: 'Networking fundamentals' }],
  },
  {
    id: 'math', label: { es: 'Matemáticas y estadística', en: 'Mathematics & statistics' },
    summary: {
      es: 'Bases matemáticas de ingeniería para trabajar con modelos, razonamiento lógico y análisis cuantitativo.',
      en: 'Engineering mathematics foundations for working with models, logical reasoning and quantitative analysis.',
    },
    tools: [
      { es: 'Álgebra matricial', en: 'Matrix algebra' },
      { es: 'Cálculo diferencial, integral y vectorial', en: 'Differential, integral and vector calculus' },
      { es: 'Estructuras discretas', en: 'Discrete structures' },
      { es: 'Probabilidad y estadística', en: 'Probability and statistics' },
    ],
    courses: {
      es: 'Álgebra Matricial y Geometría Analítica · Cálculo para Ingeniería · Estructuras Discretas I y II · Estadística y Probabilidades para Ingeniería',
      en: 'Matrix Algebra and Analytic Geometry · Engineering Calculus · Discrete Structures I and II · Engineering Statistics and Probability',
    },
  },
  {
    id: 'iot', label: { es: 'Electrónica y señales', en: 'Electronics & signals' },
    summary: {
      es: 'Trabajo en equipo con sensores, programación, electrónica y procesamiento de señales en prototipos.',
      en: 'Team projects involving sensors, programming, electronics and signal processing in prototypes.',
    },
    tools: ['ESP32-S3', 'DSP', 'C++', { es: 'Sensores y prototipado', en: 'Sensors and prototyping' }],
    courses: { es: 'Fundamentos de Diseño · Proyecto Integrador', en: 'Design Fundamentals · Capstone Project' },
    evidence: ['ligura', 'air'],
  },
  {
    id: 'design', label: { es: 'Diseño y documentación técnica', en: 'Design & technical documentation' },
    summary: {
      es: 'Planteamiento de problemas, documentación técnica con diagramas y trabajo colaborativo en proyectos. Liderazgo de equipo documentado en LIGURA.',
      en: 'Problem framing, technical documentation with diagrams and collaborative project work. Documented team leadership in LIGURA.',
    },
    tools: ['UML', { es: 'Diagramas de flujo', en: 'Flowcharts' }, { es: 'Documentación técnica y trabajo en equipo', en: 'Technical documentation and teamwork' }],
    courses: {
      es: 'Fundamentos de Diseño · Human-Centered Design · Sistemas Operativos · Ingeniería de Software · Proyecto Integrador',
      en: 'Design Fundamentals · Human-Centered Design · Operating Systems · Software Engineering · Capstone Project',
    },
    evidence: ['ligura', {
      title: { es: 'Documentación del simulador de CPU', en: 'CPU simulator documentation' },
      source: github + '/Trabajo-Final-Sistemas-Operativos',
    }],
  },
]

export const timeline = [
  { id: 'dia-care', title: { es: 'Machine Learning · DIA Care', en: 'Machine Learning · DIA Care' }, detail: projects[0].detail },
  { id: 'kallpacoer', title: { es: 'Hackathon IA PUCP · KallpaCOER', en: 'PUCP AI Hackathon · KallpaCOER' }, detail: projects[2].detail },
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
    pauseAmbient: 'Pausar animación', resumeAmbient: 'Reanudar animación',
    explore: 'Explorar proyectos', selected: 'Proyectos académicos',
    filters: 'Filtrar proyectos', all: 'Todos', count: 'proyectos',
    source: 'Repositorio', demo: 'Ver demo', evidence: 'Evidencia del proyecto',
    details: 'Detalles del proyecto', skillsTitle: 'Habilidades y formación',
    skillGroups: 'Áreas de habilidad', evidenceTitle: 'Proyectos relacionados', courses: 'Cursos relacionados',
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
    pauseAmbient: 'Pause animation', resumeAmbient: 'Resume animation',
    explore: 'Explore projects', selected: 'Academic projects',
    filters: 'Filter projects', all: 'All', count: 'projects',
    source: 'Repository', demo: 'View demo', evidence: 'Project evidence',
    details: 'Project details', skillsTitle: 'Skills & coursework',
    skillGroups: 'Skill areas', evidenceTitle: 'Related projects', courses: 'Related courses',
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
