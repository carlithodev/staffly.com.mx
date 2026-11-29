/**
 * The home's sections that have a URL of their own. Every URL of the site is
 * clean (no "#") and in English; what people read on the page stays in Spanish
 * (Ian, 2026-11-24).
 *
 * Each path serves the home (rewrites in next.config) and lands on the element
 * marked `data-section` with that path (SectionLanding). If one of them becomes
 * a page of its own, the page wins: take the path out of here.
 */
export const SECTION_PATHS: readonly string[] = [
  "/why-staffly",
  "/process",
  "/technologies",
  "/work",
  "/work/facesync",
  "/work/pixelsound",
  "/e-ffly",
  "/e-ffly/how-it-adapts",
  "/about",
  "/contact",
];

export const isSection = (path: string) => SECTION_PATHS.includes(path);

/**
 * Runs while the HTML is still being read, like the browser's own jump to an
 * anchor: a direct visit to a section never shows the top of the page first.
 * A reload keeps the visitor's place.
 */
export const LAND_EARLY = `(function(){var n=performance.getEntriesByType("navigation")[0];if(n&&n.type!=="navigate")return;var e=document.querySelector('[data-section="'+location.pathname+'"]');e&&e.scrollIntoView({behavior:"instant"})})()`;
