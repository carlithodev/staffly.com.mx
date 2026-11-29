/**
 * The seven solutions, in the order they appear in the Soluciones mega menu
 * (Ian rewrote the list on 2026-11-26).
 *
 * `blurb` is deliberately ~5 words: the menu is a map, not a sales page. Each
 * one is a restatement of the service as described in CLAUDE.md — nothing here
 * promises anything Staffly has not said it does.
 *
 * `glyph` names the schematic drawn on the card — the illustration carries
 * the meaning on its own, so there is no character alongside it.
 */
import type { GlyphKind } from "@/components/layout/SolutionGlyph";

export type Solution = {
  title: string;
  /** Where the full title is too long (the footer's column). */
  short?: string;
  blurb: string;
  href: string;
  /** Which schematic the character is working on. */
  glyph: GlyphKind;
};

export const SOLUTIONS: Solution[] = [
  {
    title: "Agentes IA & Automatizaciones",
    short: "IA & Automatizaciones",
    blurb: "Atienden y trabajan por ti",
    href: "/solutions/ai-agents",
    glyph: "agent",
  },
  {
    title: "ERP & CRM",
    blurb: "Tu operación y tus clientes, en orden",
    href: "/solutions/erp-crm",
    glyph: "erp",
  },
  {
    title: "Apps",
    blurb: "Tu operación en el teléfono",
    href: "/solutions/apps",
    glyph: "app",
  },
  {
    title: "Software a medida",
    blurb: "Sistemas hechos para tu operación",
    href: "/solutions/custom-software",
    glyph: "software",
  },
  {
    title: "Desarrollo web",
    blurb: "Sitios y landing pages para tu negocio",
    href: "/solutions/web-development",
    glyph: "web",
  },
  {
    title: "E-commerce",
    blurb: "Tu tienda en línea, con pagos",
    href: "/solutions/ecommerce",
    glyph: "ecommerce",
  },
  {
    title: "SaaS & Plataformas digitales",
    short: "SaaS & Plataformas",
    blurb: "Plataformas con usuarios y paneles",
    href: "/solutions/saas-platforms",
    glyph: "saas",
  },
];
