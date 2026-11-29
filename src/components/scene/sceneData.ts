import blazerPoint from "@/assets/characters/blazer-point.webp";
import hoodieGlasses from "@/assets/characters/hoodie-glasses.webp";
import varsityArms from "@/assets/characters/varsity-arms.webp";

/**
 * Geometry for the 2.5D workflow scene.
 * Everything is authored inside a fixed viewBox so the SVG, the character
 * images and the GSAP motion paths all share one coordinate space.
 */

export const VIEW_X = 60;
export const VIEW_W = 1013;
/**
 * The box hugs the drawing itself (measured with getBBox: x 60–1073,
 * y 24–668, plus 8 for the characters' idle bob), so the svg's edges are the
 * art's edges and the hero can align it flush with the page container.
 */
export const VIEW_Y = 16;
export const VIEW_H = 652;

export type NodeId =
  | "intake"
  | "design"
  | "dev"
  | "integrations"
  | "database"
  | "servers"
  | "deploy";

export type SceneNode = {
  id: NodeId;
  label: string;
  /** Anchor point: centre of the node's slab / base. */
  x: number;
  y: number;
};

export const NODES: SceneNode[] = [
  { id: "intake", label: "Requerimientos", x: 120, y: 300 },
  { id: "design", label: "Diseño", x: 300, y: 250 },
  { id: "dev", label: "Desarrollo", x: 492, y: 196 },
  { id: "deploy", label: "Despliegue", x: 790, y: 232 },
  { id: "integrations", label: "Integraciones", x: 352, y: 520 },
  { id: "database", label: "Base de datos", x: 602, y: 486 },
  { id: "servers", label: "Servidores", x: 790, y: 560 },
];

const R = 16;
const sign = (n: number) => (n < 0 ? -1 : 1);

/** Horizontal-first connector with a vertical jog in the middle. */
function elbowH(x1: number, y1: number, x2: number, y2: number, midX: number) {
  const sy = sign(y2 - y1);
  const s1 = sign(midX - x1);
  const s2 = sign(x2 - midX);
  return [
    `M${x1} ${y1}`,
    `L${midX - R * s1} ${y1}`,
    `Q${midX} ${y1} ${midX} ${y1 + R * sy}`,
    `L${midX} ${y2 - R * sy}`,
    `Q${midX} ${y2} ${midX + R * s2} ${y2}`,
    `L${x2} ${y2}`,
  ].join(" ");
}

/** Vertical-first connector with a horizontal jog in the middle. */
function elbowV(x1: number, y1: number, x2: number, y2: number, midY: number) {
  const sx = sign(x2 - x1);
  const s1 = sign(midY - y1);
  const s2 = sign(y2 - midY);
  return [
    `M${x1} ${y1}`,
    `L${x1} ${midY - R * s1}`,
    `Q${x1} ${midY} ${x1 + R * sx} ${midY}`,
    `L${x2 - R * sx} ${midY}`,
    `Q${x2} ${midY} ${x2} ${midY + R * s2}`,
    `L${x2} ${y2}`,
  ].join(" ");
}

export type SceneEdge = {
  id: string;
  from: NodeId;
  to: NodeId;
  d: string;
  /** Seconds a packet takes to travel the edge. */
  travel: number;
};

export const EDGES: SceneEdge[] = [
  { id: "e1", from: "intake", to: "design", travel: 1.6, d: elbowH(178, 294, 236, 244, 208) },
  { id: "e2", from: "design", to: "dev", travel: 1.5, d: elbowH(372, 236, 428, 190, 400) },
  { id: "e3", from: "dev", to: "deploy", travel: 2.6, d: elbowH(564, 188, 666, 228, 616) },
  { id: "e4", from: "design", to: "integrations", travel: 3.0, d: elbowV(240, 286, 296, 496, 452) },
  { id: "e5", from: "integrations", to: "database", travel: 2.2, d: elbowH(462, 514, 546, 492, 504) },
  { id: "e6", from: "database", to: "servers", travel: 1.8, d: elbowH(660, 506, 718, 548, 690) },
  {
    id: "e7",
    from: "servers",
    to: "deploy",
    travel: 3.2,
    d: "M862 540 L932 540 Q946 540 946 526 L946 372 Q946 358 932 358 L896 358",
  },
];

/**
 * The scene's character art is imported, not served from /public: the import
 * gives each file a content-hashed URL that Next caches forever, so repeat
 * visits don't even revalidate them. These are 400px-tall copies of the
 * 900px originals in public/characters — drawn at ~110 CSS px at most, so
 * 400px still covers 3x screens.
 */
export type Character = {
  src: string;
  alt: string;
  /** Feet position in scene coordinates. */
  x: number;
  y: number;
  h: number;
  /** Natural aspect ratio (w / h) of the source image. */
  ratio: number;
  flip?: boolean;
  /** Width of a slab drawn under the feet, for characters not on a node's own slab. */
  slab?: number;
};

export const CHARACTERS: Character[] = [
  {
    // Stands on its own slab right of the servers → deploy connector
    // (vertical run at x = 946, y 372–526).
    src: blazerPoint.src,
    alt: "Integrante de Staffly entre los servidores y el despliegue",
    x: 1004,
    y: 528,
    slab: 124,
    h: 176,
    ratio: 582 / 900,
  },
  {
    src: hoodieGlasses.src,
    alt: "Desarrollador de Staffly escribiendo código",
    x: 530,
    y: 194,
    h: 170,
    ratio: 530 / 900,
  },
  {
    src: varsityArms.src,
    alt: "Ingeniero de Staffly supervisando las integraciones",
    x: 398,
    y: 518,
    h: 176,
    ratio: 512 / 900,
  },
];
