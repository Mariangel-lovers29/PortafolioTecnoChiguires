import { useState } from "react";

type IconName =
  | "arrow"
  | "book"
  | "box"
  | "calendar"
  | "chart"
  | "check"
  | "chevron"
  | "clock"
  | "code"
  | "external"
  | "file"
  | "folder"
  | "github"
  | "heart"
  | "light"
  | "menu"
  | "people"
  | "search"
  | "target"
  | "x";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    box: <><path d="m21 8-9 5-9-5 9-5 9 5Z" /><path d="m3 8 9 5 9-5M3 8v8l9 5 9-5V8M12 13v8" /></>,
    calendar: <><path d="M8 2v4M16 2v4M3 10h18" /><rect width="18" height="18" x="3" y="4" rx="2" /></>,
    chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    code: <><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" /></>,
    external: <><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
    folder: <path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />,
    github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    light: <><path d="M9 18h6M10 22h4" /><path d="M8.5 14.5A7 7 0 1 1 15.5 14.5c-.9.7-1.5 1.5-1.5 2.5h-4c0-1-.6-1.8-1.5-2.5Z" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    x: <><path d="M6 6l12 12M18 6 6 18" /></>,
  };
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function Cupcake({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M15 24.5h34l-4.7 31H19.7l-4.7-31Z" fill="white" stroke="#353333" strokeWidth="4" strokeLinejoin="round" />
      <path d="m24 29 2 21M40 29l-2 21M32 29v21" stroke="#353333" strokeWidth="2.5" />
      <path d="M12 24.5C13.6 12.9 21 7 32 7s18.4 5.9 20 17.5H12Z" fill="#F9B60A" stroke="#353333" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="23" cy="16" r="1.7" fill="white" /><circle cx="36" cy="13" r="1.7" fill="white" /><circle cx="44" cy="18" r="1.7" fill="white" />
    </svg>
  );
}

const navItems = [
  ["inicio", "Portada"],
  ["introduccion", "Introducción"],
  ["integrantes", "Integrantes"],
  ["proyecto", "Proyecto"],
  ["evidencias", "Evidencias"],
  ["conclusiones", "Conclusiones"],
];

const indexItems = [
  { number: "01", title: "Introducción", subtitle: "Propósito y presentación", href: "#introduccion", color: "#FFE9A2" },
  { number: "02", title: "Integrantes", subtitle: "Conoce a Tecno Chigüires", href: "#integrantes", color: "#E7E0F3" },
  { number: "03", title: "PanQueo", subtitle: "Contexto y objetivos", href: "#proyecto", color: "#DCE8F8" },
  { number: "04", title: "Metodología", subtitle: "Nuestro proceso de trabajo", href: "#metodologia", color: "#DFF1D7" },
  { number: "05", title: "Evidencias", subtitle: "Actividades desarrolladas", href: "#evidencias", color: "#F9DDDF" },
  { number: "06", title: "Aprendizajes", subtitle: "Reflexión profesional", href: "#aprendizajes", color: "#E7E0F3" },
  { number: "07", title: "Conclusiones", subtitle: "Cierre del portafolio", href: "#conclusiones", color: "#FFE9A2" },
];

const team = [
  { name: "Samuel Jiménez", initials: "SJ", description: "Participa en el análisis del proyecto y en la construcción de soluciones tecnológicas para PanQueo.", focus: "Análisis y desarrollo" },
  { name: "Roiner Martínez", initials: "RM", description: "Contribuye con la organización del trabajo, la investigación y el desarrollo progresivo de la propuesta.", focus: "Investigación y desarrollo" },
  { name: "Mariangel Ortiz", initials: "MO", description: "Aporta una mirada creativa y crítica a la experiencia, la identidad y la documentación del proyecto.", focus: "Diseño y documentación" },
  { name: "Fabiana Rodríguez", initials: "FR", description: "Colabora en la definición de necesidades, la organización de contenidos y la validación de los avances.", focus: "Contenido y validación" },
  { name: "Yeismar Ruiz", initials: "YR", description: "Participa en la investigación sociocrítica y en la conexión de la solución con su contexto de aplicación.", focus: "Enfoque sociocrítico" },
];

type EvidenceImage = {
  src: string;
  caption: string;
};

type EvidenceItem = {
  number: string;
  phaseGroup: "analysis" | "engineering";
  type: string;
  title: string;
  date: string;
  objective: string;
  description: string;
  reflection: string;
  application: string;
  icon: IconName;
  color: string;
  images?: EvidenceImage[];
};

const evidence: EvidenceItem[] = [
  {
    number: "01",
    phaseGroup: "analysis",
    type: "Fase 1 · Diagnóstico e Innovación Social",
    title: "Levantamiento de Requerimientos y Marco Normativo",
    date: "Mayo – Junio 2026",
    objective: "Analizar críticamente la realidad operativa de Inversiones Dulsal Johanel C.A. y formalizar los requerimientos y reglas del sistema antes de construir la solución.",
    description: "Elaboración del Documento Maestro (v11) bajo IEEE 830 e ISO/IEC 25010: 8 Requisitos Funcionales (RF-01 a RF-08), 6 No Funcionales, marco legal venezolano (CRBV Art. 110, LOCTI y Ley Especial contra Delitos Informáticos) y enfoque ágil Scrum/Kanban.",
    reflection: "Aprendimos que innovar con sentido sociocrítico exige escuchar el entorno real de cocina y cuestionar soluciones genéricas que ignoran las condiciones locales.",
    application: "En el campo laboral, levantar requisitos formales bajo IEEE 830 e ISO 25010 evita retrabajos costosos y alinea al cliente con el equipo técnico.",
    icon: "search",
    color: "#FFE9A2",
  },
  {
    number: "02",
    phaseGroup: "analysis",
    type: "Fase 2 · Modelado de Datos 3FN",
    title: "Diseño de Base de Datos Relacional y Diagrama ER",
    date: "Junio – Octubre 2026",
    objective: "Diseñar una arquitectura de datos normalizada en Tercera Forma Normal (3FN) para garantizar trazabilidad por lotes perecederos e historial cambiario.",
    description: "Modelado de 16 entidades relacionales en PostgreSQL (ingredientes, lotes con vencimiento, recetas/productos, pedidos, clientes, tasas BCV USD/EUR, sesiones y auditoría) con migraciones Sequelize e integridad referencial.",
    reflection: "Comprendimos por qué un inventario de alimentos no puede reducirse a un contador simple: requiere lotes con caducidad y auditoría para proteger recursos.",
    application: "El diseño relacional 3FN y las migraciones versionadas son clave en sistemas empresariales (ERP, alimentos, retail) donde la integridad de datos es crítica.",
    icon: "box",
    color: "#DCE8F8",
    images: [
      {
        src: "/images/diagrama-er.png",
        caption: "Diagrama Entidad-Relación de PanQueo (esquema normalizado en 3FN)",
      },
    ],
  },
  {
    number: "03",
    phaseGroup: "engineering",
    type: "Fase 3 · Backend API REST y Seguridad",
    title: "Lógica Transaccional FIFO/FEFO, MFA y 138/138 Pruebas",
    date: "14 de octubre – 2 de noviembre de 2026",
    objective: "Construir una API REST modular y segura que ejecute descuentos atómicos por vencimiento (FIFO/FEFO), sincronice tasas BCV y proteja los accesos.",
    description: "Servidor Node.js + Express + Sequelize con 10 controladores, 16 modelos, FIFOService transaccional e idempotente, sincronización automática BCV (USD y EUR), endurecimiento de autenticación (cookies httpOnly, MFA TOTP, roles) y 138/138 pruebas en Jest.",
    reflection: "Aprendimos la importancia de las transacciones ACID, la seguridad de sesiones y las pruebas automatizadas para evitar mermas y vulnerabilidades.",
    application: "Encapsular reglas de negocio en servicios transaccionales respaldados por suites de pruebas reduce fallos en producción dentro de equipos backend.",
    icon: "code",
    color: "#DFF1D7",
  },
  {
    number: "04",
    phaseGroup: "engineering",
    type: "Fase 4 · App Web e Identidad Visual",
    title: "Interfaz Web Responsiva, Modo Oscuro y Bimoneda BCV",
    date: "17 de octubre – 2 de noviembre de 2026",
    objective: "Desarrollar una aplicación web usable en cocina y escritorio que integre la identidad PanQueo, cálculo bimoneda (Bs./USD/EUR) y reportes de gestión.",
    description: "Aplicación web conectada al backend real con shell de escritorio, modo claro y oscuro, selector bimoneda BCV (Dual $ / Bs. con tasa USD y EUR en vivo), inventario FEFO por lotes, productos con costo neto, reportes y calculadora de precios.",
    reflection: "Descubrimos que innovar en UX/UI significa adaptar el sistema a la realidad económica (bimoneda) y operativa (contraste claro/oscuro, feedback ágil) del usuario.",
    application: "Saber construir interfaces accesibles conectadas a APIs reales y adaptadas al comercio local aporta valor inmediato en proyectos web latinoamericanos.",
    icon: "light",
    color: "#F9DDDF",
    images: [
      {
        src: "/images/panqueo-web-dashboard.png",
        caption: "PanQueo Web — Dashboard con KPIs y tasas BCV en vivo (USD / EUR)",
      },
      {
        src: "/images/panqueo-web-inventario-dark.png",
        caption: "PanQueo Web — Módulo de Inventario y Lotes en Modo Oscuro",
      },
    ],
  },
  {
    number: "05",
    phaseGroup: "engineering",
    type: "Fase 5 · App Móvil y Continuidad",
    title: "Aplicación Móvil Multiplataforma (Expo) y Contexto Vivo",
    date: "14 de octubre – 2 de noviembre de 2026",
    objective: "Estructurar la experiencia móvil multiplataforma para agilizar consultas en planta y documentar decisiones para continuidad del equipo.",
    description: "Aplicación móvil en React Native + Expo SDK 58 con 26 pantallas en 8 módulos homologados con la web (incluyendo inventario, alertas de vencimiento < 7 días, pedidos y seguridad), respaldada por INFORME_TECNICO.md y README.md.",
    reflection: "Entendimos que la innovación sostenible depende tanto de la tecnología móvil como de la comunicación clara y la documentación técnica entre integrantes.",
    application: "El dominio de React Native/Expo junto con prácticas profesionales de handoff permite mantener y escalar productos en equipos multidisciplinarios.",
    icon: "file",
    color: "#E7E0F3",
    images: [
      {
        src: "/images/panqueo-movil-dashboard.png",
        caption: "Prototipo Móvil — Pantalla de inicio y módulos principales",
      },
      {
        src: "/images/panqueo-movil-alertas.png",
        caption: "Prototipo Móvil — Alertas preventivas de productos por vencer",
      },
    ],
  },
];

const panqueoGallery = [
  {
    title: "App Web — Dashboard bimoneda BCV",
    subtitle: "KPIs en tiempo real, producción activa y tasas USD/EUR sincronizadas",
    src: "/images/panqueo-web-dashboard.png",
  },
  {
    title: "App Web — Inventario y Lotes (Modo Oscuro)",
    subtitle: "Control de stock mínimo, filtros por lote y alertas visuales",
    src: "/images/panqueo-web-inventario-dark.png",
  },
  {
    title: "Prototipo Móvil — Panel principal",
    subtitle: "Diseño optimizado para uso ágil en entorno de cocina",
    src: "/images/panqueo-movil-dashboard.png",
  },
  {
    title: "Prototipo Móvil — Alertas de vencimiento",
    subtitle: "Seguimiento preventivo para lotes próximos a caducar (< 7 días)",
    src: "/images/panqueo-movil-alertas.png",
  },
  {
    title: "Diagrama Entidad-Relación (3FN)",
    subtitle: "Arquitectura relacional para trazabilidad FIFO/FEFO y bimoneda",
    src: "/images/diagrama-er.png",
  },
  {
    title: "Ícono oficial de PanQueo",
    subtitle: "Identidad visual de marca (#ffc107 / #785900)",
    src: "/images/panqueo-icono.png",
  },
  {
    title: "Sparkle (Mascota PanQueo)",
    subtitle: "Acompañamiento cercano y amigable en interfaz",
    src: "/images/sparkle.png",
  },
];

const works = [
  {
    number: "01",
    title: "Conociendo PanQueo",
    category: "Base del proyecto · 5 Fases",
    description: "Las 5 fases reales de PanQueo (Requerimientos, BD 3FN, Backend FIFO, App Web y Móvil) integradas con la temática de innovación.",
    icon: "folder" as IconName,
    color: "#FFE9A2",
    complete: true,
  },
  {
    number: "02",
    title: "Actividad 02",
    category: "Próxima evidencia",
    description: "Espacio reservado para incorporar una nueva actividad realizada durante la sesión didáctica.",
    icon: "folder" as IconName,
    color: "#DCE8F8",
    complete: false,
  },
  {
    number: "03",
    title: "Actividad 03",
    category: "Próxima evidencia",
    description: "Espacio reservado para incorporar una nueva actividad realizada durante la sesión didáctica.",
    icon: "folder" as IconName,
    color: "#DFF1D7",
    complete: false,
  },
  {
    number: "04",
    title: "Actividad 04",
    category: "Próxima evidencia",
    description: "Carpeta preparada para documentar su objetivo, reseña y reflexión de aprendizaje.",
    icon: "folder" as IconName,
    color: "#F9DDDF",
    complete: false,
  },
  {
    number: "05",
    title: "Actividad 05",
    category: "Próxima evidencia",
    description: "Carpeta preparada para documentar su objetivo, reseña y reflexión de aprendizaje.",
    icon: "folder" as IconName,
    color: "#E7E0F3",
    complete: false,
  },
  {
    number: "06",
    title: "Actividad 06",
    category: "Próxima evidencia",
    description: "Espacio reservado para una futura evidencia de Formación Sociocrítica III.",
    icon: "folder" as IconName,
    color: "#FFE9A2",
    complete: false,
  },
  {
    number: "07",
    title: "Actividad 07",
    category: "Próxima evidencia",
    description: "Espacio reservado para una futura evidencia de Formación Sociocrítica III.",
    icon: "folder" as IconName,
    color: "#DCE8F8",
    complete: false,
  },
  {
    number: "08",
    title: "Actividad 08",
    category: "Próxima evidencia",
    description: "Carpeta en preparación para agregar nuevos trabajos y aprendizajes del equipo.",
    icon: "folder" as IconName,
    color: "#DFF1D7",
    complete: false,
  },
  {
    number: "09",
    title: "Actividad 09",
    category: "Próxima evidencia",
    description: "Carpeta en preparación para agregar nuevos trabajos y aprendizajes del equipo.",
    icon: "folder" as IconName,
    color: "#F9DDDF",
    complete: false,
  },
];

const phases = [
  ["01", "Diagnosticar", "Comprender el contexto y a las personas.", "search"],
  ["02", "Definir", "Priorizar problemas y objetivos.", "target"],
  ["03", "Diseñar", "Convertir ideas en una experiencia.", "light"],
  ["04", "Desarrollar", "Construir y validar la solución.", "code"],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState<(typeof works)[number] | null>(null);
  const [evidenceFilter, setEvidenceFilter] = useState<"all" | "panqueo" | "fsc">("all");
  const [modalTab, setModalTab] = useState<"all" | "analysis" | "engineering" | "gallery">("all");

  const filteredWorks = works.filter((work) => {
    if (evidenceFilter === "panqueo") return work.complete;
    if (evidenceFilter === "fsc") return !work.complete;
    return true;
  });

  const filteredEvidence = evidence.filter((item) => {
    if (modalTab === "analysis") return item.phaseGroup === "analysis";
    if (modalTab === "engineering") return item.phaseGroup === "engineering";
    return true;
  });

  return (
    <div className="min-h-screen overflow-hidden bg-[#FAF9F6] text-[#403F3F]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[.06] bg-[#fffdf9]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <Cupcake className="h-9 w-9" />
            <span className="text-[22px] font-bold tracking-[-.04em] text-[#F9B60A]">PanQueo</span>
          </a>
          <nav className="hidden items-center gap-7 text-[12px] font-medium lg:flex">
            {navItems.map(([href, label]) => <a key={href} className="nav-link" href={`#${href}`}>{label}</a>)}
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#8B8580]">Portafolio académico</span>
            <span className="rounded-full bg-[#403F3F] px-3 py-1.5 text-[10px] font-semibold text-white">PST III</span>
          </div>
          <button type="button" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full bg-[#FFE9A2] lg:hidden">
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && <nav className="border-t border-black/5 bg-[#FFFDF9] px-5 py-3 lg:hidden">{navItems.map(([href, label]) => <a key={href} href={`#${href}`} onClick={() => setMenuOpen(false)} className="block border-b border-black/5 py-3 text-sm">{label}</a>)}</nav>}
      </header>

      <main>
        <section id="inicio" className="cover-section relative min-h-screen scroll-mt-20 pt-[72px]">
          <div className="cover-dots" />
          <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1240px] gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-20">
            <div className="relative z-10">
              <div className="mb-9 flex items-center gap-4">
                <img src="/images/uneti-logo.png" alt="Logo de la UNETI" className="h-16 w-16 rounded-xl bg-white object-contain p-1 shadow-sm" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#816517]">República Bolivariana de Venezuela</p>
                  <p className="mt-1 max-w-md text-[11px] font-semibold uppercase leading-5 tracking-[.12em] text-[#5F5A55]">Universidad Nacional Experimental de las Telecomunicaciones e Informática</p>
                </div>
              </div>
              <p className="mb-4 text-sm font-semibold text-[#638DC9]">Formación Sociocrítica III · Temática: La Innovación</p>
              <h1 className="cover-title">PanQueo</h1>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">Innovación sociotecnológica que organiza ideas y <span className="text-[#F9B60A]">hornea futuro.</span></h2>
              <p className="mt-7 max-w-lg text-base leading-7 text-[#746F6B]">Portafolio académico de Tecno Chigüires sobre la innovación, el análisis sociocrítico y las evidencias construidas en torno a nuestro proyecto PanQueo.</p>
              <a href="#indice" className="primary-button mt-9">Explorar portafolio <Icon name="arrow" className="h-4 w-4" /></a>
            </div>

            <div className="cover-sheet">
              <div className="flex items-center justify-between border-b border-black/10 pb-5">
                <div className="flex items-center gap-2"><Cupcake className="h-10 w-10" /><span className="text-xl font-bold text-[#F9B60A]">PanQueo</span></div>
                <span className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#8E8984]">2026</span>
              </div>
              <div className="py-8">
                <p className="cover-label">Datos académicos</p>
                <DataRow label="Institución" value="UNETI" />
                <DataRow label="Unidad curricular" value="Formación Sociocrítica III" />
                <DataRow label="Temática" value="La Innovación" />
                <DataRow label="Profesor" value="Reinaldo Leones" />
                <DataRow label="Equipo" value="Tecno Chigüires" />
                <DataRow label="Fecha" value="7 de diciembre de 2026" />
              </div>
              <div className="rounded-2xl bg-[#FFF3C6] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#8D6B12]">Autores</p>
                <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                  {team.map((member, index) => <div key={member.name} className="flex items-center gap-2 text-xs"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[8px] font-bold">0{index + 1}</span>{member.name}</div>)}
                </div>
              </div>
              <div className="absolute -right-4 -top-4 grid h-16 w-16 rotate-6 place-items-center rounded-2xl bg-[#84BF63] text-white shadow-lg"><Icon name="file" className="h-7 w-7" /></div>
            </div>
          </div>
        </section>

        <section id="indice" className="scroll-mt-20 bg-[#403F3F] py-24 text-white sm:py-28">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[.55fr_1.45fr]">
              <div>
                <ChapterLabel number="00" text="Contenido" dark />
                <h2 className="mt-6 text-4xl font-bold tracking-[-.045em] sm:text-5xl">Índice del portafolio</h2>
                <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">Una ruta ordenada por las etapas, evidencias y aprendizajes del proyecto.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {indexItems.map((item) => (
                  <a key={item.number} href={item.href} className="index-card group">
                    <span className="grid h-10 w-10 place-items-center rounded-full text-[10px] font-bold text-[#403F3F]" style={{ backgroundColor: item.color }}>{item.number}</span>
                    <div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-xs text-white/45">{item.subtitle}</p></div>
                    <Icon name="chevron" className="ml-auto h-4 w-4 text-white/30 transition-transform group-hover:translate-x-1" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="introduccion" className="portfolio-section scroll-mt-20">
          <div className="portfolio-grid">
            <SectionAside number="01" title="Introducción" note="Punto de partida" />
            <div className="portfolio-content">
              <p className="lead-text">Este portafolio reúne el recorrido académico y sociocrítico de Tecno Chigüires, articulando las actividades de Formación Sociocrítica III y la temática de la innovación con nuestro proyecto base: PanQueo.</p>
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                <InfoBlock icon="target" title="Objetivo del portafolio" text="Documentar y evaluar de forma crítica y creativa las evidencias de aprendizaje generadas en Formación Sociocrítica III, mostrando cómo la innovación tecnológica y social toma forma en nuestro proyecto PanQueo." />
                <InfoBlock icon="people" title="Presentación del equipo" text="Somos Samuel, Roiner, Mariangel, Fabiana y Yeismar: cinco estudiantes de la UNETI que, como Tecno Chigüires, integramos pensamiento sociocrítico, innovación y desarrollo de software con sentido comunitario." />
              </div>
              <blockquote className="portfolio-quote">“Innovar desde una mirada sociocrítica significa transformar realidades concretas escuchando a las personas y aprendiendo de cada proceso.”</blockquote>
            </div>
          </div>
        </section>

        <section id="integrantes" className="portfolio-section scroll-mt-20 bg-white">
          <div className="portfolio-grid">
            <SectionAside number="02" title="Integrantes" note="Tecno Chigüires" />
            <div className="portfolio-content">
              <ChapterLabel number="05" text="Autores del portafolio" />
              <h2 className="section-title mt-6">Cinco perspectivas,<br /><span>un mismo propósito.</span></h2>
              <p className="mt-7 max-w-3xl text-base leading-8 text-[#716C67]">Nuestro equipo reúne diferentes formas de pensar y crear. Cada integrante participa activamente en la investigación, el análisis sociocrítico y la construcción de PanQueo.</p>
              <div className="team-grid mt-12">
                {team.map((member, index) => (
                  <article key={member.name} className={`member-profile ${index === team.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}>
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#FFE9A2] text-sm font-bold text-[#75590E]">{member.initials}</span>
                      <span className="text-[10px] font-bold text-[#B4ADA6]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-7 text-xl font-semibold">{member.name}</h3>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#638DC9]">{member.focus}</p>
                    <p className="mt-4 text-sm leading-6 text-[#77706A]">{member.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="proyecto" className="portfolio-section scroll-mt-20">
          <div className="portfolio-grid">
            <SectionAside number="03" title="El proyecto" note="Contexto y propósito" />
            <div className="portfolio-content">
              <ChapterLabel number="PST III · Innovación" text="Proyecto base: PanQueo" />
              <h2 className="section-title mt-6">Innovación digital aplicada a una <span>necesidad real.</span></h2>
              <p className="mt-7 max-w-3xl text-base leading-8 text-[#716C67]">PanQueo nace vinculado al emprendimiento repostero Inversiones Dulsal Johanel C.A. como una propuesta de innovación sociotecnológica: sustituye registros manuales dispersos por un sistema que controla lotes perecederos (FIFO/FEFO), planifica producción, maneja cálculos bimoneda (Bs./USD) y protege la sostenibilidad del negocio, en sintonía con el marco de ciencia e innovación nacional (CRBV Art. 110 y LOCTI).</p>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                <ProjectCard icon="search" label="Situación detectada" title="Procesos manuales" text="Pérdidas por insumos próximos a vencer y registros dispersos en cocina y ventas." color="#FFE9A2" />
                <ProjectCard icon="light" label="Innovación propuesta" title="Trazabilidad inteligente" text="Gestión unificada web y móvil con alertas de vencimiento y conversión bimoneda." color="#DCE8F8" />
                <ProjectCard icon="heart" label="Impacto socioproductivo" title="Autonomía y crecimiento" text="Reducción de mermas, mejores decisiones y tecnología accesible para el emprendimiento." color="#DFF1D7" />
              </div>

              <div className="objective-panel">
                <div><p className="cover-label">Objetivo general</p><h3 className="mt-3 text-2xl font-semibold">Desarrollar un sistema de gestión adaptado al proceso de producción y ventas de repostería.</h3></div>
                <div className="space-y-4">
                  {["Organizar pedidos y estados de producción.", "Facilitar el control de productos e inventario.", "Ofrecer información útil para la toma de decisiones."].map((item) => <p key={item} className="flex items-start gap-3 text-sm leading-6"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#84BF63] text-white"><Icon name="check" className="h-3 w-3" /></span>{item}</p>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="metodologia" className="portfolio-section scroll-mt-20 bg-[#FFF4CE]">
          <div className="portfolio-grid">
            <SectionAside number="04" title="Metodología" note="Proceso de trabajo" />
            <div className="portfolio-content">
              <p className="lead-text">Trabajamos de forma progresiva: investigamos el contexto, definimos prioridades, diseñamos alternativas y construimos la solución mientras validamos cada avance.</p>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {phases.map(([number, title, text, icon]) => (
                  <div key={number} className="phase-card">
                    <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#403F3F] text-white"><Icon name={icon as IconName} className="h-5 w-5" /></span><span className="text-xs font-bold text-[#B39039]">{number}</span></div>
                    <h3 className="mt-7 text-xl font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#77706A]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="evidencias" className="portfolio-section scroll-mt-20">
          <div className="portfolio-grid">
            <SectionAside number="05" title="Evidencias" note="Actividades y ejercicios" />
            <div className="portfolio-content">
              <h2 className="section-title">Evidencias de nuestras<br /><span>actividades y ejercicios.</span></h2>
              <p className="mt-6 max-w-3xl leading-7 text-[#77706A]">Las evidencias se organizan en nueve carpetas: la primera reúne la base del proyecto PanQueo y su enfoque de innovación, mientras que las carpetas 02 a 09 recibirán las actividades y ejercicios de Formación Sociocrítica III.</p>

              <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar carpetas de evidencias">
                {[
                  ["all", "Todas (09)"],
                  ["panqueo", "Base PanQueo (01)"],
                  ["fsc", "Actividades FSC III (08)"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={evidenceFilter === key}
                    onClick={() => setEvidenceFilter(key as "all" | "panqueo" | "fsc")}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      evidenceFilter === key
                        ? "bg-[#403F3F] text-white shadow-sm"
                        : "bg-[#EFECE6] text-[#6E6863] hover:bg-[#FFE9A2] hover:text-[#403F3F]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {filteredWorks.map((work) => (
                  <article key={work.number} className="work-card">
                    <div className="work-card-visual" style={{ backgroundColor: work.color }}>
                      <span className="folder-icon"><Icon name={work.icon} className="h-8 w-8" /></span>
                      <span className="text-4xl font-bold text-black/[.06]">{work.number}</span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[9px] font-semibold uppercase tracking-[.14em] text-[#638DC9]">{work.category}</p>
                        <span className={`rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[.08em] ${work.complete ? "bg-[#DDF1D4] text-[#497D33]" : "bg-[#F0EEEB] text-[#8D8781]"}`}>{work.complete ? "Disponible" : "En desarrollo"}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold">{work.title}</h3>
                      <p className="mt-3 text-xs leading-6 text-[#77706A]">{work.description}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setModalTab("all");
                          setSelectedWork(work);
                        }}
                        className="work-button"
                      >
                        {work.complete ? "Abrir subpágina" : "Ver carpeta"}
                        <Icon name="arrow" className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="aprendizajes" className="portfolio-section scroll-mt-20 bg-[#638DC9] text-white">
          <div className="portfolio-grid">
            <SectionAside number="06" title="Aprendizajes" note="Reflexión integradora" dark />
            <div className="portfolio-content">
              <h2 className="section-title text-white">Innovar con sentido crítico,<br /><span className="text-[#FFE9A2]">aprender en equipo.</span></h2>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-white/70">Formación Sociocrítica III, junto con la temática de la innovación y el proyecto PanQueo, nos permitió comprender que innovar no consiste solo en programar herramientas nuevas, sino en transformar procesos reales con pertinencia social, ética y rigor técnico.</p>
              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                <LearningCard icon="people" title="Trabajo colaborativo" text="Distribuir responsabilidades, comunicar avances y construir acuerdos." />
                <LearningCard icon="code" title="Pensamiento técnico" text="Convertir necesidades en requisitos, interfaces y funcionalidades." />
                <LearningCard icon="heart" title="Compromiso social" text="Diseñar tecnología útil, comprensible y conectada con la comunidad." />
              </div>
              <div className="mt-12 rounded-2xl border border-white/15 bg-white/[.07] p-7">
                <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#FFE9A2]">Aplicación en el campo laboral</p>
                <p className="mt-4 text-lg leading-8 text-white/80">Podremos aplicar este proceso en proyectos profesionales que requieran investigar, planificar, diseñar, desarrollar y validar soluciones junto a equipos multidisciplinarios y usuarios reales.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="conclusiones" className="portfolio-section scroll-mt-20 bg-white">
          <div className="portfolio-grid">
            <SectionAside number="07" title="Conclusiones" note="Cierre del portafolio" />
            <div className="portfolio-content">
              <div className="conclusion-panel">
                <Cupcake className="h-16 w-16" />
                <h2 className="mt-8 max-w-3xl text-4xl font-bold leading-tight tracking-[-.05em] sm:text-6xl">Innovar desde la realidad local hace que las ideas <span className="text-[#F9B60A]">trasciendan.</span></h2>
                <p className="mt-7 max-w-2xl text-base leading-8 text-[#756F69]">Este portafolio demuestra cómo el equipo Tecno Chigüires articula la reflexión de Formación Sociocrítica III —centrada en la innovación— con la base práctica del proyecto PanQueo. Al vincular análisis social, diseño centrado en el usuario y tecnología adaptada a Inversiones Dulsal Johanel C.A., confirmamos que la verdadera innovación informática nace de escuchar el entorno y aportar soluciones sostenibles, quedando abiertas las carpetas 02 a 09 para seguir documentando las próximas actividades académicas.</p>
                <div className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-xs font-semibold shadow-sm"><Icon name="check" className="h-4 w-4 text-[#84BF63]" />Portafolio activo · Formación Sociocrítica III</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#403F3F] px-5 py-9 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2"><Cupcake className="h-9 w-9" /><div><p className="font-semibold text-[#F9B60A]">PanQueo</p><p className="text-[10px] text-white/40">Portafolio PST III</p></div></div>
          <p className="text-xs text-white/40">Formación Sociocrítica III · Innovación · Tecno Chigüires · UNETI · 7 de diciembre de 2026</p>
        </div>
      </footer>

      {selectedWork && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedWork(null)}>
          <div className={`work-modal ${selectedWork.complete ? "work-modal-complete" : ""}`} role="dialog" aria-modal="true" aria-labelledby="work-modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Cerrar vista previa" onClick={() => setSelectedWork(null)} className="modal-close">
              <Icon name="x" className="h-4 w-4" />
            </button>
            <div className="grid h-16 w-16 place-items-center rounded-2xl" style={{ backgroundColor: selectedWork.color }}>
              <Icon name={selectedWork.icon} className="h-7 w-7" />
            </div>
            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[.15em] text-[#638DC9]">{selectedWork.category}</p>
            <h2 id="work-modal-title" className="mt-2 text-3xl font-bold tracking-[-.04em]">{selectedWork.title}</h2>
            <p className="mt-4 text-sm leading-7 text-[#77706A]">{selectedWork.description}</p>
            {selectedWork.complete ? (
              <div className="mt-8">
                <div className="flex flex-col gap-4 rounded-2xl border border-black/[.08] bg-[#FFF9E6] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <img src="/images/panqueo-icono.png" alt="Ícono PanQueo" className="h-14 w-14 rounded-2xl bg-white object-contain p-2 shadow-sm" />
                    <div>
                      <ChapterLabel number="Evidencia 01" text="Innovación aplicada · PanQueo" />
                      <h3 className="mt-2 text-xl font-bold tracking-[-.03em]">PanQueo: 5 fases reales de innovación</h3>
                      <p className="mt-1 text-xs text-[#77706A]">Inversiones Dulsal Johanel C.A. · Formación Sociocrítica III</p>
                    </div>
                  </div>
                  <img src="/images/sparkle.png" alt="Sparkle mascota de PanQueo" className="h-16 w-16 self-end object-contain sm:self-center" />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a
                    href="https://github.com/IamRevan/PST-app-Chigui"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#403F3F] px-5 py-3.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#2f2e2e]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon name="github" className="h-4 w-4 text-[#F9B60A]" />
                      Repositorio PanQueo en GitHub
                    </span>
                    <Icon name="external" className="h-4 w-4 text-white/60" />
                  </a>
                  <a
                    href="https://drive.google.com/drive/folders/1--nXohFmCarlfZzDHUJFofW82H6OgBtR?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFE9A2] px-5 py-3.5 text-xs font-semibold text-[#403F3F] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#ffe180]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon name="folder" className="h-4 w-4 text-[#75590E]" />
                      Carpeta de Documentos (Drive)
                    </span>
                    <Icon name="external" className="h-4 w-4 text-[#75590E]/70" />
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Pestañas internas de PanQueo">
                  {[
                    ["all", "Todas las fases (05)"],
                    ["analysis", "Análisis y BD (01–02)"],
                    ["engineering", "Ingeniería y Apps (03–05)"],
                    ["gallery", "Galería visual (07)"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={modalTab === key}
                      onClick={() => setModalTab(key as "all" | "analysis" | "engineering" | "gallery")}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        modalTab === key
                          ? "bg-[#403F3F] text-white shadow-sm"
                          : "bg-[#F2EFE9] text-[#6E6863] hover:bg-[#FFE9A2] hover:text-[#403F3F]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {modalTab === "gallery" ? (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {panqueoGallery.map((media, idx) => (
                      <figure
                        key={media.title}
                        className={`overflow-hidden rounded-2xl border border-black/[.08] bg-[#FAF9F6] ${idx === panqueoGallery.length - 1 ? "sm:col-span-2" : ""}`}
                      >
                        <div className="flex items-center justify-center bg-white p-5">
                          <img src={media.src} alt={media.title} className="max-h-72 w-auto rounded-xl object-contain" />
                        </div>
                        <figcaption className="border-t border-black/[.06] px-5 py-4">
                          <p className="text-sm font-semibold">{media.title}</p>
                          <p className="mt-1 text-xs text-[#77706A]">{media.subtitle}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 space-y-6">
                    {filteredEvidence.map((item) => <EvidenceCard key={item.number} {...item} />)}
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="mt-7 rounded-2xl bg-[#FFF4CE] p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold"><Icon name="clock" className="h-4 w-4 text-[#B07E00]" />Carpeta en desarrollo</p>
                  <p className="mt-2 text-xs leading-5 text-[#77706A]">Aquí se agregará próximamente el objetivo, la reseña, la fecha y la reflexión completa de esta actividad.</p>
                </div>
                <button type="button" disabled className="mt-6 flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#E7E5E2] text-xs font-semibold text-[#9B9691]">
                  Contenido próximamente
                  <Icon name="clock" className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ChapterLabel({ number, text, dark = false }: { number: string; text: string; dark?: boolean }) {
  return <div className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.18em] ${dark ? "text-[#FFE9A2]" : "text-[#8D6B12]"}`}><span className={`rounded-full px-3 py-1.5 ${dark ? "bg-white/10" : "bg-[#FFE9A2]"}`}>{number}</span>{text}</div>;
}

function SectionAside({ number, title, note, dark = false }: { number: string; title: string; note: string; dark?: boolean }) {
  return <aside className={`section-aside ${dark ? "text-white" : ""}`}><span className={`text-xs font-bold ${dark ? "text-[#FFE9A2]" : "text-[#F0A900]"}`}>{number}</span><h2 className="mt-3 text-xl font-semibold">{title}</h2><p className={`mt-2 text-xs ${dark ? "text-white/45" : "text-[#98918B]"}`}>{note}</p><div className={`mt-6 h-px w-10 ${dark ? "bg-white/25" : "bg-black/15"}`} /></aside>;
}

function DataRow({ label, value }: { label: string; value: string }) {
  return <div className="grid grid-cols-[125px_1fr] gap-4 border-b border-black/[.07] py-3 text-xs"><span className="text-[#918B86]">{label}</span><span className="font-medium">{value}</span></div>;
}

function InfoBlock({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return <article className="info-block"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#FFE9A2]"><Icon name={icon} className="h-5 w-5" /></span><h3 className="mt-6 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-[#77706A]">{text}</p></article>;
}

function ProjectCard({ icon, label, title, text, color }: { icon: IconName; label: string; title: string; text: string; color: string }) {
  return <article className="project-card" style={{ backgroundColor: color }}><Icon name={icon} className="h-6 w-6" /><p className="mt-12 text-[10px] font-semibold uppercase tracking-[.12em] opacity-60">{label}</p><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 opacity-70">{text}</p></article>;
}

function EvidenceCard(item: EvidenceItem) {
  return (
    <article className="evidence-card">
      <div className="evidence-top" style={{ backgroundColor: item.color }}>
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/70"><Icon name={item.icon} className="h-6 w-6" /></span>
        <div className="flex-1"><div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-white/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-[.1em]">{item.type}</span><span className="flex items-center gap-1.5 text-[10px] opacity-60"><Icon name="calendar" className="h-3 w-3" />{item.date}</span></div><h3 className="mt-4 text-2xl font-semibold">{item.title}</h3></div>
        <span className="text-4xl font-bold opacity-10">{item.number}</span>
      </div>
      <div className="grid gap-7 p-6 sm:p-8 lg:grid-cols-2">
        <EvidenceText label="Objetivo de la actividad" text={item.objective} icon="target" />
        <EvidenceText label="Reseña de la evidencia" text={item.description} icon="file" />
        <EvidenceText label="¿Qué aprendimos?" text={item.reflection} icon="light" />
        <EvidenceText label="Aplicación laboral" text={item.application} icon="chart" />
      </div>
      {item.images && item.images.length > 0 && (
        <div className={`grid gap-4 border-t border-black/[.06] bg-[#FAF9F6] px-6 py-5 sm:px-8 ${item.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {item.images.map((media) => (
            <figure key={media.src} className="overflow-hidden rounded-xl border border-black/[.06] bg-white p-3">
              <div className="flex justify-center">
                <img src={media.src} alt={media.caption} className="max-h-72 w-auto rounded-lg object-contain" />
              </div>
              <figcaption className="mt-3 text-center text-xs text-[#77706A]">{media.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}

function EvidenceText({ label, text, icon }: { label: string; text: string; icon: IconName }) {
  return <div><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[#638DC9]"><Icon name={icon} className="h-4 w-4" />{label}</p><p className="mt-3 text-sm leading-7 text-[#716C67]">{text}</p></div>;
}

function LearningCard({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return <article className="rounded-2xl border border-white/15 bg-white/[.07] p-6"><Icon name={icon} className="h-6 w-6 text-[#FFE9A2]" /><h3 className="mt-7 font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/55">{text}</p></article>;
}
