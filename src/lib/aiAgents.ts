/**
 * Everything /solutions/ai-agents says and shows (Agentes IA &
 * Automatizaciones). Only what Staffly does (CLAUDE.md): no metrics, prices,
 * times or promises. The scenes use a generic business with made-up data.
 */

import type { Faq, Story } from "./story";

export type { Faq, Story } from "./story";

export const TITLE = "Agentes IA & Automatizaciones";
export const LEAD =
  "Ponemos inteligencia artificial y procesos automáticos a trabajar dentro de tu negocio, conectados a lo que ya usas.";

/* ---------- 2 · Introduction: points between hairlines ---------- */

export const INTRO: Story = {
  title: ["Dos maneras", "de trabajar por ti."],
  text: "Un agente de IA conversa: entiende lo que le piden y lo resuelve. Una automatización no conversa con nadie: es un motor interno que actúa solo cuando algo pasa. Puedes tener una, la otra o las dos, conectadas a lo que ya usas.",
};
export const INTRO_POINTS: { head: string; text: string }[] = [
  { head: "Agente IA", text: "cuando alguien te escribe y espera una respuesta." },
  { head: "Automatización", text: "cuando una tarea se repite y siempre se hace igual." },
  { head: "Juntos", text: "el agente atiende y el motor se encarga de lo que sigue." },
];

/* ---------- 3 · The agent: what it does, with an icon each ---------- */

export const AGENT: Story = {
  title: ["Un agente de IA", "que resuelve."],
  text: "E-ffly lee lo que le escriben, lo entiende y busca la respuesta en tu propio sistema. Y si hay algo que hacer, lo hace: no se queda en contestar.",
};
export type FeatureIcon = "answer" | "task" | "channels";
export const AGENT_FEATURES: { icon: FeatureIcon; title: string; text: string }[] = [
  { icon: "answer", title: "Contesta con tus datos", text: "Productos, existencias, horarios o pedidos: lo que tu negocio ya sabe." },
  { icon: "task", title: "Hace la tarea", text: "Levanta un pedido, agenda una cita o cambia un estado en tu sistema." },
  { icon: "channels", title: "Atiende donde te escriben", text: "Por WhatsApp, por correo o dentro de tu propio sistema." },
];

/* ---------- 4 · The agent, compared with a chatbot ---------- */

export const AGENT_MORE: Story = {
  title: ["No es un chatbot", "de respuestas fijas."],
  text: "Un chatbot sigue un guion: si la pregunta no está en su lista, ahí se queda. Un agente entiende la intención aunque se lo pidan de otra forma, revisa tus datos y responde con eso.",
};
export const AGENT_COMPARE = {
  heads: ["Chatbot", "Agente IA"] as const,
  rows: [
    { label: "Cómo entiende", bot: "Botones y menús", agent: "Mensajes como los escribe la gente" },
    { label: "De dónde contesta", bot: "Un guion fijo", agent: "Tus datos, en ese momento" },
    { label: "Tu equipo", bot: "No le sirve", agent: "Le pregunta y E-ffly busca por ellos" },
  ],
};

/* ---------- 5 · The engine, channel by channel ---------- */

export const AUTOMATION: Story = {
  title: ["Un motor interno", "que trabaja solo."],
  text: "No es un bot ni un agente. Vive dentro de tu operación, espera a que algo pase y hace lo que le toca, siempre con tus reglas y dejando registro de lo que hizo.",
};
export const AUTOMATION_CHANNELS: { channel: Channel; text: string }[] = [
  { channel: "mail", text: "Revisa lo que llega, lo clasifica, contesta o le avisa a quien le toca." },
  { channel: "whatsapp", text: "Manda confirmaciones y recordatorios, y revisa las respuestas." },
  { channel: "system", text: "Crea registros, mueve estados y arma el checklist de tareas." },
];

/* ---------- 6 · Rules, as the engine reads them ---------- */

export const AUTOMATION_MORE: Story = {
  title: ["Tú pones la regla.", "El motor la cumple."],
  text: "Todas se arman igual: cuando pase esto, revisa aquello y haz esto otro. Las definimos contigo a partir de cómo trabajas hoy, y se adaptan a cualquier negocio.",
};
export const AUTOMATION_RULES: { when: string; then: string }[] = [
  { when: "Una orden pasa a Listo", then: "Le avisa al cliente" },
  { when: "Un producto se está acabando", then: "Crea la tarea de resurtirlo" },
  { when: "Falta un día para la cita", then: "Manda el recordatorio" },
];

export const BAND = {
  text: "¿Qué tarea te gustaría dejar de hacer? Cuéntanos cómo la haces hoy y vemos si lo tuyo es un agente, una automatización o los dos.",
  button: "Cuéntanos tu idea",
  href: "/contact",
};


export const FAQ_TITLE = "Sobre los agentes y las automatizaciones";
export const FAQ: Faq[] = [
  {
    q: "¿Qué diferencia hay entre un agente y una automatización?",
    a: "El agente conversa: alguien le escribe, entiende lo que necesita y lo resuelve. La automatización no conversa: se activa sola cuando algo pasa y sigue las reglas que definimos contigo.",
  },
  {
    q: "¿Necesito los dos?",
    a: "No. Si lo que más tiempo te quita son los mensajes, conviene empezar por un agente. Si es el trabajo que se repite, por una automatización. Más adelante se pueden juntar.",
  },
  {
    q: "¿Tengo que cambiar el sistema que ya uso?",
    a: "No necesariamente. Primero vemos qué usas y cómo se puede conectar. Y si hoy trabajas en papel, Excel o WhatsApp, también podemos hacer el sistema.",
  },
  {
    q: "¿Sirve para un negocio pequeño?",
    a: "Sí. Se puede empezar con una sola tarea, la que más se repite, y crecer desde ahí.",
  },
  {
    q: "¿Qué es E-ffly?",
    a: "Es el agente de IA de Staffly. Se conecta a tu sistema, aprende cómo trabaja tu negocio y ayuda con las tareas de tu giro.",
    link: { label: "Conoce a E-ffly", href: "/e-ffly" },
  },
  {
    q: "¿Cómo empezamos?",
    a: "Nos cuentas qué tarea se repite y cómo la haces hoy. Con eso definimos las reglas contigo, lo conectamos, lo probamos y lo ponemos en marcha.",
    link: { label: "Cuéntanos tu idea", href: "/contact" },
  },
];

/* ---------- The agent's scene ---------- */

export type Channel = "whatsapp" | "mail" | "system";

export const CHANNELS: Record<Channel, string> = { whatsapp: "WhatsApp", mail: "Correo", system: "Tu sistema" };

export type Outcome =
  | { type: "message"; channel: Channel; text: string }
  | { type: "record"; title: string; note: string; status: string };

export type AgentStep = {
  trigger: { channel: Channel; from: string; when: string; text: string };
  steps: [string, string, string];
  outcomes: [Outcome, Outcome];
};

export const AGENT_SCENES: AgentStep[] = [
  {
    trigger: { channel: "whatsapp", from: "Cliente", when: "10:42", text: "Hola, ¿tienen el modelo negro en talla 27?" },
    steps: ["Entiende la pregunta", "Revisa el inventario", "Responde"],
    outcomes: [
      { type: "message", channel: "whatsapp", text: "Sí, quedan 4 pares. ¿Te aparto uno?" },
      { type: "record", title: "Modelo negro · 27", note: "4 disponibles", status: "Consultado" },
    ],
  },
  {
    trigger: { channel: "mail", from: "Paciente", when: "11:20", text: "¿Me cambian la cita del martes al jueves?" },
    steps: ["Entiende el cambio", "Revisa la agenda", "Mueve la cita"],
    outcomes: [
      { type: "message", channel: "mail", text: "Listo, tu cita quedó el jueves a las 5:00." },
      { type: "record", title: "Cita de jueves", note: "5:00 p. m.", status: "Cambiada" },
    ],
  },
  {
    trigger: { channel: "system", from: "Tu equipo", when: "12:05", text: "¿Qué pedidos faltan por entregar hoy?" },
    steps: ["Entiende la pregunta", "Busca los pedidos", "Arma la lista"],
    outcomes: [
      { type: "message", channel: "system", text: "Faltan 3. Uno va en camino y dos no han salido." },
      { type: "record", title: "Entregas de hoy", note: "3 pendientes", status: "Al día" },
    ],
  },
];

/* ---------- The automations' panel ---------- */

export type AutomationIcon = Channel | "clock";

export type Automation = {
  icon: AutomationIcon;
  name: string;
  /** When · checks · does. */
  rule: [string, string, string];
  log: { at: string; text: string };
};

export const RULE_LABELS = ["Cuando", "Revisa", "Haz"] as const;

export const AUTOMATIONS: Automation[] = [
  {
    icon: "mail",
    name: "Pedidos por correo",
    rule: ["Llega un correo con un pedido", "El cliente y las existencias", "Crea el pedido y confirma"],
    log: { at: "11:05", text: "Pedido 1042 creado" },
  },
  {
    icon: "whatsapp",
    name: "Recordatorio de cita",
    rule: ["Falta un día para la cita", "Que siga en la agenda", "Manda el WhatsApp"],
    log: { at: "12:00", text: "Recordatorio enviado" },
  },
  {
    icon: "system",
    name: "Poco inventario",
    rule: ["Un producto se está acabando", "Que no esté ya pedido", "Crea la tarea de resurtir"],
    log: { at: "13:20", text: "Tarea de resurtir creada" },
  },
  {
    icon: "clock",
    name: "Lista de cierre",
    rule: ["Son las 7:00 de la tarde", "Quién está en turno", "Arma y asigna el checklist"],
    log: { at: "19:00", text: "Checklist asignado" },
  },
];

/* ---------- The intro's flows ---------- */

export type FlowKind = "agent" | "automation" | "both";

export const FLOW_KINDS: { kind: FlowKind; label: string }[] = [
  { kind: "agent", label: "Agente IA" },
  { kind: "automation", label: "Automatización" },
  { kind: "both", label: "Juntos" },
];

export const FLOW_IN: { icon: AutomationIcon; title: string }[] = [
  { icon: "whatsapp", title: "Mensaje de un cliente" },
  { icon: "mail", title: "Correo nuevo" },
  { icon: "clock", title: "Son las 8:00" },
];

export const FLOW_OUT: { icon: AutomationIcon | "tasks"; title: string }[] = [
  { icon: "whatsapp", title: "Respuesta enviada" },
  { icon: "system", title: "Pedido creado" },
  { icon: "tasks", title: "Checklist del día" },
];

/** Which nodes each run goes through (hub 0 = E-ffly, 1 = the engine). */
export const FLOWS: { kind: FlowKind; from: number; hubs: number[]; to: number }[] = [
  { kind: "agent", from: 0, hubs: [0], to: 0 },
  { kind: "automation", from: 1, hubs: [1], to: 1 },
  { kind: "automation", from: 2, hubs: [1], to: 2 },
  { kind: "both", from: 0, hubs: [0, 1], to: 1 },
];
