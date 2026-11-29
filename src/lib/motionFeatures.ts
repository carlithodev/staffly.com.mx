// Loaded on demand by <LazyMotion> in the header, so the animation engine is
// a separate chunk fetched right after hydration instead of part of the first
// load. domAnimation covers everything the menus use: animate, exit and
// AnimatePresence. If a component ever needs layout or drag animations,
// switch this to domMax.
import { domAnimation } from "motion/react";

export default domAnimation;
