"use client";


export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gold-dim/20 bg-black/40">
      {/* seigaiha wave strip */}
      <div className="seigaiha h-8 w-full opacity-[0.08]" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 pb-12 pt-6 text-center">
        <span className="hanko h-11 w-11 text-xs font-semibold flex items-center justify-center">NIN</span>
        <p className="font-display text-sm uppercase tracking-[0.4em] text-foreground/70">
          Made with chakra &amp; ramen
        </p>
        <p className="max-w-md text-xs leading-relaxed text-foreground/40">
          An unofficial fan shrine, made with love for the Naruto series.
          Naruto is created by Masashi Kishimoto — support the official manga
          and anime.
        </p>
        <p className="font-kanji text-[10px] tracking-[0.25em] text-foreground/25">
          THE END · BELIEVE IT!
        </p>
      </div>
    </footer>
  );
}
