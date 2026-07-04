"use client";

import { CharId, Rect, Sprite, SPRITES } from "./sprites";
import { AnimStyle } from "./roster";

function Rects({ rects }: { rects: Rect[] }) {
  return (
    <>
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />
      ))}
    </>
  );
}

/**
 * Renders a pixel sprite with an idle walk-in-place loop:
 * body bobs, arms swing, legs alternate, eyes blink.
 * `active` speeds the loop up (used on hover).
 */
export default function PixelNinja({
  id,
  scale = 12,
  active = false,
  anim = "energetic",
}: {
  id: CharId;
  scale?: number;
  active?: boolean;
  anim?: AnimStyle;
}) {
  const s: Sprite = SPRITES[id];
  const W = 12;
  const H = 17;

  return (
    <svg
      width={W * scale}
      height={H * scale}
      viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges"
      className={`px-sprite v-${anim} ${active ? "px-active" : ""}`}
      style={{ overflow: "visible" }}
      aria-hidden
    >
      {/* ground shadow */}
      <ellipse className="px-shadow" cx={6} cy={16.6} rx={4} ry={0.7} fill="#000" opacity={0.35} />

      <g className="px-behind">
        <Rects rects={s.behind} />
      </g>

      {/* legs (alternate) */}
      <g className="px-legL" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
        <Rects rects={s.legL} />
      </g>
      <g className="px-legR" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
        <Rects rects={s.legR} />
      </g>

      {/* torso */}
      <Rects rects={s.bodyStatic} />

      {/* arms (swing) */}
      <g className="px-armL" style={{ transformBox: "fill-box", transformOrigin: "50% 10%" }}>
        <Rects rects={s.armL} />
      </g>
      <g className="px-armR" style={{ transformBox: "fill-box", transformOrigin: "50% 10%" }}>
        <Rects rects={s.armR} />
      </g>

      {/* head + blinking eyes */}
      <Rects rects={s.headStatic} />
      <g className="px-eye" style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
        <Rects rects={s.eye} />
      </g>
    </svg>
  );
}

