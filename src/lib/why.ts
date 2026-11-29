/**
 * Home page 2 ("¿Por qué Staffly?"): the three benefits the section walks
 * through as you scroll. Single source of truth for the copy — the bottom
 * cards, the mobile slot and the scene's three stages all follow this order.
 *
 * Copy comes straight from Ian's sketch (2026-11-20). Don't add promises,
 * numbers or deliverables here.
 */
export type WhyId = "eficiencia" | "crecimiento" | "inteligente";

export type WhyPoint = {
  id: WhyId;
  title: string;
  text: string;
};

export const WHY_POINTS: readonly WhyPoint[] = [
  {
    id: "eficiencia",
    title: "Mayor eficiencia",
    text: "Automatiza tareas y enfócate en lo que realmente importa.",
  },
  {
    id: "crecimiento",
    title: "Crecimiento sostenible",
    text: "Escala tu negocio con herramientas a tu medida.",
  },
  {
    id: "inteligente",
    title: "Trabajo más inteligente",
    text: "Integra procesos y toma mejores decisiones.",
  },
];
