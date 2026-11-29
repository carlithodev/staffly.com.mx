/** Shared by every Soluciones page. */

/** Title and text of a section. What comes under them is each section's own (Ian, 2026-11-26: not all alike). */
export type Story = {
  title: [string, string];
  text: string;
};

export type Faq = { q: string; a: string; link?: { label: string; href: string } };

/** The bar at the end of a page, before the questions. */
export type Band = { text: string; button: string; href: string };
