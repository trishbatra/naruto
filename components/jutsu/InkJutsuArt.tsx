"use client";

import PixelNinja from "../pixel/PixelNinja";
import { ROSTER } from "../pixel/roster";

/**
 * Ink-style stand-in for jutsu that have no photographic art. Instead of a lone
 * pixel sprite floating on empty space, we compose a proper hand-inked panel:
 * a brushed enso ring, sweeping strokes, splattered ink and the jutsu's
 * calligraphy behind the (hand-drawn) performer standing on an ink-wash ground.
 * Reads as one illustration, consistent with the photo cards' ink treatment.
 */
export default function InkJutsuArt({
  glyph,
  color,
  sprite,
  performer,
}: {
  glyph: string;
  color: string;
  sprite: string;
  performer: string;
}) {
  const meta = ROSTER.find((c) => c.id === sprite);
  // deterministic splatter so SSR and client agree
  const splat = [
    [58, 120, 3], [92, 96, 2], [150, 150, 4], [300, 110, 3],
    [340, 180, 2], [70, 300, 3], [330, 320, 4], [120, 420, 2],
    [280, 430, 3], [200, 90, 2], [40, 220, 2], [360, 260, 3],
  ] as const;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* deep ink ground */}
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 100% at 50% 0%, ${color}1f, transparent 55%), linear-gradient(to bottom, #10182f, #0c1226)` }} />

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <filter id="ink-jutsu-rough" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="11" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        </defs>

        <g filter="url(#ink-jutsu-rough)">
          {/* enso — the brushed ink ring */}
          <circle
            cx="205" cy="232" r="150"
            fill="none" stroke={color} strokeWidth="11" strokeLinecap="round"
            strokeDasharray="820 150" transform="rotate(-28 205 232)" opacity="0.24"
          />
          {/* sweeping brush strokes */}
          <path d="M30 150 q150 34 350 -8" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" opacity="0.14" />
          <path d="M50 380 q160 -30 320 12" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" opacity="0.12" />
          {/* giant calligraphy of the jutsu */}
          <text
            x="205" y="300" textAnchor="middle"
            fontSize="230"
            fontFamily='"Hiragino Mincho ProN","Yu Mincho","Shippori Mincho",serif'
            fill={color} opacity="0.16"
          >
            {glyph}
          </text>
          {/* ink splatter */}
          {splat.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.18 + (i % 3) * 0.05} />
          ))}
        </g>
      </svg>

      {/* ink-wash ground the figure stands on */}
      <div
        className="absolute inset-x-0 bottom-[16%] h-1/3"
        style={{ background: `radial-gradient(58% 62% at 50% 100%, ${color}44, transparent 72%)` }}
      />
      <div className="absolute bottom-[24%] left-1/2 h-3 w-40 -translate-x-1/2 rounded-[100%]" style={{ background: "rgba(0,0,0,0.45)", filter: "blur(5px)" }} />

      {/* the performer — the app's own hand-drawn pixel art, standing on the ink */}
      <div
        className="absolute bottom-[26%] left-1/2 -translate-x-1/2"
        style={{ filter: `drop-shadow(0 14px 30px ${color}99)` }}
      >
        <PixelNinja
          id={sprite}
          scale={11}
          anim={meta?.anim ?? "calm"}
          active
          name={meta?.name ?? performer}
          team={meta?.team ?? ""}
          village={meta?.village ?? ""}
        />
      </div>
    </div>
  );
}
