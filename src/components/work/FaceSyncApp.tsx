import Image from "next/image";
import agent from "@/assets/page5/fs-agent.webp";
import icoFolder from "@/assets/page5/fs-carpeta.webp";
import icoClassify from "@/assets/page5/fs-clasificarfotos.webp";
import icoExcel from "@/assets/page5/fs-excel.webp";
import { FaceIcon, type FaceIconName } from "./faceIcons";
import { APP_PERSON, DEST, EVENT, EXCEL, PEOPLE, ROOT, fileName, type ChatMsg, type DemoState } from "./faceData";

// FaceSync's workspace, rebuilt in HTML from the app's source (texts, icons
// and colours are the app's). Every size is in em. `data-t` marks the spots
// the demo's cursor goes to; the controller sets data-hot / data-press on them.

const GRAD = "bg-linear-to-br from-indigo-500 to-fuchsia-500";

/* ------------------------------------------------------------ left panel */

function Row({
  depth,
  icon,
  label,
  open,
  file,
  picked,
  t,
}: {
  depth: number;
  icon: FaceIconName;
  label: string;
  open?: boolean;
  file?: boolean;
  picked?: boolean;
  t?: string;
}) {
  return (
    // Rows that appear while you watch open up and push the list down.
    <div className="demo-insert grid">
      <div className="min-h-0 overflow-hidden">
        <div
          data-t={t}
          className={`flex h-[1.85em] items-center gap-[0.35em] rounded-[0.5em] pr-[0.4em] text-[0.74em] transition-colors duration-150 data-hot:bg-white/10 ${
            picked ? "bg-white/10 text-white" : file ? "text-slate-400" : "text-slate-200"
          }`}
          style={{ paddingLeft: `${0.35 + depth * 0.6}em` }}
        >
          {file ? (
            <span className="w-[0.15em] shrink-0" />
          ) : (
            <FaceIcon
              name="chevron"
              className={`text-[0.85em] transition-transform duration-200 ${open ? "text-fuchsia-300" : "-rotate-90 text-slate-400"}`}
            />
          )}
          <FaceIcon name={icon} className={`text-[1.15em] ${file ? "text-slate-400" : "text-amber-300/90"}`} />
          <span className="min-w-0 truncate">{label}</span>
        </div>
      </div>
    </div>
  );
}

function Tree({ s }: { s: DemoState }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[0.9em] ring-1 ring-white/[0.07]">
      <div className="px-[0.7em] pt-[0.95em]">
        <div className="px-[0.2em] text-[0.84em] font-semibold">Mi espacio</div>
        <div className="mt-[0.55em] flex h-[2.1em] items-center justify-center gap-[0.35em] whitespace-nowrap rounded-[0.6em] bg-white/[0.06] text-[0.64em] font-medium ring-1 ring-white/10">
          <FaceIcon name="plus" className="text-fuchsia-300/90" /> Nueva carpeta / archivo
        </div>
        <div className="mt-[0.9em] flex items-center justify-between px-[0.2em] text-[0.56em] font-semibold tracking-[0.08em] text-slate-500">
          EXPLORADOR
          <span className="flex gap-[0.5em] text-[1.25em] text-slate-300">
            <FaceIcon name="refresh" />
            <FaceIcon name="filePlus" />
            <FaceIcon name="folderPlus" />
          </span>
        </div>
      </div>
      <div className="mt-[0.4em] px-[0.35em]">
        <Row depth={0} icon="folderOpen" label={ROOT} open />
        {s.folders && (
          <Row depth={1} icon={s.openDest ? "folderOpen" : "folder"} label={DEST} open={s.openDest} t="n-dest" />
        )}
        {s.openDest &&
          PEOPLE.map((p, i) => (
            <div key={p.name}>
              <Row
                depth={2}
                icon={s.openPerson && i === APP_PERSON ? "folderOpen" : "folder"}
                label={p.name}
                open={s.openPerson && i === APP_PERSON}
                t={i === APP_PERSON ? "n-person" : undefined}
              />
              {s.openPerson &&
                i === APP_PERSON &&
                [0, 1, 2, 3].map((k) => (
                  <Row
                    key={k}
                    depth={3}
                    icon="photo"
                    label={fileName(p, k)}
                    file
                    picked={s.picked && k === 0}
                    t={k === 0 ? "n-photo" : undefined}
                  />
                ))}
            </div>
          ))}
        <Row depth={1} icon="folder" label={EVENT} />
        {s.excel && <Row depth={1} icon="file" label={`${EXCEL}.xlsx`} file />}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- center */

const CARDS = [
  { img: icoExcel, title: "Crear Excel", desc: "Genera tu plantilla de alumnos y códigos", t: "qa-excel" },
  { img: icoFolder, title: "Crear carpetas", desc: "Crea la estructura de carpetas", t: "qa-folders" },
  { img: icoClassify, title: "Clasificar fotos", desc: "Reconocimiento facial por lotes", t: undefined },
];

function Center({ s }: { s: DemoState }) {
  const p = PEOPLE[APP_PERSON];
  return (
    <div className="fs-body relative flex min-w-0 flex-1 flex-col gap-[0.6em] px-[0.8em] pb-[0.9em] pt-[0.95em] @min-[26rem]:px-[1.2em]">
      <div className="text-[0.7em] font-medium text-slate-300">
        {s.viewer === "empty" ? "Selecciona un archivo" : fileName(p, 0)}
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[1.1em] bg-white/[0.045] bg-linear-to-b from-white/[0.05] to-transparent ring-1 ring-white/10">
        {s.viewer === "empty" && (
          <div className="text-center text-slate-500">
            <div className="text-[0.82em] font-semibold tracking-[0.06em]">VISOR DE IMÁGENES</div>
            <div className="mt-[0.5em] text-[0.6em]">Selecciona una imagen del explorador</div>
          </div>
        )}
        {s.viewer === "loading" && (
          <div className="flex flex-col items-center gap-[0.5em] text-slate-400">
            <span className="fs-spin h-[1.5em] w-[1.5em] rounded-full border-[0.15em] border-white/15 border-t-fuchsia-400" />
            <span className="text-[0.6em]">Cargando imagen…</span>
          </div>
        )}
        {/* Always mounted, so the photo is ready when the viewer opens it. */}
        <Image
          src={p.photo}
          alt=""
          sizes="(min-width: 64rem) 520px, 32vw"
          className={`absolute inset-0 m-auto max-h-full w-full object-contain transition-[opacity,transform] duration-500 ease-[var(--ease-out-soft)] ${
            s.viewer === "photo" ? "opacity-100" : "opacity-0"
          } ${s.zoomed ? "scale-[1.28]" : "scale-100"}`}
        />
      </div>
      <div className="flex justify-center gap-[0.4em] text-slate-300">
        {(["zoomIn", "zoomOut", "hand", "rotate"] as const).map((n) => (
          <span
            key={n}
            data-t={n === "zoomIn" ? "zoom" : undefined}
            className="grid h-[1.65em] w-[1.9em] place-items-center rounded-[0.45em] bg-white/[0.06] ring-1 ring-white/10 transition-[background-color,transform] duration-150 data-hot:bg-white/15 data-press:scale-90"
          >
            <FaceIcon name={n} className="text-[0.85em]" />
          </span>
        ))}
      </div>
      <div className="text-[0.76em] font-semibold text-slate-200">Acciones rápidas</div>
      <div className="grid grid-cols-3 gap-[0.5em] @min-[26rem]:gap-[0.7em]">
        {CARDS.map((c) => (
          <div
            key={c.desc}
            data-t={c.t}
            className="rounded-[0.8em] bg-white/[0.045] p-[0.6em] ring-1 ring-white/10 transition-[background-color,box-shadow,transform] duration-200 data-hot:-translate-y-[0.1em] data-hot:bg-white/[0.08] data-hot:ring-fuchsia-500/50 data-press:scale-[0.97]"
          >
            <Image src={c.img} alt="" sizes="40px" className="h-[1.6em] w-[1.85em] object-contain object-left" />
            {/* Upright phones: the narrow card breaks the title after its verb. */}
            <div className="mt-[0.5em] w-min text-[0.64em] font-semibold leading-[1.15] @min-[26rem]:w-auto @min-[26rem]:whitespace-nowrap @min-[26rem]:text-[0.72em]">
              {c.title}
            </div>
            <div className="mt-[0.4em] line-clamp-2 text-[0.45em] leading-[1.35] text-slate-400 @min-[26rem]:text-[0.56em]">{c.desc}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-[0.5em] rounded-[0.8em] bg-white/[0.045] px-[0.7em] py-[0.6em] ring-1 ring-white/10">
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${s.engine ? "animate-pulse bg-amber-400" : "bg-slate-600"}`} />
        <span className="min-w-0 flex-1 truncate text-[0.62em] text-slate-300">{s.engine ? "Clasificando…" : s.proc}</span>
        <span className="h-[0.3em] w-[3.2em] shrink-0 @min-[26rem]:w-[7em] overflow-hidden rounded-full bg-white/[0.08]">
          <span
            className="block h-full w-full origin-left rounded-full bg-linear-to-r from-indigo-500 to-fuchsia-500 transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${s.engine ? s.engine.pct / 100 : s.folders ? 1 : 0})` }}
          />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ chat */

function Avatar({ big }: { big?: boolean }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br from-indigo-500/30 to-fuchsia-500/30 ring-1 ring-white/15 ${
        big ? "h-[2.2em] w-[2.2em]" : "h-[1.5em] w-[1.5em]"
      }`}
    >
      <Image src={agent} alt="" sizes="32px" className={big ? "h-[1.15em] w-[1.5em]" : "h-[0.8em] w-[1.05em]"} />
    </span>
  );
}

function Dots({ className }: { className?: string }) {
  return (
    <span className={`demo-typing inline-flex gap-[0.25em] ${className ?? ""}`}>
      <i className="h-[0.35em] w-[0.35em] rounded-full bg-current" />
      <i className="h-[0.35em] w-[0.35em] rounded-full bg-current" />
      <i className="h-[0.35em] w-[0.35em] rounded-full bg-current" />
    </span>
  );
}

function Bubble({ m }: { m: ChatMsg }) {
  if (m.from === "user") {
    return (
      <div className="demo-in flex justify-end">
        <div className="max-w-[86%] rounded-[0.9em] rounded-br-[0.3em] bg-linear-to-br from-indigo-500/90 to-fuchsia-500/90 px-[0.7em] py-[0.45em] text-[0.64em] leading-[1.4] text-white">
          {m.text}
        </div>
      </div>
    );
  }
  return (
    <div className="demo-in flex items-end gap-[0.4em]">
      <Avatar />
      <div className="max-w-[85%]">
        <div className="mb-[0.15em] ml-[0.3em] text-[0.48em] text-slate-500">Asistente</div>
        <div className="rounded-[0.9em] rounded-bl-[0.3em] bg-white/[0.06] px-[0.7em] py-[0.45em] text-[0.64em] leading-[1.4] ring-1 ring-white/10">
          {m.text}
        </div>
        {m.options && (
          <div className="mt-[0.4em] flex flex-wrap gap-[0.3em] text-[0.54em] text-fuchsia-100">
            {m.options.map((o) => (
              <span key={o} className="whitespace-nowrap rounded-full bg-fuchsia-500/10 px-[0.7em] py-[0.25em] ring-1 ring-fuchsia-400/30">
                <span className="text-fuchsia-300/80">→</span> {o}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Chat({ s }: { s: DemoState }) {
  const busy = s.typing || !!s.engine;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[0.9em] ring-1 ring-white/[0.07]">
      <div className="flex items-center gap-[0.6em] border-b border-white/[0.07] px-[0.8em] pb-[0.65em] pt-[1.7em]">
        <span className="relative">
          <Avatar big />
          <span className="absolute -bottom-[0.1em] -right-[0.1em] h-[0.6em] w-[0.6em] rounded-full border-[0.13em] border-fs-bg bg-emerald-400" />
        </span>
        <span>
          <span className="block text-[0.8em] font-bold leading-tight">Asistente IA</span>
          <span className={`flex items-center gap-[0.4em] text-[0.56em] ${busy ? "text-fuchsia-300" : "text-emerald-400"}`}>
            {busy ? <Dots /> : <span className="h-[0.45em] w-[0.45em] rounded-full bg-emerald-400" />}
            {busy ? "Procesando…" : "En línea"}
          </span>
        </span>
      </div>

      {/* Top-aligned until it overflows; then it stays on the newest line. */}
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-hidden px-[0.6em] py-[0.7em]">
        <div className="mb-auto flex flex-col gap-[0.6em]">
          {s.chat.map((m) => (
            <Bubble key={m.id} m={m} />
          ))}
          {s.engine && (
            <div className="demo-in rounded-[0.8em] bg-fuchsia-500/[0.08] px-[0.7em] py-[0.55em] ring-1 ring-fuchsia-400/20">
              <div className="flex items-center gap-[0.45em] text-fuchsia-100">
                <span className="h-[0.42em] w-[0.42em] shrink-0 animate-pulse rounded-full bg-fuchsia-400" />
                <span className="flex min-h-[2.5em] min-w-0 flex-1 items-center text-[0.56em] leading-[1.25]">{s.engine.text}</span>
                <span className="text-[0.56em] tabular-nums">{s.engine.pct}%</span>
              </div>
              <div className="mt-[0.45em] h-[0.22em] overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full w-full origin-left bg-linear-to-r from-indigo-500 to-fuchsia-500 transition-transform duration-500 ease-out"
                  style={{ transform: `scaleX(${s.engine.pct / 100})` }}
                />
              </div>
            </div>
          )}
          {s.typing && (
            <div className="demo-in flex items-end gap-[0.4em]">
              <Avatar />
              <div className="rounded-[0.8em] rounded-bl-[0.3em] bg-white/[0.06] px-[0.8em] py-[0.35em] text-slate-400 ring-1 ring-white/10">
                <Dots className="text-[0.8em]" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/[0.07] p-[0.6em]">
        <div
          data-t="chat-input"
          className="rounded-[1em] bg-white/[0.05] px-[0.7em] py-[0.5em] ring-1 ring-white/10 transition-shadow duration-200 data-hot:ring-fuchsia-500/40"
        >
          <div className="flex min-h-[2.7em] items-start text-[0.64em] leading-[1.35]">
            {s.draft ? (
              <span>
                {s.draft}
                <span className="fs-caret" />
              </span>
            ) : (
              <span className="text-slate-500">Escribe un mensaje…</span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <FaceIcon name="plus" className="text-[0.9em] text-slate-400" />
            <span
              data-t="chat-send"
              className={`grid h-[1.75em] w-[1.75em] place-items-center rounded-full transition-[opacity,transform] duration-150 data-press:scale-90 ${GRAD} ${
                s.draft ? "opacity-100" : "opacity-40"
              }`}
            >
              <FaceIcon name="send" className="text-[0.85em]" />
            </span>
          </div>
        </div>
        <div className="mt-[0.6em] whitespace-nowrap text-center text-[0.41em] text-slate-500 @min-[26rem]:text-[0.5em]">IA puede cometer errores. Verifica resultados.</div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- modals */

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-[0.4em] text-[0.48em] font-medium tracking-[0.08em] text-slate-500">{label}</div>
      <div className="flex h-[2em] items-center justify-between rounded-[0.6em] bg-white/[0.04] px-[0.7em] ring-1 ring-white/10">
        {children}
      </div>
    </div>
  );
}

const Sel = ({ value }: { value: string }) => (
  <>
    <span className="text-[0.66em]">{value}</span>
    <FaceIcon name="chevron" className="text-[0.7em] text-slate-400" />
  </>
);

function Modal({ modal }: { modal: NonNullable<DemoState["modal"]> }) {
  const { kind, stage, typed } = modal;
  const excel = kind === "excel";
  const created = excel && stage === "done";
  const title = created ? "Excel creado" : excel ? "Crear Excel" : "Crear carpetas";
  const sub = created
    ? "La plantilla se guardó correctamente."
    : excel
      ? "Crea una plantilla lista para registrar alumnos y códigos de foto."
      : "Crea una carpeta por registro del Excel/CSV de referencia.";
  const ok = created ? "Listo" : stage === "busy" ? "Creando…" : excel ? "Crear Excel" : "Crear carpetas";

  return (
    <div className="fs-overlay absolute inset-0 z-20 grid place-items-center bg-black/60">
      <div className="fs-sheet w-[19.5em] @min-[26rem]:w-[23em] overflow-hidden rounded-[1.2em] bg-fs-panel shadow-window ring-1 ring-white/10">
        <div className="flex items-start gap-[0.7em] px-[1.1em] pb-[0.7em] pt-[1.1em]">
          <span className="grid h-[2.1em] w-[2.1em] shrink-0 place-items-center rounded-[0.75em] bg-linear-to-br from-indigo-500/25 to-fuchsia-500/25 text-fuchsia-200 ring-1 ring-white/15">
            <FaceIcon name={created ? "check" : excel ? "sheet" : "folder"} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.88em] font-bold leading-tight">{title}</span>
            <span className="mt-[0.25em] block text-[0.58em] leading-[1.35] text-slate-400">{sub}</span>
          </span>
          <span data-t="modal-x" className="grid h-[1.6em] w-[1.6em] place-items-center rounded-full text-[0.75em] text-slate-400 data-hot:bg-white/10 data-hot:text-white">
            ✕
          </span>
        </div>

        <div className="flex flex-col gap-[0.65em] px-[1.1em]">
          {created ? (
            <div className="demo-in flex items-center gap-[0.6em] rounded-[0.8em] bg-emerald-400/[0.08] p-[0.8em] ring-1 ring-emerald-400/25">
              <span className="grid h-[1.8em] w-[1.8em] shrink-0 place-items-center rounded-[0.6em] bg-emerald-400/10 text-emerald-300">
                <FaceIcon name="check" />
              </span>
              <span>
                <span className="block text-[0.62em] font-medium text-emerald-100">El Excel “{EXCEL}.xlsx” se creó correctamente.</span>
                <span className="mt-[0.3em] block text-[0.54em] text-slate-400">Se guardó en la carpeta: {ROOT}</span>
              </span>
            </div>
          ) : excel ? (
            <>
              <Field label="NOMBRE DEL EXCEL">
                <span className="text-[0.66em]">
                  {typed || <span className="text-slate-500">Ej. 501M</span>}
                  {stage === "form" && typed && <span className="fs-caret" />}
                </span>
                <span className="text-[0.58em] text-slate-500">.xlsx</span>
              </Field>
              <Field label="DÓNDE LO QUIERES GUARDAR">
                <Sel value={`${ROOT} (raíz)`} />
              </Field>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-[0.6em]">
                <Field label="EXCEL DE REFERENCIA">
                  <Sel value={`${EXCEL}.xlsx`} />
                </Field>
                <Field label="COLUMNA DE NOMBRES">
                  <Sel value="Nombre" />
                </Field>
              </div>
              <div>
                <div className="mb-[0.4em] flex items-center justify-between">
                  <span className="text-[0.68em] font-semibold">Vista previa</span>
                  <span className="text-[0.58em] text-fuchsia-300">3 carpeta(s)</span>
                </div>
                <div className="rounded-[0.7em] bg-white/[0.02] p-[0.35em] ring-1 ring-white/10">
                  {PEOPLE.map((p, i) => (
                    <div
                      key={p.name}
                      className="demo-in flex items-center gap-[0.5em] px-[0.5em] py-[0.28em] text-[0.62em] text-slate-300"
                      style={{ animationDelay: `${180 + i * 130}ms` }}
                    >
                      <FaceIcon name="folder" className="text-[1.1em] text-amber-300/80" />
                      {p.name}
                    </div>
                  ))}
                </div>
                <div className={`mt-[0.5em] text-[0.6em] ${stage === "done" ? "demo-in text-emerald-300" : "opacity-0"}`}>
                  ✓ 3/3 carpetas creadas en {DEST}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mt-[0.8em] flex items-center justify-between border-t border-white/[0.06] px-[1.1em] py-[0.75em] text-[0.64em]">
          <span className="rounded-[0.7em] px-[0.9em] py-[0.55em] font-medium text-slate-300 ring-1 ring-white/10">
            {created ? "Abrir Excel" : "Cancelar"}
          </span>
          <span
            data-t="modal-ok"
            className={`rounded-[0.7em] px-[1.1em] py-[0.55em] font-semibold transition-[filter,opacity,transform] duration-150 data-hot:brightness-115 data-press:scale-95 ${GRAD} ${
              (excel && !typed) || stage === "busy" ? "opacity-50" : ""
            }`}
          >
            {ok}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- window */

export function FaceSyncApp({ s }: { s: DemoState }) {
  return (
    <div className="relative flex h-full w-full overflow-hidden rounded-[0.9em] bg-fs-bg text-slate-100 shadow-window">
      {/* The app's two ambient glows, as plain gradients (no blur filter). */}
      <div className="fs-glow absolute inset-0" />

      {/* Section rail */}
      <div className="relative flex w-[3.1em] shrink-0 @min-[26rem]:w-[3.5em] items-center justify-center">
        <div className="flex w-[2.3em] flex-col items-center gap-[0.35em] rounded-[1.1em] bg-white/[0.07] py-[0.55em] ring-1 ring-white/[0.12]">
          <span className={`grid h-[1.35em] w-[1.35em] place-items-center rounded-full font-bold ${GRAD}`}>
            <span className="text-[0.6em]">I</span>
          </span>
          <span className="my-[0.15em] h-px w-[1.4em] bg-white/10" />
          <span className="grid h-[1.75em] w-[1.75em] place-items-center rounded-[0.65em] bg-white/10 ring-1 ring-white/15">
            <FaceIcon name="photo" className="text-[0.95em]" />
          </span>
          {(["chart", "export"] as const).map((n) => (
            <span key={n} className="grid h-[1.6em] w-[1.6em] place-items-center text-slate-400">
              <FaceIcon name={n} className="text-[0.95em]" />
            </span>
          ))}
          <span className="my-[0.15em] h-px w-[1.4em] bg-white/10" />
          <span className="grid h-[1.5em] w-[1.5em] place-items-center text-slate-400">
            <FaceIcon name="logout" className="text-[0.95em]" />
          </span>
        </div>
      </div>

      <div className="fs-body relative w-[9.4em] shrink-0 @min-[26rem]:w-[11.2em] py-[0.35em]">
        <Tree s={s} />
      </div>
      <Center s={s} />
      <div className="fs-body relative w-[10.9em] shrink-0 @min-[26rem]:w-[13.2em] py-[0.35em] pr-[0.35em]">
        <Chat s={s} />
      </div>

      {/* Window controls */}
      <div className="absolute right-[0.6em] top-[0.55em] flex gap-[0.9em] text-slate-400">
        <svg viewBox="0 0 12 12" className="h-[0.7em] w-[0.7em]" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M2 6h8" />
        </svg>
        <svg viewBox="0 0 12 12" className="h-[0.7em] w-[0.7em]" fill="none" stroke="currentColor" strokeWidth="1.3">
          <rect x="2.5" y="2.5" width="7" height="7" rx="1" />
        </svg>
        <svg viewBox="0 0 12 12" className="h-[0.7em] w-[0.7em]" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M3 3l6 6M9 3l-6 6" />
        </svg>
      </div>

      {s.modal && <Modal modal={s.modal} />}
    </div>
  );
}
