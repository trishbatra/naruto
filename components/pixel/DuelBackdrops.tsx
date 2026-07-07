"use client";

/**
 * Backdrops for the rival duel — six canonical locations the user picks between
 * on /settings (stored via useSettings.duelBackdrop). Each scene fills the stage
 * behind the fighters.
 *
 * Two art directions:
 *   • PAINTED (Valley of the End, Blood Moon, Land of Iron) — dramatic, full
 *     colour, glows and mist. Location-authentic colour.
 *   • INK SKETCH (Konoha, Forest of Death, Sunagakure) — hand-inked line art
 *     drawn in the active character theme's ink (currentColor = --foreground)
 *     with --vermillion accents, run through a roughen filter so the strokes
 *     wobble like a real sketch.
 *
 * All are original vector illustrations (no traced/embedded artwork).
 */

export type DuelBackdropMeta = {
  id: string;
  name: string;
  kanji: string;
  /** "painted" | "ink" — shown as a tag in the picker */
  style: "painted" | "ink";
  /** swatch gradient shown in the settings picker */
  swatch: string;
  Scene: () => React.ReactElement;
};

/* ============================ shared bits ============================ */

const Keyframes = () => (
  <style>{`
    @keyframes bd-water { from { background-position: 0 0 } to { background-position: 0 16px } }
    @keyframes bd-fall { 0% { transform: translateY(-12%) } 100% { transform: translateY(112%) } }
    @keyframes bd-twinkle { 0%,100% { opacity: .2 } 50% { opacity: .95 } }
    @keyframes bd-drift { 0% { transform: translateX(-4%) } 50% { transform: translateX(4%) } 100% { transform: translateX(-4%) } }
    @keyframes bd-sway { 0%,100% { transform: rotate(-1.2deg) } 50% { transform: rotate(1.2deg) } }
    @keyframes bd-glow { 0%,100% { opacity: .55 } 50% { opacity: .9 } }
    @keyframes bd-fly { 0% { transform: translate(0,0) } 100% { transform: translate(120px,-40px) } }
    @media (prefers-reduced-motion: reduce) {
      .bd-anim { animation: none !important; }
    }
  `}</style>
);

const Stars = ({ count = 14, tint = "rgba(255,255,255,0.85)" }: { count?: number; tint?: string }) => (
  <>
    {[...Array(count)].map((_, i) => (
      <span
        key={i}
        className="bd-anim absolute rounded-full"
        style={{
          left: `${(i * 71) % 100}%`,
          top: `${(i * 37) % 52}%`,
          width: 2 + (i % 2),
          height: 2 + (i % 2),
          background: tint,
          animation: `bd-twinkle ${2 + (i % 4)}s ease-in-out ${(i % 5) * 0.6}s infinite`,
        }}
      />
    ))}
  </>
);

const Falling = ({ count, color, speed = 7, size = 3 }: { count: number; color: string; speed?: number; size?: number }) => (
  <>
    {[...Array(count)].map((_, i) => (
      <span
        key={i}
        className="bd-anim absolute rounded-full"
        style={{
          left: `${(i * 89) % 100}%`,
          top: `${-10 - ((i * 31) % 22)}%`,
          width: size + (i % 2),
          height: size + (i % 2),
          background: color,
          animation: `bd-fall ${speed + ((i * 47) % 30) / 10}s linear ${(i % 6) * 1.1}s infinite`,
        }}
      />
    ))}
  </>
);

/** Birds — tiny "M/v" ink strokes drifting across the sky. */
const Birds = ({ color = "currentColor", n = 5 }: { color?: string; n?: number }) => (
  <>
    {[...Array(n)].map((_, i) => (
      <svg
        key={i}
        className="bd-anim absolute"
        viewBox="0 0 20 8"
        width={12 + (i % 3) * 4}
        style={{
          left: `${8 + i * 15}%`,
          top: `${14 + (i % 3) * 7}%`,
          color,
          opacity: 0.5,
          animation: `bd-fly ${16 + i * 3}s linear ${i * 2}s infinite`,
        }}
        aria-hidden
      >
        <path d="M1 6 Q6 1 10 6 Q14 1 19 6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ))}
  </>
);

/* ================= PAINTED · 1 · Valley of the End ================= */
/* The colossal statues of Hashirama (left) & Madara (right) face off across
   the great waterfall of the Final Valley. */
function Colossus({ flip }: { flip?: boolean }) {
  // drawn facing right (toward centre); mirror for the right cliff
  return (
    <g transform={flip ? "translate(400,0) scale(-1,1)" : undefined}>
      {/* cliff pillar the giant stands on */}
      <path d="M22 300 L34 156 L92 156 L108 300 Z" fill="#1b2444" />
      <path d="M34 156 L92 156" stroke="rgba(150,180,240,0.45)" strokeWidth="1.6" />
      {/* rock striations */}
      <path d="M40 300 L48 168 M62 300 L66 170 M84 300 L90 172" stroke="rgba(10,16,36,0.6)" strokeWidth="2" fill="none" />

      {/* robe / body */}
      <path d="M46 156 L48 96 Q49 84 60 82 L66 82 Q77 84 78 96 L86 156 Z" fill="#2b3768" />
      {/* lit facet on the sky side */}
      <path d="M46 156 L48 96 Q49 84 58 82 L60 82 L62 156 Z" fill="#38477e" />
      {/* head + topknot */}
      <circle cx="63" cy="66" r="11" fill="#2f3d72" />
      <path d="M56 60 Q63 50 71 60 L70 66 L57 66 Z" fill="#3a4a86" />
      <path d="M60 50 L66 46 L70 52 Z" fill="#3a4a86" />
      {/* far arm down the side */}
      <path d="M48 96 L40 130 L46 132 L54 100 Z" fill="#26325e" />
      {/* near arm raised inward, hand forming a seal near the chin */}
      <path d="M76 96 L92 78 L98 84 L82 104 Z" fill="#2f3d72" />
      <path d="M92 78 L100 72 L104 80 L96 86 Z" fill="#3a4a86" />
      {/* shoulder rim light */}
      <path d="M49 90 Q60 80 78 92" stroke="rgba(150,180,240,0.35)" strokeWidth="1.4" fill="none" />
    </g>
  );
}

function Valley() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(to bottom, #0f1836 0%, #1d2a54 46%, #16224a 100%)" }}>
      <Keyframes />
      <Stars count={16} />
      {/* moon + glow */}
      <div
        className="absolute left-[62%] top-4 h-24 w-24 rounded-full"
        style={{ background: "radial-gradient(circle at 42% 40%, #f6efdc 0%, rgba(246,239,220,0.5) 44%, transparent 72%)", filter: "drop-shadow(0 0 40px rgba(246,239,220,0.5))" }}
      />
      <Birds color="#0c1430" n={4} />

      {/* far mist band behind the statues */}
      <div className="bd-anim absolute inset-x-[-10%] top-[30%] h-16" style={{ background: "linear-gradient(90deg, transparent, rgba(150,185,235,0.16), transparent)", filter: "blur(10px)", animation: "bd-drift 14s ease-in-out infinite" }} />

      {/* statues + cliffs */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <Colossus />
        <Colossus flip />
      </svg>

      {/* the great waterfall between them */}
      <div
        className="bd-anim absolute left-1/2 top-[30%] h-[56%] w-20 -translate-x-1/2 rounded-b"
        style={{
          background: "linear-gradient(to right, transparent, rgba(198,226,250,0.5) 20%, rgba(226,242,255,0.62) 50%, rgba(198,226,250,0.5) 80%, transparent), repeating-linear-gradient(to bottom, rgba(226,242,255,0.5) 0 7px, rgba(150,190,230,0.12) 7px 15px)",
          boxShadow: "0 0 30px rgba(170,205,245,0.3)",
          animation: "bd-water 0.4s linear infinite",
        }}
      />
      {/* churning pool + rising mist */}
      <div className="absolute inset-x-[8%] bottom-[8%] h-[16%] rounded-[100%]" style={{ background: "radial-gradient(ellipse, rgba(150,195,240,0.3), transparent 70%)" }} />
      <div className="bd-anim absolute inset-x-[-6%] bottom-[10%] h-[22%]" style={{ background: "linear-gradient(to top, rgba(210,230,250,0.18), transparent)", filter: "blur(10px)", animation: "bd-drift 9s ease-in-out infinite" }} />
    </div>
  );
}

/* ================= PAINTED · 2 · Blood Moon (Uchiha night) ================= */
function BloodMoon() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(to bottom, #150a1e 0%, #3a1327 52%, #1e0d1a 100%)" }}>
      <Keyframes />
      <Stars count={9} tint="rgba(255,190,170,0.6)" />
      {/* the red moon with drifting tomoe */}
      <div className="absolute left-1/2 top-[8%] h-32 w-32 -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle at 42% 38%, #ff9070, #d63a2c 54%, #7c1712 92%)", filter: "drop-shadow(0 0 60px rgba(214,58,44,0.6))" }}>
        <svg viewBox="0 0 100 100" className="bd-anim h-full w-full opacity-40" style={{ animation: "spin-slow 30s linear infinite" }}>
          {[0, 120, 240].map((a) => (
            <path key={a} d="M50 20 a9 9 0 0 1 9 9 a12 12 0 0 0 -9 -3 a9 9 0 0 1 0 -6 Z" fill="#3c0a08" transform={`rotate(${a} 50 50)`} />
          ))}
        </svg>
      </div>
      {/* layered night clouds */}
      <div className="bd-anim absolute inset-x-[-10%] top-[20%] h-10" style={{ background: "linear-gradient(90deg, transparent, rgba(28,8,18,0.85), transparent)", filter: "blur(7px)", animation: "bd-drift 12s ease-in-out infinite" }} />
      <div className="bd-anim absolute inset-x-[-10%] top-[34%] h-8" style={{ background: "linear-gradient(90deg, transparent, rgba(60,16,30,0.7), transparent)", filter: "blur(6px)", animation: "bd-drift 16s ease-in-out infinite reverse" }} />

      {/* torii gate + ruined skyline */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <path d="M0 300 L0 214 L34 214 L40 198 L74 198 L80 214 L150 214 L158 196 L196 196 L204 214 L286 214 L294 198 L330 198 L338 214 L400 214 L400 300 Z" fill="#170a15" />
        <g fill="#5e1618">
          <rect x="172" y="146" width="8" height="70" />
          <rect x="220" y="146" width="8" height="70" />
          <path d="M160 138 L240 138 L232 150 L168 150 Z" />
          <rect x="168" y="158" width="64" height="6" />
        </g>
        {/* distant crows */}
        <g fill="none" stroke="#0c0510" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
          <path d="M120 70 q4 -4 8 0 q4 -4 8 0" />
          <path d="M300 96 q3 -3 6 0 q3 -3 6 0" />
        </g>
      </svg>
      {/* lantern glows */}
      {["30%", "62%", "84%"].map((x, i) => (
        <span key={i} className="bd-anim absolute bottom-[30%] h-2.5 w-2 rounded-sm" style={{ left: x, background: "#e05a3a", boxShadow: "0 0 12px #e05a3a", animation: `bd-twinkle ${2 + i}s ease-in-out infinite` }} />
      ))}
    </div>
  );
}

/* ================= PAINTED · 3 · Land of Iron ================= */
function Snowfield() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(to bottom, #2b3557 0%, #4a5a80 55%, #3a4870 100%)" }}>
      <Keyframes />
      {/* pale moon + aurora wash */}
      <div className="absolute left-[24%] top-[10%] h-16 w-16 rounded-full" style={{ background: "radial-gradient(circle, #eef4ff, rgba(238,244,255,0.4) 55%, transparent 74%)", filter: "drop-shadow(0 0 30px rgba(220,232,255,0.55))" }} />
      <div className="bd-anim absolute inset-x-0 top-[16%] h-24" style={{ background: "linear-gradient(90deg, transparent, rgba(150,220,220,0.14), rgba(180,200,255,0.12), transparent)", filter: "blur(14px)", animation: "bd-drift 18s ease-in-out infinite" }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {/* back peaks */}
        <path d="M0 300 L0 150 L64 64 L118 146 L178 48 L238 140 L300 70 L352 146 L400 100 L400 300 Z" fill="#2a3454" />
        {/* snow caps */}
        <path d="M64 64 L86 96 L64 102 L44 92 Z M178 48 L200 84 L178 92 L158 82 Z M300 70 L320 100 L300 108 L282 98 Z" fill="#eef4ff" opacity="0.9" />
        {/* pine silhouettes on the near ridge */}
        <path d="M0 300 L0 214 L90 162 L176 210 L268 158 L346 208 L400 178 L400 300 Z" fill="#1f2842" />
        <g fill="#161d33">
          {[70, 130, 250, 310].map((x, i) => (
            <path key={i} d={`M${x} 208 l7 14 l-14 0 Z M${x} 200 l6 12 l-12 0 Z M${x - 0.5} 194 l5 10 l-10 0 Z`} />
          ))}
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-[9%] h-[16%]" style={{ background: "linear-gradient(to top, rgba(236,242,252,0.24), transparent)" }} />
      <Falling count={26} color="rgba(255,255,255,0.92)" speed={6} size={3} />
    </div>
  );
}

/* ============================ ink-sketch base ============================ */
/* A hand-drawn feel: theme-tinted line art (currentColor = --foreground) on a
   dark tinted ground, run through a roughen displacement filter. Only one scene
   renders at a time, so the shared filter id is safe. */
function InkGround({
  children,
  accentDots,
}: {
  children: React.ReactNode;
  accentDots?: React.ReactNode;
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: "linear-gradient(to bottom, var(--ink-soft) 0%, var(--background) 100%)", color: "var(--foreground)" }}
    >
      <Keyframes />
      {/* faint paper grain */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23p)'/%3E%3C/svg%3E\")" }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <filter id="ink-rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
          </filter>
          <pattern id="ink-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
          </pattern>
        </defs>
        <g filter="url(#ink-rough)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {children}
        </g>
      </svg>
      {accentDots}
    </div>
  );
}

/* ================= INK · 4 · Konoha at dusk ================= */
function Konoha() {
  return (
    <InkGround
      accentDots={
        <>
          {/* sun glow */}
          <div className="bd-anim absolute left-[16%] top-[12%] h-16 w-16 rounded-full" style={{ background: "radial-gradient(circle, var(--vermillion), transparent 70%)", opacity: 0.5, animation: "bd-glow 6s ease-in-out infinite" }} />
          {/* lit windows */}
          {[26, 34, 48, 57, 71, 82].map((x, i) => (
            <span key={i} className="bd-anim absolute h-1.5 w-1.5 rounded-[1px]" style={{ left: `${x}%`, bottom: `${22 + (i % 3) * 4}%`, background: "var(--vermillion-bright)", boxShadow: "0 0 7px var(--vermillion)", animation: `bd-twinkle ${2.4 + (i % 3)}s ease-in-out ${i * 0.4}s infinite` }} />
          ))}
          <Birds n={4} />
        </>
      }
    >
      {/* sun ring */}
      <circle cx="64" cy="58" r="26" strokeWidth="1.6" opacity="0.55" />
      {/* Hokage monument — a long cliff carved with faces */}
      <path d="M0 150 L44 146 L96 150 L150 145 L214 150 L300 146 L400 152" strokeWidth="2" opacity="0.7" />
      {/* four carved faces suggested by brow/nose ticks */}
      <g strokeWidth="1.3" opacity="0.5">
        <path d="M40 150 L40 128 M52 150 L52 130 M44 134 l6 0 M42 140 l3 4" />
        <path d="M104 150 L104 126 M118 150 L118 129 M108 132 l7 0 M106 139 l3 4" />
        <path d="M168 149 L168 127 M182 149 L182 130 M172 133 l7 0 M170 140 l3 4" />
        <path d="M240 150 L240 128 M254 150 L254 131 M244 134 l7 0 M242 140 l3 4" />
      </g>
      {/* cliff hatching */}
      <path d="M0 152 L400 156 L400 176 L0 172 Z" fill="url(#ink-hatch)" stroke="none" opacity="0.5" />
      {/* village rooftops */}
      <path d="M0 214 L26 214 L32 198 L60 198 L66 214 L120 214 L128 194 L158 194 L166 214 L228 214 L236 198 L266 198 L274 214 L336 214 L344 196 L372 196 L380 214 L400 214" strokeWidth="1.6" opacity="0.75" />
      {/* rooftop ridge ticks */}
      <g strokeWidth="1" opacity="0.4">
        <path d="M46 198 L46 214 M143 194 L143 214 M251 198 L251 214 M358 196 L358 214" />
      </g>
    </InkGround>
  );
}

/* ================= INK · 5 · Forest of Death ================= */
function Forest() {
  return (
    <InkGround
      accentDots={
        <>
          {/* fireflies */}
          {[...Array(11)].map((_, i) => (
            <span key={i} className="bd-anim absolute h-1.5 w-1.5 rounded-full" style={{ left: `${(i * 83) % 100}%`, top: `${30 + ((i * 41) % 46)}%`, background: "var(--vermillion-bright)", boxShadow: "0 0 9px var(--vermillion)", animation: `bd-twinkle ${1.8 + (i % 4) * 0.6}s ease-in-out ${(i % 6) * 0.5}s infinite` }} />
          ))}
        </>
      }
    >
      {/* canopy scallops up top */}
      <path d="M0 20 Q40 2 80 20 Q120 2 160 20 Q200 2 240 20 Q280 2 320 20 Q360 2 400 20" strokeWidth="1.6" opacity="0.6" />
      {/* colossal trunks */}
      <g strokeWidth="2.2" opacity="0.8">
        <path d="M40 300 L48 40 M96 300 L86 40" />
        <path d="M360 300 L352 40 M304 300 L314 40" />
        <path d="M150 300 L158 90 M206 300 L198 90" />
      </g>
      {/* bark hatching on the near trunks */}
      <g strokeWidth="0.9" opacity="0.4">
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M50 ${70 + i * 24} q18 -6 36 0`} />
        ))}
        {[...Array(9)].map((_, i) => (
          <path key={`r${i}`} d={`M306 ${70 + i * 24} q18 -6 36 0`} />
        ))}
      </g>
      {/* hanging vines */}
      <g strokeWidth="1.1" opacity="0.5">
        <path d="M130 40 q6 40 -2 80 q-6 30 4 60" />
        <path d="M270 44 q-6 44 2 84 q6 26 -4 54" />
      </g>
      {/* gnarled roots at the base */}
      <path d="M0 276 q40 -18 80 -4 q40 16 96 2 q60 -18 120 -2 q50 14 104 -2" strokeWidth="1.6" opacity="0.55" />
    </InkGround>
  );
}

/* ================= INK · 6 · Sunagakure dunes ================= */
function Desert() {
  return (
    <InkGround
      accentDots={
        <>
          <div className="bd-anim absolute left-[66%] top-[14%] h-16 w-16 rounded-full" style={{ background: "radial-gradient(circle, var(--vermillion), transparent 68%)", opacity: 0.45, animation: "bd-glow 7s ease-in-out infinite" }} />
          {/* blowing sand streaks */}
          <Falling count={7} color="var(--gold)" speed={4} size={2} />
        </>
      }
    >
      {/* sun/moon ring */}
      <circle cx="266" cy="62" r="24" strokeWidth="1.6" opacity="0.5" />
      {/* dune contours */}
      <g strokeWidth="1.7">
        <path d="M0 196 Q90 158 190 190 Q300 156 400 192" opacity="0.7" />
        <path d="M0 236 Q130 206 250 232 Q340 212 400 234" opacity="0.6" />
        <path d="M0 270 Q120 250 240 266 Q330 252 400 268" opacity="0.5" />
      </g>
      {/* sand hatching between dunes */}
      <path d="M0 198 Q190 168 400 194 L400 216 Q190 190 0 218 Z" fill="url(#ink-hatch)" stroke="none" opacity="0.35" />
      {/* Suna round buildings on the horizon */}
      <g strokeWidth="1.5" opacity="0.7">
        <path d="M48 196 a24 15 0 0 1 48 0" />
        <path d="M70 188 l0 -10" />
        <path d="M100 200 a15 10 0 0 1 30 0" />
        <path d="M312 198 a20 13 0 0 1 40 0" />
        <path d="M332 192 l0 -8" />
        {/* tiny windows */}
        <path d="M62 190 l4 0 M78 190 l4 0 M322 192 l4 0 M340 194 l4 0" strokeWidth="1.1" opacity="0.6" />
      </g>
    </InkGround>
  );
}

export const DUEL_BACKDROPS: DuelBackdropMeta[] = [
  { id: "valley", name: "Valley of the End", kanji: "終末の谷", style: "painted", swatch: "linear-gradient(to bottom, #0f1836, #1d2a54)", Scene: Valley },
  { id: "bloodmoon", name: "Blood Moon", kanji: "月夜", style: "painted", swatch: "linear-gradient(to bottom, #3a1327, #d63a2c)", Scene: BloodMoon },
  { id: "snow", name: "Land of Iron", kanji: "鉄の国", style: "painted", swatch: "linear-gradient(to bottom, #2b3557, #4a5a80)", Scene: Snowfield },
  { id: "konoha", name: "Konoha at Dusk", kanji: "木ノ葉", style: "ink", swatch: "linear-gradient(to bottom, #2b1a3a, #14102a)", Scene: Konoha },
  { id: "forest", name: "Forest of Death", kanji: "死の森", style: "ink", swatch: "linear-gradient(to bottom, #14261c, #0e1a14)", Scene: Forest },
  { id: "desert", name: "Sunagakure Dunes", kanji: "砂隠れ", style: "ink", swatch: "linear-gradient(to bottom, #2e2338, #171226)", Scene: Desert },
];

export function backdropById(id: string): DuelBackdropMeta {
  return DUEL_BACKDROPS.find((b) => b.id === id) ?? DUEL_BACKDROPS[0];
}
