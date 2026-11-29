"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { EMAIL, FORM_ENDPOINT, FORM_KEY, WHATSAPP_URL } from "@/lib/contact";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "done" | "error";

const MISSING: Record<Field, string> = {
  name: "Escribe tu nombre.",
  email: "Escribe tu correo.",
  message: "Cuéntanos tu idea.",
};

/** What's wrong with a field, in our words; the browser does the checking. */
function problem(el: HTMLInputElement | HTMLTextAreaElement): string | undefined {
  if (!el.value.trim()) return MISSING[el.name as Field];
  if (el.validity.typeMismatch) return "Revisa tu correo: parece incompleto.";
  return undefined;
}

const INPUT =
  "w-full rounded-[0.9rem] bg-ink-50 px-4 text-[1rem] text-ink-900 ring-1 ring-inset ring-ink-200 outline-none " +
  "transition-[background-color,box-shadow] duration-200 placeholder:text-ink-400 hover:ring-ink-300 " +
  "focus:bg-white focus:ring-2 focus:ring-brand-500 aria-invalid:ring-2 aria-invalid:ring-bad-600";

function FieldBox({
  id,
  label,
  error,
  className,
  children,
}: {
  id: Field;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`idea-${id}`} className="mb-1.5 block text-[0.9rem] font-medium text-ink-800">
        {label}
      </label>
      {children}
      {error && (
        <p id={`idea-${id}-error`} className="mt-1.5 text-[0.85rem] text-bad-600">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * The idea form: name, email, idea, send. Posts to Web3Forms, which emails it
 * to Staffly with the visitor as Reply-To. Without JS it's a plain form that
 * posts to the same place.
 */
export function IdeaForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState({ name: "", email: "", height: 0 });
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus({ preventScroll: true });
  }, [status]);

  const recheck = (e: { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => {
    const el = e.currentTarget;
    setErrors((x) => (x[el.name as Field] ? { ...x, [el.name]: problem(el) } : x));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = (["name", "email", "message"] as Field[]).map(
      (n) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement,
    );
    const found: Partial<Record<Field, string>> = {};
    for (const el of fields) {
      const p = problem(el);
      if (p) found[el.name as Field] = p;
    }
    setErrors(found);
    const firstBad = fields.find((el) => found[el.name as Field]);
    if (firstBad) {
      firstBad.focus();
      return;
    }
    if (status === "sending") return;

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const me = { name: data.name.trim(), email: data.email.trim() };
    // The thank-you takes the form's place and its height: nothing below moves.
    const height = form.offsetHeight;
    // A person never sees or fills this box; a bot does.
    if (data.botcheck) {
      setSent({ ...me, height });
      setStatus("done");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, ...me, subject: `Nueva idea de ${me.name}` }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("not delivered");
      setSent({ ...me, height });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        style={{ minHeight: sent.height }}
        className="idea-done flex flex-1 flex-col items-center justify-center px-4 text-center outline-none"
      >
        <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="30" className="fill-brand-50" />
          <path d="M20 33.500 28.500 42 45 24.500" pathLength={1} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="idea-check stroke-brand-500" />
        </svg>
        <p className="mt-5 text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-balance text-ink-900">
          ¡Gracias, {sent.name}! <span className="text-brand-500">Ya tenemos tu idea.</span>
        </p>
        <p className="mt-2 max-w-[26em] text-[1rem] leading-[1.6] text-balance text-muted">
          Te respondemos a <span className="font-medium break-words text-ink-800">{sent.email}</span> lo más rápido
          que podamos.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={`${buttonClass("ghost", "md")} mt-6`}>
          Enviar otra idea
        </button>
      </div>
    );
  }

  const bad = (f: Field) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `idea-${f}-error` : undefined,
    onChange: recheck,
    // Chrome on iPhone tags form fields for its autofill (__gcruniqueid) before
    // React loads; that attribute isn't ours, so it isn't a mismatch.
    suppressHydrationWarning: true,
  });

  return (
    <form action={FORM_ENDPOINT} method="POST" onSubmit={submit} noValidate suppressHydrationWarning className="flex flex-1 flex-col gap-4 text-left">
      <input type="hidden" name="access_key" value={FORM_KEY} />
      <input type="hidden" name="from_name" value="Sitio de Staffly" />
      <input type="hidden" name="subject" value="Nueva idea desde el sitio" />
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" suppressHydrationWarning />

      <div className="grid gap-4 md:grid-cols-2">
        <FieldBox id="name" label="Nombre" error={errors.name}>
          <input
            id="idea-name"
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Tu nombre"
            className={`${INPUT} h-12`}
            {...bad("name")}
          />
        </FieldBox>
        <FieldBox id="email" label="Correo" error={errors.email}>
          <input
            id="idea-email"
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            inputMode="email"
            placeholder="tucorreo@ejemplo.com"
            className={`${INPUT} h-12`}
            {...bad("email")}
          />
        </FieldBox>
      </div>
      {/* The box grows: the card ends where the character stands. */}
      <FieldBox id="message" label="¿Cuál es tu idea?" error={errors.message} className="flex flex-1 flex-col">
        <textarea
          id="idea-message"
          name="message"
          required
          rows={4}
          maxLength={3000}
          placeholder="Cuéntanos qué necesitas y cómo trabajas hoy."
          className={`${INPUT} block min-h-[8.5rem] flex-1 resize-none py-3 leading-[1.5] desk:min-h-[7rem]`}
          {...bad("message")}
        />
      </FieldBox>

      <button
        type="submit"
        disabled={status === "sending"}
        className={`${buttonClass("primary", "md")} mt-1 h-12 w-full cursor-pointer disabled:cursor-default disabled:opacity-70`}
      >
        {status === "sending" ? (
          <>
            <span className="fs-spin h-4 w-4 rounded-full border-2 border-brand-200 border-t-brand-500" aria-hidden="true" />
            Enviando…
          </>
        ) : (
          "Enviar"
        )}
      </button>

      <div>
        <div aria-live="polite" className="[&:not(:empty)]:mb-3">
          {status === "error" && (
            <p className="rounded-[0.9rem] bg-bad-50 px-4 py-3 text-[0.9rem] leading-[1.5] text-bad-600">
              No se pudo enviar. Inténtalo otra vez, o escríbenos por{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">
                WhatsApp
              </a>{" "}
              o a{" "}
              <a href={`mailto:${EMAIL}`} className="font-medium whitespace-nowrap underline underline-offset-2">
                {EMAIL}
              </a>
              .
            </p>
          )}
        </div>
        <p className="text-center text-[0.82rem] leading-[1.5] text-ink-500">
          Al enviar aceptas nuestro{" "}
          <Link href="/privacy" target="_blank" className="font-medium text-brand-600 underline-offset-2 hover:underline">
            Aviso de privacidad
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
