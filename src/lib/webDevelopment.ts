import type { TechKey } from "@/components/solutions/TechSection";
import type { Band, Faq, Story } from "./story";

/**
 * Everything /solutions/web-development says and shows (Ian, 2026-11-26): you
 * already have your business, push it by showing it to the whole world. Then
 * the usual structure, covering all of web development (sites, landing pages,
 * design, any screen, speed and search), selling and technical. Only what
 * Staffly offers: no metrics, prices, times or promises (no search positions).
 * Scenes use made-up businesses and data.
 */

export const TITLE = "Desarrollo web";

export const HEADLINE: [string[], string[]] = [
  ["Tu negocio", "ya existe."],
  ["Muéstraselo", "al mundo."],
];

export const LEAD =
  "Sitios web y landing pages hechos para tu negocio: se ven bien en cualquier pantalla, cargan rápido y hacen fácil que te encuentren y te escriban.";

/* ---------- 2 · Intro: from a search to a new client ---------- */

export const INTRO: Story = {
  title: ["De una búsqueda", "a un cliente nuevo."],
  text: "Antes de comprar, la gente busca en internet. Tu sitio es lo primero que ve: le dice quién eres, qué haces y cómo contactarte, a cualquier hora, aunque tu negocio esté cerrado.",
};
/** One night of a site at work (made-up times, the same as the scene). */
export const HOURS: { time: string; text: string }[] = [
  { time: "11:40 p. m.", text: "Alguien busca lo que vendes." },
  { time: "11:41 p. m.", text: "Encuentra tu sitio y ve tu trabajo." },
  { time: "11:43 p. m.", text: "Te deja sus datos." },
  { time: "9:00 a. m.", text: "Tú le contestas." },
];

/* ---------- 3, 4 · A whole site, with your brand ---------- */

export const SITE: Story = {
  title: ["Cada página,", "con su trabajo."],
  text: "Un sitio web presenta tu negocio por partes: qué haces, quién está detrás, tu trabajo y cómo llegar. Cada página tiene un objetivo y todas llevan al mismo lugar: que te escriban.",
};
/** The pages of a site, as its own addresses. */
export const PAGES: { path: string; text: string }[] = [
  { path: "/", text: "Quién eres, en un vistazo" },
  { path: "/servicios", text: "Qué haces y para quién" },
  { path: "/proyectos", text: "Tu trabajo, en fotos" },
  { path: "/nosotros", text: "Por qué elegirte" },
  { path: "/contacto", text: "Mapa, WhatsApp y formulario" },
];

export const DESIGN: Story = {
  title: ["Con tu marca,", "no con una plantilla."],
  text: "Diseñamos tu sitio desde cero, con tu logo, tus colores, tus fotos y tu forma de hablar, para que se vea como tu negocio y no como cualquier otro. Primero se diseña y después se programa.",
};
export const BRAND: string[] = ["Tu logo", "Tus colores", "Tu tipografía", "Tus fotos"];

/* ---------- 5, 6 · Landing pages ---------- */

export const LANDING: Story = {
  title: ["Una página,", "un solo objetivo."],
  text: "Una landing page es una sola página hecha para una cosa. Quien llega desde un anuncio encuentra justo lo que vio, sin menús que lo distraigan, y un botón claro para dar el siguiente paso.",
};
export const LANDING_USES = ["Promociones", "Lanzamientos", "Eventos", "Campañas en redes", "Inscripciones", "Preventas"];

export const CONVERT: Story = {
  title: ["Hecha para", "que te escriban."],
  text: "Cada parte de la página lleva a una sola acción. Y con enlaces etiquetados y analítica se sabe de dónde llega cada visita: qué anuncio, qué red o qué búsqueda trae a tus clientes.",
};
/** The parts of a landing page, lettered as in its illustration. */
export const ANATOMY: { letter: string; name: string; text: string }[] = [
  { letter: "A", name: "Título", text: "Qué ofreces, en una frase." },
  { letter: "B", name: "Beneficios", text: "Por qué te conviene." },
  { letter: "C", name: "Confianza", text: "Fotos, opiniones y datos reales." },
  { letter: "D", name: "Acción", text: "Un botón que se ve." },
];

/* ---------- 7, 8 · Any screen, fast and easy to find ---------- */

export const SCREENS: Story = {
  title: ["Cualquier pantalla,", "el mismo sitio."],
  text: "Tu sitio se acomoda solo al tamaño de cada pantalla: en el celular el menú se guarda, las columnas se apilan y los botones crecen para el dedo. Nada se corta ni hay que hacer zoom.",
};
export const BREAKPOINTS: { device: "phone" | "tablet" | "laptop"; name: string; width: string }[] = [
  { device: "phone", name: "Celular", width: "390 px" },
  { device: "tablet", name: "Tableta", width: "768 px" },
  { device: "laptop", name: "Computadora", width: "1440 px" },
];

export const FOUND: Story = {
  title: ["Rápido y fácil", "de encontrar."],
  text: "Lo construimos para que cargue rápido y para que los buscadores lo entiendan: cada página lleva su título y su descripción, imágenes optimizadas, mapa del sitio, HTTPS y una vista previa cuando lo compartes por WhatsApp.",
};
/** How one page reads in a search engine (made-up business). */
export const SNIPPET = {
  url: "alma-pasteleria.mx › pasteles",
  title: "Pasteles para cada ocasión | Pastelería Alma",
  text: "Pasteles de chocolate, tres leches y frutos rojos, hechos el mismo día. Pide el tuyo en línea o por WhatsApp.",
  note: "Título y descripción, escritos para cada página.",
};

/* ---------- 9 · Technologies ---------- */

export const TECH_TITLE: [string, string] = ["Las herramientas", "de tu sitio."];
export const TECH_TEXT = "Tecnologías modernas y probadas, para que tu sitio sea rápido, seguro y fácil de mantener.";
export const TECH_GROUPS: { name: string; items: { key: TechKey; name: string }[] }[] = [
  {
    name: "Diseño e interfaz",
    items: [
      { key: "figma", name: "Figma" },
      { key: "nextjs", name: "Next.js" },
      { key: "react", name: "React" },
      { key: "tailwind", name: "Tailwind CSS" },
      { key: "typescript", name: "TypeScript" },
    ],
  },
  {
    name: "Formularios y datos",
    items: [
      { key: "express", name: "Express.js" },
      { key: "laravel", name: "Laravel" },
      { key: "supabase", name: "Supabase" },
      { key: "postgresql", name: "PostgreSQL" },
      { key: "mysql", name: "MySQL" },
    ],
  },
  {
    name: "Publicación",
    items: [
      { key: "cloudflare", name: "Cloudflare" },
      { key: "aws", name: "AWS" },
      { key: "googlecloud", name: "Google Cloud" },
      { key: "azure", name: "Microsoft Azure" },
      { key: "docker", name: "Docker" },
    ],
  },
];

/* ---------- 10, 11 · Band and questions ---------- */

export const BAND: Band = {
  text: "¿Tu negocio todavía no tiene sitio, o el que tiene ya no lo representa? Cuéntanos qué haces y te decimos cómo se vería.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre el desarrollo web";
export const FAQ: Faq[] = [
  {
    q: "¿Sitio web o landing page?",
    a: "Un sitio web presenta todo tu negocio en varias páginas. Una landing page es una sola página para un objetivo, como una promoción o una campaña. Muchos negocios empiezan con uno y después suman el otro.",
  },
  {
    q: "¿Mi sitio va a aparecer en Google?",
    a: "Lo construimos para que Google lo entienda: títulos, descripciones, mapa del sitio y buena velocidad. El lugar en el que aparece depende también de otras cosas, como tu competencia y tu contenido, así que no prometemos posiciones.",
  },
  {
    q: "¿Me ayudan a publicarlo con mi dominio?",
    a: "Sí: publicarlo es parte del trabajo. Lo dejamos funcionando con tu dominio, con HTTPS y en un servidor en la nube.",
  },
  {
    q: "¿Y si quiero vender en línea?",
    a: "Una tienda con carrito y pagos es E-commerce, otra de nuestras soluciones. Tu sitio puede empezar mostrando tus productos y crecer a tienda después.",
    link: { label: "Ver E-commerce", href: "/solutions/ecommerce" },
  },
  {
    q: "¿Puede atender E-ffly a quien entra a mi sitio?",
    a: "Sí: E-ffly, nuestro agente de IA, puede contestar en el chat de tu sitio con la información de tu negocio, a cualquier hora.",
    link: { label: "Ver agentes IA", href: "/solutions/ai-agents" },
  },
  {
    q: "¿Qué sitios han hecho?",
    a: "Por ejemplo, el de PixelSound: una empresa de pantallas LED y shows, con video, escenarios en 3D que se giran desde el navegador y un camino directo para cotizar.",
    link: { label: "Ver el caso", href: "/work/pixelsound" },
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas de tu negocio y qué quieres que la gente haga en tu sitio. Con eso definimos las páginas, lo diseñamos y lo construimos.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
