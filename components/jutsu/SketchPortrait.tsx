"use client";

/**
 * Original inked silhouette portraits for jutsu that have no photographic art.
 * Drawn in greyscale so the parent JutsuSection's duotone colour-wash + ink
 * screentone tints them exactly like the real (posterised) photo cards — the
 * result reads as a hand-inked sketch portrait, consistent with the others.
 *
 * These are NOT traced from copyrighted art: each is a stylised bust keyed to
 * the character's unmistakable silhouette cues (hair, headband, gourd, mask…).
 */

const INK = "#171922";
const LINE = "#2b2f39";
const SKIN = "#c9ced7";
const SHADE = "#a8aeb9";
const METAL = "#9aa1ac";
const CLOTH = "#3c414c";
const WHITE = "#eef1f5";

/** shared face — head, neck, shoulders, minimal features */
function Face({ browAngle = 0, eyes = "calm" as "calm" | "pale" | "sharp" }) {
  return (
    <g>
      {/* shoulders / flak jacket */}
      <path d="M14 520 L14 470 Q80 384 150 360 L250 360 Q320 384 386 470 L386 520 Z" fill={CLOTH} />
      <path d="M150 360 L250 360 L250 372 Q200 392 150 372 Z" fill={INK} opacity="0.5" />
      {/* neck */}
      <path d="M176 372 L176 330 L224 330 L224 372 Q200 386 176 372 Z" fill={SHADE} />
      {/* head */}
      <ellipse cx="200" cy="212" rx="80" ry="94" fill={SKIN} />
      {/* jaw + cheek shading */}
      <path d="M200 300 Q150 292 132 232 Q140 300 200 306 Q260 300 268 232 Q250 292 200 300 Z" fill={SHADE} opacity="0.55" />
      {/* ears */}
      <ellipse cx="123" cy="222" rx="10" ry="16" fill={SKIN} />
      <ellipse cx="277" cy="222" rx="10" ry="16" fill={SKIN} />
      {/* brows */}
      <path d={`M156 ${192 - browAngle} q22 -8 44 ${browAngle ? 2 : 0}`} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={`M200 ${192 + (browAngle ? 2 : 0)} q22 -${8 - browAngle} 44 ${browAngle ? -browAngle : 0}`} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" transform="translate(0,0)" />
      {/* eyes */}
      {eyes === "pale" ? (
        <>
          <path d="M158 214 q20 -12 40 0 q-20 10 -40 0 Z" fill={WHITE} />
          <path d="M202 214 q20 -12 40 0 q-20 10 -40 0 Z" fill={WHITE} />
          <path d="M158 214 q20 -12 40 0 M202 214 q20 -12 40 0" stroke={LINE} strokeWidth="2" fill="none" />
        </>
      ) : (
        <>
          <path d="M158 214 q20 -11 40 0 q-20 9 -40 0 Z" fill={WHITE} />
          <path d="M202 214 q20 -11 40 0 q-20 9 -40 0 Z" fill={WHITE} />
          <circle cx="180" cy="214" r={eyes === "sharp" ? 4 : 5} fill={INK} />
          <circle cx="222" cy="214" r={eyes === "sharp" ? 4 : 5} fill={INK} />
        </>
      )}
      {/* nose + mouth */}
      <path d="M198 226 L192 250 Q200 256 208 250" stroke={LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M180 272 Q200 280 220 272" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** the Konoha forehead protector */
function Headband({ y = 150 }: { y?: number }) {
  return (
    <g>
      <path d={`M120 ${y} L280 ${y} L280 ${y + 30} L120 ${y + 30} Z`} fill={CLOTH} />
      <rect x="168" y={y + 2} width="64" height="26" rx="4" fill={METAL} />
      {/* leaf swirl */}
      <path
        d="M212 168 c8 3 9 12 0 16 c-9 4 -20 -1 -20 -11 c0 -8 7 -14 16 -13"
        fill="none" stroke={INK} strokeWidth="3" transform={`translate(0 ${y - 158})`}
      />
      <g fill={INK} opacity="0.7">
        <circle cx="176" cy={y + 15} r="1.6" /><circle cx="224" cy={y + 15} r="1.6" />
      </g>
    </g>
  );
}

function Shikamaru() {
  return (
    <g>
      {/* up-tied spiky ponytail fanning back */}
      <g fill={INK}>
        <path d="M150 150 Q200 84 250 150 Q246 120 262 96 Q252 130 268 128 Q250 150 274 156 L262 176 Q210 150 200 156 Q190 150 138 176 L126 156 Q150 150 132 128 Q148 130 138 96 Q154 120 150 150 Z" />
      </g>
      {/* topknot */}
      <path d="M188 96 Q200 60 212 96 Q200 108 188 96 Z" fill={INK} />
      <Face eyes="calm" browAngle={-1} />
      {/* hairline */}
      <path d="M128 176 Q200 150 272 176" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" />
      <Headband y={196} />
    </g>
  );
}

function Gaara() {
  return (
    <g>
      {/* the great sand gourd behind the shoulder */}
      <path d="M292 520 Q250 430 300 372 Q360 356 372 430 Q380 500 352 520 Z" fill={SHADE} />
      <path d="M300 372 Q330 360 352 384" stroke={INK} strokeWidth="4" fill="none" />
      {/* messy hair */}
      <path d="M128 176 Q118 120 160 104 Q176 78 210 98 Q252 84 268 128 Q286 150 272 182 Q210 150 200 158 Q188 150 128 176 Z" fill={INK} />
      <Face eyes="sharp" />
      {/* dark rings + no brows already sharp; the 愛 (love) kanji on the brow */}
      <text x="164" y="176" fontSize="34" fontFamily='"Hiragino Mincho ProN","Yu Mincho",serif' fill={INK} opacity="0.85">愛</text>
      <path d="M150 210 q10 -6 22 0 M208 210 q10 -6 22 0" stroke={LINE} strokeWidth="3" fill="none" opacity="0.6" />
    </g>
  );
}

function Neji() {
  return (
    <g>
      {/* very long straight hair past the shoulders */}
      <path d="M108 520 L112 210 Q120 150 200 138 Q280 150 288 210 L292 520 L250 520 L250 220 Q200 196 150 220 L150 520 Z" fill={INK} />
      <Face eyes="pale" />
      {/* headband with long tails */}
      <Headband y={150} />
      <path d="M120 180 L96 300 L112 302 L136 186 Z M280 180 L304 300 L288 302 L264 186 Z" fill={CLOTH} />
    </g>
  );
}

function Obito() {
  // the orange spiral mask (Tobi) — a swirl converging on the right eye-hole
  const rings = [70, 58, 46, 34, 24];
  return (
    <g>
      {/* short spiky hair over the mask */}
      <path d="M120 150 Q140 96 200 92 Q260 96 280 150 Q210 120 200 128 Q190 120 120 150 Z" fill={INK} />
      {/* mask base */}
      <ellipse cx="200" cy="214" rx="80" ry="94" fill={SKIN} />
      {/* the spiral */}
      <g fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round">
        {rings.map((r, i) => (
          <path
            key={i}
            d={`M${232 + r} 200 a${r} ${r} 0 1 1 -${r * 0.2} -${r * 0.8}`}
            transform={`rotate(${i * 18} 232 200)`}
          />
        ))}
      </g>
      {/* the single eye-hole */}
      <circle cx="232" cy="200" r="12" fill={INK} />
      <circle cx="232" cy="200" r="5" fill={WHITE} opacity="0.5" />
      <Headband y={150} />
    </g>
  );
}

function Hiruzen() {
  return (
    <g>
      {/* Hokage hat — wide cap with a front flap bearing 火 (fire) */}
      <path d="M96 176 Q200 120 304 176 L304 190 Q200 150 96 190 Z" fill={WHITE} />
      <path d="M120 176 Q200 60 280 176 Q200 132 120 176 Z" fill={WHITE} />
      <path d="M120 176 Q200 60 280 176" fill="none" stroke={LINE} strokeWidth="3" />
      {/* red flap with kanji */}
      <path d="M172 150 L228 150 L224 196 L176 196 Z" fill={SHADE} />
      <text x="200" y="188" textAnchor="middle" fontSize="30" fontFamily='"Hiragino Mincho ProN","Yu Mincho",serif' fill={INK}>火</text>
      <Face eyes="calm" browAngle={2} />
      {/* beard + moustache */}
      <path d="M150 262 Q200 300 250 262 Q244 300 200 314 Q156 300 150 262 Z" fill={WHITE} opacity="0.85" />
      <path d="M176 268 Q200 280 224 268" stroke={SHADE} strokeWidth="4" fill="none" />
      {/* age lines */}
      <path d="M150 232 q12 6 26 2 M224 234 q12 4 26 -2" stroke={LINE} strokeWidth="2" fill="none" opacity="0.6" />
    </g>
  );
}

function Guy() {
  return (
    <g>
      {/* bowl cut — a rounded helmet of hair */}
      <path d="M118 214 Q112 118 200 108 Q288 118 282 214 Q282 176 200 172 Q118 176 118 214 Z" fill={INK} />
      <path d="M118 200 Q200 180 282 200 L282 214 Q200 196 118 214 Z" fill={INK} />
      <Face eyes="sharp" browAngle={3} />
      {/* famously thick eyebrows */}
      <path d="M150 190 q26 -6 52 2 q-26 8 -52 -2 Z" fill={INK} />
      <path d="M198 192 q26 -8 52 -2 q-26 10 -52 2 Z" fill={INK} />
      {/* toothy nice-guy smile */}
      <path d="M176 268 Q200 286 224 268 L220 276 L180 276 Z" fill={WHITE} />
      <path d="M176 268 Q200 286 224 268" stroke={INK} strokeWidth="3" fill="none" />
    </g>
  );
}

const PORTRAITS: Record<string, () => React.ReactElement> = {
  shikamaru: Shikamaru,
  gaara: Gaara,
  neji: Neji,
  obito: Obito,
  hiruzen: Hiruzen,
  guy: Guy,
};

export function hasSketchPortrait(sprite: string) {
  return sprite in PORTRAITS;
}

export default function SketchPortrait({ sprite }: { sprite: string }) {
  const P = PORTRAITS[sprite];
  if (!P) return null;
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* studio-grey ground so the parent duotone wash tints like a photo */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(90% 80% at 50% 30%, #b9bec8, #8f95a1 70%, #6f757f)" }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 520" preserveAspectRatio="xMidYMin slice" aria-hidden>
        {/* soft cast shadow */}
        <ellipse cx="200" cy="230" rx="150" ry="180" fill="#000" opacity="0.12" />
        <P />
      </svg>
    </div>
  );
}
