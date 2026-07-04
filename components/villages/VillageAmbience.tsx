"use client";

import { motion } from "framer-motion";
import { VillageType } from "../crests";

// deterministic pseudo-random — render must stay pure (react-hooks/purity)
function prand(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const PEBBLE_COLORS = ["#8a6a52", "#6f5643", "#a07a58"];

/**
 * Weather overlay for the selected village — falling leaves, a drifting
 * sandstorm, layered fog, thunder-lit cloud or a rockfall. Rendered ABSOLUTE
 * inside the villages section (not the whole app) and behind its content;
 * kept soft and atmospheric rather than loud.
 */
export default function VillageAmbience({ type }: { type: VillageType }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="amb-root pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <style>{`
        @keyframes amb-fall {
          0% { transform: translate3d(0, -12vh, 0) rotate(0deg); }
          100% { transform: translate3d(var(--dx, 0px), 112vh, 0) rotate(var(--rot, 320deg)); }
        }
        @keyframes amb-streak {
          0% { transform: translateX(-25vw); opacity: 0; }
          14% { opacity: var(--op, 0.4); }
          86% { opacity: var(--op, 0.4); }
          100% { transform: translateX(122vw); opacity: 0; }
        }
        @keyframes amb-sweep {
          0% { transform: translateX(-16%); opacity: 0.45; }
          50% { transform: translateX(0%); opacity: 0.95; }
          100% { transform: translateX(16%); opacity: 0.45; }
        }
        @keyframes amb-drift {
          0% { transform: translateX(-6vw); }
          100% { transform: translateX(6vw); }
        }
        @keyframes amb-flash {
          0%, 100% { opacity: 0; }
          3% { opacity: 0.2; }
          4.5% { opacity: 0.03; }
          6% { opacity: 0.12; }
          8% { opacity: 0; }
        }
        @keyframes amb-bolt {
          0%, 2%, 8.5%, 100% { opacity: 0; }
          3%, 7% { opacity: 0.9; }
        }
        @keyframes amb-dust {
          0%, 100% { opacity: 0.12; transform: translateY(6px) scale(1); }
          50% { opacity: 0.26; transform: translateY(-4px) scale(1.22); }
        }
        @media (prefers-reduced-motion: reduce) {
          .amb-root { display: none; }
        }
      `}</style>

      {/* ================= LEAF — warm dappled forest light ================= */}
      {type === "leaf" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(120,170,90,0.1), transparent 45%, rgba(90,140,70,0.1))",
            }}
          />
          {[...Array(5)].map((_, i) => {
            const r = prand(i + 1);
            const r2 = prand(i + 30);
            return (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${8 + r * 72}%`,
                  top: `${4 + r2 * 70}%`,
                  width: `${18 + r * 20}vw`,
                  height: `${18 + r2 * 18}vh`,
                  background: `radial-gradient(ellipse at center, rgba(${
                    i % 2 ? "196,214,128" : "150,190,110"
                  }, ${0.06 + r2 * 0.06}), transparent 70%)`,
                  filter: "blur(42px)",
                  animation: `amb-dust ${6 + r * 4}s ease-in-out ${-r2 * 6}s infinite`,
                }}
              />
            );
          })}
        </>
      )}

      {/* ================= SAND — rolling sandstorm ================= */}
      {type === "sand" && (
        <>
          {/* warm sand-filled air, soft */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(214,158,66,0.13), rgba(190,128,54,0.06) 46%, transparent 80%)",
            }}
          />
          {/* broad haze sheets blowing sideways for depth */}
          {[0, 1, 2].map((i) => (
            <div
              key={`haze${i}`}
              className="absolute inset-x-[-25%]"
              style={{
                top: `${2 + i * 32}%`,
                height: `${30 + i * 8}vh`,
                background:
                  "linear-gradient(90deg, transparent, rgba(222,170,92,0.16), transparent)",
                filter: "blur(32px)",
                animation: `amb-sweep ${5 + i * 1.8}s ease-in-out ${-i * 2}s infinite`,
              }}
            />
          ))}
          {/* wind-blown sand — soft streaks fading in and out at the ends */}
          {[...Array(20)].map((_, i) => {
            const r = prand(i + 3);
            const r2 = prand(i + 60);
            return (
              <div
                key={i}
                className="absolute"
                style={{
                  top: `${r * 100}%`,
                  left: 0,
                  height: r2 > 0.82 ? 2 : 1,
                  width: 130 + r2 * 170,
                  background:
                    "linear-gradient(90deg, transparent, rgba(236,200,132,0.6), transparent)",
                  ["--op" as string]: 0.22 + r2 * 0.28,
                  animation: `amb-streak ${0.8 + r * 0.9}s linear ${-r2 * 2}s infinite`,
                }}
              />
            );
          })}
          <div
            className="absolute inset-0"
            style={{ boxShadow: "inset 0 0 200px rgba(110,70,26,0.3)" }}
          />
        </>
      )}

      {/* ================= MIST — layered rolling fog ================= */}
      {type === "mist" && (
        <>
          {/* cool misty air, gentle */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(150,186,190,0.1), rgba(120,165,170,0.04) 40%, rgba(110,158,162,0.12))",
            }}
          />
          {/* wide soft fog banks rolling opposite ways at different heights */}
          {[...Array(6)].map((_, i) => {
            const r = prand(i + 5);
            const r2 = prand(i + 80);
            return (
              <div
                key={i}
                className="absolute"
                style={{
                  top: `${-2 + i * 16}%`,
                  left: "-15%",
                  width: "130%",
                  height: `${15 + r2 * 13}vh`,
                  background: `radial-gradient(ellipse at center, rgba(210,232,234,${
                    0.12 + r2 * 0.08
                  }), transparent 68%)`,
                  filter: "blur(34px)",
                  animation: `amb-drift ${17 + r * 12}s ease-in-out ${-r2 * 18}s infinite ${
                    i % 2 ? "alternate-reverse" : "alternate"
                  }`,
                }}
              />
            );
          })}
          {/* soft low-lying mist creeping up from the floor */}
          <div
            className="absolute inset-x-0 bottom-0 h-[48vh]"
            style={{
              background:
                "linear-gradient(to top, rgba(178,208,210,0.26), rgba(170,203,205,0.09) 46%, transparent)",
              filter: "blur(6px)",
            }}
          />
        </>
      )}

      {/* ================= CLOUD — thunderheads + lightning ================= */}
      {type === "cloud" && (
        <>
          <div className="absolute inset-x-0 top-0 h-[30vh] bg-gradient-to-b from-[#171b2e]/70 via-[#171b2e]/25 to-transparent" />
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-[#232a4a] blur-2xl"
              style={{
                top: `${-6 + prand(i + 2) * 10}%`,
                left: `${i * 26 - 5}%`,
                width: "38vw",
                height: "18vh",
                opacity: 0.38,
                animation: `amb-drift ${16 + i * 4}s ease-in-out ${-i * 6}s infinite alternate`,
              }}
            />
          ))}
          <div
            className="absolute inset-0 bg-[#cdd6ff]"
            style={{ animation: "amb-flash 8s linear infinite" }}
          />
          <div
            className="absolute inset-0 bg-[#b9c4ff]"
            style={{ animation: "amb-flash 11s linear 4.5s infinite" }}
          />
          <svg
            viewBox="0 0 40 120"
            className="absolute left-[22%] top-0 h-[52vh] w-auto"
            style={{ animation: "amb-bolt 7s linear infinite" }}
          >
            <path d="M22 0 L14 44 L24 46 L10 90 L26 60 L17 58 L28 18 L20 16 Z" fill="#dfe6ff" opacity="0.9" />
          </svg>
          <svg
            viewBox="0 0 40 120"
            className="absolute left-[68%] top-0 h-[40vh] w-auto"
            style={{ animation: "amb-bolt 9.5s linear 4.2s infinite" }}
          >
            <path d="M18 0 L26 38 L16 40 L30 84 L14 54 L23 52 L12 14 L20 12 Z" fill="#dfe6ff" opacity="0.85" />
          </svg>
        </>
      )}

      {/* ================= STONE — rockfall + rising dust ================= */}
      {type === "stone" && (
        <>
          {/* earthy dust-filled air, soft */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(120,92,64,0.11), rgba(96,74,52,0.04) 42%, rgba(78,60,42,0.15))",
            }}
          />
          {/* tumbling angular rocks */}
          {[...Array(7)].map((_, i) => {
            const r = prand(i + 7);
            const r2 = prand(i + 100);
            const size = 11 + r2 * 16;
            return (
              <svg
                key={i}
                viewBox="0 0 20 20"
                className="absolute"
                style={{
                  left: `${r * 100}%`,
                  top: 0,
                  width: size,
                  height: size,
                  opacity: 0.55 + r2 * 0.35,
                  ["--dx" as string]: `${(r - 0.5) * 10}vw`,
                  ["--rot" as string]: `${240 + r2 * 480}deg`,
                  animation: `amb-fall ${2.4 + r * 2.4}s cubic-bezier(.35,.1,.7,.55) ${
                    -r2 * 5
                  }s infinite`,
                }}
              >
                <path
                  d="M5 1 L14 3 L19 10 L15 18 L6 19 L1 12 L2 5 Z"
                  fill={PEBBLE_COLORS[i % 3]}
                  stroke="#3a2c20"
                  strokeWidth="1"
                />
              </svg>
            );
          })}
          {/* dust kicked up along the ground */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={`d${i}`}
              className="absolute bottom-[-6vh]"
              style={{
                left: `${i * 26 - 5}%`,
                width: "34vw",
                height: "24vh",
                background:
                  "radial-gradient(ellipse at center bottom, rgba(162,130,96,0.2), transparent 70%)",
                filter: "blur(18px)",
                animation: `amb-dust ${4.5 + i * 1.4}s ease-in-out ${-i * 1.6}s infinite`,
              }}
            />
          ))}
          <div
            className="absolute inset-x-0 bottom-0 h-[28vh]"
            style={{
              background: "linear-gradient(to top, rgba(120,92,70,0.24), transparent)",
            }}
          />
        </>
      )}
    </motion.div>
  );
}
