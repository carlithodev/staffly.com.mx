/**
 * The type size every Metodología block is measured in (responsivo.md 3.2):
 * on phones it follows the screen's width, like the Soluciones text
 * (--text-story-body), so tables, cards and lists break into the same lines
 * on every phone; on desktop it's 16px. Everything inside a block is in em.
 */
export const SCALE = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[1rem]";
