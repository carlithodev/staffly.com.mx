import type { TechKey } from "@/components/solutions/TechSection";
import type { Band, Faq, Story } from "./story";

/**
 * Everything /solutions/saas-platforms says and shows (Ian, 2026-11-26): the
 * same structure as the other Soluciones pages, selling and technical, and
 * generic: no particular business or company in the examples (not "a SaaS for
 * a bakery"), only what any platform has: clients in their own space, users
 * and roles, plans that charge themselves, an admin panel, the cloud and an
 * API. Only what Staffly offers: no metrics, prices, times or promises.
 */

export const TITLE = "SaaS & Plataformas digitales";

export const HEADLINE: [string[], string[]] = [
  ["Tu plataforma,", "en la nube."],
  ["Lista para", "crecer."],
];

export const LEAD = "Plataformas y software por suscripción: cada cliente entra desde el navegador a su propia cuenta, con sus usuarios, y tú lo administras todo desde un panel.";

/* ---------- 2 · Intro: one platform, many clients ---------- */

export const INTRO: Story = {
  title: ["Una plataforma,", "muchos clientes."],
  text: "Un SaaS vive en la nube y se usa desde el navegador. Se construye una vez y lo usan muchos clientes, cada uno en su espacio, con sus usuarios y sus datos aparte. Cuando lo mejoras, les llega a todos.",
};
/** One platform on the left, the clients it serves on the right (generic initials). */
export const ONE_MANY = {
  one: "Una plataforma",
  many: "Cada cliente, en su cuenta",
  clients: ["A", "B", "C", "D", "E"],
};

/* ---------- 3, 4 · Users and roles, and getting in safely ---------- */

export const ROLES: Story = {
  title: ["Cada quien,", "con su acceso."],
  text: "Cada cliente invita a su equipo y le da un rol: quién administra, quién edita y quién solo consulta. Los permisos se revisan en el servidor, no solo en la pantalla: nadie entra a lo que no le toca.",
};
/** Who may do what: a dot for each action a role has. */
export const PERMISSIONS = {
  actions: ["Ver", "Editar", "Invitar", "Pagos"],
  roles: [
    { name: "Admin", can: [true, true, true, true] },
    { name: "Editor", can: [true, true, false, false] },
    { name: "Lector", can: [true, false, false, false] },
  ],
};

export const ACCESS: Story = {
  title: ["Entrar fácil,", "y seguro."],
  text: "Inicio de sesión con correo o con la cuenta de Google o Microsoft, verificación en dos pasos y contraseñas que se guardan con hash, nunca tal cual. Las sesiones caducan y cada acción queda en una bitácora.",
};
export const CODE = {
  digits: "482 913",
  text: "Verificación en dos pasos: un código que cambia cada 30 segundos.",
};

/* ---------- 5, 6 · Plans that charge themselves, and the admin panel ---------- */

export const PLANS: Story = {
  title: ["Tus planes,", "cobrados solos."],
  text: "Defines tus planes y lo que incluye cada uno: usuarios, espacio o funciones. El cliente elige, paga con tarjeta y la plataforma cobra cada mes por su cuenta. Si necesita más, sube de plan en un clic.",
};
/** The plans, as steps: what grows from one to the next (no prices: they're yours). */
export const LADDER: { name: string; text: string }[] = [
  { name: "Básico", text: "Para empezar" },
  { name: "Pro", text: "Para equipos" },
  { name: "Empresa", text: "Sin límites" },
];

export const ADMIN: Story = {
  title: ["Tu plataforma,", "bajo control."],
  text: "Desde el panel de administración ves a todos tus clientes: en qué plan están, cuánto la usan, quién está en prueba y quién por renovar. Desde ahí das soporte, ajustas planes y ves cómo crece tu plataforma.",
};
/** The states an account goes through, as the panel shows them. */
export const STATES: { name: string; tone: "amber" | "green" | "blue" | "grey" }[] = [
  { name: "En prueba", tone: "amber" },
  { name: "Activa", tone: "green" },
  { name: "Por renovar", tone: "blue" },
  { name: "Cancelada", tone: "grey" },
];
export const STATES_NOTE = "Cada cuenta, con su estado y su historial.";

/* ---------- 7, 8 · Growing in the cloud, and the API ---------- */

export const SCALE: Story = {
  title: ["Más usuarios,", "el mismo servicio."],
  text: "La plataforma corre en la nube: cuando sube el uso se suman servidores, y cuando baja se quitan. Las versiones nuevas salen sin apagar nada, con respaldos automáticos y monitoreo de cada servicio.",
};
/** What's watched, each with its last days as bars (no figures). */
export const HEALTH: { name: string; off?: number }[] = [{ name: "Aplicación" }, { name: "API" }, { name: "Base de datos" }, { name: "Respaldos" }];
export const HEALTH_NOTE = "Monitoreo de cada servicio, día y noche.";

export const API: Story = {
  title: ["Abierta a", "otras herramientas."],
  text: "Con una API y webhooks tu plataforma comparte datos con otros sistemas: tus clientes conectan sus herramientas con su propia llave, y cuando pasa algo importante, la plataforma avisa sola a quien lo necesita.",
};
/** A call to the platform's API and the notice it sends after it. */
export const SNIPPET: { method: string; path: string; lines: [string, string][] } = {
  method: "POST",
  path: "/api/v1/registros",
  lines: [
    ["Authorization", "Bearer ••••••••"],
    ["Respuesta", "201 Created"],
    ["Webhook", "registro.creado"],
  ],
};

/* ---------- 9 · Technologies ---------- */

export const TECH_TITLE: [string, string] = ["La base", "de tu plataforma."];
export const TECH_TEXT = "Tecnologías probadas en la nube, para una plataforma segura, rápida y lista para crecer.";
export const TECH_GROUPS: { name: string; items: { key: TechKey; name: string }[] }[] = [
  {
    name: "Interfaz",
    items: [
      { key: "figma", name: "Figma" },
      { key: "nextjs", name: "Next.js" },
      { key: "react", name: "React" },
      { key: "tailwind", name: "Tailwind CSS" },
      { key: "typescript", name: "TypeScript" },
    ],
  },
  {
    name: "Servidor y datos",
    items: [
      { key: "nestjs", name: "NestJS" },
      { key: "fastapi", name: "FastAPI" },
      { key: "postgresql", name: "PostgreSQL" },
      { key: "redis", name: "Redis" },
      { key: "socketio", name: "Socket.IO" },
    ],
  },
  {
    name: "Nube y operación",
    items: [
      { key: "aws", name: "AWS" },
      { key: "googlecloud", name: "Google Cloud" },
      { key: "azure", name: "Microsoft Azure" },
      { key: "docker", name: "Docker" },
      { key: "cloudflare", name: "Cloudflare" },
    ],
  },
];

/* ---------- 10, 11 · Band and questions ---------- */

export const BAND: Band = {
  text: "¿Tienes una idea de software para vender por suscripción, o una plataforma para tus clientes o tu equipo? Cuéntanos y te decimos cómo armarla.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre SaaS y plataformas";
export const FAQ: Faq[] = [
  {
    q: "¿Qué diferencia hay entre un SaaS y una plataforma?",
    a: "Un SaaS es una plataforma que vendes por suscripción a muchos clientes. Una plataforma también puede ser para tu propia empresa, tus clientes o tus proveedores, sin cobrar por usarla. Se construyen con las mismas piezas.",
  },
  {
    q: "¿Cómo les cobro a mis clientes?",
    a: "Con planes mensuales o anuales que se cobran solos a través de una pasarela de pago. Los planes y sus precios los decides tú; la comisión de cada cobro es de la pasarela.",
  },
  {
    q: "¿Un cliente puede ver los datos de otro?",
    a: "No: cada cliente tiene su propio espacio y la plataforma separa sus datos en cada consulta. Ver todo solo lo puedes tú, desde el panel de administración.",
  },
  {
    q: "¿Qué pasa cuando crece el número de usuarios?",
    a: "La plataforma se construye en la nube para crecer con ella: cuando hay más uso se suman recursos, sin tener que rehacerla.",
  },
  {
    q: "¿Se puede conectar con otras herramientas?",
    a: "Sí: con una API y webhooks tu plataforma intercambia datos con otros sistemas, y tus clientes pueden conectar los suyos.",
  },
  {
    q: "¿Puede trabajar E-ffly dentro de mi plataforma?",
    a: "Sí: E-ffly, nuestro agente de IA, se adapta a tu plataforma y ayuda a tus usuarios a encontrar lo que buscan y resolver dudas, a cualquier hora.",
    link: { label: "Ver agentes IA", href: "/solutions/ai-agents" },
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas tu idea, quién la va a usar y cómo la quieres cobrar. Con eso definimos los módulos, los roles y los planes, la diseñamos y la construimos.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
