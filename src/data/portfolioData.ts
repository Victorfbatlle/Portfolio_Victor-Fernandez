import dbSchemaImg from '../assets/images/project_database_schema_1795797367560.jpg';
import phpWebImg from '../assets/images/project_php_web_app_1795797368570.jpg';

export type ProjectCategory = 'all' | 'networks' | 'systems' | 'security' | 'database' | 'web';

export interface ProjectDocument {
  label: string;
  url: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: 'Completado' | 'En proceso';
  collaborators: string;
  year: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  visualType: 'topology-image' | 'ad-blueprint' | 'crypto-pipeline' | 'photo';
  featured: boolean;
  stack: string[];
  specs: ProjectSpec[];
  context: string;
  highlights: string[];
  outcome: string;
  documents?: ProjectDocument[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
  detail: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const PROFILE = {
  name: 'Víctor Fernández',
  role: 'Estudiante de Administración de Sistemas (ASIX)',
  city: 'Barcelona',
  phone: '610 16 82 10',
  phoneHref: '+34610168210',
  email: 'victorfbatlle@gmail.com',
  githubUrl: 'https://github.com/Victorfbatlle',
  githubHandle: 'github.com/Victorfbatlle',
  linkedinUrl: 'https://www.linkedin.com/in/victor-fernandez-2b87463a0/',
  linkedinHandle: 'linkedin.com/in/victor-fernandez-2b87463a0',
  cvPdfUrl: '/assets/aistudio/CV_Victor_Fernandez_307eed9f.pdf',
  headline: 'Infraestructuras de red, sistemas empresariales y seguridad con enfoque práctico.',
  lead: 'Estudiante de 2.º curso del CFGS de Administración de Sistemas Informáticos en Red (ASIX) con base en Bachillerato Científico, enfocado en la administración de infraestructuras, redes y ciberseguridad. Proyecto final orientado a la detección y prevención de amenazas mediante inteligencia artificial.',
  aboutParagraphs: [
    'Estudiante de 2.º curso del CFGS de Administración de Sistemas Informáticos en Red (ASIX) con base en Bachillerato Científico, enfocado en la administración de infraestructuras, redes y ciberseguridad. Proyecto final orientado a la detección y prevención de amenazas mediante inteligencia artificial.',
    'Perseverante, con facilidad de adaptación a entornos cambiantes y comunicación clara para aportar soluciones prácticas en equipos técnicos.',
  ],
};

export const HERO_METRICS = [
  {
    value: '05',
    label: 'Proyectos Técnicos',
    detail: 'Redes, Active Directory, OpenSSL, SQL y PHP',
  },
  {
    value: 'ASIX 2.º',
    label: 'Formación Actual',
    detail: 'CFGS en La Salle Gràcia',
  },
  {
    value: 'CCNA 1',
    label: 'Cisco Networking',
    detail: 'Introduction to Networks',
  },
  {
    value: 'BCN',
    label: 'Barcelona',
    detail: 'Infraestructuras, redes y ciberseguridad',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'redes-ipv4-ipv6',
    title: 'Red Corporativa Dual-Stack IPv4 e IPv6 con RIPv2 y Rutas Estáticas',
    category: 'networks',
    categoryLabel: 'Redes',
    status: 'Completado',
    collaborators: 'Héctor Heredia & Víctor Fernández',
    year: '2025 — 2026',
    summary:
      'Diseño, direccionamiento y verificación de una topología conjunta IPv4 (enrutamiento dinámico RIPv2) e IPv6 (rutas estáticas y direccionamiento /64), integrada mediante routers Cisco 2911 y 2901 de doble pila.',
    image: '/assets/aistudio/Captura_de_pantalla_2026-11-27_174656_4fd54a4d.png',
    imageAlt:
      'Topología de red Dual-Stack IPv4 e IPv6 en Cisco Packet Tracer con routers Cisco 2911 y 2901, switches y equipos cliente',
    visualType: 'topology-image',
    featured: true,
    stack: ['Cisco Packet Tracer', 'IPv4 + RIPv2', 'IPv6 Static Routing', 'Dual-Stack', 'Cisco 2911 / 2901'],
    specs: [
      { label: 'Protocolos', value: 'RIPv2 (IPv4) · Rutas Estáticas (IPv6)' },
      { label: 'Red Madre IPv6', value: '2016:AB:8::/45 (subredes B, C, D /64)' },
      { label: 'Routers Dual-Stack', value: 'Router0 (Cisco 2911) · Router2 (2901)' },
      { label: 'Verificación', value: '0% pérdida en pruebas ping IPv4 e IPv6' },
    ],
    context:
      'Práctica técnica de arquitectura de redes orientada a desplegar de forma simultánea infraestructuras IPv4 e IPv6 sobre una misma topología corporativa simulada, analizando mecanismos de transición (doble pila, túneles y NAT64/DNS64) y sumarización de prefijos IPv6.',
    highlights: [
      'Bloque IPv4 con asignación estática y protocolo dinámico RIPv2 (versión 2, no auto-summary e interfaces pasivas hacia LAN) interconectando las redes 10.0.0.0, 172.16.160.0/20, 192.168.3.0/24 y 3.3.3.4/30.',
      'Bloque IPv6 con activación global ipv6 unicast-routing, subredes 2016:AB:B::/64, 2016:AB:C::/64 y 2016:AB:D::/64 (resumen óptimo 2016:AB:8::/45) y rutas estáticas bidireccionales.',
      'Integración final en doble pila sustituyendo Router0 por un Cisco 2911 (3 puertos GigabitEthernet) para aislar conexiones entre Switch0, Switch1 y Router3, validado con pruebas ping de extremo a extremo sin pérdida de paquetes.',
    ],
    outcome:
      'Conectividad total verificada en ambos planos de red (PC0 ↔ PC1 en IPv6 y PC3/PC4 ↔ Server0 en IPv4) con tablas de enrutamiento limpias y documentación técnica completa.',
    documents: [
      {
        label: 'Memoria técnica IPv4 e IPv6 (PDF)',
        url: '/assets/aistudio/Practica_Xarxes_IPv4_IPv6_Hector_Heredia_Victor_Fernandez_cf43bb95.pdf',
      },
    ],
  },
  {
    id: 'casino-aureo-empresa',
    title: 'Casino Áureo — Infraestructura Empresarial y Active Directory',
    category: 'systems',
    categoryLabel: 'Sistemas',
    status: 'En proceso',
    collaborators: 'Héctor Heredia & Víctor Fernández',
    year: '2026 — Actualidad',
    summary:
      'Diseño e implantación en curso de la infraestructura TI para una empresa propia multi-sede de 200 trabajadores: dominio único Active Directory (aureo.local), jerarquía de UOs, metodología AGDLP, directivas GPO de seguridad y despliegue virtualizado en Oracle VirtualBox.',
    visualType: 'ad-blueprint',
    featured: true,
    stack: ['Windows Server 2022', 'Active Directory (AD DS)', 'Metodología AGDLP', 'GPOs & RGPD', 'Oracle VirtualBox'],
    specs: [
      { label: 'Dominio y Escala', value: 'aureo.local · 2 sedes · 200 empleados' },
      { label: 'Controladores', value: 'CA-DC01 & CA-DC02 (Replicación VPN)' },
      { label: 'Red Laboratorio', value: '172.20.10.4/28 · GW 172.20.10.1' },
      { label: 'Estado Actual', value: 'Fase de despliegue virtual en curso' },
    ],
    context:
      'Proyecto de creación de infraestructura empresarial para Casino Áureo, pasando de un modelo descentralizado en grupo de trabajo a un dominio centralizado Windows Server 2022 capaz de proteger datos financieros, CCTV, TPVs y ficheros de clientes bajo normativa RGPD.',
    highlights: [
      'Análisis y diseño organizativo (Fases Explorar e Idear): evaluación de AD DS frente a OpenLDAP/Samba AD, estructura de Unidades Organizativas por sede (Usuarios: Dirección, Administración, RRHH, Informática, Producción y Logística; Equipos: Oficina y Planta).',
      'Modelo de permisos y seguridad: aplicación estricta del principio de menor privilegio mediante AGDLP, unidades de red compartidas (P:, A:, R:, V:, T:, L:) y GPOs de contraseñas de 14+ caracteres, bloqueo USB en salas y auditoría de accesos.',
      'Despliegue en laboratorio Oracle VirtualBox (en proceso): levantamiento de máquinas virtuales CasinoAureo (Windows Server 2022), CA-PC01 y CA-PC02 (Windows 10 Pro) con direccionamiento estático TCP/IPv4 y resolución DNS hacia el controlador principal CA-DC01.',
    ],
    outcome:
      'Arquitectura lógica y física completamente diseñada; entorno virtual inicial desplegado y en fase activa de enlace al dominio aureo.local y creación de UOs y GPOs.',
    documents: [
      {
        label: 'Esquema Final Active Directory (PDF)',
        url: '/assets/aistudio/Esquema_Final_Hector_Heredia_y_Victor_Fernandez_fc6c16d4.pdf',
      },
      {
        label: 'Fases 2 y 3: Explorar e Idear (PDF)',
        url: '/assets/aistudio/Casino_Aureo_-_Fase_2_3_Hector_Herdedia_Victor_Fernandez_bb9c21af.pdf',
      },
      {
        label: 'Informe de Estado: Red y VirtualBox (PDF)',
        url: '/assets/aistudio/Informe_de_Estado_-_Configuraci_n_de_Clientes_y_Red__Casino__ureo__Victor_Fernandez_a311dfea.pdf',
      },
    ],
  },
  {
    id: 'criptografia-hibrida-openssl',
    title: 'Criptografía Híbrida y Firma Digital de Extremo a Extremo con OpenSSL',
    category: 'security',
    categoryLabel: 'Ciberseguridad',
    status: 'Completado',
    collaborators: 'Víctor Fernández · Entorno Linux / Debian',
    year: '2025 — 2026',
    summary:
      'Diseño, implementación y validación completa de un canal de comunicación segura sobre Linux con OpenSSL: cifrado simétrico AES-256-CBC (PBKDF2), intercambio de clave de sesión mediante RSA-2048 OAEP (SHA-256) y autenticación con firma digital RSA-PSS.',
    visualType: 'crypto-pipeline',
    featured: true,
    stack: ['OpenSSL CLI', 'AES-256-CBC + PBKDF2', 'RSA-2048 OAEP', 'SHA-256', 'Firma RSA-PSS'],
    specs: [
      { label: 'Cifrado Simétrico', value: 'AES-256-CBC con derivación PBKDF2' },
      { label: 'Cifrado Asimétrico', value: 'RSA-2048 · Padding OAEP (SHA-256)' },
      { label: 'Firma Digital', value: 'Hash SHA-256 · Esquema RSA-PSS (salt 32)' },
      { label: 'Validación Final', value: 'Descifrado íntegro y firma verificada' },
    ],
    context:
      'Práctica de seguridad aplicada enfocada en construir e interoperar un sistema completo de criptografía híbrida en terminal Linux, garantizando simultáneamente confidencialidad, integridad, autenticidad y no repudio entre emisor y receptor.',
    highlights: [
      'Generación del par de claves asimétricas RSA de 2048 bits con openssl genpkey y extracción de clave pública PEM para intercambio seguro entre interlocutores.',
      'Cifrado híbrido en fase de envío: generación de clave simétrica aleatoria de 256 bits (openssl rand), cifrado del mensaje con AES-256-CBC y PBKDF2, y encapsulado de la clave de sesión mediante RSA-OAEP con digest SHA-256.',
      'Generación del resumen criptográfico binario SHA-256 y firma digital con clave privada mediante esquema probabilístico RSA-PSS (rsa_pss_saltlen:32).',
      'Recepción y verificación final exitosa: descifrado de la clave simétrica con la clave privada local, recuperación íntegra del texto plano en AES-256-CBC y validación positiva de la firma digital mediante openssl pkeyutl -verify (Signature Verified Successfully).',
    ],
    outcome:
      'Flujo criptográfico completo ejecutado y verificado de principio a fin, confirmando el descifrado exacto del mensaje recibido y la autenticidad e integridad de la firma RSA-PSS del emisor.',
  },
  {
    id: 'base-datos-negocio',
    title: 'Arquitectura de Base de Datos para Negocio Real',
    category: 'database',
    categoryLabel: 'Bases de Datos',
    status: 'Completado',
    collaborators: 'Tutor: Jordi Cortes · Víctor Fernández',
    year: '2025 — 2026',
    summary:
      'Diseño integral de una base de datos relacional a partir de entrevistas reales con empresa: toma de requisitos, modelo entidad-relación, normalización, procedimientos almacenados, triggers y esquema final SQL.',
    image: dbSchemaImg,
    imageAlt: 'Servidores y bloques estructurados representando arquitectura de base de datos relacional',
    visualType: 'photo',
    featured: false,
    stack: ['Consultas SQL', 'Procedimientos y Triggers', 'Modelado E/R', 'Normalización 3FN'],
    specs: [
      { label: 'Modelado', value: 'Conceptual E/R + Relacional 3FN' },
      { label: 'Lógica BD', value: 'Consultas SQL, procedimientos y triggers' },
      { label: 'Origen', value: 'Entrevista directa con empresa real' },
      { label: 'Estado', value: 'Completado y documentado' },
    ],
    context:
      'Proyecto académico enfocado en trasladar necesidades operativas reales de una empresa a una estructura de datos íntegra, evitando redundancias y garantizando consistencia referencial.',
    highlights: [
      'Entrevista directa con el negocio para relevar flujos operativos, entidades principales y reglas de negocio.',
      'Construcción del modelo conceptual Entidad-Relación (E/R) y transformación al modelo relacional normalizado.',
      'Implementación de consultas SQL, procedimientos almacenados, triggers y restricciones de integridad referencial.',
    ],
    outcome:
      'Esquema relacional robusto y documentado que permite al negocio centralizar clientes, inventario y operaciones sin inconsistencias.',
  },
  {
    id: 'contador-reyes-php',
    title: 'Contador de Año Nuevo y Formulario en PHP',
    category: 'web',
    categoryLabel: 'Desarrollo Web',
    status: 'Completado',
    collaborators: 'Tutor: Francesc Constants · Víctor Fernández',
    year: '2025 — 2026',
    summary:
      'Aplicación web dinámica en PHP con cálculo temporal en servidor hasta Fin de Año y gestión interactiva de formularios para el envío y validación de peticiones a los Reyes Magos.',
    image: phpWebImg,
    imageAlt: 'Entorno de desarrollo web mostrando interfaz y código de aplicación en servidor PHP',
    visualType: 'photo',
    featured: false,
    stack: ['PHP', 'HTML5 Semántico', 'CSS3', 'Gestión de Formularios'],
    specs: [
      { label: 'Backend', value: 'PHP (Lógica temporal y formularios POST)' },
      { label: 'Frontend', value: 'HTML5 semántico y CSS3' },
      { label: 'Funcionalidad', value: 'Contador en vivo + envío de peticiones' },
      { label: 'Estado', value: 'Completado' },
    ],
    context:
      'Práctica de desarrollo del lado del servidor diseñada para combinar lógica temporal dinámica en PHP con la recepción segura y el procesamiento de datos enviados por el usuario.',
    highlights: [
      'Cálculo dinámico en servidor de días, horas, minutos y segundos restantes hasta Año Nuevo.',
      'Formulario web estructurado con métodos POST, saneamiento básico de entradas y respuesta personalizada al usuario.',
      'Separación clara entre lógica PHP, estructura semántica HTML5 y maquetación visual en CSS3.',
    ],
    outcome:
      'Aplicación web funcional con ejecución fluida en entorno servidor, validando el ciclo completo petición-respuesta HTTP.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'asix',
    degree: 'CFGS Administración de Sistemas Informáticos en Red (ASIX)',
    institution: 'La Salle Gràcia',
    period: '2.º curso (Actualidad)',
    focus:
      'Administración de infraestructuras Linux y Windows, redes, directorio activo, ciberseguridad y proyecto final orientado a detección de amenazas mediante IA.',
  },
  {
    id: 'bachillerato',
    degree: 'Bachillerato Científico',
    institution: 'La Salle Horta',
    period: 'Completado',
    focus: 'Base analítica en matemáticas, física y pensamiento lógico aplicado a la ingeniería.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'ccna1',
    title: 'CCNA 1: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    status: 'Certificación / Formación técnica',
  },
  {
    id: 'carne-b',
    title: 'Carné de conducir B',
    issuer: 'Movilidad',
    status: 'En proceso',
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    id: 'catalan',
    name: 'Catalán',
    level: 'Nativo',
    detail: 'Dominio completo oral y escrito en entornos académicos y profesionales.',
  },
  {
    id: 'espanol',
    name: 'Español',
    level: 'Nativo',
    detail: 'Comunicación fluida, redacción técnica y documentación de sistemas.',
  },
  {
    id: 'ingles',
    name: 'Inglés',
    level: 'Nivel intermedio',
    detail: 'Comprensión de documentación técnica, CLI y entornos de red internacionales.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'tecnicas',
    title: 'Habilidades Técnicas',
    items: [
      {
        name: 'Sistemas Operativos',
        detail: 'Administración y soporte en Linux y Windows (Windows Server 2022, Active Directory, VirtualBox).',
      },
      {
        name: 'Redes y Seguridad',
        detail: 'Configuración y diagnóstico de redes (CCNA 1), RIPv2, IPv4/IPv6 Dual-Stack, OpenSSL (AES/RSA) y fundamentos de ciberseguridad.',
      },
      {
        name: 'Bases de Datos y Web',
        detail: 'Consultas SQL, procedimientos almacenados y triggers; desarrollo con PHP, HTML y CSS.',
      },
      {
        name: 'Hardware',
        detail: 'Montaje, diagnóstico y mantenimiento preventivo de equipos.',
      },
    ],
  },
  {
    id: 'enfoque',
    title: 'Competencias y Enfoque',
    items: [
      {
        name: 'Detección de amenazas con IA',
        detail: 'Proyecto final de ASIX enfocado en la detección y prevención de amenazas mediante inteligencia artificial.',
      },
      {
        name: 'Trabajo en equipos técnicos',
        detail: 'Colaboración directa en despliegues multi-sede, documentación técnica y resolución conjunta de incidencias.',
      },
      {
        name: 'Adaptabilidad y perseverancia',
        detail: 'Facilidad de adaptación a entornos cambiantes y diagnóstico metódico ante bloqueos reales de infraestructura.',
      },
      {
        name: 'Comunicación clara',
        detail: 'Capacidad para traducir necesidades de negocio en soluciones técnicas estructuradas.',
      },
    ],
  },
];
