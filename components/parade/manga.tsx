"use client";

/**
 * Manga-styled dressing shared by the custom parade stage: a floating pixel
 * heart for the lovestruck, a pop-in speech bubble, and the keyframes both of
 * them rely on. Kept self-contained so the studio page renders without pulling
 * in the ambient <PixelParade>.
 */

/** A floating pixel heart (for the lovestruck). */
export function Heart({ className = "-top-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 6"
      className={`pointer-events-none absolute left-1/2 h-4 w-4 -translate-x-1/2 ${className}`}
      style={{ animation: "parade-heart 0.9s ease-in-out infinite" }}
      shapeRendering="crispEdges"
      aria-hidden
    >
      <rect x="1" y="0" width="2" height="1" fill="#e0484f" />
      <rect x="4" y="0" width="2" height="1" fill="#e0484f" />
      <rect x="0" y="1" width="7" height="2" fill="#e0484f" />
      <rect x="1" y="3" width="5" height="1" fill="#e0484f" />
      <rect x="2" y="4" width="3" height="1" fill="#e0484f" />
      <rect x="3" y="5" width="1" height="1" fill="#e0484f" />
    </svg>
  );
}

/** A manga-style speech bubble that pops above a character. */
export function Bubble({ text }: { text: string }) {
  return (
    <div className="parade-bubble pointer-events-none absolute bottom-full left-1/2 z-10 mb-5 -translate-x-1/2">
      <div
        className="relative max-w-[220px] whitespace-normal rounded-2xl border-[3px] border-[#111] bg-white px-4 py-2.5 text-center"
        style={{
          fontFamily: "var(--font-bangers), 'Impact', 'Arial Black', sans-serif",
          fontSize: "14px",
          lineHeight: 1.25,
          letterSpacing: "0.06em",
          color: "#111",
          boxShadow: "4px 4px 0 rgba(0,0,0,0.3)",
        }}
      >
        {text}
      </div>
      <svg
        className="absolute left-1/2 top-full h-5 w-6 -translate-x-1/2"
        viewBox="0 0 24 20"
        fill="none"
        aria-hidden
      >
        <path d="M4 0 L12 20 L14 0" fill="white" />
        <path d="M4 0 L12 20" stroke="#111" strokeWidth="3" />
        <path d="M12 20 L14 0" stroke="#111" strokeWidth="3" />
        <rect x="2" y="0" width="14" height="3" fill="white" />
      </svg>
    </div>
  );
}

/** Keyframes for the heart bob, bubble pop, and the parade walk-across. */
export function MangaKeyframes() {
  return (
    <style>{`
      @keyframes parade-heart {
        0%, 100% { transform: translateY(0) scale(1); opacity: 0.9; }
        50% { transform: translateY(-5px) scale(1.15); opacity: 1; }
      }
      @keyframes bubble-pop {
        0% { transform: translateX(-50%) scale(0) rotate(-8deg); opacity: 0; }
        50% { transform: translateX(-50%) scale(1.2) rotate(3deg); opacity: 1; }
        70% { transform: translateX(-50%) scale(0.92) rotate(-1deg); opacity: 1; }
        100% { transform: translateX(-50%) scale(1) rotate(0deg); opacity: 1; }
      }
      .parade-bubble { animation: bubble-pop 0.35s cubic-bezier(.2,1.4,.4,1) both; }
      @keyframes prop-bob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-2px); }
      }
      @keyframes stage-cross {
        from { transform: translateX(var(--from)); }
        to { transform: translateX(var(--to)); }
      }
      @keyframes parade-ltr {
        from { transform: translateX(-360px); }
        to { transform: translateX(100vw); }
      }
      @keyframes parade-rtl {
        from { transform: translateX(100vw); }
        to { transform: translateX(-360px); }
      }
    `}</style>
  );
}
