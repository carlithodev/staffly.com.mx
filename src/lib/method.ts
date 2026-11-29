/**
 * The stages of how Staffly works (Ian rewrote them on 2026-11-26), in order.
 * Each id is also its URL: /methodology/<id>.
 *
 * `line` only describes what happens at that stage. Deliverables, durations
 * and anything contractual are deliberately absent — those are commitments
 * only Ian can make, and inventing them would put promises on the site that
 * nobody agreed to.
 */
export type StageId = "analysis" | "architecture" | "development" | "integration" | "infrastructure" | "testing" | "launch";

export type Stage = {
  id: StageId;
  title: string;
  line: string;
};

export const STAGES: Stage[] = [
  {
    id: "analysis",
    title: "Análisis y requerimientos",
    line: "Entendemos cómo opera tu negocio hoy, con todo y sus excepciones.",
  },
  {
    id: "architecture",
    title: "Diseño y arquitectura",
    line: "Dibujamos el sistema completo y cómo se arman sus partes antes de programar.",
  },
  {
    id: "development",
    title: "Desarrollo",
    line: "Construimos el software pieza por pieza, revisable desde el principio.",
  },
  {
    id: "integration",
    title: "Integración",
    line: "Conectamos el sistema con las herramientas y servicios que ya usas.",
  },
  {
    id: "infrastructure",
    title: "Infraestructura",
    line: "Preparamos los servidores y la base de datos donde el sistema va a vivir.",
  },
  {
    id: "testing",
    title: "Pruebas y validación",
    line: "Probamos cada flujo con casos reales antes de ponerlo en marcha.",
  },
  {
    id: "launch",
    title: "Lanzamiento",
    line: "Lo ponemos en marcha y queda operando en tu negocio.",
  },
];
