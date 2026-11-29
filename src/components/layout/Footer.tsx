import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { SectionLink } from "@/components/ui/SectionLink";
import { GitHubIcon, InstagramIcon, OutlookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/contact";
import { SITE_MAP, type SiteLink } from "@/lib/siteMap";

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

const ICON = "h-[18px] w-[18px]";
const SOCIAL: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Instagram de Staffly", href: INSTAGRAM_URL, icon: <InstagramIcon mono className={ICON} /> },
  { label: "WhatsApp de Staffly", href: WHATSAPP_URL, icon: <WhatsAppIcon mono className={ICON} /> },
  { label: `Correo: ${EMAIL}`, href: `mailto:${EMAIL}`, icon: <OutlookIcon mono className="h-5 w-5" /> },
  { label: "GitHub", href: GITHUB_URL, icon: <GitHubIcon mono className={ICON} /> },
];

const LINK =
  "flex py-[6px] text-footer leading-[1.5] text-ink-500 transition-colors duration-150 hover:text-ink-900";

function MapLink({ label, href }: SiteLink) {
  // Pages and sections of the site go through Link; everything else is plain.
  return href.startsWith("/") ? (
    <SectionLink href={href} className={LINK}>
      {label}
    </SectionLink>
  ) : (
    <a href={href} {...external(href)} className={LINK}>
      {label}
    </a>
  );
}

/**
 * The site map at the end of every page (Ian, 2026-11-24). Arrangement and
 * sizes measured from the reference Ian gave: brand column (1.3fr) and five
 * link columns, then a hairline with the two closing lines. One column on
 * phones, two from 561px, five with the brand on its own row from 861px, six
 * from 1101px. It's site chrome like the header, so it has its own steps
 * instead of `desk:`.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-background pb-12 pt-16">
      <div className="container-page">
        <div className="grid gap-8 min-[561px]:grid-cols-2 min-[861px]:grid-cols-5 min-[861px]:gap-y-10 min-[1101px]:grid-cols-[1.3fr_repeat(5,minmax(0,1fr))]">
          <div className="col-span-full min-[1101px]:col-span-1">
            <Link href="/" aria-label="Staffly — inicio" className="block w-max">
              <Logo size={24} sizes="(min-width: 64rem) 160px, 93px" />
            </Link>
            <p className="mt-[18px] max-w-[16.8rem] text-footer leading-[1.6] text-ink-500">
              Sistemas diseñados alrededor de tu operación. Software a medida, webs y plataformas.
            </p>
            <ul aria-label="Redes y contacto" className="-ml-[7px] mt-3 flex gap-0.5">
              {SOCIAL.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...external(href)}
                    className="grid h-8 w-8 place-items-center text-ink-500 transition-colors duration-150 hover:text-ink-900"
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Mapa del sitio" className="contents">
            {SITE_MAP.map((groups) => (
              <div key={groups[0].title} className="flex flex-col gap-[22px]">
                {groups.map((g) => (
                  <div key={g.title}>
                    <h2 className="mb-2.5 text-footer font-semibold leading-[1.4] text-ink-900">{g.title}</h2>
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.label}>
                          <MapLink {...l} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[0.8125rem] leading-[1.5] text-ink-500">
          <span>© 2026 Staffly</span>
          <span className="font-mono">tu operación, hecha software</span>
        </div>
      </div>
    </footer>
  );
}
