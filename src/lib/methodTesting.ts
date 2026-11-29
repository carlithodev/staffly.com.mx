import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/testing says (Ian, 2026-11-27): the one stage told
 * to explain, not to look technical. Same structure as the other Metodología
 * pages, arranged its own way: two dictionary entries, the pyramid of tests,
 * a test written as a sentence, a checklist per solution and how much each
 * error weighs. No boxes, no numbered sections, no characters, nothing
 * contractual.
 */

export const TITLE = "Pruebas y validación";

export const HEADLINE: [string, string] = ["Pruebas y", "validación."];

export const LEAD = "Antes de lanzar, probamos cada flujo con casos reales y lo validamos contigo. Así, lo que llega a tus clientes ya funciona como debe, en cada pantalla.";

export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Probar cada parte y cada flujo, y validarlo contigo con casos reales." },
  { term: "Para qué", text: "Encontrar los errores antes que tus clientes." },
  { term: "Quién participa", text: "Nuestro equipo, y tú con tu equipo para dar el visto bueno." },
];

/* ---------- Two words, two questions ---------- */

export const WORDS = {
  title: ["Probar y validar", "no es lo mismo."] as [string, string],
  text: "Las dos revisan el sistema, pero contestan preguntas distintas. Hacen falta las dos para lanzar con confianza.",
  entries: [
    {
      word: ["pro", "bar"],
      question: "¿Lo construimos bien?",
      meaning: "Revisar que el sistema hace lo que se diseñó, paso por paso y con casos reales.",
      who: "Nuestro equipo, en cada versión.",
      example: "Al pagar, el total incluye el envío.",
    },
    {
      word: ["va", "li", "dar"],
      question: "¿Construimos lo correcto?",
      meaning: "Confirmar contigo que el sistema resuelve lo que tu negocio necesita.",
      who: "Tú y tu equipo, con su trabajo de todos los días.",
      example: "Mi equipo levanta un pedido de principio a fin sin ayuda.",
    },
  ],
  labels: { kind: "verbo", who: "Quién", example: "Por ejemplo" },
};

/* ---------- The pyramid of tests ---------- */

export const PYRAMID = {
  title: ["De cada pieza", "al flujo completo."] as [string, string],
  text: "Las pruebas van de lo más chico a lo más completo. Abajo hay muchas, rápidas y automáticas; arriba, pocas, y la última la haces tú.",
  axis: ["Más completas", "Más rápidas"] as [string, string],
  tiers: [
    { name: "Aceptación", how: "Contigo", text: "Tú y tu equipo usan el sistema con casos reales y dan el visto bueno." },
    { name: "De principio a fin", how: "Automática", text: "Un flujo completo, como lo haría una persona: entrar, elegir, pagar." },
    { name: "De integración", how: "Automática", text: "Que las piezas trabajen juntas: tu sistema con la base de datos, los pagos o WhatsApp." },
    { name: "Unitarias", how: "Automática", text: "Cada pieza por separado: un cálculo, una regla, un botón." },
  ],
};

/* ---------- A test, written as a sentence (the scene runs the first) ---------- */

export const SCENARIOS = {
  title: ["Así se escribe", "una prueba."] as [string, string],
  text: "Cada prueba se escribe en palabras simples: de dónde se parte, qué hace la persona y qué tiene que pasar. Así tú también puedes leerla.",
  keys: ["Dado", "cuando", "entonces"] as [string, string, string],
  items: [
    {
      glyph: "ecommerce",
      name: "E-commerce",
      href: "/solutions/ecommerce",
      parts: ["hay dos productos en el carrito,", "el cliente paga con tarjeta,", "el total incluye el envío y ve su pedido confirmado."],
    },
    {
      glyph: "erp",
      name: "ERP & CRM",
      href: "/solutions/erp-crm",
      parts: ["quedan tres piezas en el almacén,", "se venden las tres,", "el sistema avisa que hay que resurtir."],
    },
    {
      glyph: "app",
      name: "Apps",
      href: "/solutions/apps",
      parts: ["el repartidor se quedó sin señal,", "marca un pedido como entregado,", "se guarda y se envía al volver la señal."],
    },
  ] as { glyph: GlyphKind; name: string; href: string; parts: [string, string, string] }[],
};

/* ---------- What gets tested in each solution ---------- */

export const CHECKS = {
  title: ["Lo que se prueba", "en cada solución."] as [string, string],
  text: "Cada solución tiene sus puntos delicados. Estos son los que siempre se revisan, y a cada proyecto se le suman los suyos.",
  items: [
    { glyph: "web", name: "Desarrollo web", href: "/solutions/web-development", checks: ["Formularios que sí llegan", "Rápido en el celular", "Bien en cada pantalla"] },
    {
      glyph: "ecommerce",
      name: "E-commerce",
      href: "/solutions/ecommerce",
      checks: ["La compra de principio a fin", "Pagos aprobados y rechazados", "Existencias que bajan bien"],
    },
    { glyph: "erp", name: "ERP & CRM", href: "/solutions/erp-crm", checks: ["Cálculos y totales exactos", "Cada rol ve solo lo suyo", "Reportes que cuadran"] },
    { glyph: "app", name: "Apps", href: "/solutions/apps", checks: ["En iPhone y en Android", "Sin señal y al volver", "Avisos que sí llegan"] },
    {
      glyph: "software",
      name: "Software a medida",
      href: "/solutions/custom-software",
      checks: ["Tus reglas, una por una", "Los casos raros de tu operación", "Lo que antes se hacía a mano"],
    },
    { glyph: "saas", name: "SaaS & Plataformas", href: "/solutions/saas-platforms", checks: ["Cada cliente ve solo lo suyo", "Planes y cobros", "Muchos usuarios a la vez"] },
    { glyph: "agent", name: "Agentes IA", href: "/solutions/ai-agents", checks: ["Respuestas con tu información", "WhatsApp, correo y tu sistema", "Tareas que se completan"] },
  ] as { glyph: GlyphKind; name: string; href: string; checks: string[] }[],
  more: { name: "Lo de tu proyecto", text: "Lo que solo pasa en tu negocio también se vuelve una prueba.", href: "/contact" },
};

/* ---------- How much each error weighs ---------- */

export type Weight = "block" | "high" | "low" | "detail";

export const WEIGHTS = {
  title: ["No todo error", "pesa igual."] as [string, string],
  text: "Cada error que aparece se anota con los pasos para repetirlo, y se acomoda según lo que afecta. Así se atiende primero lo que más importa.",
  scale: ["Afecta más", "Afecta menos"] as [string, string],
  items: [
    { weight: "block", name: "Bloquea", example: "No se puede pagar.", then: "Se atiende antes que todo lo demás." },
    { weight: "high", name: "Importante", example: "Un reporte no suma un descuento.", then: "Se corrige antes de lanzar." },
    { weight: "low", name: "Menor", example: "Un botón se corta en un celular chico.", then: "Se corrige en cuanto se puede." },
    { weight: "detail", name: "Detalle", example: "Una palabra con falta de ortografía.", then: "Se corrige junto con lo demás." },
  ] as { weight: Weight; name: string; example: string; then: string }[],
  after: "Cada corrección se vuelve a probar antes de darla por cerrada.",
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "¿Te preocupa lanzar algo que no funcione? Cuéntanos tu idea y te mostramos cómo la probaríamos.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre las pruebas";
export const FAQ: Faq[] = [
  {
    q: "¿Quién prueba el sistema?",
    a: "Nuestro equipo, en cada versión, con pruebas automáticas y a mano. Al final lo validas tú con tu equipo y tus casos reales.",
  },
  {
    q: "¿Qué es una prueba automática?",
    a: "Un pequeño programa que repite un flujo, como hacer una compra, y revisa que el resultado sea el correcto. Se corre cada vez que cambia algo, para que lo que ya funcionaba no se rompa.",
  },
  {
    q: "¿Tengo que probarlo yo?",
    a: "Solo la validación: usarlo con casos de tu trabajo diario y decirnos si resuelve lo que necesitas. Te decimos qué revisar.",
  },
  {
    q: "¿Qué pasa si encuentro un error al validarlo?",
    a: "Nos lo dices con lo que hiciste y lo que pasó. Lo repetimos, lo corregimos y lo vuelves a probar.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Cuéntanos qué quieres construir y qué no puede fallar en tu negocio. Con eso sabemos qué probar primero.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
