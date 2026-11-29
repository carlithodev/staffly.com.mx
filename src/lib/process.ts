import type { StaticImageData } from "next/image";
import listen from "@/assets/page3/Escuchamostuidea.png";
import plan from "@/assets/page3/laplanificamos.png";
import build from "@/assets/page3/ladesarrollamos.png";
import verify from "@/assets/page3/laverificamos.png";
import launch from "@/assets/page3/laponemosenmarcha.png";

/**
 * Home page 3 ("Todo comienza con una idea."): the five steps from an idea
 * to a system in use. Single source of truth for the cards.
 *
 * Titles are Ian's (2026-11-21). The texts only describe what happens in
 * each step and stay inside what Staffly sells (see CLAUDE.md): no
 * deadlines, no deliverables, nothing contractual.
 */
export type ProcessStep = {
  n: string;
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
};

export const PROCESS: readonly ProcessStep[] = [
  {
    n: "01",
    title: "Escuchamos tu idea",
    text:
      "Nos sentamos contigo a entender tu negocio: cómo operan hoy, qué tareas les quitan tiempo y qué quieres lograr. Antes de escribir una línea de código, entendemos el problema.",
    image: listen,
    alt: "Dos personas revisan juntas una idea en una laptop",
  },
  {
    n: "02",
    title: "La planificamos",
    text:
      "Convertimos la idea en un plan claro: qué se construye primero, cómo se conectan las piezas y cómo se verá cada pantalla antes de programarla.",
    image: plan,
    alt: "Un equipo planea la arquitectura de un sistema en un pizarrón",
  },
  {
    n: "03",
    title: "La desarrollamos",
    text:
      "Construimos tu sistema a medida y por etapas que puedes ver avanzar: web, app, APIs o agentes de IA, según lo que tu operación necesita.",
    image: build,
    alt: "Un equipo de desarrollo trabaja frente a varias pantallas con código",
  },
  {
    n: "04",
    title: "La verificamos",
    text:
      "Probamos cada flujo como lo usarían tu equipo y tus clientes, en celular y en computadora, para encontrar los errores antes que ellos.",
    image: verify,
    alt: "Una desarrolladora revisa métricas y pruebas en dos monitores",
  },
  {
    n: "05",
    title: "La ponemos en marcha",
    text:
      "Publicamos tu sistema, conectamos lo que haga falta y lo dejamos listo para que tu equipo lo use con confianza desde el primer día.",
    image: launch,
    alt: "Una persona usa en su laptop el sistema ya en marcha",
  },
];
