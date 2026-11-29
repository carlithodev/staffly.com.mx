import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LAND_EARLY } from "@/lib/sections";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Absolute URLs for canonical and Open Graph.
  metadataBase: new URL("https://staffly.com.mx"),
  title: {
    default: "Staffly — Software & Tech",
    template: "%s · Staffly",
  },
  description:
    "Sistemas diseñados alrededor de tu operación. Software a medida, webs y plataformas.",
  openGraph: {
    title: "Staffly — Software & Tech",
    description:
      "Sistemas diseñados alrededor de tu operación. Software a medida, webs y plataformas.",
    siteName: "Staffly",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      // Page changes land at the top at once; smooth scrolling is for sections.
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} h-full antialiased`}
      // Browsers write their own attributes here before React loads (Chrome on
      // iPhone adds __gcrremoteframetoken): not ours, so don't flag them.
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {/* One dot grid for the whole site, under the header: every section of
            every page sits on the same continuous pattern.
            - The dots are their own layer (not the wrapper's background) so the
              fade (dots-fade) can mask them without masking the content.
            - `isolate` keeps the sections' -z-10 background layers (glows)
              above the dots and below the content.
            - `overflow-clip` ends the page where its content ends: a glow that
              fades past the last section would otherwise stretch the document
              into an extra strip of scroll. (clip, not hidden: no scroll
              container, so sticky elements inside keep working.) */}
        <div className="relative isolate flex flex-1 flex-col overflow-clip">
          <div
            aria-hidden="true"
            className="bg-dots dots-fade pointer-events-none absolute inset-0 -z-10"
          />
          {children}
        </div>
        <Footer />
        <script dangerouslySetInnerHTML={{ __html: LAND_EARLY }} />
      </body>
    </html>
  );
}
