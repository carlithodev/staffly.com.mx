import { EMAIL, GITHUB_URL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/contact";
import { STAGES } from "@/lib/method";
import { SOLUTIONS } from "@/lib/solutions";

export type SiteLink = { label: string; href: string };
export type SiteGroup = { title: string; links: SiteLink[] };

/**
 * The footer's columns, left to right; a column can stack several groups.
 * Soluciones and Metodología point where the header's menus do.
 */
export const SITE_MAP: SiteGroup[][] = [
  [{ title: "Soluciones", links: SOLUTIONS.map((s) => ({ label: s.short ?? s.title, href: s.href })) }],
  [{ title: "Metodología", links: STAGES.map((s) => ({ label: s.title, href: `/methodology/${s.id}` })) }],
  [
    {
      title: "E-ffly",
      links: [
        { label: "Conoce a E-ffly", href: "/e-ffly" },
        { label: "Cómo se adapta", href: "/e-ffly/how-it-adapts" },
      ],
    },
    {
      title: "Casos de éxito",
      links: [
        { label: "FaceSync", href: "/work/facesync" },
        { label: "PixelSound", href: "/work/pixelsound" },
      ],
    },
  ],
  [
    {
      title: "Staffly",
      links: [
        { label: "¿Por qué Staffly?", href: "/why-staffly" },
        { label: "Proceso", href: "/process" },
        { label: "Tecnologías", href: "/technologies" },
        { label: "Nosotros", href: "/about" },
      ],
    },
  ],
  [
    {
      title: "Contacto",
      links: [
        { label: "Cuéntanos tu idea", href: "/contact" },
        { label: "WhatsApp", href: WHATSAPP_URL },
        { label: "Correo", href: `mailto:${EMAIL}` },
        { label: "Instagram", href: INSTAGRAM_URL },
        { label: "GitHub", href: GITHUB_URL },
      ],
    },
    { title: "Legal", links: [{ label: "Aviso de privacidad", href: "/privacy" }] },
  ],
];
