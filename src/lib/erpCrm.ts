import type { Band, Faq, Story } from "./story";

/**
 * Everything /solutions/erp-crm says and shows (ERP & CRM). Within what
 * Staffly already says it does (CLAUDE.md): no metrics, prices, times or
 * promises. Each section has a selling part and a technical part (Ian,
 * 2026-11-26). The scenes use a generic business with made-up data.
 */

export const TITLE = "ERP & CRM";

/** The headline's two sentences, already broken into lines. */
export const HEADLINE: [string[], string[]] = [
  ["Tu operación", "en orden."],
  ["Tus clientes", "a la mano."],
];

export const LEAD =
  "Un solo sistema para llevar ventas, inventario y administración, con el historial y el seguimiento de cada cliente.";

/* ---------- 2 · Introduction: the two of them, side by side ---------- */

export const INTRO: Story = {
  title: ["Dos sistemas,", "una sola base."],
  text: "El ERP ordena la operación: lo que se compra, se guarda, se vende y se cobra. El CRM ordena la relación con cada cliente: quién es, qué ha comprado y en qué va. Los dos escriben en la misma base de datos, así que una venta en el CRM mueve el inventario del ERP sin capturarla dos veces.",
};
export const INTRO_DUO = [
  { name: "ERP", what: "Planeación de recursos", items: ["Compras e inventario", "Ventas y facturación", "Cuentas por cobrar y por pagar"] },
  { name: "CRM", what: "Relación con clientes", items: ["Contactos y empresas", "Embudo de ventas", "Seguimientos e historial"] },
];

/* ---------- 3 · ERP: its modules ---------- */

export const ERP: Story = {
  title: ["Toda la operación,", "en módulos."],
  text: "Cada área trabaja en su módulo, pero todos leen los mismos datos: lo que vende Ventas lo descuenta Inventario, lo que pide Compras lo paga Finanzas. Se arman a partir de cómo trabaja tu negocio, no al revés.",
};
export type ModuleIcon = "sales" | "stock" | "buy" | "money" | "reports" | "people";
export const ERP_MODULES: { icon: ModuleIcon; name: string; text: string }[] = [
  { icon: "sales", name: "Ventas", text: "Cotizaciones, pedidos y notas de venta." },
  { icon: "stock", name: "Inventario", text: "Entradas, salidas y kardex por almacén." },
  { icon: "buy", name: "Compras", text: "Órdenes de compra y proveedores." },
  { icon: "money", name: "Finanzas", text: "Cuentas por cobrar, por pagar y flujo." },
  { icon: "reports", name: "Reportes", text: "Tableros y exportación a Excel." },
  { icon: "people", name: "Usuarios", text: "Roles y permisos por área." },
];

/* ---------- 4 · ERP: under the hood ---------- */

export const ERP_MORE: Story = {
  title: ["Por dentro,", "bien construido."],
  text: "Lo que no se ve también cuenta: dónde viven los datos, quién puede tocarlos y cómo se conecta con lo demás. Así el sistema crece contigo sin volverse un problema.",
};
export const ERP_SPECS: { term: string; text: string }[] = [
  { term: "Base de datos relacional", text: "Cada dato se guarda una vez y todos los módulos lo leen de ahí. Nada de archivos sueltos ni capturas dobles." },
  { term: "Roles y permisos", text: "Cada usuario entra con su cuenta y ve o edita solo lo que le corresponde." },
  { term: "Bitácora de cambios", text: "Queda registrado quién cambió qué y cuándo." },
  { term: "API", text: "Una puerta para conectar tu tienda en línea, tus pagos u otras herramientas." },
];

/* ---------- 5 · CRM: the way to a sale ---------- */

export const CRM: Story = {
  title: ["Cada cliente,", "en su etapa."],
  text: "El CRM acomoda a tus clientes en un embudo, del primer contacto a la venta, y te dice qué sigue con cada uno. Lo que hoy vive en libretas, chats y la memoria de alguien queda en un lugar donde todo el equipo lo ve.",
};
export const CRM_STAGES: { n: string; name: string; text: string }[] = [
  { n: "01", name: "Prospecto", text: "Llega por WhatsApp, correo, tu sitio o el mostrador y queda registrado." },
  { n: "02", name: "Cotización", text: "Se le manda la propuesta y queda ligada a su ficha." },
  { n: "03", name: "Seguimiento", text: "El sistema recuerda a quién llamar y cuándo." },
  { n: "04", name: "Venta", text: "Se cierra, pasa al ERP y empieza su historial." },
];

/* ---------- 6 · CRM: what it keeps, reminds and measures ---------- */

export const CRM_MORE: Story = {
  title: ["Todo sobre él,", "en una sola ficha."],
  text: "Abres un cliente y ves su historia completa: qué compró, qué le cotizaste, qué hablaron y qué quedó pendiente. Cualquiera del equipo puede atenderlo sin empezar de cero.",
};
export const CRM_FACTS: { label: string; text: string }[] = [
  { label: "Guarda", text: "Datos de contacto, empresa, compras, cotizaciones, notas y archivos." },
  { label: "Recuerda", text: "Seguimientos pendientes, cotizaciones por vencer y clientes sin actividad." },
  { label: "Mide", text: "Ventas por vendedor, por etapa y por periodo, con su exportación a Excel." },
  { label: "Separa", text: "Etiquetas y segmentos para hablarle a cada grupo de clientes." },
];

/* ---------- 7, 8 · Band and questions ---------- */

export const BAND: Band = {
  text: "¿Tu operación vive en hojas de Excel, libretas o chats? Cuéntanos cómo trabajas hoy y vemos qué módulos necesita tu negocio.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre ERP y CRM";
export const FAQ: Faq[] = [
  {
    q: "¿Qué diferencia hay entre un ERP y un CRM?",
    a: "El ERP es la operación por dentro: compras, inventario, ventas y finanzas. El CRM es la relación con tus clientes: contactos, embudo y seguimiento. Juntos, cada venta queda en los dos sin capturarla dos veces.",
  },
  {
    q: "¿Necesito los dos?",
    a: "No siempre. Si lo que te falta es control de inventario y dinero, empieza por el ERP. Si se te escapan clientes y seguimientos, por el CRM. Comparten la base, así que el otro se suma después.",
  },
  {
    q: "¿Es un sistema genérico o hecho para mi negocio?",
    a: "Se arma a partir de cómo opera tu negocio: los módulos, los campos y los pasos son los tuyos.",
  },
  {
    q: "Ya tengo todo en Excel, ¿qué pasa con eso?",
    a: "Es el punto de partida: tus listas de productos, clientes y precios se cargan al sistema para que no empieces de cero.",
  },
  {
    q: "¿Quién puede ver qué?",
    a: "Cada persona entra con su usuario y su rol. Tú decides qué ve y qué puede editar cada área, y los cambios quedan en la bitácora.",
  },
  {
    q: "¿Se puede conectar con otros sistemas?",
    a: "Sí, por API: con tu tienda en línea, tus pagos u otras herramientas que ya usas.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas cómo trabajas hoy y qué te quita más tiempo. Con eso definimos los módulos, lo construimos por etapas que puedes ver avanzar y lo ponemos en marcha.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];

/* ---------- Scenes ---------- */

/** The intro's events: one thing happens and both sides change. */
export const SYNC_EVENTS = [
  { toast: "Venta cerrada · Laura M. · 3 pares", from: "crm" },
  { toast: "Pago recibido · V-3052", from: "crm" },
  { toast: "Compra recibida · OC-118 · 20 pares", from: "erp" },
] as const;

export type ErpTab = "Ventas" | "Inventario" | "Compras" | "Finanzas";
export const ERP_TABS: ErpTab[] = ["Ventas", "Inventario", "Compras", "Finanzas"];

export const DEALS = [
  { id: "d1", name: "Laura M.", what: "3 pares · tenis", amount: "$2,670" },
  { id: "d2", name: "Hotel Mar", what: "Uniformes", amount: "$18,400" },
  { id: "d3", name: "Café Norte", what: "Pedido mensual", amount: "$6,200" },
  { id: "d4", name: "Ana R.", what: "1 par · botas", amount: "$1,350" },
  { id: "d5", name: "Gimnasio Uno", what: "Calzado staff", amount: "$9,800" },
];
export const PIPELINE = ["Prospecto", "Cotización", "Seguimiento", "Venta"] as const;
