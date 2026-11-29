import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/techLogos";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/development says (Ian, 2026-11-27): the same
 * structure, information first, and this time the information itself is laid
 * out the way a developer sees it (a version history, an environment file,
 * code, a project tree, a diff), still explained for the client. No boxes, no
 * numbered sections, no characters. Fits what Staffly sells; no deliverables,
 * times or anything contractual (method.ts: "revisable desde el principio").
 */

export const TITLE = "Desarrollo";

export const HEADLINE: [string, string] = ["Desarrollo,", "pieza por pieza."];

export const LEAD = "Construimos tu sistema por partes que funcionan desde el primer avance: lo ves crecer, lo pruebas y opinas mientras se programa, no hasta el final.";

export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Programar el sistema por partes, con revisiones constantes." },
  { term: "Para qué", text: "Que veas y pruebes el avance desde el principio." },
  { term: "Quién participa", text: "Nuestro equipo de desarrollo, y tú en cada revisión." },
];

/* ---------- Versions that already work (a git log) ---------- */

export const VERSIONS = {
  title: ["En versiones", "que ya funcionan."] as [string, string],
  text: "No construimos todo para enseñarlo al final: el sistema crece en versiones, y cada una ya hace algo que puedes usar y revisar.",
  commits: [
    { hash: "a3f9c21", tag: "v0.1", title: "La base", text: "Estructura del proyecto, base de datos, inicio de sesión y roles." },
    { hash: "7be04d8", tag: "v0.2", title: "El primer módulo", text: "La parte más importante para tu negocio, ya funcionando de principio a fin." },
    { hash: "c51e9a0", tag: "v0.3", title: "Más módulos y conexiones", text: "Lo que sigue en prioridad, y las herramientas con las que se habla." },
    { hash: "e08b37f", tag: "v0.4", title: "Tus comentarios", text: "Los ajustes que salieron de tus revisiones de cada versión." },
    { hash: "f2d61c4", tag: "v1.0", title: "Completo", text: "Todo lo acordado en el diseño, listo para la etapa de pruebas." },
  ],
};

/* ---------- You see it move (the scene) and the three environments ---------- */

export const LIVE = {
  title: ["Lo ves avanzar", "en cada versión."] as [string, string],
  text: "Cada cambio pasa por revisiones automáticas y se publica en un entorno de revisión solo para ti, donde lo pruebas antes de que llegue a tu negocio.",
  envs: [
    { key: "DESARROLLO", value: "Donde programamos y probamos cada cambio." },
    { key: "REVISION", value: "Donde tú ves y pruebas el avance, sin tocar tu operación." },
    { key: "PRODUCCION", value: "Donde lo usa tu negocio, cuando ya está listo." },
  ],
};

/* ---------- Good practices, as a file ---------- */

export const PRACTICES = {
  title: ["Bien hecho,", "por dentro."] as [string, string],
  text: "Lo que no se ve también se cuida. Estas prácticas hacen que tu sistema sea confiable, fácil de mantener y fácil de hacer crecer.",
  file: "calidad.config",
  rows: [
    { key: "control_de_versiones", value: "Git", text: "Cada cambio queda guardado y se puede regresar a cualquier punto." },
    { key: "revision_de_codigo", value: "siempre", text: "Cada cambio lo revisa otra persona del equipo antes de unirse." },
    { key: "tipado", value: "TypeScript", text: "Muchos errores se detectan antes de que lleguen a ti." },
    { key: "pruebas_automaticas", value: "en cada cambio", text: "Revisan solas que lo que ya funcionaba siga funcionando." },
    { key: "seguridad", value: "desde el inicio", text: "Contraseñas y llaves fuera del código, y datos validados en el servidor." },
  ],
};

/* ---------- The stack of each solution, as a project tree ---------- */

export const STACKS = {
  title: ["Con lo que necesita", "cada solución."] as [string, string],
  text: "No usamos la misma herramienta para todo: cada solución se construye con las tecnologías que mejor le quedan.",
  root: "tu-proyecto/",
  rows: [
    { dir: "sitio-web", glyph: "web", href: "/solutions/web-development", label: "Desarrollo web", tech: ["nextjs", "react", "tailwind"] },
    { dir: "tienda", glyph: "ecommerce", href: "/solutions/ecommerce", label: "E-commerce", tech: ["nextjs", "nestjs", "postgresql"] },
    { dir: "app", glyph: "app", href: "/solutions/apps", label: "Apps", tech: ["reactnative", "expo", "firebase"] },
    { dir: "erp-crm", glyph: "erp", href: "/solutions/erp-crm", label: "ERP & CRM", tech: ["nestjs", "postgresql", "redis"] },
    { dir: "software-a-medida", glyph: "software", href: "/solutions/custom-software", label: "Software a medida", tech: ["typescript", "laravel", "tauri"] },
    { dir: "plataforma-saas", glyph: "saas", href: "/solutions/saas-platforms", label: "SaaS & Plataformas", tech: ["nextjs", "fastapi", "docker"] },
    { dir: "agente-ia", glyph: "agent", href: "/solutions/ai-agents", label: "Agentes IA", tech: ["python", "fastapi", "claude"] },
  ] as { dir: string; glyph: GlyphKind; href: string; label: string; tech: TechKey[] }[],
};

/* ---------- Why in parts, as a diff ---------- */

export const DIFF = {
  title: ["Por qué", "por partes."] as [string, string],
  text: "Construir en versiones cambia cómo vives el proyecto. Así se ve la diferencia:",
  file: "como-se-construye",
  pairs: [
    ["Ves el sistema hasta el final.", "Lo ves desde la primera versión."],
    ["Tus comentarios llegan cuando ya está hecho.", "Comentas mientras se construye."],
    ["Un error se descubre ya en uso.", "Las revisiones automáticas lo detectan antes."],
    ["Todo se entrega de golpe.", "Lo más importante funciona primero."],
  ] as [string, string][],
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "Cuéntanos qué quieres construir y lo programamos por partes, contigo revisando cada avance.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre el desarrollo";
export const FAQ: Faq[] = [
  {
    q: "¿Puedo ver el avance?",
    a: "Sí: desde las primeras versiones tienes un entorno de revisión donde ves y pruebas lo que se va construyendo.",
  },
  {
    q: "¿Y si quiero cambiar algo a mitad del desarrollo?",
    a: "Se puede. Lo vemos en la siguiente revisión y lo acomodamos según lo que mueve; por eso se construye por partes.",
  },
  {
    q: "¿Qué tecnologías usan?",
    a: "Las que mejor le quedan a cada solución, de un conjunto de tecnologías modernas y probadas.",
    link: { label: "Ver las tecnologías", href: "/technologies" },
  },
  {
    q: "¿Mi operación se detiene mientras tanto?",
    a: "No. Todo se programa y se revisa aparte; tu negocio sigue como siempre hasta que el sistema está listo.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Con una plática sobre lo que quieres construir. Antes de programar, lo analizamos y lo diseñamos contigo.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
