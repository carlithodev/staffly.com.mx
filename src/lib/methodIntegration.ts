import type { GlyphKind } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/techLogos";
import type { Band, Faq } from "./story";

/**
 * Everything /methodology/integration says (Ian, 2026-11-27): development,
 * integration, infrastructure and launch are told technical, technological
 * and to sell (testing is the explanatory one). Same structure as the other
 * Metodología pages, the information laid out the way a developer sees it
 * (an endpoint map, an event, a log, headers), written for the client. No
 * boxes, no numbered sections, no characters, nothing contractual.
 */

export const TITLE = "Integración";

export const HEADLINE: [string, string] = ["Integración,", "todo conectado."];

export const LEAD =
  "Conectamos tu sistema con las herramientas y servicios que ya usas: pagos, WhatsApp, correo y tus otros sistemas. La información viaja sola, sin capturarla dos veces.";

export const FACTS: { term: string; text: string }[] = [
  { term: "Qué se hace", text: "Conectar tu sistema con otras herramientas, por API y por eventos." },
  { term: "Para qué", text: "Que la información fluya sola, sin copiar y pegar." },
  { term: "Quién participa", text: "Nuestro equipo, y tú con los accesos de tus herramientas." },
];

/* ---------- What it connects to, as an endpoint map ---------- */

export const ENDPOINTS = {
  title: ["Con qué", "se conecta."] as [string, string],
  text: "Tu sistema habla con otras herramientas a través de sus APIs. Estas son las conexiones más comunes, y lo que resuelve cada una.",
  rows: [
    { method: "POST", path: "/pagos", service: "Pasarela de pago", text: "Cobros con tarjeta y su confirmación al instante." },
    { method: "POST", path: "/mensajes", service: "WhatsApp y correo", text: "Avisos y respuestas automáticas a tus clientes." },
    { method: "GET", path: "/acceso", service: "Google o Microsoft", text: "Que tu equipo entre con la cuenta que ya tiene." },
    { method: "PUT", path: "/sincronizar", service: "Tu ERP, tu CRM o tu base de datos", text: "Que lo que cambia en un sistema se vea en el otro." },
    { method: "POST", path: "/archivos", service: "Almacenamiento en la nube", text: "Documentos y fotos guardados de forma segura." },
    { method: "GET", path: "/ubicacion", service: "Mapas", text: "Direcciones, rutas y distancias, dentro de tu sistema." },
    { method: "POST", path: "/ia", service: "Modelos de IA", text: "E-ffly y las automatizaciones, trabajando con tus datos." },
  ],
};

/* ---------- How a piece of data travels (the scene), and an event ---------- */

export const EVENT = {
  title: ["Así viaja", "un dato."] as [string, string],
  text: "Cuando algo pasa en un sistema, se avisa a los demás con un evento. Cada evento lleva lo necesario para que el otro sistema sepa qué hacer.",
  lines: [
    { key: "evento", value: '"pago.aprobado"', text: "Qué pasó." },
    { key: "origen", value: '"pasarela"', text: "Quién avisa." },
    { key: "pedido", value: '"#1044"', text: "A qué se refiere." },
    { key: "fecha", value: '"2026-11-27T12:01:04Z"', text: "Cuándo pasó, al segundo." },
    { key: "destinos", value: '["erp", "whatsapp"]', text: "A quién le toca enterarse." },
  ],
};

/* ---------- The ways to connect ---------- */

export const WAYS = {
  title: ["Cuatro formas", "de conectarse."] as [string, string],
  text: "No todas las herramientas hablan igual. Según cómo funciona cada una, se elige la forma de conectarla:",
  items: [
    { name: "API", flow: "A → B", how: "Tu sistema pregunta y el otro responde.", when: "Cuando hace falta un dato en el momento.", example: "Consultar un precio." },
    { name: "Webhook", flow: "A ← B", how: "El otro sistema avisa cuando pasa algo.", when: "Cuando importa enterarse al instante.", example: "Un pago aprobado." },
    {
      name: "Sincronización",
      flow: "A ⇄ B",
      how: "Se comparan y actualizan los datos cada cierto tiempo.",
      when: "Cuando el otro sistema no avisa solo.",
      example: "El inventario de un proveedor.",
    },
    { name: "Importación", flow: "A ⇐ B", how: "Se pasa de una vez la información que ya tienes.", when: "Al empezar a usar el sistema.", example: "Tu lista de clientes." },
  ],
  tools: [
    { key: "nestjs", name: "NestJS" },
    { key: "fastapi", name: "FastAPI" },
    { key: "express", name: "Express.js" },
    { key: "postman", name: "Postman" },
    { key: "socketio", name: "Socket.IO" },
    { key: "redis", name: "Redis" },
  ] as { key: TechKey; name: string }[],
};

/* ---------- What connects in each solution, as a matrix ---------- */

export const MATRIX = {
  title: ["Qué se conecta", "en cada solución."] as [string, string],
  text: "Lo más común en cada una. A cualquiera se le suma lo que tu caso necesite.",
  columns: ["Pagos", "Mensajes", "Acceso", "Tus sistemas", "IA"],
  rows: [
    { glyph: "web", name: "Desarrollo web", href: "/solutions/web-development", on: [false, true, false, false, true] },
    { glyph: "ecommerce", name: "E-commerce", href: "/solutions/ecommerce", on: [true, true, true, true, false] },
    { glyph: "erp", name: "ERP & CRM", href: "/solutions/erp-crm", on: [true, true, true, true, false] },
    { glyph: "app", name: "Apps", href: "/solutions/apps", on: [false, true, true, true, false] },
    { glyph: "software", name: "Software a medida", href: "/solutions/custom-software", on: [false, true, true, true, true] },
    { glyph: "saas", name: "SaaS & Plataformas", href: "/solutions/saas-platforms", on: [true, true, true, true, false] },
    { glyph: "agent", name: "Agentes IA", href: "/solutions/ai-agents", on: [false, true, false, true, true] },
  ] as { glyph: GlyphKind; name: string; href: string; on: boolean[] }[],
};

/* ---------- Reliable and safe: a log and the headers ---------- */

export const TRUST = {
  title: ["Confiable", "y segura."] as [string, string],
  text: "Una conexión no solo tiene que funcionar el primer día: tiene que aguantar cuando otro servicio falla, y cuidar los datos que viajan.",
  log: {
    name: "conexiones.log",
    lines: [
      { time: "12:01:04", state: "ok", line: "pago.aprobado → erp 200", text: "Se entregó a la primera." },
      { time: "12:01:05", state: "retry", line: "whatsapp 503 · reintento 1/3", text: "Si un servicio no responde, se reintenta solo." },
      { time: "12:01:09", state: "ok", line: "whatsapp 200", text: "Hasta que el aviso llega." },
      { time: "12:01:10", state: "queue", line: "correo en cola: 12", text: "Si llegan muchos a la vez, esperan su turno." },
      { time: "12:01:12", state: "alert", line: "proveedor sin respuesta", text: "Si algo sigue fallando, nos enteramos al momento." },
    ] as { time: string; state: "ok" | "retry" | "queue" | "alert"; line: string; text: string }[],
  },
  headers: {
    name: "cabeceras de cada conexión",
    lines: [
      { key: "Authorization", value: "Bearer ••••••", text: "Cada conexión usa su propia llave, y se puede revocar." },
      { key: "Scope", value: "solo-lectura", text: "Cada llave solo puede hacer lo que le toca." },
      { key: "X-Signature", value: "sha256=…", text: "Los avisos llegan firmados y se verifican antes de usarse." },
      { key: "Transport", value: "HTTPS", text: "Todo viaja cifrado." },
    ],
  },
};

/* ---------- Band and questions ---------- */

export const BAND: Band = {
  text: "¿Usas varias herramientas que no se hablan entre sí? Cuéntanos cuáles y te decimos cómo conectarlas.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre la integración";
export const FAQ: Faq[] = [
  {
    q: "¿Con qué herramientas se puede conectar?",
    a: "Con las que ofrecen una API o una forma de exportar su información: pasarelas de pago, WhatsApp, correo, servicios de Google y Microsoft o tus propios sistemas.",
  },
  {
    q: "¿Tengo que dejar de usar lo que ya uso?",
    a: "No: la idea es que tu sistema se conecte con lo que ya usas, no que cambies todo.",
  },
  {
    q: "¿Qué necesitan de mí?",
    a: "Los accesos de las herramientas que se van a conectar, por ejemplo la cuenta de tu pasarela de pago. Se guardan cifrados y se usan solo para esa conexión.",
  },
  {
    q: "¿Qué pasa si una herramienta cambia o falla?",
    a: "Las conexiones reintentan solas y avisan cuando algo deja de responder. Y como cada conexión está separada del resto, se puede ajustar sin tocar lo demás.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Cuéntanos qué herramientas usas hoy y qué quieres que pase entre ellas. Con eso vemos qué se conecta y cómo.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
