/**
 * Village crests, drawn kamon-style (a circular emblem + inner symbol).
 * All use currentColor so the parent controls the ink color.
 */

export type VillageType = "leaf" | "sand" | "mist" | "cloud" | "stone";

function LeafSwirl() {
  return (
    <>
      {/* Konoha swirl — bold spiral */}
      <path
        d="M63 33
           C 79 39 82 62 64 71
           C 47 79 25 69 24 49
           C 23 33 37 21 55 23
           C 69 25 78 37 72 50
           C 67 60 53 63 46 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* leaf tip flick */}
      <path d="M63 33 L82 19 L71 39 Z" fill="currentColor" />
    </>
  );
}

function SandStaff() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="50" y1="20" x2="50" y2="80" />
      <path d="M32 30 L68 30 L50 50 Z" />
      <path d="M32 70 L68 70 L50 50 Z" />
    </g>
  );
}

function MistWaves() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    >
      <path d="M24 36 q 13 -8 26 0 t 26 0" />
      <path d="M24 48 q 13 -8 26 0 t 26 0" />
      <path d="M24 60 q 13 -8 26 0 t 26 0" />
      <path d="M28 72 q 11 -7 22 0 t 22 0" />
    </g>
  );
}

function CloudCurl() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M28 64
           a11 11 0 0 1 3 -21
           a14 14 0 0 1 26 -3
           a11 11 0 0 1 13 12
           a10 10 0 0 1 -6 12"
      />
      {/* inner curl */}
      <path d="M46 58 a7 7 0 1 1 -6 -8" />
    </g>
  );
}

function StoneMountain() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 68 L38 40 L50 55 L62 32 L80 68" />
      <line x1="24" y1="76" x2="76" y2="76" />
    </g>
  );
}

const SYMBOLS: Record<VillageType, () => React.ReactElement> = {
  leaf: LeafSwirl,
  sand: SandStaff,
  mist: MistWaves,
  cloud: CloudCurl,
  stone: StoneMountain,
};

/**
 * Uchiha clan crest — the uchiwa fan, drawn line-style in currentColor to match
 * the village crests. Used as the emblem behind Sasuke / Itachi / Madara.
 */
export function UchihaFan({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        {/* fan body */}
        <path d="M50 20 C33 20 22 32 22 46 C22 59 34 65 50 65 C66 65 78 59 78 46 C78 32 67 20 50 20 Z" />
        {/* two-tone waistline (upper red / lower white on the real crest) */}
        <path d="M27 54 C36 61 64 61 73 54" />
        {/* handle */}
        <path d="M50 65 L50 82" />
        <path d="M42 82 L58 82" />
      </g>
    </svg>
  );
}

export function VillageCrest({
  type,
  className = "",
  ring = true,
}: {
  type: VillageType;
  className?: string;
  ring?: boolean;
}) {
  const Symbol = SYMBOLS[type];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {ring && (
        <>
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.45"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </>
      )}
      <Symbol />
    </svg>
  );
}

/**
 * Hero emblem — the Konoha forehead protector (headband): a rising orange sun
 * behind a navy cloth band and silver metal plate bearing the leaf swirl.
 */
export function KonohaEmblem({ className = "" }: { className?: string }) {
  return (
    <g className={className}>
      <defs>
        <radialGradient id="sun" cx="42%" cy="40%" r="72%">
          <stop offset="0%" stopColor="#ffb14a" />
          <stop offset="55%" stopColor="#ef7d1a" />
          <stop offset="100%" stopColor="#a3480e" />
        </radialGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6ecf4" />
          <stop offset="45%" stopColor="#c2cbd8" />
          <stop offset="100%" stopColor="#8f99a8" />
        </linearGradient>
        <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c4a9e" />
          <stop offset="100%" stopColor="#16295c" />
        </linearGradient>
      </defs>

      {/* rising orange sun */}
      <circle cx="310" cy="206" r="170" fill="url(#sun)" />
      <circle
        cx="310"
        cy="206"
        r="158"
        fill="none"
        stroke="#ffe0a8"
        strokeWidth="1.5"
        opacity="0.25"
      />

      {/* navy cloth band with tapered, frayed ends */}
      <path
        d="M96 190
           L232 188 L232 232 L96 240
           L112 214 Z"
        fill="url(#cloth)"
      />
      <path
        d="M524 190
           L388 188 L388 232 L524 240
           L508 214 Z"
        fill="url(#cloth)"
      />
      {/* cloth fold shading */}
      <path d="M150 196 L150 236 M188 194 L188 234" stroke="#0e1c40" strokeWidth="3" opacity="0.5" />
      <path d="M470 196 L470 236 M432 194 L432 234" stroke="#0e1c40" strokeWidth="3" opacity="0.5" />

      {/* metal plate */}
      <rect x="224" y="176" width="172" height="60" rx="9" fill="url(#plate)" />
      <rect x="224" y="176" width="172" height="60" rx="9" fill="none" stroke="#6a7486" strokeWidth="2" />
      {/* rivets */}
      <g fill="#4a525f">
        <circle cx="234" cy="186" r="3" />
        <circle cx="386" cy="186" r="3" />
        <circle cx="234" cy="226" r="3" />
        <circle cx="386" cy="226" r="3" />
      </g>

      {/* engraved leaf swirl */}
      <g style={{ color: "#233a72" }}>
        <g transform="translate(280 181) scale(0.6)">
          <LeafSwirl />
        </g>
      </g>
    </g>
  );
}
