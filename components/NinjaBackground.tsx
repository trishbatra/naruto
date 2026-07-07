"use client";

/* eslint-disable @next/next/no-img-element */

import { motion, useScroll, useTransform } from "framer-motion";
import { ShurikenIcon, KunaiIcon } from "./icons";

const CAST = [
  { name: "Naruto", src: "/chibi/cast/naruto.png" },
  { name: "Sasuke", src: "/chibi/cast/sasuke.png" },
  { name: "Rock Lee", src: "/chibi/cast/rock-lee.png" },
  { name: "Sakura", src: "/chibi/cast/sakura.png" },
  { name: "Kakashi", src: "/chibi/cast/kakashi.png" },
  { name: "Gaara", src: "/chibi/cast/gaara.png" },
] as const;

function ChibiCast() {
  return (
    <span
      className="absolute inset-x-[3vw] bottom-[-2%] flex items-end justify-between gap-[clamp(0.75rem,2vw,2rem)] opacity-[0.18] md:inset-x-[5vw] md:gap-[clamp(2rem,5vw,8rem)]"
      aria-hidden
    >
      {CAST.map((member, i) => (
        <span
          key={member.name}
          className="nb-cast animate-floaty block shrink-0"
          style={{
            animationDelay: `${i * 0.35}s`,
            filter: "drop-shadow(0 18px 20px rgba(0,0,0,0.38))",
          }}
        >
          <img
            src={member.src}
            alt=""
            className="h-[clamp(5rem,20vh,10rem)] w-auto object-contain md:h-[clamp(8rem,30vh,22rem)]"
            draggable={false}
          />
        </span>
      ))}
    </span>
  );
}

/** A single drifting Konoha leaf. */
function Leaf({ left, delay, dur, size }: { left: string; delay: number; dur: number; size: number }) {
  return (
    <span
      className="nb-leaf absolute"
      style={{ left, top: "-6%", width: size, height: size, animation: `nb-leaf ${dur}s linear ${delay}s infinite` }}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-full w-full" style={{ color: "var(--vermillion)" }}>
        <path d="M12 1 C19 6 19 17 12 23 C5 17 5 6 12 1 Z" fill="currentColor" opacity="0.5" />
        <path d="M12 3 L12 21" stroke="rgba(0,0,0,0.35)" strokeWidth="0.8" />
        <path d="M12 8 L8 6 M12 8 L16 6 M12 13 L8 11 M12 13 L16 11" stroke="rgba(0,0,0,0.25)" strokeWidth="0.6" />
      </svg>
    </span>
  );
}

const LEAVES = [
  { left: "6%", delay: 0, dur: 15, size: 16 },
  { left: "22%", delay: 4, dur: 19, size: 12 },
  { left: "48%", delay: 8, dur: 17, size: 20 },
  { left: "68%", delay: 2, dur: 21, size: 14 },
  { left: "84%", delay: 11, dur: 16, size: 18 },
  { left: "93%", delay: 6, dur: 20, size: 11 },
];

export default function NinjaBackground() {
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -380]);
  const spinOnScroll = useTransform(scrollYProgress, [0, 1], [0, 540]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <style>{`
        @keyframes nb-leaf {
          0%   { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          8%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { transform: translate(-70px, 112vh) rotate(300deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .nb-leaf { animation: none !important; opacity: 0; }
          .nb-cast { animation: none !important; }
        }
      `}</style>

      {/* deep vignette + tinted glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.5)_100%)]" />
      <div className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-vermillion/[0.05] blur-3xl" />
      <div
        className="absolute -right-32 top-2/3 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "var(--aura)", opacity: 0.09 }}
      />

      <ChibiCast />

      {/* drifting Konoha leaves */}
      {LEAVES.map((l, i) => (
        <Leaf key={i} {...l} />
      ))}

      {/* parallax shuriken — barely-there ink marks */}
      <motion.div style={{ y: slow }} className="absolute inset-0">
        <motion.div style={{ rotate: spinOnScroll }} className="absolute left-[7%] top-[16%] h-12 w-12 opacity-[0.12]">
          <ShurikenIcon className="h-full w-full" />
        </motion.div>
        <motion.div style={{ rotate: spinOnScroll }} className="absolute right-[10%] top-[44%] h-16 w-16 opacity-[0.09]">
          <ShurikenIcon className="h-full w-full" />
        </motion.div>
        <motion.div style={{ rotate: spinOnScroll }} className="absolute left-[18%] top-[80%] h-9 w-9 opacity-[0.12]">
          <ShurikenIcon className="h-full w-full" />
        </motion.div>
      </motion.div>

      {/* parallax kunai */}
      <motion.div style={{ y: fast }} className="absolute inset-0">
        <div className="absolute right-[5%] top-[22%] h-20 w-8 rotate-[30deg] opacity-[0.12] animate-floaty">
          <KunaiIcon className="h-full w-full" />
        </div>
        <div className="absolute left-[3%] top-[60%] h-16 w-6 -rotate-[24deg] opacity-[0.1] animate-floaty" style={{ animationDelay: "1.4s" }}>
          <KunaiIcon className="h-full w-full" />
        </div>
        <div className="absolute right-[22%] top-[82%] h-20 w-7 rotate-[14deg] opacity-[0.11] animate-floaty" style={{ animationDelay: "2.6s" }}>
          <KunaiIcon className="h-full w-full" />
        </div>
      </motion.div>
    </div>
  );
}
