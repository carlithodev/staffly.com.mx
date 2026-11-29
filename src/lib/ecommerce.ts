import type { TechKey } from "@/components/solutions/TechSection";
import type { Band, Faq, Story } from "./story";

/**
 * Everything /solutions/ecommerce says and shows (Ian, 2026-11-26): the same
 * structure as the other Soluciones pages, covering everything an online store
 * involves (catalog, finding things, payment and its security, orders and
 * shipping, coming back to buy), selling, technical and explained for the
 * client. Only what Staffly offers: no metrics, prices, times or promises.
 * Scenes use a made-up store ("Kora") and made-up data.
 */

export const TITLE = "E-commerce";

export const HEADLINE: [string[], string[]] = [
  ["Tu tienda", "nunca cierra."],
  ["Vende mientras", "descansas."],
];

export const LEAD = "Tiendas en línea con tu catálogo, carrito y pago con tarjeta: tus clientes compran a cualquier hora y cada pedido llega a tu panel, listo para enviarse.";

/* ---------- 2 · Intro: a whole sale ---------- */

export const INTRO: Story = {
  title: ["De tu catálogo", "a su puerta."],
  text: "Una tienda en línea hace sola todo el recorrido de una venta: el cliente ve tus productos, elige talla y color, paga con tarjeta y recibe su confirmación. A ti te llega el pedido, con qué enviar y a dónde.",
};
/** The order of the scene, as its total (made-up store and prices). */
export const ORDER: {
  lines: { name: string; note?: string; price: string }[];
  total: string;
  status: string;
} = {
  lines: [
    { name: "Tenis Nube", note: "26 · Negro", price: "$1,290" },
    { name: "Envío a domicilio", note: "CP 64000", price: "$129" },
  ],
  total: "$1,419",
  status: "Pagado",
};

/* ---------- 3, 4 · The catalog, and finding things in it ---------- */

export const CATALOG: Story = {
  title: ["Tu catálogo,", "en tus manos."],
  text: "Desde tu panel subes cada producto con sus fotos, precio, tallas y colores, y decides cuándo se publica. El inventario se descuenta solo con cada venta, y lo que se agota deja de venderse.",
};
/** One product's variants: each size and colour is its own item, with its stock. */
export const VARIANTS = {
  sizes: ["CH", "M", "G", "EG"],
  size: 1,
  colors: [
    { name: "Arena", hex: "#c9a483" },
    { name: "Azul", hex: "#0f74fd" },
    { name: "Negro", hex: "#2a3457" },
  ],
  color: 0,
  sku: "SUD-BRUMA-M-ARENA",
  note: "Cada combinación lleva su propia clave (SKU) y su existencia.",
};

export const FIND: Story = {
  title: ["Que encuentren", "lo que buscan."],
  text: "Categorías, filtros por talla, color o precio y un buscador que sugiere mientras escribes. Cada producto tiene su página, con fotos, descripción y opiniones, y su propia dirección para que los buscadores la encuentren.",
};
/** The store's search box, suggesting while it's typed. */
export const SUGGEST = {
  query: "tenis bl",
  items: ["tenis blancos", "tenis blancos talla 26", "tenis blancos para correr"],
  category: "Tenis",
};

/* ---------- 5, 6 · Payment, and its security ---------- */

export const PAY: Story = {
  title: ["Cobra con tarjeta,", "sin complicarte."],
  text: "Conectamos tu tienda con una pasarela de pago: el servicio que cobra la tarjeta y te deposita. El cliente paga sin salir de tu tienda, el banco lo aprueba y el pedido pasa a Pagado solo.",
};
/** How the customer can pay; which ones depends on the gateway. */
export const PAY_OPTIONS: { name: string; text: string }[] = [
  { name: "Tarjeta de crédito o débito", text: "Se aprueba en segundos." },
  { name: "Transferencia", text: "Con su referencia, para identificarla." },
  { name: "Efectivo en tienda", text: "Con una ficha de pago." },
];
export const PAY_NOTE = "Las que acepte tu pasarela.";

export const SAFE: Story = {
  title: ["Cada pago,", "bien protegido."],
  text: "Los datos de la tarjeta los recibe la pasarela, no tu tienda: tu servidor nunca guarda el número completo. Todo viaja cifrado con HTTPS y, cuando el banco lo pide, el cliente confirma la compra en su app.",
};
export const CARD = {
  number: "•••• •••• •••• 4242",
  text: "Es todo lo que tu tienda ve de una tarjeta.",
};

/* ---------- 7, 8 · Orders and shipping, and coming back ---------- */

export const ORDERS: Story = {
  title: ["Cada pedido,", "de principio a fin."],
  text: "En tu panel ves cada pedido con lo que se compró y a dónde va. Lo preparas, le pones su guía de envío y el cliente recibe su número de rastreo. Cada cambio de estado le llega por correo o WhatsApp.",
};
/** The life of an order, as the customer sees it. */
export const STATUSES: {
  name: string;
  text: string;
  icon: "card" | "box" | "truck" | "home";
}[] = [
  { name: "Pagado", text: "Su confirmación", icon: "card" },
  { name: "Preparando", text: "Se empaca", icon: "box" },
  { name: "En camino", text: "Su número de guía", icon: "truck" },
  { name: "Entregado", text: "Aviso de entrega", icon: "home" },
];
/** Where the customer's order is in the detail (as in the scene). */
export const STATUS_NOW = 2;

export const GROW: Story = {
  title: ["Y que vuelvan", "a comprar."],
  text: "Cupones y descuentos, un recordatorio para quien dejó su carrito a medias y cuentas de cliente con su historial de compras. Y en tu panel, qué se vende más, qué días y de dónde llegan tus clientes.",
};
/** What the panel follows, each with its own line (no figures: they're the store's). */
export const TRENDS: { name: string; points: number[] }[] = [
  { name: "Ventas por día", points: [4, 6, 5, 8, 7, 10, 12] },
  { name: "Lo más vendido", points: [3, 5, 4, 6, 8, 7, 9] },
  { name: "Carritos recuperados", points: [2, 3, 3, 5, 4, 6, 7] },
  { name: "Clientes que regresan", points: [3, 4, 6, 5, 7, 8, 9] },
];

/* ---------- 9 · Technologies ---------- */

export const TECH_TITLE: [string, string] = ["La tecnología", "de tu tienda."];
export const TECH_TEXT = "Tecnologías modernas y probadas, para una tienda rápida, segura y fácil de crecer.";
export const TECH_GROUPS: {
  name: string;
  items: { key: TechKey; name: string }[];
}[] = [
  {
    name: "Tienda",
    items: [
      { key: "figma", name: "Figma" },
      { key: "nextjs", name: "Next.js" },
      { key: "react", name: "React" },
      { key: "tailwind", name: "Tailwind CSS" },
      { key: "typescript", name: "TypeScript" },
    ],
  },
  {
    name: "Pedidos, pagos y datos",
    items: [
      { key: "nestjs", name: "NestJS" },
      { key: "laravel", name: "Laravel" },
      { key: "postgresql", name: "PostgreSQL" },
      { key: "mysql", name: "MySQL" },
      { key: "redis", name: "Redis" },
    ],
  },
  {
    name: "Nube y reportes",
    items: [
      { key: "cloudflare", name: "Cloudflare" },
      { key: "aws", name: "AWS" },
      { key: "googlecloud", name: "Google Cloud" },
      { key: "docker", name: "Docker" },
      { key: "powerbi", name: "Power BI" },
    ],
  },
];

/* ---------- 10, 11 · Band and questions ---------- */

export const BAND: Band = {
  text: "¿Vendes por WhatsApp, en redes o en tu local y quieres tu propia tienda en línea? Cuéntanos qué vendes y te decimos cómo se vería.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};

export const FAQ_TITLE = "Sobre las tiendas en línea";
export const FAQ: Faq[] = [
  {
    q: "¿Qué necesito para empezar a vender en línea?",
    a: "Tus productos con sus fotos, precios y existencias, y una cuenta en la pasarela de pago que va a recibir los cobros. Con eso armamos la tienda.",
  },
  {
    q: "¿La pasarela cobra comisión?",
    a: "Sí: las pasarelas cobran una comisión por cada venta. Esa comisión la pone la pasarela, no nosotros, y cambia de una a otra.",
  },
  {
    q: "¿Cómo se cobra el envío?",
    a: "Con las reglas que tú decidas: un costo fijo, por zona o código postal, o gratis a partir de cierto monto. También puedes ofrecer recoger en tu local.",
  },
  {
    q: "¿Puedo manejar la tienda yo mismo?",
    a: "Sí: desde tu panel das de alta productos, cambias precios y existencias, ves tus pedidos y creas cupones, sin tocar código.",
  },
  {
    q: "¿Y si también vendo en mi local?",
    a: "La tienda y tu punto de venta pueden usar el mismo inventario, para que lo que se vende en uno se descuente en el otro. Eso se arma junto con un sistema de ERP & CRM.",
    link: { label: "Ver ERP & CRM", href: "/solutions/erp-crm" },
  },
  {
    q: "¿Puede E-ffly atender a mis clientes?",
    a: "Sí: E-ffly, nuestro agente de IA, puede contestar dudas sobre tus productos, tallas o envíos en el chat de tu tienda, a cualquier hora.",
    link: { label: "Ver agentes IA", href: "/solutions/ai-agents" },
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas qué vendes, cómo lo vendes hoy y cómo envías. Con eso definimos el catálogo, los pagos y los envíos, diseñamos la tienda y la construimos.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];
