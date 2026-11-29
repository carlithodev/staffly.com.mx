import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/techLogos";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/infrastructure says (Ian, 2026-11-27): told
 * technical, technological and to sell, like development and integration,
 * but laid out its own way: the path of a click, the container's file, the
 * steps of growth, the crontab and the firewall rules. Written for the
 * client. No boxes, no numbered sections, no characters, nothing contractual
 * (no uptime, prices or times).
 */

export const TITLE = "Infraestructura";

export const HEADLINE: [string, string] = ["Infraestructura,", "bien cimentada."];

export const LEAD =
  "Preparamos dónde vive tu sistema: servidores en la nube, base de datos, dominio con HTTPS, respaldos y monitoreo. Para que funcione rápido, cuide tu información y esté listo para crecer.";

export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Preparar los servidores, la base de datos y la red donde vive tu sistema." },
  { term: "Para qué", text: "Que funcione rápido, seguro y pueda crecer contigo." },
  { term: "Quién participa", text: "Nuestro equipo, y tú con tu dominio y la nube que elijamos juntos." },
];

/* ---------- What happens on every click, as a route ---------- */

type Logo = { key: TechKey; name: string };

export type HopIcon = "globe" | "bolt" | "lock" | "split" | "server" | "db";

export const ROUTE = {
  title: ["Lo que pasa", "en cada clic."] as [string, string],
  text: "Cuando alguien abre tu sistema, su petición recorre varias piezas en una fracción de segundo. Cada una tiene su trabajo:",
  command: "traceroute tuproyecto.com",
  hops: [
    { icon: "globe", host: "dns", name: "Dominio", text: "Traduce tuproyecto.com a la dirección de tus servidores." },
    {
      icon: "bolt",
      host: "cdn",
      name: "CDN",
      text: "Entrega imágenes y archivos desde un punto cercano a quien entra.",
      logos: [{ key: "cloudflare", name: "Cloudflare" }],
    },
    { icon: "lock", host: "tls", name: "HTTPS", text: "Cifra todo lo que viaja entre el navegador y tu sistema." },
    { icon: "split", host: "lb", name: "Balanceador", text: "Reparte las visitas entre los servidores disponibles." },
    {
      icon: "server",
      host: "app",
      name: "Servidores",
      text: "Corren tu sistema, empacado en contenedores.",
      logos: [
        { key: "docker", name: "Docker" },
        { key: "nextjs", name: "Next.js" },
        { key: "nestjs", name: "NestJS" },
      ],
    },
    {
      icon: "db",
      host: "db",
      name: "Base de datos",
      text: "Guarda tu información, con caché para lo que más se consulta.",
      logos: [
        { key: "postgresql", name: "PostgreSQL" },
        { key: "mysql", name: "MySQL" },
        { key: "mongodb", name: "MongoDB" },
        { key: "redis", name: "Redis" },
      ],
    },
  ] as { icon: HopIcon; host: string; name: string; text: string; logos?: Logo[] }[],
};

/* ---------- From zero to online (the scene), and the container's file ---------- */

export const BUILD = {
  title: ["De cero", "a en línea."] as [string, string],
  text: "Tu sistema se empaca en un contenedor y la infraestructura se describe como código: queda documentada y se arma igual cada vez, en la nube que elijas.",
  file: "Dockerfile",
  lines: [
    { op: "FROM", arg: "node:22-alpine", text: "Parte de una base oficial y ligera." },
    { op: "COPY", arg: ". /app", text: "Lleva tu sistema completo." },
    { op: "RUN", arg: "npm ci", text: "Instala siempre las mismas versiones." },
    { op: "HEALTHCHECK", arg: "/salud", text: "Avisa si deja de responder." },
    { op: "CMD", arg: "npm start", text: "Arranca igual en cualquier servidor." },
  ],
  runsOn: "# corre igual en",
  clouds: [
    { key: "aws", name: "AWS" },
    { key: "googlecloud", name: "Google Cloud" },
    { key: "azure", name: "Microsoft Azure" },
  ] as Logo[],
};

/* ---------- It grows when it has to, step by step ---------- */

export type Rig = "server" | "db" | "split" | "ghost";
type Fit = { glyph: GlyphKind; name: string; href: string };
const WEB: Fit = { glyph: "web", name: "Desarrollo web", href: "/solutions/web-development" };
const ERP: Fit = { glyph: "erp", name: "ERP & CRM", href: "/solutions/erp-crm" };
const SOFTWARE: Fit = { glyph: "software", name: "Software a medida", href: "/solutions/custom-software" };
const AGENT: Fit = { glyph: "agent", name: "Agentes IA", href: "/solutions/ai-agents" };
const ECOMMERCE: Fit = { glyph: "ecommerce", name: "E-commerce", href: "/solutions/ecommerce" };
const APPS: Fit = { glyph: "app", name: "Apps", href: "/solutions/apps" };
const SAAS: Fit = { glyph: "saas", name: "SaaS & Plataformas", href: "/solutions/saas-platforms" };

export const GROWTH = {
  title: ["Crece", "cuando haga falta."] as [string, string],
  text: "No hace falta empezar en grande. Cada solución arranca a su medida y sube de escalón cuando crecen sus usuarios, sin rehacer el sistema.",
  label: "# suele empezar aquí",
  steps: [
    { name: "Un servidor", rig: ["server"], text: "Todo en un mismo lugar, a la medida de lo que hoy se usa.", fits: [WEB] },
    { name: "Base de datos aparte", rig: ["server", "db"], text: "La información en su propio servidor, con respaldos.", fits: [ERP, SOFTWARE, AGENT] },
    {
      name: "Varios servidores",
      rig: ["split", "server", "server", "db"],
      text: "Un balanceador reparte las visitas; si uno se detiene, los demás siguen.",
      fits: [ECOMMERCE, APPS],
    },
    {
      name: "Autoescalado",
      rig: ["split", "server", "server", "ghost", "db"],
      text: "Se suman servidores cuando sube el uso y se quitan cuando baja.",
      fits: [SAAS],
    },
  ] as { name: string; rig: Rig[]; text: string; fits: Fit[] }[],
};

/* ---------- What runs by itself, as a crontab ---------- */

export const CRON = {
  title: ["Lo que corre", "mientras duermes."] as [string, string],
  text: "Hay tareas que se hacen solas, a su hora, sin que nadie las pida. Así se ven en el servidor, y esto es lo que hace cada una:",
  fields: ["min", "hora", "día", "mes", "sem"],
  jobs: [
    { cron: ["*/5", "*", "*", "*", "*"], task: "monitoreo", when: "Cada 5 minutos", text: "Revisa que cada servicio responda y avisa si algo falla." },
    { cron: ["0", "2", "*", "*", "*"], task: "limpieza", when: "Cada noche, 2:00", text: "Borra archivos temporales y bitácoras viejas." },
    { cron: ["0", "3", "*", "*", "*"], task: "respaldo", when: "Cada noche, 3:00", text: "Respalda la base de datos, cifrada y en otro lugar." },
    { cron: ["0", "5", "*", "*", "*"], task: "certificado", when: "Cada día", text: "Revisa el certificado HTTPS y lo renueva antes de que venza." },
    { cron: ["0", "4", "*", "*", "0"], task: "parches", when: "Cada domingo", text: "Aplica las actualizaciones de seguridad del servidor." },
    { cron: ["0", "6", "1", "*", "*"], task: "restaurar", when: "Cada mes", text: "Prueba que un respaldo se pueda restaurar de verdad." },
  ],
};

/* ---------- Closed by default: the firewall's rules ---------- */

export type Act = "allow" | "deny" | "redirect";

export const FIREWALL = {
  title: ["Cerrado", "por defecto."] as [string, string],
  text: "Solo se abre lo que tu sistema necesita para funcionar. Todo lo demás, empezando por la base de datos, no se ve desde internet.",
  name: "reglas de entrada",
  from: "desde",
  rules: [
    { port: "443", act: "allow", label: "ALLOW", from: "Internet", text: "HTTPS: tu sitio, tu panel y tu API." },
    { port: "80", act: "redirect", label: "→ 443", from: "Internet", text: "Quien entra sin HTTPS pasa a HTTPS." },
    { port: "22", act: "allow", label: "ALLOW", from: "Solo el equipo", text: "Mantenimiento, con llave y sin contraseña." },
    { port: "5432", act: "deny", label: "DENY", from: "Internet", text: "La base de datos solo habla con tus servidores." },
    { port: "6379", act: "deny", label: "DENY", from: "Internet", text: "La caché, igual: solo por dentro." },
    { port: "*", act: "deny", label: "DENY", from: "Todo lo demás", text: "Lo que no está en la lista, no entra." },
  ] as { port: string; act: Act; label: string; from: string; text: string }[],
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "¿Quieres que tu sistema esté listo para crecer desde el primer día? Cuéntanos tu idea y vemos dónde debe vivir.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre la infraestructura";
export const FAQ: Faq[] = [
  {
    q: "¿Dónde va a vivir mi sistema?",
    a: "En la nube que mejor le quede a tu solución, como AWS, Google Cloud o Azure. Lo decidimos contigo en esta etapa, según lo que necesita y cómo va a crecer.",
  },
  {
    q: "¿Qué pasa si crecen mis usuarios?",
    a: "La infraestructura se amplía: más servidores, una base de datos más grande o caché. Tu sistema no se tiene que rehacer.",
  },
  {
    q: "¿Qué pasa si se pierde información?",
    a: "La base de datos se respalda sola todos los días, y se prueba que esos respaldos se puedan restaurar.",
  },
  {
    q: "¿Necesito tener mi propio dominio?",
    a: "Es lo recomendable: tu sistema vive en tu dominio y con HTTPS. Si todavía no tienes uno, lo vemos en esta etapa.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Cuéntanos qué quieres construir y cuántas personas lo van a usar. Con eso vemos dónde y cómo debe vivir.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
