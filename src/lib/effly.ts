import type { StaticImageData } from "next/image";
import bakery from "@/assets/effly-page6/bakery.webp";
import bakeryEyes from "@/assets/effly-page6/bakery-eyes.webp";
import celebrate from "@/assets/effly-page6/celebrate.webp";
import laptop from "@/assets/effly-page6/laptop.webp";
import shoes from "@/assets/effly-page6/shoes.webp";
import shoesEyes from "@/assets/effly-page6/shoes-eyes.webp";
import thinking from "@/assets/effly-page6/thinking.webp";
import workshop from "@/assets/effly-page6/workshop.webp";
import workshopEyes from "@/assets/effly-page6/workshop-eyes.webp";

/**
 * A figure whose eyes are their own layer, so they can blink. `eyes` are the
 * two eyes' centres and `split` the line between them, in % of the canvas.
 */
export type Figure = {
  body: StaticImageData;
  eyes: StaticImageData;
  centers: [string, string];
  split: number;
};

export type TradeKey = "shoes" | "workshop" | "bakery";

export type Trade = {
  key: TradeKey;
  /** Window name: a kind of business, never an invented brand. */
  name: string;
  /** "Adaptado a tu …" */
  yours: string;
  url: string;
  figure: Figure;
  modules: string[];
  /** What E-ffly picks up from that business while it adapts. */
  learns: string[];
  ask: string;
  answer: string;
  yes: string;
  /** The task it carries out, as it shows in the chat. */
  doing: string;
  done: { title: string; detail: string };
};

/** Home page 6: the three businesses of the demo, as E-ffly is dressed for. */
export const TRADES: Trade[] = [
  {
    key: "shoes",
    name: "Zapatería",
    yours: "zapatería",
    url: "tusistema.mx/zapateria",
    figure: { body: shoes, eyes: shoesEyes, centers: ["42.6% 34%", "68.6% 29.2%"], split: 56.8 },
    modules: ["Inventario", "Pedidos", "Clientes"],
    learns: ["Tus modelos y tallas", "Tus pedidos y proveedores", "Cómo vendes"],
    ask: "¿Qué tallas se están acabando?",
    answer: "Del Oxford café queda 1 par del 26 y 2 del 27. ¿Te armo el pedido?",
    yes: "Sí, pide 6 de cada una",
    doing: "Creando el pedido…",
    done: { title: "Pedido creado", detail: "Oxford café · 26 y 27 · 12 pares" },
  },
  {
    key: "workshop",
    name: "Taller",
    yours: "taller",
    url: "tusistema.mx/taller",
    figure: { body: workshop, eyes: workshopEyes, centers: ["34.4% 31.6%", "60.7% 27.9%"], split: 49.2 },
    modules: ["Órdenes", "Agenda", "Refacciones"],
    learns: ["Tus órdenes de trabajo", "Tus refacciones", "Cómo entregas"],
    ask: "Ya quedó el sedán gris",
    answer: "¡Bien! Lo paso a listo y le aviso al cliente que ya puede pasar por él, ¿va?",
    yes: "Va, avísale",
    doing: "Avisando al cliente…",
    done: { title: "Cliente avisado", detail: "Sedán gris · Listo para entregar" },
  },
  {
    key: "bakery",
    name: "Panadería",
    yours: "panadería",
    url: "tusistema.mx/panaderia",
    figure: { body: bakery, eyes: bakeryEyes, centers: ["38.9% 43.1%", "63.7% 38.8%"], split: 52.8 },
    modules: ["Producción", "Recetas", "Insumos"],
    learns: ["Tus recetas e insumos", "Tus hornos y horarios", "Qué se vende cada día"],
    ask: "Mañana es sábado, ¿cuánto horneo?",
    answer: "Los sábados vendes más conchas. Te sugiero 180 en lugar de 120. ¿Lo ajusto?",
    yes: "Sí, ajústalo",
    doing: "Ajustando la producción…",
    done: { title: "Producción lista", detail: "Conchas 120 → 180 · Horno 1" },
  },
];

/** How E-ffly works, in three steps that light up with the demo. */
export const STEPS: { title: string; text: string; image: StaticImageData }[] = [
  { title: "Se conecta a tu sistema", text: "Entra al sistema que hicimos para ti.", image: laptop },
  { title: "Aprende tu negocio", text: "Tus productos, tus procesos y tu forma de trabajar.", image: thinking },
  { title: "Te ayuda a trabajar", text: "Responde, avisa y hace las tareas contigo.", image: celebrate },
];

/* ------------------------------------------------------------ demo state */

export type Msg = { id: number; from: "user" | "effly"; text: string };

export type EfflyState = {
  trade: number;
  /** 0 connecting, 1 learning, 2 helping (the three steps). */
  phase: 0 | 1 | 2;
  learned: number;
  /** Wearing this business's clothes. */
  dressed: boolean;
  msgs: Msg[];
  draft: string;
  typing: boolean;
  working: boolean;
  done: boolean;
};

export const chatOf = (t: Trade): Msg[] => [
  { id: 1, from: "user", text: t.ask },
  { id: 2, from: "effly", text: t.answer },
  { id: 3, from: "user", text: t.yes },
];

/** A business's finished scene: first paint, no JS and reduced motion. */
export const finished = (trade: number): EfflyState => ({
  trade,
  phase: 2,
  learned: 3,
  dressed: true,
  msgs: chatOf(TRADES[trade]),
  draft: "",
  typing: false,
  working: false,
  done: true,
});

export const fresh = (trade: number): EfflyState => ({
  trade,
  phase: 0,
  learned: 0,
  dressed: false,
  msgs: [],
  draft: "",
  typing: false,
  working: false,
  done: false,
});
