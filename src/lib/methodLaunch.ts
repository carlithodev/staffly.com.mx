import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/launch says (Ian, 2026-11-27): told technical,
 * technological and to sell, like development, integration and
 * infrastructure, but arranged unlike testing: a countdown, three ways to
 * switch without turning anything off, the switches of each solution, the
 * page's head and the first hours watched. No boxes, no numbered sections,
 * no characters, nothing contractual (no dates, times or uptime).
 */

export const TITLE = "Lanzamiento";

export const HEADLINE: [string, string] = ["Lanzamiento,", "sin sobresaltos."];

export const LEAD =
  "Ponemos tu sistema en manos de tus clientes con una cuenta regresiva: respaldo, ensayo, despliegue sin apagar lo que funciona y vigilancia de cerca en las primeras horas.";

export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Publicar la versión final y pasar de modo prueba a modo real." },
  { term: "Para qué", text: "Que tus clientes empiecen a usarlo sin sobresaltos." },
  { term: "Quién participa", text: "Nuestro equipo, y tú para dar la señal de salida." },
];

/* ---------- The countdown (the scene runs it) ---------- */

export const COUNTDOWN = {
  title: ["Cuenta regresiva", "para salir."] as [string, string],
  text: "El lanzamiento no se improvisa: se sigue una secuencia, la misma cada vez. Cuando llega el momento, todo lo de antes ya está hecho.",
  steps: [
    { t: "T−3", key: "congelar", text: "Se cierra la lista de cambios: lo que sale ya está probado y validado." },
    { t: "T−2", key: "respaldar", text: "Respaldo completo, y la versión anterior lista para regresar a ella." },
    { t: "T−1", key: "ensayar", text: "Se ensaya el lanzamiento en un entorno igual al real." },
    { t: "T−0", key: "despegar", text: "Se publica la versión nueva y tu dominio apunta a ella." },
    { t: "T+1", key: "vigilar", text: "Las primeras horas se siguen de cerca: errores, velocidad y cada pago o registro." },
  ],
};

/* ---------- Switching without turning anything off ---------- */

export type Way = "canary" | "bluegreen" | "rolling";

export const SWITCH = {
  title: ["Sin apagar", "lo que funciona."] as [string, string],
  text: "La versión nueva entra mientras la anterior sigue atendiendo. Según el sistema, se elige una de estas tres formas:",
  ways: [
    { way: "canary", name: "Canario", text: "Primero una parte pequeña de las visitas usa la versión nueva. Si todo va bien, se suma el resto." },
    { way: "bluegreen", name: "Azul y verde", text: "Las dos versiones corren a la vez y el cambio es de golpe. La anterior se queda lista por si hay que volver." },
    { way: "rolling", name: "Por partes", text: "Los servidores se actualizan uno por uno, sin dejar de atender en ningún momento." },
  ] as { way: Way; name: string; text: string }[],
  back: "Y en las tres, regresar a la versión anterior es un solo paso.",
};

/* ---------- The day it goes live, per solution ---------- */

export const GOLIVE = {
  title: ["El día del cambio,", "en cada solución."] as [string, string],
  text: "Lanzar es pasar de prueba a real. En cada solución ese cambio es distinto, y esto es lo que se enciende:",
  rows: [
    {
      glyph: "web",
      name: "Desarrollo web",
      href: "/solutions/web-development",
      from: "staging.tusitio.com",
      to: "tusitio.com",
      text: "Tu dominio apunta al sitio nuevo, con HTTPS, y el buscador recibe su mapa del sitio.",
    },
    {
      glyph: "ecommerce",
      name: "E-commerce",
      href: "/solutions/ecommerce",
      from: "pagos de prueba",
      to: "pagos reales",
      text: "La pasarela deja el modo prueba y entra el primer pedido de verdad.",
    },
    {
      glyph: "erp",
      name: "ERP & CRM",
      href: "/solutions/erp-crm",
      from: "datos de prueba",
      to: "tus datos",
      text: "Se carga tu información y tu equipo empieza a trabajar en el sistema.",
    },
    {
      glyph: "app",
      name: "Apps",
      href: "/solutions/apps",
      from: "prueba interna",
      to: "App Store · Google Play",
      text: "La app pasa la revisión de Apple y Google y aparece en las tiendas.",
    },
    {
      glyph: "software",
      name: "Software a medida",
      href: "/solutions/custom-software",
      from: "equipo piloto",
      to: "todo tu equipo",
      text: "Primero lo usa un grupo y después se suma el resto de tu equipo.",
    },
    {
      glyph: "saas",
      name: "SaaS & Plataformas",
      href: "/solutions/saas-platforms",
      from: "beta privada",
      to: "registro abierto",
      text: "Se abre el registro y llegan los primeros clientes de tu plataforma.",
    },
    {
      glyph: "agent",
      name: "Agentes IA",
      href: "/solutions/ai-agents",
      from: "modo prueba",
      to: "atendiendo",
      text: "El agente empieza a atender a tus clientes por los canales que elegiste.",
    },
  ] as { glyph: GlyphKind; name: string; href: string; from: string; to: string; text: string }[],
};

/* ---------- Ready to be found: the page's head ---------- */

export const HEAD = {
  title: ["Listo para", "que te encuentren."] as [string, string],
  text: "Lo que no se ve en la pantalla también se publica: lo que leen los buscadores y lo que aparece cuando alguien comparte tu enlace.",
  lines: [
    { code: "<title>Tu negocio · Lo que haces</title>", text: "El título que sale en Google y en la pestaña." },
    { code: '<meta name="description" …>', text: "La descripción que acompaña a tu enlace en los resultados." },
    { code: '<meta property="og:image" …>', text: "La imagen que aparece al compartirlo por WhatsApp o redes." },
    { code: '<link rel="canonical" …>', text: "La dirección oficial de cada página, para no contar repetidas." },
    { code: "/sitemap.xml", text: "El mapa con todas tus páginas, para que el buscador las encuentre." },
    { code: "/robots.txt", text: "Qué puede revisar el buscador y qué no." },
  ],
};

/* ---------- The first hours, watched ---------- */

export type Trend = "flat" | "steady" | "up" | "steps";

export const WATCH = {
  title: ["Las primeras horas,", "de cerca."] as [string, string],
  text: "Después del despegue no se suelta el control: se vigila cómo se comporta el sistema con tus clientes reales.",
  items: [
    { trend: "flat", name: "Errores", text: "Que no aparezcan nuevos.", alert: "Avisa si sube uno." },
    { trend: "steady", name: "Velocidad", text: "Que cada página responda igual de rápido.", alert: "Avisa si se vuelve lenta." },
    { trend: "up", name: "Visitas", text: "Cuánta gente entra y por dónde.", alert: "Avisa si se cae de golpe." },
    { trend: "steps", name: "Pagos y registros", text: "Que cada uno llegue completo.", alert: "Avisa si alguno falla." },
  ] as { trend: Trend; name: string; text: string; alert: string }[],
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "¿Ya piensas en el día del lanzamiento? Cuéntanos tu idea y armamos juntos la cuenta regresiva.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre el lanzamiento";
export const FAQ: Faq[] = [
  {
    q: "¿Mi sistema deja de funcionar durante el cambio?",
    a: "La versión nueva se publica sin apagar la que funciona, y el cambio se hace cuando todo está listo y ensayado.",
  },
  {
    q: "¿Qué pasa si algo sale mal al lanzar?",
    a: "La versión anterior queda lista: si algo no va bien, se regresa a ella mientras se corrige.",
  },
  {
    q: "¿Quién decide cuándo lanzar?",
    a: "Tú, con nosotros: se lanza cuando la validación está completa y das la señal de salida.",
  },
  {
    q: "¿Cuándo aparece mi app en las tiendas?",
    a: "Cuando Apple y Google la aprueban. Esa revisión la hacen ellos, así que se prepara con anticipación.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Cuéntanos qué quieres lanzar y para quién. Con eso armamos el camino hasta el día de salida.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
