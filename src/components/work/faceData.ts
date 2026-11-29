import type { StaticImageData } from "next/image";
import photo1 from "@/assets/page5/photo-1.webp";
import photo2 from "@/assets/page5/photo-2.webp";
import photo3 from "@/assets/page5/photo-3.webp";

/**
 * The FaceSync demo's world: a made-up event ("Graduación 2026"), its group
 * and three people. Names and file names are invented; the interface texts
 * are the app's own.
 */
export const ROOT = "Graduación 2026";
export const EXCEL = "501M";
export const DEST = "501M";
export const EVENT = "Fotos evento";

export type Person = { name: string; photo: StaticImageData; first: number };

/** In the order Windows lists the folders. */
export const PEOPLE: Person[] = [
  { name: "Ana Ramírez", photo: photo1, first: 4201 },
  { name: "Camila Ortiz", photo: photo2, first: 4254 },
  { name: "Valeria Torres", photo: photo3, first: 4307 },
];

/** Whose folder is opened in the app (and previewed), and in the explorer. */
export const APP_PERSON = 1;
export const EXP_PERSON = 0;

export const fileName = (p: Person, i: number) => `IMG_${p.first + i}.JPG`;

/** The same session's shots: one photo, reframed. */
export const SHOTS: { scale: number; origin: string; flip?: boolean }[] = [
  { scale: 1, origin: "50% 50%" },
  { scale: 1.85, origin: "40% 34%" },
  { scale: 1.35, origin: "46% 60%" },
  { scale: 1.14, origin: "50% 40%", flip: true },
  { scale: 2.3, origin: "41% 38%", flip: true },
  { scale: 1.5, origin: "30% 45%" },
];

export type ChatMsg = { id: number; from: "ai" | "user"; text: string; options?: string[] };

export type DemoState = {
  /** 501M.xlsx exists. */
  excel: boolean;
  /** 501M and its three folders exist. */
  folders: boolean;
  openDest: boolean;
  openPerson: boolean;
  /** The first photo's row in the tree. */
  picked: boolean;
  viewer: "empty" | "loading" | "photo";
  zoomed: boolean;
  modal: null | { kind: "excel" | "folders"; stage: "form" | "busy" | "done"; typed: string };
  proc: string;
  chat: ChatMsg[];
  draft: string;
  typing: boolean;
  engine: null | { text: string; pct: number };
  /** Which window is in front, as in Windows: the one being used. */
  front: "app" | "exp";
  exp: {
    view: "root" | "dest" | "person";
    /** Folders made so far, folders with their photos in, photos on screen. */
    folders: number;
    filled: number;
    photos: number;
    sel: "dest" | "person" | "photo" | null;
  };
};

export const WELCOME: ChatMsg = {
  id: 1,
  from: "ai",
  text: "Hola 👋 Pídeme leer tu Excel, crear carpetas, clasificar fotos u organizar tu workspace.",
};
export const ASK = "Clasifica las fotos del evento con 501M";
export const ANSWER: ChatMsg = {
  id: 3,
  from: "ai",
  text: "Listo. Usaré el Excel “501M.xlsx” y las fotos de “Fotos evento”. Inicio el reconocimiento facial.",
};
export const DONE: ChatMsg = {
  id: 4,
  from: "ai",
  text: "Fotos clasificadas en 3 carpetas. Las originales no se modificaron.",
  options: ["Ver el reporte", "Exportar a Drive"],
};

/** The engine's real phases, in order, with the progress each one reaches. */
export const PHASES: { text: string; to: number[] }[] = [
  { text: "Leyendo el Excel y escaneando las fotos…", to: [9, 18] },
  { text: "Analizando rostros…", to: [29, 41, 53] },
  { text: "Comparando identidades…", to: [64, 76] },
  { text: "Entregando fotos a sus carpetas…", to: [88, 97] },
];

export const START: DemoState = {
  excel: false,
  folders: false,
  openDest: false,
  openPerson: false,
  picked: false,
  viewer: "empty",
  zoomed: false,
  modal: null,
  proc: "Sin proceso activo",
  chat: [WELCOME],
  draft: "",
  typing: false,
  engine: null,
  front: "app",
  exp: { view: "root", folders: 0, filled: 0, photos: 0, sel: null },
};

/** The finished scene: first paint, no JS and reduced motion all show this. */
export const END: DemoState = {
  ...START,
  excel: true,
  folders: true,
  openDest: true,
  openPerson: true,
  picked: true,
  viewer: "photo",
  proc: "Clasificación completada.",
  chat: [WELCOME, { id: 2, from: "user", text: ASK }, ANSWER, DONE],
  front: "exp",
  exp: { view: "person", folders: 3, filled: 3, photos: 6, sel: "photo" },
};
