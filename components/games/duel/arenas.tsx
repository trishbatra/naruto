"use client";

/**
 * Battle arenas for the Ninja Duel — 14 iconic locations, one picked at random
 * per fight. Each is a pure CSS/SVG scene: a sky, a ground band, and a
 * silhouette layer, all sized to fill the duel stage behind the fighters.
 */

export type Arena = {
  id: string;
  name: string;
  kanji: string;
  /** CSS background for the whole stage (sky). */
  sky: string;
  /** Ground band colour the fighters stand on. */
  ground: string;
  /** Hairline above the ground. */
  groundLine: string;
  Scene: () => React.ReactElement;
};

/* small helpers */
const Moon = ({ x, y, size = 88, color = "rgba(240,230,200,0.5)" }: { x: string; y: string; size?: number; color?: string }) => (
  <div
    className="absolute rounded-full"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      background: `radial-gradient(circle, ${color}, transparent 70%)`,
    }}
  />
);

const Sil = ({ d, fill, viewBox = "0 0 400 200" }: { d: string; fill: string; viewBox?: string }) => (
  <svg className="absolute inset-x-0 bottom-0 h-[70%] w-full" viewBox={viewBox} preserveAspectRatio="none" aria-hidden>
    <path d={d} fill={fill} />
  </svg>
);

/* falling / drifting particle sheets */
const Drift = ({ count, color, speed = 6, size = 3, blur = 0 }: { count: number; color: string; speed?: number; size?: number; blur?: number }) => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden>
    <style>{`@keyframes arena-fall { 0% { transform: translateY(-8%) } 100% { transform: translateY(108%) } }`}</style>
    {[...Array(count)].map((_, i) => {
      const x = ((i * 137) % 100);
      const d = speed + ((i * 53) % 40) / 10;
      return (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${x}%`,
            top: `${-10 - ((i * 29) % 30)}%`,
            width: size + (i % 3),
            height: size + (i % 3),
            background: color,
            filter: blur ? `blur(${blur}px)` : undefined,
            animation: `arena-fall ${d}s linear ${(i % 7) * 0.9}s infinite`,
          }}
        />
      );
    })}
  </div>
);

const MistBand = ({ opacity = 0.16 }: { opacity?: number }) => (
  <div
    className="absolute inset-x-[-10%] bottom-[18%] h-1/3"
    style={{
      background: `linear-gradient(to top, rgba(210,225,240,${opacity}), transparent)`,
      filter: "blur(10px)",
      animation: "mist-drift 9s ease-in-out infinite",
    }}
  />
);

export const ARENAS: Arena[] = [
  {
    id: "valley",
    name: "Valley of the End",
    kanji: "終末の谷",
    sky: "linear-gradient(to bottom, #1a2342, #232f57 55%, #1c2440)",
    ground: "#182038",
    groundLine: "rgba(140,170,220,0.3)",
    Scene: () => (
      <>
        <style>{`@keyframes arena-water { from { background-position: 0 0 } to { background-position: 0 12px } }`}</style>
        <Moon x="58%" y="8%" />
        {/* twin statue cliffs */}
        <Sil d="M0 200 L0 40 L38 52 L46 24 L58 30 L64 58 L84 66 L96 200 Z" fill="#2a3558" />
        <Sil d="M400 200 L400 40 L362 52 L354 24 L342 30 L336 58 L316 66 L304 200 Z" fill="#2a3558" />
        {/* waterfall */}
        <div
          className="absolute left-1/2 top-[16%] h-[62%] w-12 -translate-x-1/2"
          style={{
            background: "repeating-linear-gradient(to bottom, rgba(190,220,245,0.34) 0 6px, rgba(150,190,225,0.12) 6px 12px)",
            filter: "blur(0.5px)",
            animation: "arena-water 0.4s linear infinite",
          }}
        />
        <MistBand />
      </>
    ),
  },
  {
    id: "training7",
    name: "Training Ground 7",
    kanji: "第七演習場",
    sky: "linear-gradient(to bottom, #23345c, #2e4a6e 60%, #27405c)",
    ground: "#20372e",
    groundLine: "rgba(150,200,150,0.3)",
    Scene: () => (
      <>
        <Moon x="12%" y="10%" size={70} />
        {/* the three log posts */}
        {["30%", "47%", "64%"].map((x, i) => (
          <div key={i} className="absolute bottom-[22%]" style={{ left: x }}>
            <div className="h-16 w-6 rounded-t-sm" style={{ background: "#4a3a28", boxShadow: "inset -2px 0 0 #2e2418" }} />
          </div>
        ))}
        <Sil d="M0 200 L0 120 Q60 92 130 116 Q200 88 280 112 Q340 94 400 116 L400 200 Z" fill="#1c2e3e" />
      </>
    ),
  },
  {
    id: "forestofdeath",
    name: "Forest of Death",
    kanji: "死の森",
    sky: "linear-gradient(to bottom, #101d1a, #1b3328 60%, #142620)",
    ground: "#12241c",
    groundLine: "rgba(120,200,140,0.25)",
    Scene: () => (
      <>
        {/* colossal trunks */}
        <Sil d="M20 200 L26 0 L74 0 L82 200 Z M330 200 L336 0 L384 0 L392 200 Z" fill="#0d1a14" />
        <Sil d="M120 200 L140 30 Q150 10 160 30 L182 200 Z" fill="#122419" />
        <Sil d="M230 200 L246 46 Q256 26 266 46 L284 200 Z" fill="#0f1f16" />
        <Drift count={8} color="rgba(140,220,150,0.5)" speed={9} size={2} />
        <MistBand opacity={0.1} />
      </>
    ),
  },
  {
    id: "chunin",
    name: "Chūnin Exam Arena",
    kanji: "中忍試験",
    sky: "linear-gradient(to bottom, #35507e, #4a6a9a 55%, #3d5880)",
    ground: "#4a4030",
    groundLine: "rgba(230,200,140,0.35)",
    Scene: () => (
      <>
        {/* stadium wall + stands */}
        <Sil d="M0 200 L0 60 L400 60 L400 200 Z" fill="#2c3a58" />
        <Sil d="M0 200 L0 96 L400 96 L400 200 Z" fill="#38466a" />
        {/* crowd dots */}
        <div className="absolute inset-x-0 top-[30%] h-[18%] opacity-60"
          style={{ backgroundImage: "radial-gradient(rgba(255,220,170,0.5) 1.5px, transparent 2px)", backgroundSize: "14px 10px" }} />
        {/* banners */}
        {["16%", "48%", "80%"].map((x, i) => (
          <div key={i} className="absolute top-[26%]" style={{ left: x }}>
            <div className="h-14 w-8" style={{ background: i % 2 ? "#b8432e" : "#2c5c3c", clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)" }} />
          </div>
        ))}
      </>
    ),
  },
  {
    id: "hokagerock",
    name: "Hokage Monument",
    kanji: "火影岩",
    sky: "linear-gradient(to bottom, #e8814a 0%, #c95a3d 30%, #55355c 70%, #2c2748)",
    ground: "#3a2c38",
    groundLine: "rgba(255,190,130,0.35)",
    Scene: () => (
      <>
        <Moon x="70%" y="6%" size={64} color="rgba(255,220,170,0.75)" />
        {/* carved faces ridge (abstract) */}
        <Sil d="M0 200 L0 90 L40 88 Q52 70 66 88 L96 86 Q108 66 124 86 L156 84 Q170 62 186 84 L218 84 Q232 64 248 84 L400 92 L400 200 Z" fill="#42305a" />
        {/* village rooftops */}
        <Sil d="M0 200 L0 150 L30 150 L34 136 L58 136 L62 150 L110 150 L116 132 L142 132 L148 150 L210 150 L216 138 L244 138 L250 150 L320 150 L326 134 L352 134 L358 150 L400 150 L400 200 Z" fill="#2c2440" />
      </>
    ),
  },
  {
    id: "konohagate",
    name: "Konoha Gate",
    kanji: "木ノ葉の門",
    sky: "linear-gradient(to bottom, #3a5a8e, #5a7cb0 60%, #4a688e)",
    ground: "#3c3626",
    groundLine: "rgba(220,200,150,0.35)",
    Scene: () => (
      <>
        {/* great green gates */}
        <div className="absolute bottom-[20%] left-[8%] h-[58%] w-7" style={{ background: "#2e5a3a", boxShadow: "inset -3px 0 0 #1e3c28" }} />
        <div className="absolute bottom-[20%] right-[8%] h-[58%] w-7" style={{ background: "#2e5a3a", boxShadow: "inset 3px 0 0 #1e3c28" }} />
        <div className="absolute left-[5%] right-[5%] top-[16%] h-8" style={{ background: "#356544", boxShadow: "0 4px 0 #1e3c28" }} />
        {/* forest behind */}
        <Sil d="M0 200 L0 120 Q50 96 100 118 Q150 92 200 116 Q250 90 300 114 Q350 94 400 118 L400 200 Z" fill="#1e3628" />
        <Drift count={6} color="rgba(170,220,140,0.55)" speed={8} size={3} />
      </>
    ),
  },
  {
    id: "suna",
    name: "Sunagakure Dunes",
    kanji: "砂隠れ",
    sky: "linear-gradient(to bottom, #e8a45a 0%, #d18448 40%, #8a5638 80%, #5c3c30)",
    ground: "#8a6234",
    groundLine: "rgba(255,220,160,0.4)",
    Scene: () => (
      <>
        <Moon x="20%" y="10%" size={72} color="rgba(255,240,210,0.8)" />
        <Sil d="M0 200 L0 130 Q100 96 200 128 Q300 100 400 132 L400 200 Z" fill="#a8763c" />
        <Sil d="M0 200 L0 158 Q120 132 240 156 Q330 138 400 158 L400 200 Z" fill="#8a5f30" />
        <Drift count={10} color="rgba(240,200,130,0.5)" speed={4} size={2} blur={1} />
      </>
    ),
  },
  {
    id: "kiri",
    name: "Great Naruto Bridge",
    kanji: "ナルト大橋",
    sky: "linear-gradient(to bottom, #2c3e50, #46607a 60%, #3a5268)",
    ground: "#3c4452",
    groundLine: "rgba(190,220,240,0.35)",
    Scene: () => (
      <>
        {/* suspension cables */}
        <svg className="absolute inset-x-0 top-[18%] h-[46%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
          <path d="M0 10 Q100 90 200 30 Q300 90 400 10" stroke="rgba(180,200,220,0.5)" strokeWidth="2" fill="none" />
          <path d="M0 24 Q100 98 200 44 Q300 98 400 24" stroke="rgba(180,200,220,0.35)" strokeWidth="1.5" fill="none" />
          {[60, 200, 340].map((x) => (
            <rect key={x} x={x - 3} y="0" width="6" height="100" fill="#2a3648" />
          ))}
        </svg>
        <MistBand opacity={0.3} />
        <MistBand opacity={0.18} />
      </>
    ),
  },
  {
    id: "landofiron",
    name: "Land of Iron",
    kanji: "鉄の国",
    sky: "linear-gradient(to bottom, #46506a, #5c6a86 55%, #4c5a74)",
    ground: "#d8dee8",
    groundLine: "rgba(255,255,255,0.55)",
    Scene: () => (
      <>
        <Sil d="M0 200 L0 100 L70 40 L120 96 L180 30 L240 92 L300 46 L360 96 L400 70 L400 200 Z" fill="#39445e" />
        <Sil d="M0 200 L0 140 L90 92 L170 138 L260 90 L340 136 L400 110 L400 200 Z" fill="#2e3850" />
        <Drift count={22} color="rgba(255,255,255,0.85)" speed={7} size={3} />
      </>
    ),
  },
  {
    id: "akatsukicave",
    name: "Akatsuki Hideout",
    kanji: "暁の根城",
    sky: "linear-gradient(to bottom, #17131e, #241b2e 60%, #1c1524)",
    ground: "#191320",
    groundLine: "rgba(200,120,220,0.25)",
    Scene: () => (
      <>
        {/* the sealing statue's hands rising */}
        <Sil d="M60 200 L66 96 L74 92 L78 108 L86 90 L92 106 L100 88 L106 108 L112 96 L118 200 Z" fill="#2c2438" />
        <Sil d="M282 200 L288 96 L296 92 L300 108 L308 90 L314 106 L322 88 L328 108 L334 96 L340 200 Z" fill="#2c2438" />
        {/* cave stalactites */}
        <svg className="absolute inset-x-0 top-0 h-[30%] w-full" viewBox="0 0 400 60" preserveAspectRatio="none">
          <path d="M0 0 L400 0 L400 14 L370 12 L352 40 L338 12 L296 16 L282 34 L268 14 L212 16 L200 48 L188 16 L128 14 L114 36 L102 12 L60 16 L44 30 L32 12 L0 16 Z" fill="#241c30" />
        </svg>
        {/* eerie violet glow */}
        <div className="absolute inset-x-0 bottom-[16%] h-1/3" style={{ background: "radial-gradient(60% 90% at 50% 100%, rgba(150,80,200,0.22), transparent 70%)" }} />
      </>
    ),
  },
  {
    id: "myoboku",
    name: "Mount Myōboku",
    kanji: "妙木山",
    sky: "linear-gradient(to bottom, #2c5248, #3e7058 60%, #34604c)",
    ground: "#2c5240",
    groundLine: "rgba(180,240,180,0.35)",
    Scene: () => (
      <>
        {/* giant plants + mushrooms */}
        {[
          { x: "8%", s: 1 },
          { x: "24%", s: 0.7 },
          { x: "74%", s: 0.9 },
          { x: "88%", s: 0.6 },
        ].map((m, i) => (
          <div key={i} className="absolute bottom-[20%]" style={{ left: m.x, transform: `scale(${m.s})`, transformOrigin: "bottom" }}>
            <div className="h-16 w-5 rounded-t" style={{ background: "#5a8862" }} />
            <div className="absolute -left-6 -top-7 h-9 w-[4.2rem] rounded-[50%]" style={{ background: "#c96a4a", boxShadow: "inset 0 -4px 0 #a04c34" }} />
          </div>
        ))}
        <Sil d="M0 200 L0 120 Q80 84 160 116 Q260 80 400 118 L400 200 Z" fill="#234436" />
        <Drift count={7} color="rgba(200,255,190,0.5)" speed={10} size={2} blur={1} />
      </>
    ),
  },
  {
    id: "uchiha",
    name: "Uchiha District",
    kanji: "うちは町",
    sky: "linear-gradient(to bottom, #1c1226, #38182c 55%, #24101e)",
    ground: "#20141e",
    groundLine: "rgba(240,120,100,0.3)",
    Scene: () => (
      <>
        {/* blood moon */}
        <Moon x="62%" y="8%" size={92} color="rgba(220,60,50,0.65)" />
        {/* rooftops + lanterns */}
        <Sil d="M0 200 L0 130 L20 118 L60 118 L80 130 L120 130 L138 114 L186 114 L204 130 L250 130 L268 116 L316 116 L334 130 L400 130 L400 200 Z" fill="#180e18" />
        {["18%", "42%", "70%", "90%"].map((x, i) => (
          <span key={i} className="absolute bottom-[42%] h-3 w-2 rounded-sm" style={{ left: x, background: "#e86a4a", boxShadow: "0 0 10px #e86a4a" }} />
        ))}
      </>
    ),
  },
  {
    id: "kagesummit",
    name: "Kage Summit Roof",
    kanji: "五影会談",
    sky: "linear-gradient(to bottom, #232c48, #34426a 60%, #2a3656)",
    ground: "#333c54",
    groundLine: "rgba(180,200,255,0.35)",
    Scene: () => (
      <>
        <style>{`@keyframes arena-flash { 0%,88%,100% { opacity: 0 } 90%,94% { opacity: .8 } 92% { opacity: .2 } }`}</style>
        {/* storm flash */}
        <div className="absolute inset-0 bg-[#cfe0ff]" style={{ animation: "arena-flash 5s linear infinite" }} />
        {/* jagged peaks */}
        <Sil d="M0 200 L0 90 L56 36 L104 92 L160 24 L214 88 L276 40 L330 92 L400 60 L400 200 Z" fill="#1c2440" />
        <Drift count={20} color="rgba(180,205,240,0.6)" speed={2.5} size={2} />
      </>
    ),
  },
  {
    id: "ichiraku",
    name: "Ichiraku Street",
    kanji: "一楽",
    sky: "linear-gradient(to bottom, #241c34, #40284a 55%, #302038)",
    ground: "#2e2432",
    groundLine: "rgba(255,190,120,0.4)",
    Scene: () => (
      <>
        {/* ramen stand */}
        <div className="absolute bottom-[20%] left-[10%] w-[26%]">
          <div className="h-4 w-full" style={{ background: "#b84a3a" }} />
          <div className="flex h-12 w-full items-end justify-around" style={{ background: "#3c2c22" }}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="mb-1 block h-8 w-[26%]" style={{ background: "#f0e0c0", opacity: 0.9 }} />
            ))}
          </div>
        </div>
        {/* street lanterns */}
        {["48%", "62%", "78%", "90%"].map((x, i) => (
          <span key={i} className="absolute h-4 w-3 rounded-full" style={{ left: x, bottom: `${40 + (i % 2) * 8}%`, background: "#ffb054", boxShadow: "0 0 14px #ff9c3a" }} />
        ))}
        <Sil d="M0 200 L0 140 L60 140 L66 124 L110 124 L116 140 L200 140 L208 122 L260 122 L268 140 L400 140 L400 200 Z" fill="#221a2c" />
      </>
    ),
  },
];

export function randomArena(): Arena {
  return ARENAS[Math.floor(Math.random() * ARENAS.length)];
}
