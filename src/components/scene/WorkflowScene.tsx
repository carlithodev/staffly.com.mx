"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import {
  CHARACTERS,
  EDGES,
  NODES,
  VIEW_H,
  VIEW_W,
  VIEW_X,
  VIEW_Y,
  type NodeId,
} from "./sceneData";
import {
  CloudHub,
  Database,
  Deploy,
  DocStack,
  Laptop,
  SceneDefs,
  ScreenCode,
  ScreenDesign,
  ServerRack,
  Slab,
} from "./glyphs";

gsap.registerPlugin(useGSAP, MotionPathPlugin, DrawSVGPlugin);

/** Two packets per connection, offset so the flow never looks empty. */
const PACKETS_PER_EDGE = 2;

function NodeArt({ id }: { id: NodeId }) {
  const node = NODES.find((n) => n.id === id);
  if (!node) return null;
  const { x, y } = node;

  switch (id) {
    case "intake":
      return <DocStack x={x} y={y} />;
    // Order matters: the operator stands on the slab, the device sits in
    // front of them so it overlaps the legs and reads as a workstation.
    case "design":
      return (
        <>
          <Slab x={x} y={y} w={198} />
          <Laptop x={x} y={y + 10} s={0.8}>
            <ScreenDesign />
          </Laptop>
        </>
      );
    case "dev":
      return (
        <>
          <Slab x={x} y={y} w={198} />
          <Character index={1} />
          <Laptop x={x - 52} y={y + 14} s={0.74}>
            <ScreenCode />
          </Laptop>
        </>
      );
    case "integrations":
      return (
        <>
          <Slab x={x} y={y} w={216} />
          <CloudHub x={x - 52} y={y - 148} />
          <Character index={2} />
        </>
      );
    case "database":
      return <Database x={x} y={y} />;
    // The character beside the servers → deploy line rides with this node.
    case "servers":
      return (
        <>
          <ServerRack x={x} y={y} />
          <Character index={0} />
        </>
      );
    case "deploy":
      return <Deploy x={x} y={y} />;
  }
}

function Character({ index }: { index: number }) {
  const c = CHARACTERS[index];
  const w = c.h * c.ratio;
  return (
    <g className="sg-char-in">
      {c.slab && <Slab x={c.x} y={c.y + 2} w={c.slab} />}
      <image
        className="sg-char"
        href={c.src}
        x={c.x - w / 2}
        y={c.y - c.h}
        width={w}
        height={c.h}
        preserveAspectRatio="xMidYMax meet"
      />
    </g>
  );
}

export function WorkflowScene({ className }: { className?: string }) {
  const scope = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Everything that loops, so it can all be paused together while the
        // scene is off screen (see the observer below).
        const live: gsap.core.Animation[] = [];
        let visible = true;
        const track = <T extends gsap.core.Animation>(a: T) => {
          live.push(a);
          if (!visible) a.pause();
          return a;
        };

        const startIdle = () => {
          gsap.utils.toArray<SVGGElement>(".sg-float").forEach((el, i) => {
            track(gsap.to(el, {
              y: -(5 + (i % 3) * 3),
              duration: 2.4 + (i % 4) * 0.45,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              delay: i * 0.22,
            }));
          });
          gsap.utils.toArray<SVGImageElement>(".sg-char").forEach((el, i) => {
            track(gsap.to(el, {
              y: -8,
              duration: 2.1 + i * 0.35,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              delay: i * 0.45,
            }));
          });
        };

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: startIdle,
        });

        tl.from(".sg-node", { opacity: 0, y: 30, duration: 0.8, stagger: 0.08 })
          .from(".sg-track", { opacity: 0, duration: 0.5, stagger: 0.06 }, 0.2)
          .from(".sg-edge", { drawSVG: "0%", duration: 0.9, stagger: 0.07 }, 0.25)
          .from(".sg-char-in", { opacity: 0, y: 26, duration: 0.7, stagger: 0.14 }, 0.45)
          .from(".sg-dot", { opacity: 0, duration: 0.4 }, 1);

        // Packets of data travelling each connection, forever.
        EDGES.forEach((e) => {
          const dots = gsap.utils.toArray<SVGElement>(`[data-edge="${e.id}"]`);
          dots.forEach((dot, i) => {
            // Spread along the path by jumping ahead, not by delaying: a delayed
            // tween leaves the packet parked at the svg origin until it starts.
            track(gsap
              .to(dot, {
                motionPath: {
                  path: `#sg-${e.id}`,
                  align: `#sg-${e.id}`,
                  alignOrigin: [0.5, 0.5],
                },
                duration: e.travel,
                ease: "none",
                repeat: -1,
              })
              .progress(i / PACKETS_PER_EDGE));
          });
        });

        // Off screen, nothing should be ticking: pause every loop (GSAP) and
        // the CSS micro-motion (screens, LEDs, bars) via .sg-paused. Resumes
        // exactly where it stopped, so scrolling back looks continuous.
        const root = scope.current;
        if (!root) return;
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          root.classList.toggle("sg-paused", !visible);
          live.forEach((a) => (visible ? a.resume() : a.pause()));
        });
        io.observe(root);
        return () => io.disconnect();
      });

      // Reduced motion: the scene renders complete and still.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".sg-dot", { opacity: 0 });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <svg
      ref={scope}
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
      className={`sg-root h-auto w-full overflow-visible ${className ?? ""}`}
      role="img"
      // aria-label, not an SVG <title>: browsers show <title> as a native
      // tooltip when the cursor rests on the scene. The name screen readers
      // get is the same; <desc> adds the longer description and never shows.
      aria-label="El flujo de trabajo de Staffly"
      aria-describedby="sg-desc"
    >
      <desc id="sg-desc">
        Escena isométrica animada: los requerimientos entran, pasan por diseño y
        desarrollo, se conectan con integraciones en la nube, base de datos y
        servidores, y terminan en un producto desplegado.
      </desc>

      <SceneDefs />

      <ellipse cx={VIEW_X + VIEW_W * 0.52} cy={VIEW_Y + VIEW_H * 0.5} rx={430} ry={300} fill="url(#sgHalo)" />

      <g className="sg-edges">
        {EDGES.map((e) => (
          <g key={e.id}>
            <path
              className="sg-track"
              d={e.d}
              fill="none"
              stroke="#d6e4f9"
              strokeWidth="2.5"
              strokeDasharray="5 9"
              strokeLinecap="round"
            />
            <path
              id={`sg-${e.id}`}
              className="sg-edge"
              d={e.d}
              fill="none"
              stroke="url(#sgEdge)"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {NODES.map((n) => (
        <g key={n.id} className="sg-node" data-node={n.id}>
          <g className="sg-float">
            <NodeArt id={n.id} />
          </g>
        </g>
      ))}

      <g className="sg-packets">
        {EDGES.flatMap((e) =>
          Array.from({ length: PACKETS_PER_EDGE }, (_, i) => (
            <rect
              key={`${e.id}-${i}`}
              data-edge={e.id}
              className="sg-dot"
              width="10"
              height="10"
              rx="4"
              fill="#016dfd"
            />
          )),
        )}
      </g>
    </svg>
  );
}
