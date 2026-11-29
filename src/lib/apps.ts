import type { TechKey } from "@/components/solutions/TechSection";
import type { Band, Faq, Story } from "./story";

/**
 * Everything /solutions/apps says and shows (Ian, 2026-11-26): apps linked to
 * the client's systems, apps for business and desktop apps, on iPhone, Android,
 * Windows and macOS, with the technologies as logos. Each section sells and
 * explains (technical part). Within what Staffly does: no metrics, prices,
 * times or promises. Scenes use a generic business with made-up data.
 */

export const TITLE = "Apps";

export const HEADLINE: [string[], string[]] = [
  ["Tu negocio", "en el teléfono."],
  ["Y en la", "computadora."],
];

export const LEAD =
  "Apps para iPhone, Android y computadora, conectadas a tus sistemas y hechas para tu equipo y tus clientes.";

/* ---------- 2 · Intro: one app on every screen ---------- */

export const INTRO: Story = {
  title: ["Una app,", "en cada pantalla."],
  text: "Hacemos apps para iPhone, Android y computadora. Comparten el mismo código y los mismos datos: lo que alguien registra en el teléfono aparece en la computadora de la oficina y en la app del resto del equipo.",
};
export type Platform = "apple" | "android" | "windows" | "macos";
export const PLATFORMS: { icon: Platform; name: string; where: string }[] = [
  { icon: "apple", name: "iPhone y iPad", where: "App Store" },
  { icon: "android", name: "Android", where: "Google Play" },
  { icon: "windows", name: "Windows", where: "Instalador" },
  { icon: "macos", name: "macOS", where: "Instalador" },
];

/* ---------- 3 · Linked to your systems ---------- */

export const LINKED: Story = {
  title: ["Conectada", "a tus sistemas."],
  text: "La app no vive sola: lee y escribe en tu ERP, tu CRM o tu plataforma web a través de una API. Lo que se cambia en un lugar se ve en todos.",
};
export const LINKED_CHECKS: { term: string; text: string }[] = [
  { term: "API REST", text: "La app y tu sistema hablan por endpoints seguros: consulta, crea y actualiza datos." },
  { term: "Inicio de sesión", text: "Cada persona entra con su cuenta; la sesión se valida con tokens." },
  { term: "Notificaciones push", text: "Avisos al teléfono cuando algo pasa: un pedido nuevo, una tarea asignada." },
  { term: "Tiempo real", text: "Con WebSockets, los cambios llegan sin recargar." },
];

export const OFFLINE: Story = {
  title: ["Sin señal,", "sigue funcionando."],
  text: "Guarda lo que haces en el propio teléfono y lo sube en cuanto vuelve el internet. Un repartidor, un técnico o un vendedor en ruta no se detiene por falta de cobertura.",
};
export const OFFLINE_FLOW = ["Se va la señal", "La app guarda todo en el teléfono", "Regresa la señal", "Se sube solo al sistema"];

/* ---------- 4 · Apps for business ---------- */

export const BUSINESS: Story = {
  title: ["Apps para", "tu negocio."],
  text: "Para tu equipo en la calle, para tus clientes o para quien aprueba desde la oficina. Cada app hace pocas cosas, pero las hace bien y en pocos toques.",
};
export const AUDIENCES: { who: string; items: string[] }[] = [
  { who: "Para tu equipo", items: ["Vendedores en ruta", "Repartidores", "Técnicos en campo", "Inventarios"] },
  { who: "Para tus clientes", items: ["Pedidos", "Citas", "Seguimiento de su compra", "Programas de lealtad"] },
  { who: "Para administrar", items: ["Aprobaciones", "Tableros", "Avisos al equipo"] },
];

export const FIELD: Story = {
  title: ["De la calle", "a la oficina."],
  text: "Lo que se registra en el teléfono llega completo al sistema: sin papeles, sin fotos sueltas en el chat y sin capturar todo al final del día.",
};
export type DeviceFeature = "camera" | "signature" | "location" | "scan";
export const DEVICE_FEATURES: { icon: DeviceFeature; name: string; text: string }[] = [
  { icon: "camera", name: "Cámara", text: "Fotos de evidencia" },
  { icon: "signature", name: "Firma", text: "Del cliente, en pantalla" },
  { icon: "location", name: "GPS", text: "Lugar y hora de cada visita" },
  { icon: "scan", name: "Escáner", text: "Códigos de barras y QR" },
];

/* ---------- 5 · Desktop ---------- */

export const DESKTOP: Story = {
  title: ["Y también", "para escritorio."],
  text: "Hay trabajo que se hace mejor en una computadora: procesar muchos archivos, imprimir, conectarse a otros equipos o trabajar sin internet. Para eso hacemos apps que se instalan en Windows y macOS.",
};
export const DESKTOP_FACTS: { big: string; text: string }[] = [
  { big: "Se instala", text: "Con su instalador, como cualquier programa." },
  { big: "Trabaja local", text: "Procesa en la computadora, sin depender del internet." },
  { big: "Usa tu equipo", text: "Carpetas, impresoras, lectores y otros dispositivos." },
  { big: "Se actualiza", text: "Avisa cuando hay versión nueva y se pone al día." },
];

export const DESKTOP_MORE: Story = {
  title: ["Hecha para", "el trabajo pesado."],
  text: "Una app de escritorio usa toda la potencia de la computadora y la tienes siempre a un clic. Si además se conecta a tu sistema, trabaja en local y sincroniza cuando toca.",
};
export const DESKTOP_CASE = {
  name: "FaceSync",
  text: "Nuestra app de escritorio para Windows: clasifica fotos por rostro en la propia computadora, sin subirlas a internet. Hecha con Tauri, React y Python.",
  href: "/work/facesync",
  link: "Ver el caso",
};

/* ---------- 6 · Technologies ---------- */

export const TECH_TITLE: [string, string] = ["Con qué", "las construimos."];
export const TECH_TEXT = "Elegimos según la app: nativa cuando hace falta todo el rendimiento del teléfono, multiplataforma cuando una sola base de código basta para iPhone y Android.";
export const TECH_GROUPS: { name: string; items: { key: TechKey; name: string }[] }[] = [
  {
    name: "Teléfono",
    items: [
      { key: "reactnative", name: "React Native" },
      { key: "expo", name: "Expo" },
      { key: "swift", name: "Swift" },
      { key: "dart", name: "Dart" },
      { key: "typescript", name: "TypeScript" },
    ],
  },
  {
    name: "Escritorio",
    items: [
      { key: "tauri", name: "Tauri" },
      { key: "rust", name: "Rust" },
      { key: "dotnet", name: ".NET" },
      { key: "csharp", name: "C#" },
      { key: "python", name: "Python" },
    ],
  },
  {
    name: "Datos y conexión",
    items: [
      { key: "firebase", name: "Firebase" },
      { key: "supabase", name: "Supabase" },
      { key: "sqlite", name: "SQLite" },
      { key: "postgresql", name: "PostgreSQL" },
      { key: "socketio", name: "Socket.IO" },
    ],
  },
];

/* ---------- 7, 8 · Band and questions ---------- */

export const BAND: Band = {
  text: "¿Tu equipo trabaja en la calle o tus clientes te piden por WhatsApp? Cuéntanos qué tendría que hacer tu app y te decimos cómo la armaríamos.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre las apps";
export const FAQ: Faq[] = [
  {
    q: "¿App nativa o multiplataforma?",
    a: "Una app multiplataforma (React Native) usa un solo código para iPhone y Android, y casi siempre es suficiente. Una nativa (Swift en iPhone) conviene cuando se necesita todo el rendimiento o funciones muy específicas del teléfono.",
  },
  {
    q: "¿Se publica en App Store y Google Play?",
    a: "Sí. La preparamos y la subimos a las tiendas con tu cuenta de desarrollador; Apple y Google revisan cada app antes de publicarla y cobran su propia cuota.",
  },
  {
    q: "¿Necesito una app o me basta una página web?",
    a: "Si tus clientes solo consultan o compran de vez en cuando, una buena web suele bastar. La app conviene cuando se usa todos los días, necesita la cámara, el GPS, avisos o funcionar sin internet.",
  },
  {
    q: "¿Se conecta con el sistema que ya tengo?",
    a: "Sí, a través de una API. Si tu sistema todavía no tiene una, también la podemos construir.",
  },
  {
    q: "¿Funciona sin internet?",
    a: "Puede hacerlo: guarda los datos en el teléfono o la computadora y los sincroniza cuando vuelve la conexión.",
  },
  {
    q: "¿Hacen apps para computadora?",
    a: "Sí, para Windows y macOS, con su instalador. FaceSync, nuestra app de clasificación de fotos, es un ejemplo.",
    link: { label: "Ver FaceSync", href: "/work/facesync" },
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas quién la va a usar y qué tiene que hacer. Con eso definimos las pantallas, la construimos por etapas que puedes probar en tu teléfono y la publicamos.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
