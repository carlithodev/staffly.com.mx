import { WhyStory } from "@/components/why/WhyStory";

/**
 * The home's second screen ("page 2" in Ian's sketches): why Staffly.
 * The headline is static and rendered on the server; WhyStory (client) pins
 * the screen and walks the three benefits as the reader scrolls.
 */
export function HomePage2() {
  return (
    <WhyStory
      intro={
        // Left-aligned on every screen, no description under it (Ian,
        // 2026-11-20).
        <div className="text-left">
          <h2
            id="why-title"
            data-why-intro
            className="text-why font-semibold text-ink-900 desk:text-why-split"
          >
            <span className="block">Menos tareas </span>
            <span className="block">manuales. </span>
            <span className="block text-brand-500">Más posibilidades </span>
            <span className="block text-brand-500">para crecer.</span>
          </h2>
        </div>
      }
    />
  );
}
