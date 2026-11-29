import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/analysis says (Ian, 2026-11-27): the first stage,
 * told with information more than drawings: a concept map, a process, tables
 * that compare and classify. It fits what Staffly sells: each solution and
 * what this stage looks at for it. No deliverables, times or anything
 * contractual: only what happens and what gets decided.
 */

export const TITLE = "Análisis y requerimientos";

export const HEADLINE: [string, string] = ["Análisis y", "requerimientos."];

export const LEAD =
  "La primera etapa de todo proyecto: entendemos cómo opera tu negocio hoy, con todo y sus excepciones, y lo convertimos en una lista clara de lo que el sistema tiene que hacer.";

/** The stage in three lines. */
export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Platicar, observar cómo trabajas y ordenar lo que se necesita." },
  { term: "Para qué", text: "Que lo que se construya resuelva lo que de verdad necesitas." },
  { term: "Quién participa", text: "Tú, quien hace el trabajo día a día y nuestro equipo." },
];

/* ---------- 01 · The concept map ---------- */

export const MAP = {
  title: ["Todo lo que", "hay que entender."] as [string, string],
  text: "El análisis junta en un solo lugar lo que el sistema necesita saber de tu negocio. Estas son sus piezas y lo que cada una aclara.",
  center: "Tu proyecto",
  branches: [
    { icon: "target", name: "Objetivos", items: ["Qué problema resolvemos", "Cómo sabremos que funciona"] },
    { icon: "users", name: "Usuarios y roles", items: ["Quién lo va a usar", "Qué puede hacer cada quien"] },
    { icon: "flow", name: "Procesos actuales", items: ["Cómo se hace hoy", "Dónde se atora", "Sus excepciones"] },
    { icon: "db", name: "Datos", items: ["Qué información se guarda", "De dónde llega y a dónde va"] },
    { icon: "list", name: "Requerimientos", items: ["Lo que debe hacer", "Cómo debe hacerlo"] },
    { icon: "fence", name: "Alcance y límites", items: ["Qué entra y qué no", "Con qué herramientas convive"] },
  ] as { icon: MapIcon; name: string; items: string[] }[],
};
export type MapIcon = "target" | "users" | "flow" | "db" | "list" | "fence";

/* ---------- 02 · The process ---------- */

export const PROCESS = {
  title: ["De la plática", "a una lista clara."] as [string, string],
  text: "Son cinco pasos, siempre en este orden. Cada uno tiene su técnica y deja algo más claro que el anterior.",
  steps: [
    { name: "Escuchamos", text: "Platicamos de tu negocio: qué te quita tiempo, qué quieres lograr y qué ya intentaste.", tool: "Entrevistas" },
    { name: "Observamos", text: "Vemos cómo se hace el trabajo hoy: los formatos, los mensajes, los archivos y los pasos de cada quien.", tool: "Recorrido del proceso" },
    { name: "Ordenamos", text: "Convertimos lo que nos contaste en requerimientos claros, escritos desde quien los va a usar.", tool: "Historias de usuario" },
    { name: "Priorizamos", text: "Decidimos contigo qué va primero, qué puede esperar y qué no entra por ahora.", tool: "Método MoSCoW" },
    { name: "Validamos", text: "Repasamos juntos el resultado antes de diseñar nada, para que no quede ninguna duda.", tool: "Revisión del alcance" },
  ],
};

/* ---------- 03 · Functional and non-functional ---------- */

export const KINDS = {
  title: ["Lo que hace,", "y cómo lo hace."] as [string, string],
  text: "Cada requerimiento es de uno de estos dos tipos. Separarlos ayuda a no olvidar ninguno: lo que se ve en pantalla y lo que no se ve, pero se nota.",
  columns: ["Funcionales", "No funcionales"],
  rows: [
    { label: "Qué describen", cells: ["Lo que el sistema hace.", "Cómo lo hace: rapidez, seguridad, disponibilidad."] },
    { label: "Se escriben como", cells: ["“El usuario puede…”", "“El sistema debe…”"] },
    { label: "Ejemplo en una tienda", cells: ["El cliente paga con tarjeta.", "Los datos de la tarjeta no se guardan en la tienda."] },
    { label: "Ejemplo en una app", cells: ["El repartidor marca un pedido como entregado.", "Sigue funcionando sin señal."] },
    { label: "Ejemplo en una plataforma", cells: ["El administrador invita a su equipo.", "Cada cliente ve solo sus datos."] },
    { label: "Cómo se comprueban", cells: ["Recorriendo el flujo completo.", "Midiendo y revisando: velocidad, permisos, respaldos."] },
  ],
};

/* ---------- 04 · Priorities ---------- */

export const MOSCOW = {
  title: ["Qué va primero,", "y qué puede esperar."] as [string, string],
  text: "No todo pesa igual. Con el método MoSCoW cada requerimiento cae en una de cuatro cajas, y así se construye primero lo que más importa.",
  items: [
    { key: "Debe", en: "Must", text: "Sin esto el sistema no sirve.", example: "Registrar una venta." },
    { key: "Debería", en: "Should", text: "Importante, pero hay forma de salir sin él al inicio.", example: "Reporte de ventas por semana." },
    { key: "Podría", en: "Could", text: "Suma, si cabe sin mover lo demás.", example: "Modo oscuro." },
    { key: "Por ahora no", en: "Won't", text: "Se anota para después, no se olvida.", example: "Una segunda sucursal." },
  ],
};

/* ---------- 05 · By solution ---------- */

export const FIT = {
  title: ["Según lo que", "vamos a construir."] as [string, string],
  text: "El análisis es el mismo en todos los proyectos, pero lo que se mira cambia con cada solución.",
  rows: [
    {
      glyph: "agent",
      name: "Agentes IA & Automatizaciones",
      href: "/solutions/ai-agents",
      looks: "Las preguntas que más te hacen, por dónde llegan y las tareas que se repiten.",
      question: "¿Qué se repite todos los días?",
    },
    {
      glyph: "erp",
      name: "ERP & CRM",
      href: "/solutions/erp-crm",
      looks: "El camino de una venta a su cobro, el inventario, las áreas y sus permisos.",
      question: "¿Cómo se mueve una venta hoy?",
    },
    { glyph: "app", name: "Apps", href: "/solutions/apps", looks: "Quién la usa, en qué equipo, dónde y si habrá señal.", question: "¿Dónde y en qué equipo se va a usar?" },
    {
      glyph: "software",
      name: "Software a medida",
      href: "/solutions/custom-software",
      looks: "Los programas, archivos y papeles que hoy no se hablan entre sí.",
      question: "¿Qué haces hoy a mano?",
    },
    {
      glyph: "web",
      name: "Desarrollo web",
      href: "/solutions/web-development",
      looks: "A quién le habla el sitio, qué páginas necesita y qué debe hacer quien entra.",
      question: "¿Qué quieres que haga quien te visita?",
    },
    {
      glyph: "ecommerce",
      name: "E-commerce",
      href: "/solutions/ecommerce",
      looks: "El catálogo y sus variantes, cómo se cobra y cómo se envía.",
      question: "¿Qué vendes y cómo llega a tu cliente?",
    },
    {
      glyph: "saas",
      name: "SaaS & Plataformas digitales",
      href: "/solutions/saas-platforms",
      looks: "Quién es tu cliente, qué incluye cada plan y qué puede hacer cada rol.",
      question: "¿Quién paga y qué recibe?",
    },
  ] as { glyph: GlyphKind; name: string; href: string; looks: string; question: string }[],
};

/* ---------- 06 · With and without ---------- */

export const WHY = {
  title: ["¿Por qué no", "programar ya?"] as [string, string],
  text: "Porque lo que se construye sin entender el negocio se rehace después. Así cambia un proyecto con y sin esta etapa:",
  columns: ["Sin análisis", "Con análisis"],
  rows: [
    { label: "Lo que se construye", cells: ["Lo que alguien supuso.", "Lo que tu operación necesita."] },
    { label: "Las excepciones", cells: ["Aparecen cuando el sistema ya está en uso.", "Se contemplan desde el principio."] },
    { label: "Los cambios", cells: ["Llegan a mitad del desarrollo.", "Se detectan antes de programar."] },
    { label: "Las prioridades", cells: ["Todo parece urgente.", "Primero lo que más pesa."] },
    { label: "Tu equipo", cells: ["Se adapta al sistema.", "El sistema se adapta a tu equipo."] },
  ],
};

/* ---------- 07 · You and us, and what's clear at the end ---------- */

export const ROLES = {
  title: ["Tú y nosotros,", "en equipo."] as [string, string],
  text: "Es una etapa de trabajo en equipo: tú conoces tu negocio y nosotros sabemos convertirlo en software.",
  you: {
    name: "Lo que pones tú",
    items: [
      "Tiempo para platicar de tu negocio",
      "Ejemplos de lo que usas hoy: formatos, archivos, mensajes",
      "Acceso a quien hace el trabajo día a día",
      "Las decisiones sobre qué va primero",
    ],
  },
  us: {
    name: "Lo que ponemos nosotros",
    items: [
      "Las preguntas que hay que hacer",
      "El orden: separar, clasificar y priorizar",
      "La parte técnica: datos, integraciones, seguridad",
      "Un resumen claro para revisar juntos",
    ],
  },
  clear: {
    name: "Al cerrar la etapa queda claro",
    items: [
      "El objetivo del sistema",
      "Quién lo usa y qué puede hacer cada quien",
      "Los procesos, con sus excepciones",
      "Los requerimientos, priorizados",
      "Qué entra y qué no",
      "Con qué herramientas se va a conectar",
    ],
  },
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "Todo empieza con una plática. Cuéntanos qué hace tu negocio y qué quieres resolver, y empezamos por aquí.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre el análisis";
export const FAQ: Faq[] = [
  {
    q: "¿Necesito tener todo claro antes de empezar?",
    a: "No. Para eso es esta etapa: tú nos cuentas lo que sabes de tu negocio y nosotros hacemos las preguntas para ordenar lo demás.",
  },
  {
    q: "¿Quién de mi equipo debe participar?",
    a: "Quien toma las decisiones y quien hace el trabajo día a día. Los dos ven cosas que el otro no, y las dos visiones hacen falta.",
  },
  {
    q: "¿Y si después cambio de idea?",
    a: "Es normal que algo cambie. Como lo importante quedó priorizado, un cambio se acomoda viendo qué mueve y qué no, en lugar de empezar de nuevo.",
  },
  {
    q: "¿Esta etapa aplica a cualquier solución?",
    a: "Sí: un sitio, una app, un ERP o una plataforma empiezan igual, entendiendo qué tienen que resolver. Lo que cambia es lo que se mira en cada caso.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Con una plática sobre tu negocio y lo que quieres resolver. A partir de ahí arranca el análisis.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
