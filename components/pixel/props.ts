// Hand-drawn pixel props the parade can carry — ramen bowls, dango, a music
// note for dancing, and so on. Same Rect grammar as the character sprites, but
// each prop declares its own little canvas (w × h) so they can be any size.

import { Rect } from "./sprites";

export type PropSprite = { w: number; h: number; rects: Rect[] };

const px = (x: number, y: number, w: number, h: number, c: string): Rect => ({
  x,
  y,
  w,
  h,
  c,
});

// palette
const STEAM = "#dfe6ee";
const CHOP = "#c69a5a";
const BOWL = "#c0392b";
const BOWL_DK = "#8f2a20";
const RIM = "#f2e8d5";
const BROTH = "#e6b56a";
const NOODLE = "#f4dc92";
const WHITE = "#ffffff";
const YOLK = "#f4a63b";
const PINK = "#e8899f";
const ONION = "#6bbf59";

export const PROPS: Record<string, PropSprite> = {
  // steaming ramen bowl with narutomaki, egg, noodles + chopsticks
  ramen: {
    w: 10,
    h: 8,
    rects: [
      // steam
      px(3, 0, 1, 1, STEAM),
      px(5, 0, 1, 1, STEAM),
      px(4, 1, 1, 1, STEAM),
      px(6, 1, 1, 1, STEAM),
      // chopsticks leaning in from the right
      px(8, 0, 1, 1, CHOP),
      px(8, 1, 1, 1, CHOP),
      px(7, 2, 1, 1, CHOP),
      px(7, 3, 1, 1, CHOP),
      // broth surface
      px(1, 3, 6, 2, BROTH),
      // noodles poking through
      px(2, 3, 1, 1, NOODLE),
      px(4, 3, 1, 1, NOODLE),
      px(5, 4, 1, 1, NOODLE),
      // narutomaki (white + pink swirl)
      px(1, 3, 2, 2, WHITE),
      px(1, 3, 1, 1, PINK),
      px(2, 4, 1, 1, PINK),
      // egg (white + yolk)
      px(4, 3, 2, 2, WHITE),
      px(5, 3, 1, 1, YOLK),
      // green onion
      px(3, 4, 1, 1, ONION),
      px(6, 3, 1, 1, ONION),
      // bowl body
      px(0, 5, 8, 1, RIM),
      px(0, 6, 8, 1, BOWL),
      px(1, 7, 6, 1, BOWL_DK),
      // bowl pattern
      px(2, 6, 1, 1, RIM),
      px(5, 6, 1, 1, RIM),
    ],
  },

  // three dango on a skewer
  dango: {
    w: 7,
    h: 8,
    rects: [
      px(3, 0, 1, 6, CHOP), // skewer
      px(2, 0, 3, 2, "#8ec7a0"), // green
      px(2, 2, 3, 2, WHITE), // white
      px(2, 4, 3, 2, PINK), // pink
      px(2, 0, 1, 1, "#a9d9ba"),
      px(2, 2, 1, 1, "#ffffff"),
      px(2, 4, 1, 1, "#f2a7b8"),
    ],
  },

  // Kakashi's little orange novel
  book: {
    w: 7,
    h: 8,
    rects: [
      px(1, 1, 5, 6, "#e8722b"), // cover
      px(1, 1, 1, 6, "#b5551c"), // spine
      px(5, 1, 1, 6, "#f5f0e6"), // pages edge
      px(2, 3, 3, 1, "#f5d9b0"), // title band
      px(2, 5, 2, 1, "#b5551c"),
    ],
  },

  // kunai
  kunai: {
    w: 6,
    h: 9,
    rects: [
      px(2, 0, 2, 1, "#c7cdd6"), // tip
      px(1, 1, 4, 3, "#aab2bd"), // blade
      px(2, 1, 2, 3, "#c7cdd6"),
      px(2, 4, 2, 3, "#6b5030"), // handle wrap
      px(1, 6, 4, 2, "#8a8f97"), // ring
      px(2, 7, 2, 1, "#2b2d38"),
    ],
  },

  // paper lantern (parade!)
  lantern: {
    w: 7,
    h: 9,
    rects: [
      px(3, 0, 1, 1, "#7a6a48"), // hook
      px(1, 1, 5, 1, "#2b2d38"), // top cap
      px(1, 2, 5, 4, "#e0563a"), // body
      px(1, 2, 1, 4, "#b8402a"),
      px(5, 2, 1, 4, "#b8402a"),
      px(3, 3, 1, 2, "#ffd9a0"), // glow
      px(1, 6, 5, 1, "#2b2d38"), // bottom cap
      px(3, 7, 1, 2, "#c23b30"), // tassel
    ],
  },

  // Konoha leaf
  leaf: {
    w: 8,
    h: 8,
    rects: [
      px(3, 0, 2, 1, "#4f9d54"),
      px(2, 1, 4, 1, "#4f9d54"),
      px(1, 2, 6, 2, "#57ad5c"),
      px(2, 4, 5, 1, "#4f9d54"),
      px(3, 5, 3, 1, "#3f8a45"),
      px(4, 6, 2, 2, "#6b5030"), // stem
      px(3, 2, 1, 3, "#3f8a45"), // vein
    ],
  },

  // music note (dancing)
  note: {
    w: 7,
    h: 9,
    rects: [
      px(4, 0, 2, 1, "#f2c94a"),
      px(4, 1, 1, 5, "#efe6d4"), // stem
      px(5, 0, 1, 5, "#efe6d4"),
      px(1, 5, 4, 1, "#efe6d4"), // note head
      px(1, 6, 4, 2, "#efe6d4"),
      px(2, 6, 2, 1, "#12131c"),
    ],
  },

  // rasengan
  rasengan: {
    w: 8,
    h: 8,
    rects: [
      px(2, 1, 4, 1, "#8fd4ff"),
      px(1, 2, 6, 4, "#4db1f0"),
      px(2, 6, 4, 1, "#8fd4ff"),
      px(1, 2, 1, 4, "#8fd4ff"),
      px(6, 2, 1, 4, "#8fd4ff"),
      px(3, 3, 2, 2, "#e8f7ff"), // core
      px(2, 4, 1, 1, "#2f8fd6"), // swirl
      px(5, 3, 1, 1, "#2f8fd6"),
    ],
  },

  // teacup
  tea: {
    w: 8,
    h: 8,
    rects: [
      px(3, 0, 1, 1, STEAM),
      px(4, 1, 1, 1, STEAM),
      px(1, 3, 5, 1, RIM),
      px(1, 4, 5, 2, "#efe6d4"),
      px(2, 5, 3, 1, "#b98a4a"), // tea
      px(6, 4, 1, 2, "#efe6d4"), // handle
      px(2, 6, 3, 1, "#cbb98f"), // saucer
    ],
  },

  // shuriken
  shuriken: {
    w: 8,
    h: 8,
    rects: [
      px(3, 0, 2, 2, "#aab2bd"),
      px(0, 3, 2, 2, "#aab2bd"),
      px(6, 3, 2, 2, "#aab2bd"),
      px(3, 6, 2, 2, "#aab2bd"),
      px(2, 2, 4, 4, "#c7cdd6"),
      px(3, 3, 2, 2, "#2b2d38"), // center hole
    ],
  },
};

// map free-form model output onto a real prop id (or null to skip)
export function resolvePropId(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const s = String(raw).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s) return null;
  if (PROPS[s]) return s;
  if (s.includes("ramen") || s.includes("noodle") || s === "bowl") return "ramen";
  if (s.includes("dango") || s.includes("mochi")) return "dango";
  if (s.includes("book") || s.includes("icha") || s.includes("novel")) return "book";
  if (s.includes("kunai")) return "kunai";
  if (s.includes("lantern")) return "lantern";
  if (s.includes("leaf")) return "leaf";
  if (s.includes("note") || s.includes("music") || s.includes("dance")) return "note";
  if (s.includes("rasengan") || s.includes("chakra")) return "rasengan";
  if (s.includes("tea") || s.includes("cup") || s.includes("sake")) return "tea";
  if (s.includes("shuriken") || s.includes("star")) return "shuriken";
  return null;
}

export const PROP_IDS = Object.keys(PROPS);
