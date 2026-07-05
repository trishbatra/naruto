"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ShurikenIcon, KunaiIcon } from "./icons";

// fixed positions so server & client render identically (no hydration mismatch)
const KANJI_MARKS = [
  { char: "NIN", left: "4%", top: "30%" },
  { char: "JUTSU", left: "88%", top: "56%" },
  { char: "WAY", left: "10%", top: "78%" },
];

export default function NinjaBackground() {
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -380]);
  const spinOnScroll = useTransform(scrollYProgress, [0, 1], [0, 540]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* deep vignette + tinted glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.5)_100%)]" />
      <div className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-vermillion/[0.05] blur-3xl" />
      <div className="absolute -right-32 top-2/3 h-96 w-96 rounded-full bg-[#2a3358]/20 blur-3xl" />

      {/* giant kanji watermarks */}
      {KANJI_MARKS.map((k) => (
        <span
          key={k.char}
          aria-hidden
          className="font-kanji absolute select-none text-[11rem] leading-none text-foreground/[0.025]"
          style={{ left: k.left, top: k.top }}
        >
          {k.char}
        </span>
      ))}

      {/* parallax shuriken — barely-there ink marks */}
      <motion.div style={{ y: slow }} className="absolute inset-0">
        <motion.div
          style={{ rotate: spinOnScroll }}
          className="absolute left-[7%] top-[16%] h-12 w-12 opacity-[0.12]"
        >
          <ShurikenIcon className="h-full w-full" />
        </motion.div>
        <motion.div
          style={{ rotate: spinOnScroll }}
          className="absolute right-[10%] top-[44%] h-16 w-16 opacity-[0.09]"
        >
          <ShurikenIcon className="h-full w-full" />
        </motion.div>
        <motion.div
          style={{ rotate: spinOnScroll }}
          className="absolute left-[18%] top-[80%] h-9 w-9 opacity-[0.12]"
        >
          <ShurikenIcon className="h-full w-full" />
        </motion.div>
      </motion.div>

      {/* parallax kunai */}
      <motion.div style={{ y: fast }} className="absolute inset-0">
        <div className="absolute right-[5%] top-[22%] h-20 w-8 rotate-[30deg] opacity-[0.12] animate-floaty">
          <KunaiIcon className="h-full w-full" />
        </div>
        <div
          className="absolute left-[3%] top-[60%] h-16 w-6 -rotate-[24deg] opacity-[0.1] animate-floaty"
          style={{ animationDelay: "1.4s" }}
        >
          <KunaiIcon className="h-full w-full" />
        </div>
        <div
          className="absolute right-[22%] top-[82%] h-20 w-7 rotate-[14deg] opacity-[0.11] animate-floaty"
          style={{ animationDelay: "2.6s" }}
        >
          <KunaiIcon className="h-full w-full" />
        </div>
      </motion.div>
    </div>
  );
}
