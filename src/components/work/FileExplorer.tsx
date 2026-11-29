import Image from "next/image";
import type { ReactNode } from "react";
import { FaceIcon } from "./faceIcons";
import { DEST, EVENT, EXCEL, EXP_PERSON, PEOPLE, ROOT, SHOTS, fileName, type DemoState, type Person } from "./faceData";

/**
 * Windows' file explorer next to FaceSync: what the app does, on disk. The
 * Excel and the group's folder show up as they're made; opening the group
 * shows each person's folder being made and filled, then one person's photos.
 */

const PLACES = [
  ["Inicio", "home", "text-brand-400"],
  ["Escritorio", "screen", "text-brand-400"],
  ["Descargas", "down", "text-ok-600"],
  ["Documentos", "file", "text-win-dim"],
  ["Imágenes", "photo", "text-brand-500"],
] as const;

/** One size for every folder thumbnail, so they share one cached file. */
const THUMB = "(min-width: 64rem) 96px, 40px";

/**
 * The folder thumbnails, loaded with the rest of the scene. The folders only
 * exist once the script makes them: without this, the first run would pop
 * them in empty while the photo downloads.
 */
function ThumbPreload() {
  return (
    <div className="absolute h-px w-px overflow-hidden opacity-0">
      {PEOPLE.map((p) => (
        <Image key={p.name} src={p.photo} alt="" sizes={THUMB} />
      ))}
    </div>
  );
}

/** The system's folder, with a photo peeking out once it has any. */
function Folder({ photo, filled }: { photo?: Person["photo"]; filled?: boolean }) {
  return (
    <span className="relative block h-[3.2em] w-[4em]">
      <svg viewBox="0 0 80 64" className="absolute inset-0 h-full w-full">
        <path d="M4 12a6 6 0 0 1 6-6h17a6 6 0 0 1 4.300 1.800L37 13.600H70a6 6 0 0 1 6 6V54a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#eeb12f" />
      </svg>
      {photo && (
        <span
          className={`absolute left-[0.62em] top-[0.42em] h-[2em] w-[2.76em] overflow-hidden rounded-[0.2em] ring-[0.1em] ring-white transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)] ${
            filled ? "translate-y-0 opacity-100" : "translate-y-[1.1em] opacity-0"
          }`}
        >
          <Image src={photo} alt="" sizes={THUMB} className="h-full w-full object-cover object-[50%_25%]" />
        </span>
      )}
      <svg viewBox="0 0 80 64" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="win-folder" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe08a" />
            <stop offset="1" stopColor="#f9c64a" />
          </linearGradient>
        </defs>
        <path d="M4 32a5 5 0 0 1 5-5h62a5 5 0 0 1 5 5v22a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="url(#win-folder)" />
      </svg>
    </span>
  );
}

function Sheet() {
  return (
    <svg viewBox="0 0 64 64" className="block h-[3.1em] w-[3.1em]">
      <path d="M16 4h24l14 14v36a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z" fill="#fff" stroke="#d3d9e4" strokeWidth="1.500" />
      <path d="M40 4v10a4 4 0 0 0 4 4h10z" fill="#e6eaf1" />
      <rect x="4" y="28" width="30" height="24" rx="5" fill="#1d7a45" />
      <path d="M13 34l12 12M25 34 13 46" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" />
      <path d="M40 32h8M40 40h8M40 48h8" stroke="#9fd0b3" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Item({ t, sel, label, delay, children }: { t?: string; sel?: boolean; label: string; delay?: number; children: ReactNode }) {
  return (
    <div
      data-t={t}
      className={`demo-in flex flex-col items-center rounded-[0.4em] px-[0.2em] pb-[0.4em] pt-[0.5em] transition-colors duration-150 data-hot:bg-win-hover ${
        sel ? "bg-win-sel" : ""
      }`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
      <span className="mt-[0.5em] w-full truncate text-center text-[0.6em] leading-tight text-win-text">{label}</span>
    </div>
  );
}

export function FileExplorer({ s }: { s: DemoState }) {
  const { exp } = s;
  const person = PEOPLE[EXP_PERSON];
  const path = [ROOT, ...(exp.view !== "root" ? [DEST] : []), ...(exp.view === "person" ? [person.name] : [])];
  const count =
    exp.view === "root" ? 1 + Number(s.folders) + Number(s.excel) : exp.view === "dest" ? exp.folders : exp.photos;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[0.7em] bg-white text-win-text shadow-window">
      <ThumbPreload />
      {/* Title bar with its tab */}
      <div className="flex h-[2.1em] shrink-0 items-end justify-between bg-win-mica pl-[0.5em]">
        <div className="flex h-[1.75em] w-[11em] items-center gap-[0.45em] rounded-t-[0.5em] bg-win-bar px-[0.7em]">
          <span className="origin-left scale-[0.3]">
            <span className="-mr-[2.8em] block">
              <Folder />
            </span>
          </span>
          <span className="min-w-0 flex-1 truncate text-[0.62em]">{path[path.length - 1]}</span>
        </div>
        <div className="flex h-full items-center gap-[1em] pr-[0.8em] text-win-dim">
          <svg viewBox="0 0 12 12" className="h-[0.65em] w-[0.65em]" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M1.500 6h9" />
          </svg>
          <svg viewBox="0 0 12 12" className="h-[0.65em] w-[0.65em]" fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="2" y="2" width="8" height="8" rx="1" />
          </svg>
          <svg viewBox="0 0 12 12" className="h-[0.65em] w-[0.65em]" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </div>
      </div>

      {/* Address bar */}
      <div className="flex shrink-0 items-center gap-[0.6em] bg-win-bar px-[0.7em] py-[0.4em] text-win-dim">
        <FaceIcon name="back" className={`text-[0.75em] ${exp.view === "root" ? "opacity-40" : ""}`} />
        <FaceIcon name="up" className="text-[0.75em]" />
        <FaceIcon name="refresh" className="text-[0.7em]" />
        <div className="flex h-[1.6em] min-w-0 flex-1 items-center gap-[0.45em] overflow-hidden whitespace-nowrap rounded-[0.35em] bg-white px-[0.6em] text-[0.6em] text-win-text ring-1 ring-black/[0.06]">
          {path.map((p, i) => (
            <span key={p} className="contents">
              {i > 0 && <FaceIcon name="chevron" className="-rotate-90 text-[0.75em] text-win-dim" />}
              <span className={i === path.length - 1 ? "min-w-0 truncate" : ""}>{p}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Quick access (the phone's small window has no room for it) */}
        <div className="hidden w-[6.6em] shrink-0 flex-col gap-[0.15em] border-r border-black/5 px-[0.5em] pt-[0.7em] @min-[26rem]:flex">
          {PLACES.map(([name, icon, color]) => (
            <span
              key={name}
              className={`flex h-[2em] items-center gap-[0.5em] rounded-[0.35em] px-[0.6em] text-[0.64em] ${name === "Imágenes" ? "bg-win-hover" : ""}`}
            >
              <FaceIcon name={icon} className={`text-[1.2em] ${color}`} />
              {name}
            </span>
          ))}
        </div>

        {/* Files */}
        <div className="fs-body min-w-0 flex-1 overflow-hidden px-[0.6em] pt-[0.5em]">
        {exp.view === "root" && (
          <div key="root" className="grid grid-cols-3 gap-[0.3em] pt-[0.6em]">
            {s.folders && (
              <Item t="x-dest" sel={exp.sel === "dest"} label={DEST}>
                <span className="text-[1.45em] @min-[26rem]:text-[1.5em]">
                  <Folder photo={PEOPLE[2].photo} filled={s.chat.length > 3} />
                </span>
              </Item>
            )}
            <Item label={EVENT}>
              <span className="text-[1.45em] @min-[26rem]:text-[1.5em]">
                <Folder photo={PEOPLE[0].photo} filled />
              </span>
            </Item>
            {s.excel && (
              <Item label={`${EXCEL}.xlsx`}>
                <span className="text-[1.45em] @min-[26rem]:text-[1.5em]">
                  <Sheet />
                </span>
              </Item>
            )}
          </div>
        )}
        {exp.view === "dest" && (
          <div key="dest" className="grid grid-cols-3 gap-[0.3em] pt-[0.6em]">
            {PEOPLE.slice(0, exp.folders).map((p, i) => (
              <Item key={p.name} t={i === EXP_PERSON ? "x-person" : undefined} sel={exp.sel === "person" && i === EXP_PERSON} label={p.name}>
                <span className="text-[1.45em] @min-[26rem]:text-[1.5em]">
                  <Folder photo={p.photo} filled={i < exp.filled} />
                </span>
              </Item>
            ))}
          </div>
        )}
        {exp.view === "person" && (
          <div key="person" className="grid grid-cols-3 gap-x-[0.3em]">
            {SHOTS.slice(0, exp.photos).map((shot, i) => (
              <Item key={i} sel={exp.sel === "photo" && i === 0} label={fileName(person, i)}>
                <span className="block h-[3.5em] w-[6em] overflow-hidden @min-[26rem]:h-[4em] @min-[26rem]:w-[6.3em] rounded-[0.2em] bg-win-hover">
                  <Image
                    src={person.photo}
                    alt=""
                    sizes="(min-width: 64rem) 220px, 20vw"
                    className="h-full w-full object-cover"
                    style={{
                      transform: `scale(${shot.flip ? -shot.scale : shot.scale}, ${shot.scale})`,
                      transformOrigin: shot.origin,
                    }}
                  />
                </span>
              </Item>
            ))}
          </div>
        )}
        </div>
      </div>

      <div className="flex h-[1.5em] shrink-0 items-center px-[0.8em] text-win-dim">
        <span className="text-[0.56em] tabular-nums">
          {count} {count === 1 ? "elemento" : "elementos"}
        </span>
      </div>
    </div>
  );
}
