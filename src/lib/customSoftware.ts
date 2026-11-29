import type { Band, Faq, Story } from "./story";

/**
 * Everything /solutions/custom-software says and shows (Ian, 2026-11-26): any
 * business can have its own software, made to make the day easier and to push
 * the business forward; one section on E-ffly, which we can adapt to the
 * system we build. Each section sells and explains (technical part). Only
 * what Staffly offers: no metrics, prices, times or promises. Scenes use
 * made-up businesses and data.
 */

export const TITLE = "Software a medida";

export const HEADLINE: [string[], string[]] = [
  ["Tu negocio", "tiene su forma."],
  ["Tu software", "también."],
];

export const LEAD =
  "Sistemas hechos alrededor de cómo trabaja tu negocio, del tamaño que sea, para facilitar el día a día y ayudarte a crecer.";

/* ---------- 2 · Intro: any business ---------- */

export const INTRO: Story = {
  title: ["Cada negocio,", "su propio sistema."],
  text: "Un taller, una clínica o una distribuidora trabajan distinto, y su sistema también debe hacerlo. Partimos de cómo opera tu negocio hoy y armamos solo lo que usas: con tus nombres, tus pasos y tus reglas.",
};
export const BUSINESSES = ["Talleres", "Clínicas", "Despachos", "Escuelas", "Distribuidoras", "Fábricas", "Tiendas", "Constructoras"];
export const BUSINESSES_END = "Y el tuyo.";

/* ---------- 3 · Easier: from scattered programs and paper (no program named: Ian, 2026-11-26) ---------- */

export const EASIER: Story = {
  title: ["De varios programas", "a un solo sistema."],
  text: "Lo que hoy se anota en una libreta, se manda por WhatsApp o se copia de un programa a otro, el sistema lo hace solo: llena los datos que ya conoce, sigue los pasos que definiste y avisa cuando algo necesita tu atención.",
};
export const BEFORE = ["Programas que no se hablan entre sí", "Papeles que se pierden", "Pedidos por WhatsApp", "Capturar lo mismo dos veces"];
export const AFTER = ["Una sola base de datos", "Todo queda registrado", "Cada paso con su responsable", "Se captura una sola vez"];

export const TOGETHER: Story = {
  title: ["Todo tu negocio,", "en un mismo lugar."],
  text: "Cada parte del sistema usa los mismos datos: el cliente que se registra en ventas es el mismo de sus contratos y de su cobranza. Lo que pasa en una parte se ve en las demás, sin copiar nada.",
};
/** What Staffly builds, from its own list (Software a medida). */
export const SCOPE: { term: string; text: string }[] = [
  { term: "Ventas", text: "Cotizaciones, pedidos y cobranza." },
  { term: "Contratos", text: "Plantillas, vigencias y renovaciones." },
  { term: "Clientes", text: "Sus datos y su historial en una ficha." },
  { term: "Inventarios", text: "Entradas, salidas y existencias." },
  { term: "Administración", text: "Gastos, pagos y pendientes." },
  { term: "Dashboards", text: "Tus números en una pantalla." },
  { term: "Apps de escritorio", text: "Para el trabajo pesado en la computadora." },
];

/* ---------- 4 · Growth: numbers in sight, built right ---------- */

export const NUMBERS: Story = {
  title: ["Tus números,", "a la vista."],
  text: "Un tablero con lo que importa de tu negocio, al día y sin armar reportes a mano. Se filtra por fecha, sucursal o vendedor, y se descarga como reporte cuando lo necesitas.",
};
export const QUESTIONS = ["¿Qué se vendió más esta semana?", "¿Qué clientes tienen pagos pendientes?", "¿Qué productos están por agotarse?", "¿Qué sucursal va mejor?"];

export const INSIDE: Story = {
  title: ["Lo técnico,", "bien resuelto."],
  text: "Tu sistema es una aplicación web: se abre desde cualquier computadora o celular, cada quien con su usuario. Por dentro lleva una API, una base de datos relacional y permisos por rol, y puede vivir en la nube o en un servidor de tu oficina.",
};
export const LAYERS: { name: string; text: string; tech: string }[] = [
  { name: "Interfaz", text: "Web para cualquier pantalla, o app de escritorio.", tech: "React · Next.js · Tailwind CSS" },
  { name: "API", text: "Las reglas de tu negocio y las conexiones.", tech: "NestJS · FastAPI · .NET" },
  { name: "Base de datos", text: "Relacional, con respaldos.", tech: "PostgreSQL · SQL Server · MySQL" },
  { name: "Infraestructura", text: "En la nube o en un servidor local.", tech: "AWS · Microsoft Azure · Docker" },
];

/* ---------- 5 · E-ffly ---------- */

export const EFFLY: Story = {
  title: ["E-ffly se adapta", "a tu sistema."],
  text: "E-ffly es nuestro agente de IA. Si lo quieres, lo adaptamos al sistema que te hacemos: aprende tus módulos y tus datos, contesta lo que pregunta tu equipo y hace tareas ahí mismo, como buscar un pendiente o crear un registro.",
};
export type EfflyPose = "laptop" | "thinking" | "celebrate";
export const EFFLY_STEPS: { pose: EfflyPose; name: string; text: string }[] = [
  { pose: "laptop", name: "Se conecta", text: "A tu sistema y a sus datos." },
  { pose: "thinking", name: "Aprende", text: "Tus módulos, nombres y reglas." },
  { pose: "celebrate", name: "Ayuda", text: "Contesta y hace tareas." },
];

/* ---------- 6 · How we build it ---------- */

export const BUILD: Story = {
  title: ["De tu idea", "a tu sistema."],
  text: "Lo hacemos en siete etapas, de entender tu operación a dejar el sistema funcionando. Se construye por partes que puedes revisar desde el principio, para que lo que llega al final sea lo que de verdad usas.",
};

/* ---------- 7, 8 · Band and questions ---------- */

export const BAND: Band = {
  text: "¿Llevas tu negocio entre papeles, chats y programas que no se hablan? Cuéntanos cómo trabajas y te decimos cómo se vería tu sistema.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre el software a medida";
export const FAQ: Faq[] = [
  {
    q: "¿Mi negocio es muy chico para tener su propio sistema?",
    a: "No. Un sistema a medida se arma con lo que tu negocio usa, así que puede empezar con lo esencial y crecer por módulos cuando haga falta.",
  },
  {
    q: "¿En qué se diferencia de un sistema ya hecho?",
    a: "Un sistema ya hecho te obliga a trabajar como él. Uno a medida se hace con tus procesos y tus nombres: solo trae lo que usas y cambia cuando cambia tu negocio.",
  },
  {
    q: "¿Puedo pasar la información que ya tengo?",
    a: "Sí. Revisamos dónde la tienes hoy, en archivos o en otro programa, y la pasamos a la base de datos del sistema, para que empieces con tus clientes, productos y pendientes de siempre.",
  },
  {
    q: "¿Quién puede ver qué dentro del sistema?",
    a: "Cada persona entra con su usuario y su rol. Tú decides qué ve y qué puede hacer cada quien, y el sistema guarda quién hizo cada cambio.",
  },
  {
    q: "¿Se puede usar desde el celular?",
    a: "Sí: es web y se abre en cualquier navegador. Si tu equipo trabaja en la calle o necesitas una app para computadora, también la hacemos.",
    link: { label: "Ver apps", href: "/solutions/apps" },
  },
  {
    q: "¿Qué hace E-ffly dentro de mi sistema?",
    a: "Si lo quieres, lo adaptamos a tu sistema: contesta las preguntas de tu equipo con tus datos y hace tareas dentro del sistema.",
    link: { label: "Conocer a E-ffly", href: "/e-ffly" },
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas cómo trabaja tu negocio hoy y qué te gustaría que fuera más fácil. Con eso definimos los módulos y lo construimos por partes.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];

/* ---------- Scenes ---------- */

/** Intro: three businesses, what they told us and the system that comes out. */
export const BUILDS = [
  {
    name: "Taller mecánico",
    url: "taller-rios.app",
    notes: ["Recibimos autos y damos presupuesto", "Pedimos refacciones", "Avisamos cuando está listo"],
    modules: ["Órdenes", "Presupuestos", "Refacciones", "Clientes", "Avisos"],
    view: "Órdenes de servicio",
    rows: [
      ["Versa 2019", "Frenos", "En taller"],
      ["Ranger 2021", "Afinación", "Listo"],
      ["Aveo 2017", "Suspensión", "Refacción"],
    ],
  },
  {
    name: "Clínica dental",
    url: "clinica-sonrie.app",
    notes: ["Agendamos citas", "Llevamos el historial del paciente", "Cobramos por tratamiento"],
    modules: ["Agenda", "Pacientes", "Expedientes", "Tratamientos", "Cobros"],
    view: "Citas de hoy",
    rows: [
      ["9:00 · Laura M.", "Limpieza", "Confirmada"],
      ["10:30 · Jorge P.", "Resina", "En consulta"],
      ["12:00 · Ana S.", "Revisión", "Por llegar"],
    ],
  },
  {
    name: "Distribuidora",
    url: "distribuidora-norte.app",
    notes: ["Tomamos pedidos por ruta", "Controlamos el almacén", "Vendemos a crédito"],
    modules: ["Pedidos", "Rutas", "Almacén", "Clientes", "Cobranza"],
    view: "Pedidos del día",
    rows: [
      ["Abarrotes Lupita", "Ruta 3", "Cargado"],
      ["Minisúper Sol", "Ruta 1", "En camino"],
      ["Tienda Don Beto", "Ruta 3", "Por surtir"],
    ],
  },
];
