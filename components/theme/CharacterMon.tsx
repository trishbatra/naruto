import { UchihaFan, VillageCrest } from "@/components/crests";
import type { CharacterTheme } from "./themes";

/**
 * A character's "mon" — their clan crest (Uchiha fan or Konoha leaf) with the
 * signature kanji glyph struck over it. Everything is currentColor, so the
 * parent sets the ink (usually the theme accent).
 */
export default function CharacterMon({
  theme,
  className = "",
}: {
  theme: CharacterTheme;
  className?: string;
}) {
  return (
    <span className={`relative inline-grid place-items-center ${className}`} aria-hidden>
      {theme.clan === "uchiha" ? (
        <UchihaFan className="h-full w-full opacity-25" />
      ) : (
        <VillageCrest type="leaf" className="h-full w-full opacity-25" />
      )}
      <span className="font-kanji absolute inset-0 grid place-items-center text-[42%] leading-none">
        {theme.glyph}
      </span>
    </span>
  );
}
