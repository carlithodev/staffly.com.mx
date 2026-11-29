import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import hoodieGlasses from "@/assets/characters/full/hoodie-glasses.webp";
import glassesCheer from "@/assets/characters/full/glasses-cheer.webp";
import beardThumbsup from "@/assets/characters/full/beard-thumbsup.webp";
import {
  BarsBadgeArt,
  BoltBadgeArt,
  ChecklistArt,
  DecisionArt,
  GrowthChartArt,
  IntegrationArt,
  LayersBadgeArt,
  LineChartArt,
  Orbit,
  Pedestal,
  SparkleBadgeArt,
  TargetBadgeArt,
  ToolTilesArt,
  TrendBadgeArt,
  WhyDefs,
} from "./whyArt";

/**
 * The stage is drawn in a 740 × 520 box (STAGE_W × STAGE_H) whose top edge
 * is y = STAGE_TOP, so the art keeps the coordinates it was drawn in.
 * Everything on it — SVG and HTML cards alike — is placed in those units and
 * converted to percentages, so the whole composition scales as one piece.
 */
const STAGE_W = 740;
const STAGE_H = 520;
const STAGE_TOP = -70;

type SlotId = "tl" | "tr" | "right" | "br";

/** Where each floating card sits, in stage units. Same layout on every stage. */
const SLOTS: Record<SlotId, { x: number; y: number; w: number; h: number; tilt: string; r: number }> = {
  tl: { x: 8, y: -34, w: 176, h: 139, tilt: "why-tilt-l", r: 18 },
  tr: { x: 494, y: -30, w: 84, h: 84, tilt: "why-tilt-badge-l", r: 18 },
  right: { x: 480, y: 86, w: 258, h: 171, tilt: "why-tilt-r", r: 18 },
  br: { x: 590, y: 330, w: 86, h: 86, tilt: "why-tilt-badge-r", r: 18 },
};

/** The character's slot: centred on the pedestal, feet on its top face. */
const CHAR = { cx: 330, top: -64, feet: 358 };

type Stage = {
  image: StaticImageData;
  cards: Record<SlotId, ReactNode>;
};

/** Same order as WHY_POINTS (lib/why.ts). */
const STAGES: Stage[] = [
  {
    image: hoodieGlasses,
    cards: {
      tl: <ChecklistArt />,
      tr: <BarsBadgeArt />,
      right: <LineChartArt />,
      br: <BoltBadgeArt />,
    },
  },
  {
    image: glassesCheer,
    cards: {
      tl: <ToolTilesArt />,
      tr: <TrendBadgeArt />,
      right: <GrowthChartArt />,
      br: <LayersBadgeArt />,
    },
  },
  {
    image: beardThumbsup,
    cards: {
      tl: <IntegrationArt />,
      tr: <SparkleBadgeArt />,
      right: <DecisionArt />,
      br: <TargetBadgeArt />,
    },
  },
];

const pctX = (v: number) => `${(v / STAGE_W) * 100}%`;
const pctY = (v: number) => `${((v - STAGE_TOP) / STAGE_H) * 100}%`;
const pctH = (v: number) => `${(v / STAGE_H) * 100}%`;

/**
 * Three nested boxes per card, one job each, so no two animations ever
 * touch the same transform: [data-pop] enters/leaves, [data-float] bobs,
 * the inner shell holds the static 3D tilt and the glass look.
 */
function FloatingCard({ slot, children }: { slot: SlotId; children: ReactNode }) {
  const s = SLOTS[slot];
  return (
    <div
      data-pop
      className="absolute"
      style={{ left: pctX(s.x), top: pctY(s.y), width: pctX(s.w), height: pctH(s.h) }}
    >
      <div data-float className="h-full w-full">
        <div
          className={`why-glass h-full w-full ${s.tilt}`}
          style={{ borderRadius: `${(s.r / STAGE_W) * 100}cqw` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Home page 2's illustration: a pedestal and an orbit that stay put, and
 * three stages (character + four floating cards) that WhyStory swaps as the
 * reader scrolls. Only the first stage is visible before JS runs.
 */
export function WhyStage() {
  return (
    <div aria-hidden="true" className="@container relative aspect-[740/520] w-full select-none">
      <WhyDefs />
      <div className="why-halo pointer-events-none absolute inset-[-12%_-6%_-4%_-6%]" />

      <svg
        viewBox={`0 ${STAGE_TOP} ${STAGE_W} ${STAGE_H}`}
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <Pedestal />
        <Orbit />
      </svg>

      {STAGES.map((stage, i) => (
        <div
          key={i}
          data-why-group={i}
          className={`absolute inset-0 ${i === 0 ? "" : "invisible opacity-0"}`}
        >
          <div
            className="absolute flex items-end justify-center"
            style={{
              left: pctX(CHAR.cx - 150),
              width: pctX(300),
              top: pctY(CHAR.top),
              height: pctH(CHAR.feet - CHAR.top),
            }}
          >
            <div data-why-char className="h-full">
              <div data-float className="h-full">
                <Image
                  src={stage.image}
                  alt=""
                  // Desktop asks for 320px (shown ≈230px wide) so the file covers
                  // 2× from 1.25 DPR up; phones keep 40vw (≈1.6× their screen).
                  sizes="(min-width: 1024px) 320px, 40vw"
                  className="h-full w-auto max-w-none"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {(Object.keys(stage.cards) as SlotId[]).map((slot) => (
            <FloatingCard key={slot} slot={slot}>
              {stage.cards[slot]}
            </FloatingCard>
          ))}
        </div>
      ))}
    </div>
  );
}
