import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/TechSection";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/architecture says (Ian, 2026-11-27): we design
 * with you your site, your SaaS, your ERP, your CRM, whatever it is; how it
 * looks and how it works inside. Information first, arranged differently from
 * the analysis page, no boxes, no numbered sections, no characters, and the
 * icons of the tools we design with (only from the site's own list). No
 * deliverables, times or anything contractual.
 */

export const TITLE = "Diseño y arquitectura";

export const HEADLINE: [string, string] = ["Diseño y", "arquitectura."];

export const LEAD =
  "Antes de escribir una línea de código, diseñamos contigo cómo se va a ver, cómo se va a usar y cómo va a funcionar por dentro tu sitio, tu app, tu ERP, tu CRM o tu plataforma.";

export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Diseñar juntos las pantallas y las partes del sistema." },
  { term: "Para qué", text: "Ver y probar tu sistema antes de construirlo." },
  { term: "Quién participa", text: "Tú, quienes lo van a usar y nuestro equipo." },
];

/* ---------- We design it with you, solution by solution ---------- */

export const CODESIGN = {
  title: ["Lo diseñamos", "contigo."] as [string, string],
  text: "No llegamos con algo ya hecho: lo diseñamos junto contigo, sobre lo que salió del análisis. Esto es lo que diseñamos en cada solución.",
  items: [
    { glyph: "web", name: "Tu página web", text: "El mapa de páginas, lo que dice cada una y cómo se ve con tu marca.", href: "/solutions/web-development" },
    { glyph: "ecommerce", name: "Tu tienda en línea", text: "El catálogo, la página de cada producto, el carrito y el pago.", href: "/solutions/ecommerce" },
    { glyph: "erp", name: "Tu ERP y tu CRM", text: "Los módulos, las pantallas de cada área y la ficha de cada cliente.", href: "/solutions/erp-crm" },
    { glyph: "saas", name: "Tu SaaS o plataforma", text: "Los planes, los roles, el panel de administración y el espacio de cada cliente.", href: "/solutions/saas-platforms" },
    { glyph: "app", name: "Tu app", text: "Las pantallas en el teléfono y lo que pasa cuando no hay señal.", href: "/solutions/apps" },
    { glyph: "software", name: "Tu software a medida", text: "Cada proceso de tu negocio convertido en pantallas y pasos.", href: "/solutions/custom-software" },
    { glyph: "agent", name: "Tu agente o automatización", text: "La conversación, las reglas y lo que hace por su cuenta.", href: "/solutions/ai-agents" },
  ] as { glyph: GlyphKind; name: string; text: string; href: string }[],
  more: { name: "Lo que quieras", text: "¿Otra idea? También la diseñamos contigo, desde cero.", href: "/contact" },
};

/* ---------- What you see, and what you don't ---------- */

export type PlaneIcon = "flow" | "layout" | "palette" | "cursor" | "blocks" | "db" | "plug" | "cloud";
export const PLANES = {
  title: ["Lo que ves,", "y lo que no."] as [string, string],
  text: "Un sistema se diseña en dos planos: cómo lo usas y cómo funciona por dentro. Los dos se diseñan al mismo tiempo, para que encajen.",
  seen: {
    name: "Diseño",
    note: "Lo que ves",
    items: [
      { icon: "flow", name: "Flujos", text: "Los pasos que sigue cada usuario." },
      { icon: "layout", name: "Bocetos", text: "Dónde va cada cosa en cada pantalla." },
      { icon: "palette", name: "Diseño visual", text: "Tu marca: colores, letra e iconos." },
      { icon: "cursor", name: "Prototipo", text: "Las pantallas enlazadas, para probarlas." },
    ] as { icon: PlaneIcon; name: string; text: string }[],
  },
  unseen: {
    name: "Arquitectura",
    note: "Lo que no ves",
    items: [
      { icon: "blocks", name: "Componentes", text: "Las partes del sistema y el trabajo de cada una." },
      { icon: "db", name: "Datos", text: "Qué se guarda y cómo se relaciona." },
      { icon: "plug", name: "Conexiones", text: "Las APIs y las herramientas con las que habla." },
      { icon: "cloud", name: "Infraestructura", text: "Dónde vive, cómo crece y cómo se protege." },
    ] as { icon: PlaneIcon; name: string; text: string }[],
  },
};

/* ---------- From sketch to prototype (the scene) ---------- */

export const PROTO = {
  title: ["Del boceto", "al prototipo."] as [string, string],
  text: "Las pantallas pasan por tres niveles de detalle. En cada uno decides algo distinto, y cambiar algo aquí es mucho más fácil que cambiarlo ya programado.",
  levels: [
    { name: "Boceto", level: 1, text: "Bloques en gris: qué va en cada pantalla y en qué orden.", decides: "El orden y lo que falta" },
    { name: "Diseño", level: 2, text: "Tu marca, el contenido real y cada estado: vacío, cargando, con error.", decides: "Cómo se ve" },
    { name: "Prototipo", level: 3, text: "Las pantallas enlazadas: das clic y avanza como el sistema real.", decides: "Cómo se usa" },
  ],
};

/* ---------- Inside, in layers ---------- */

export const LAYERS = {
  title: ["Por dentro,", "en capas."] as [string, string],
  text: "La arquitectura acomoda el sistema en capas que se hablan entre sí. Así cada parte se puede cambiar o crecer sin romper las demás.",
  rows: [
    { name: "Interfaz", text: "Lo que ve cada usuario: en la web, en el teléfono o en la computadora.", tech: ["nextjs", "react", "reactnative", "tailwind"] },
    { name: "Lógica y APIs", text: "Las reglas de tu negocio y las puertas para conectar otras herramientas.", tech: ["nestjs", "fastapi", "express", "laravel"] },
    { name: "Datos", text: "Dónde y cómo se guarda la información, y quién puede verla.", tech: ["postgresql", "mysql", "mongodb", "redis"] },
    { name: "Infraestructura", text: "Los servidores donde vive, sus respaldos y su seguridad.", tech: ["aws", "googlecloud", "azure", "docker"] },
  ] as { name: string; text: string; tech: TechKey[] }[],
};

/* ---------- The decisions made here ---------- */

export const DECISIONS = {
  title: ["Las decisiones", "que se toman aquí."] as [string, string],
  text: "Cada una se toma contigo, con lo que salió del análisis, y te explicamos el porqué de cada opción.",
  head: ["La pregunta", "Las opciones", "Cómo se decide"],
  rows: [
    { q: "¿Web, app o las dos?", options: "Sitio o sistema web, app de teléfono, app de escritorio.", how: "Según quién lo usa, dónde y en qué equipo." },
    { q: "¿Qué base de datos?", options: "Relacional o de documentos.", how: "Según cómo se relaciona tu información." },
    { q: "¿Dónde va a vivir?", options: "En la nube o en un servidor propio.", how: "Según el uso que va a tener y quién lo mantiene." },
    { q: "¿Con qué se conecta?", options: "Pagos, WhatsApp, correo y tus sistemas actuales.", how: "Según lo que salió en el análisis." },
    { q: "¿Cómo entra cada usuario?", options: "Correo y contraseña, su cuenta de Google o Microsoft, y su rol.", how: "Según quién lo usa y qué debe ver." },
  ],
};

/* ---------- The tools ---------- */

export const TOOLS = {
  title: ["Con qué", "lo diseñamos."] as [string, string],
  text: "Herramientas profesionales para dibujar las pantallas, los datos y la nube antes de construir.",
  groups: [
    {
      name: "Pantallas y prototipos",
      items: [
        { key: "figma", name: "Figma" },
        { key: "canva", name: "Canva" },
      ],
    },
    {
      name: "Datos y APIs",
      items: [
        { key: "postgresql", name: "PostgreSQL" },
        { key: "mongodb", name: "MongoDB" },
        { key: "postman", name: "Postman" },
      ],
    },
    {
      name: "Nube",
      items: [
        { key: "aws", name: "AWS" },
        { key: "googlecloud", name: "Google Cloud" },
        { key: "azure", name: "Microsoft Azure" },
        { key: "docker", name: "Docker" },
      ],
    },
  ] as { name: string; items: { key: TechKey; name: string }[] }[],
};

/* ---------- You decide at every step ---------- */

export const CHECKS = {
  title: ["Tú decides", "en cada paso."] as [string, string],
  text: "Nada pasa a desarrollo sin que lo hayas visto. Estos son los momentos en los que revisamos juntos:",
  items: ["El mapa de pantallas", "Los bocetos", "El diseño visual", "El prototipo", "La arquitectura, explicada en simple"],
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "Cuéntanos qué quieres construir y lo diseñamos contigo, pantalla por pantalla, antes de programar.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre el diseño y la arquitectura";
export const FAQ: Faq[] = [
  {
    q: "¿Necesito saber de diseño?",
    a: "No. Tú nos cuentas cómo trabajas y qué te gusta; nosotros lo convertimos en pantallas que revisas y comentas.",
  },
  {
    q: "¿Se usa mi marca?",
    a: "Sí: tu logo, tus colores y tu forma de hablar. Si todavía no tienes una guía de marca, partimos de lo que ya usas.",
  },
  {
    q: "¿Y si algo no me convence?",
    a: "Para eso es esta etapa: se ajusta en el boceto o en el prototipo, antes de programar, que es cuando cambiar es más fácil.",
  },
  {
    q: "¿Por qué diseñar la arquitectura si no se ve?",
    a: "Porque de ella depende que el sistema sea rápido, seguro y pueda crecer. Una base mal pensada se nota después, cuando cambiarla es mucho más difícil.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Con una plática sobre lo que quieres construir. Primero entendemos tu negocio y después lo diseñamos contigo.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
