/**
 * Data and script for the hero's live demo: a generic store ("Ventas")
 * whose AI agent, E-ffly, sells over chat while orders also come in from
 * the online shop and the counter, and the stock, the sales and the phone
 * app keep up on their own.
 *
 * Everything here is example data of a fictional business — never present
 * any of it as a Staffly result.
 */

export type Product = {
  sku: string;
  name: string;
  price: number;
  stock: number;
};

export type Msg = {
  id: number;
  from: "client" | "agent";
  text: string;
  time: string;
};

export type OrderStatus = "Pendiente" | "Pagado" | "En camino" | "Entregado";
export type Channel = "WhatsApp" | "Tienda en línea" | "Mostrador";

export type Order = {
  id: number;
  item: string;
  total: number;
  status: OrderStatus;
  channel: Channel;
};

export type Contact = { name: string; initials: string };

export type DemoState = {
  contact: Contact;
  messages: Msg[];
  typing: boolean;
  products: Product[];
  /** Highlighted row; `id` re-triggers the highlight, `tone` says why. */
  flash: { sku: string; id: number; tone: "sale" | "restock" } | null;
  sales: number;
  orders: number;
  /** Orders per hour for the last 8 hours; the last bar is "now". */
  hourly: number[];
  /** "+$1,280" chip next to today's sales. */
  delta: { id: number; amount: number } | null;
  recent: Order[];
  notice: { id: number; order: Order; leaving: boolean } | null;
  log: { id: number; text: string };
  /** Minutes after 10:00. */
  clock: number;
  lastOrder: number;
  /** Bumped on every event, used as the key that replays a highlight. */
  seq: number;
};

export const STORE = "Ventas";

/** "$1,280" — fixed format, so server and browser render the same string. */
export const money = (n: number) => `$${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export const clockText = (min: number) => {
  const h = 10 + Math.floor(min / 60);
  return `${h}:${String(min % 60).padStart(2, "0")}`;
};

export const stockStatus = (stock: number) =>
  stock === 0 ? "Agotado" : stock <= 3 ? "Bajo" : "Disponible";

const PRODUCTS: Product[] = [
  { sku: "SIL-014", name: "Silla Nórdica gris", price: 1280, stock: 5 },
  { sku: "MES-120", name: "Mesa Roble 120 cm", price: 5890, stock: 9 },
  { sku: "LAM-207", name: "Lámpara Arco", price: 1890, stock: 14 },
  { sku: "SOF-300", name: "Sofá Lino 3 plazas", price: 12400, stock: 3 },
  { sku: "BUR-045", name: "Buró Nogal", price: 2350, stock: 11 },
];

/* ------------------------------------------------------------------ */
/* State transitions (pure: React may run them twice in development)   */
/* ------------------------------------------------------------------ */

export const withLog = (s: DemoState, text: string): DemoState => ({
  ...s,
  seq: s.seq + 1,
  log: { id: s.seq + 1, text },
});

/** A new order lands: stock, today's numbers, the phone and the API log. */
export function placeOrder(s: DemoState, sku: string, qty: number, channel: Channel): DemoState {
  const p = s.products.find((x) => x.sku === sku);
  if (!p || p.stock === 0) return s;
  const id = s.lastOrder + 1;
  const seq = s.seq + 1;
  const total = p.price * qty;
  const order: Order = {
    id,
    item: qty > 1 ? `${qty} × ${p.name}` : p.name,
    total,
    status: channel === "Mostrador" ? "Pagado" : "Pendiente",
    channel,
  };
  return {
    ...s,
    seq,
    lastOrder: id,
    products: s.products.map((x) =>
      x.sku === sku ? { ...x, stock: Math.max(0, x.stock - qty) } : x,
    ),
    flash: { sku, id: seq, tone: "sale" },
    sales: s.sales + total,
    orders: s.orders + 1,
    hourly: [...s.hourly.slice(0, -1), (s.hourly.at(-1) ?? 0) + 1],
    delta: { id: seq, amount: total },
    recent: [order, ...s.recent].slice(0, 5),
    notice: { id: seq, order, leaving: false },
    log: { id: seq, text: `POST /api/pedidos → 201 · ${58 + (id % 6) * 7} ms` },
  };
}

const NEXT: Partial<Record<OrderStatus, OrderStatus>> = {
  Pagado: "En camino",
  "En camino": "Entregado",
};

/** The oldest order that can move on does (paid → shipped → delivered). */
export function advanceOrder(s: DemoState): DemoState {
  const i = s.recent.findLastIndex((o) => NEXT[o.status]);
  if (i < 0) return withLog(s, "GET /api/pedidos → 200 · 33 ms");
  const o = s.recent[i];
  const next = withLog(s, `PATCH /api/pedidos/${o.id} → 200 · 41 ms`);
  return {
    ...next,
    recent: s.recent.map((x, j) => (j === i ? { ...x, status: NEXT[x.status] ?? x.status } : x)),
  };
}

/** The payment webhook confirms the oldest pending order. */
export function payPending(s: DemoState): DemoState {
  const i = s.recent.findLastIndex((o) => o.status === "Pendiente");
  const next = withLog(s, "POST /webhooks/pagos → 200 · 52 ms");
  if (i < 0) return next;
  return { ...next, recent: s.recent.map((x, j) => (j === i ? { ...x, status: "Pagado" } : x)) };
}

/** Stock that runs low gets restocked, like a delivery being received. */
export function restock(s: DemoState): DemoState {
  const p = s.products.find((x) => x.stock <= 2);
  if (!p) return withLog(s, "GET /api/inventario → 200 · 44 ms");
  const next = withLog(s, `PATCH /api/inventario/${p.sku} → 200 · 47 ms`);
  return {
    ...next,
    products: s.products.map((x) => (x.sku === p.sku ? { ...x, stock: x.stock + 12 } : x)),
    flash: { sku: p.sku, id: next.seq, tone: "restock" },
  };
}

/* ------------------------------------------------------------------ */
/* Chat script                                                         */
/* ------------------------------------------------------------------ */

type Ctx = { order: number; stock: number; total: string };
type Line = { from: "client" | "agent"; text: string | ((c: Ctx) => string) };

export type Conversation = {
  contact: Contact;
  lines: Line[];
  /** Placed together with the agent's last message. */
  sale?: { sku: string; qty: number };
};

/** Played in order, forever. Order numbers and stock carry over each lap. */
export const CONVERSATIONS: Conversation[] = [
  {
    contact: { name: "Jorge Lara", initials: "JL" },
    sale: { sku: "MES-120", qty: 1 },
    lines: [
      { from: "client", text: "Buenas tardes, ¿la mesa Roble de 120 tiene envío a Puebla?" },
      {
        from: "agent",
        text: ({ stock }) =>
          `Sí, Jorge. Quedan ${stock}, llega en 3 días hábiles y el envío es gratis. ¿La pedimos?`,
      },
      { from: "client", text: "Va, sí" },
      {
        from: "agent",
        text: ({ order }) => `Hecho: pedido #${order}. Te mandé el link de pago por aquí.`,
      },
    ],
  },
  {
    contact: { name: "Ana Pérez", initials: "AP" },
    lines: [
      { from: "client", text: "Hola, ¿a qué hora abren el sábado?" },
      { from: "agent", text: "Hola, Ana. El sábado abrimos de 10:00 a 20:00. ¿Te ayudo con algo más?" },
      { from: "client", text: "No, gracias" },
      { from: "agent", text: "Con gusto. Aquí estamos para lo que necesites." },
    ],
  },
  {
    contact: { name: "Luis Méndez", initials: "LM" },
    sale: { sku: "LAM-207", qty: 2 },
    lines: [
      { from: "client", text: "Quiero 2 lámparas Arco" },
      {
        from: "agent",
        text: ({ total }) => `Perfecto, Luis. Son ${total} en total. ¿Tarjeta o transferencia?`,
      },
      { from: "client", text: "Tarjeta" },
      { from: "agent", text: ({ order }) => `Listo: pedido #${order}. Link de pago enviado.` },
    ],
  },
  {
    contact: { name: "Sofía Garza", initials: "SG" },
    sale: { sku: "SIL-014", qty: 1 },
    lines: [
      { from: "client", text: "¿Me apartas una silla Nórdica gris?" },
      {
        from: "agent",
        text: ({ stock, total }) => `Claro, Sofía. Quedan ${stock} y cuesta ${total}. ¿Confirmo?`,
      },
      { from: "client", text: "Sí, confirma" },
      { from: "agent", text: ({ order }) => `Confirmado: pedido #${order}. ¡Gracias!` },
    ],
  },
];

/** Orders that come in on their own between chats, in this order. */
export const WALK_INS: { sku: string; qty: number; channel: Channel }[] = [
  { sku: "BUR-045", qty: 1, channel: "Tienda en línea" },
  { sku: "SIL-014", qty: 2, channel: "Mostrador" },
  { sku: "LAM-207", qty: 1, channel: "Tienda en línea" },
  { sku: "MES-120", qty: 1, channel: "Mostrador" },
  { sku: "SOF-300", qty: 1, channel: "Tienda en línea" },
  { sku: "BUR-045", qty: 1, channel: "Mostrador" },
];

/**
 * What the first paint shows: a sale that just closed, so the screen reads
 * as a working system even before (or without) the script running.
 */
export const INITIAL: DemoState = {
  contact: { name: "María Robles", initials: "MR" },
  messages: [
    { id: 1, from: "client", text: "Hola, ¿tienen la silla Nórdica en gris?", time: "10:41" },
    { id: 2, from: "agent", text: "¡Hola, María! Sí, nos quedan 6. Cuesta $1,280. ¿Te la aparto?", time: "10:41" },
    { id: 3, from: "client", text: "Sí, porfa", time: "10:42" },
    { id: 4, from: "agent", text: "Listo: pedido #1042. Te mandé el link de pago por aquí.", time: "10:42" },
  ],
  typing: false,
  products: PRODUCTS,
  flash: null,
  sales: 18420,
  orders: 37,
  hourly: [3, 5, 4, 6, 8, 5, 7, 4],
  delta: null,
  recent: [
    { id: 1042, item: "Silla Nórdica gris", total: 1280, status: "Pendiente", channel: "WhatsApp" },
    { id: 1041, item: "Sofá Lino 3 plazas", total: 12400, status: "Pagado", channel: "Tienda en línea" },
    { id: 1040, item: "Buró Nogal", total: 2350, status: "En camino", channel: "Mostrador" },
    { id: 1039, item: "Lámpara Arco", total: 1890, status: "En camino", channel: "WhatsApp" },
    { id: 1038, item: "Mesa Roble 120 cm", total: 5890, status: "Entregado", channel: "Tienda en línea" },
  ],
  notice: null,
  log: { id: 0, text: "POST /api/pedidos → 201 · 84 ms" },
  clock: 42,
  lastOrder: 1042,
  seq: 0,
};
