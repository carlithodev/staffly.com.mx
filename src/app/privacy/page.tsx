import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EMAIL } from "@/lib/contact";
import { LEGAL } from "@/lib/legal";

const TITLE = "Aviso de privacidad";
const DESCRIPTION =
  "Qué datos nos compartes en el formulario de Staffly, para qué los usamos y cómo pedir que los borremos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Staffly`, description: DESCRIPTION, siteName: "Staffly", locale: "es_MX", type: "website" },
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink-900">{title}</h2>
      <div className="mt-2 space-y-3 text-[1rem] leading-[1.7] text-muted">{children}</div>
    </section>
  );
}

function Mail() {
  return (
    <a href={`mailto:${EMAIL}`} className="font-medium whitespace-nowrap text-brand-600 underline-offset-2 hover:underline">
      {EMAIL}
    </a>
  );
}

/** Privacy notice for the idea form (home page 8). */
export default function PrivacyNotice() {
  return (
    <main className="flex-1">
      <article className="mx-auto w-full max-w-[44rem] px-[var(--page-gutter)] py-[clamp(3rem,8svh,6rem)]">
        <h1 className="text-section font-semibold text-ink-900">Aviso de privacidad</h1>
        <p className="mt-3 text-[0.9rem] text-ink-500">Última actualización: {LEGAL.updated}</p>

        <Block title="Quién es responsable de tus datos">
          <p>
            {LEGAL.name} es responsable de los datos personales que nos compartes en este sitio
            {LEGAL.address ? `, con domicilio en ${LEGAL.address}` : ""}. Para cualquier duda sobre tus datos, escríbenos a{" "}
            <Mail />.
          </p>
        </Block>

        <Block title="Qué datos te pedimos">
          <p>
            En el formulario “Cuéntanos tu idea”: tu nombre, tu correo electrónico y lo que nos escribas sobre tu idea. No
            te pedimos datos sensibles ni financieros; por favor no los incluyas en el mensaje.
          </p>
        </Block>

        <Block title="Para qué los usamos">
          <p>
            Para leer tu idea, responderte y dar seguimiento a tu solicitud. No vendemos tus datos ni los usamos para
            enviarte publicidad.
          </p>
        </Block>

        <Block title="Con quién se comparten">
          <p>
            El formulario nos llega a través de Web3Forms, un servicio externo que entrega tu mensaje en nuestro correo, y
            lo recibimos en Outlook, de Microsoft. Fuera de eso no compartimos tus datos con nadie, salvo que una autoridad
            competente lo requiera conforme a la ley.
          </p>
        </Block>

        <Block title="Cuánto tiempo los conservamos">
          <p>El tiempo necesario para atender tu solicitud, o hasta que nos pidas borrarlos.</p>
        </Block>

        <Block title="Tus derechos">
          <p>
            Puedes pedirnos acceder a tus datos, corregirlos, cancelarlos u oponerte a que los usemos (derechos ARCO),
            limitar su uso o retirar tu consentimiento. Escríbenos a <Mail /> con tu nombre, el correo con el que nos
            contactaste y qué necesitas; te respondemos en los plazos que marca la Ley Federal de Protección de Datos
            Personales en Posesión de los Particulares.
          </p>
        </Block>

        <Block title="Cambios a este aviso">
          <p>Si este aviso cambia, publicaremos aquí la nueva versión con su fecha.</p>
        </Block>
      </article>
    </main>
  );
}
