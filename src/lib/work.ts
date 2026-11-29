import type { StaticImageData } from "next/image";
import facesyncLogo from "@/assets/page5/facesync-logo.webp";
import pixelsoundLogo from "@/assets/page5/pixelsound-logo.webp";
import i_tauri from "@/assets/page5/tauri.svg";
import i_threejs from "@/assets/page5/threejs.svg";
import i_nextjs from "@/assets/tech/nextjs.svg";
import i_opencv from "@/assets/tech/opencv.svg";
import i_python from "@/assets/tech/python.svg";
import i_react from "@/assets/tech/react.svg";
import i_rust from "@/assets/tech/rust.svg";
import i_tailwind from "@/assets/tech/tailwind.svg";
import i_tensorflow from "@/assets/tech/tensorflow.svg";
import i_typescript from "@/assets/tech/typescript.svg";
import i_vite from "@/assets/tech/vite.svg";
import { WHATSAPP_URL } from "@/lib/contact";

export type WorkCaseData = {
  key: "facesync" | "pixelsound";
  name: string;
  logo: StaticImageData;
  /** Rendered height of the lockup, so both names read at the same size. */
  logoClass: string;
  text: string;
  /** Icons only on screen (Ian, 2026-11-23); the names are for screen readers. */
  tech: { name: string; icon: StaticImageData }[];
  /** Main action. `href: null` = not available yet. */
  action: { label: string; icon: "windows" | "arrow"; href: string | null };
  github: string;
};

/** Home page 5, "Selected Work": the two cases, in the order of Ian's sketch. */
export const WORK: WorkCaseData[] = [
  {
    key: "facesync",
    name: "FaceSync",
    logo: facesyncLogo,
    logoClass: "h-[clamp(2.1rem,4.6svh,2.6rem)]",
    text:
      "App de escritorio con inteligencia artificial que organiza fotografías por persona. Lee tu Excel, " +
      "crea las carpetas, reconoce cada rostro y deja cada foto en su lugar. Le pides todo por chat, " +
      "revisas las imágenes en su visor y exportas a Google Drive.",
    tech: [
      { name: "Python", icon: i_python },
      { name: "TensorFlow", icon: i_tensorflow },
      { name: "OpenCV", icon: i_opencv },
      { name: "React", icon: i_react },
      { name: "Vite", icon: i_vite },
      { name: "Tailwind CSS", icon: i_tailwind },
      { name: "Tauri", icon: i_tauri },
      { name: "Rust", icon: i_rust },
    ],
    action: {
      label: "Adquirir en Windows",
      icon: "windows",
      href: WHATSAPP_URL,
    },
    github: "https://github.com/carlithodev/facesync",
  },
  {
    key: "pixelsound",
    name: "PixelSound",
    logo: pixelsoundLogo,
    logoClass: "h-[clamp(2.6rem,5.7svh,3.2rem)]",
    text:
      "Sitio web para una empresa de pantallas LED, experiencias y shows. Presenta cada servicio con video " +
      "y escenarios en 3D que se giran desde el navegador, muestra sus eventos, resuelve preguntas " +
      "frecuentes y lleva a cada visitante a cotizar, en computadora y en celular.",
    tech: [
      { name: "Next.js", icon: i_nextjs },
      { name: "React", icon: i_react },
      { name: "TypeScript", icon: i_typescript },
      { name: "Tailwind CSS", icon: i_tailwind },
      { name: "Three.js", icon: i_threejs },
    ],
    action: { label: "Visitar sitio", icon: "arrow", href: "https://pixelsound.com.mx" },
    github: "https://github.com/carlithodev/pixelsound.com.mx",
  },
];
