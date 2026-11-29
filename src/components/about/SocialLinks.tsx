import type { ReactNode } from "react";
import { GitHubIcon, InstagramIcon, OutlookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/contact";

const ICON = "h-[1.6rem] w-[1.6rem]";

const LINKS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Instagram de Staffly", href: INSTAGRAM_URL, icon: <InstagramIcon className={ICON} /> },
  { label: "WhatsApp de Staffly", href: WHATSAPP_URL, icon: <WhatsAppIcon className={ICON} /> },
  { label: `Correo: ${EMAIL}`, href: `mailto:${EMAIL}`, icon: <OutlookIcon className={ICON} /> },
  { label: "GitHub", href: GITHUB_URL, icon: <GitHubIcon className="h-7 w-7 text-ink-900" /> },
];

const BUTTON =
  "grid h-13 w-13 place-items-center rounded-full bg-surface-raised shadow-card ring-1 ring-ink-100 " +
  "transition-[background-color,box-shadow,transform] duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none";

/** Staffly's networks and contact, as bare icons (Ian, 2026-11-24). */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul aria-label="Redes y contacto" className={`flex gap-3 ${className ?? ""}`}>
      {LINKS.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`${BUTTON} hover:bg-brand-50 hover:shadow-float-hover active:scale-[0.96]`}
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
