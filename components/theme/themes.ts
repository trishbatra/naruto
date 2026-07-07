/**
 * Character themes — display metadata for the picker.
 *
 * The *authoritative* palettes live in globals.css as `:root[data-theme="<id>"]`
 * blocks (so they can be applied before paint with zero JS and re-skin the whole
 * app through the semantic tokens it already uses). This file only carries what
 * the UI needs to *present* each theme: names, the emblem to draw, and a handful
 * of swatch colours mirrored from the CSS for the live preview.
 *
 * Keep `swatches`/`accent`/`fg` in sync with the matching CSS block.
 */

export type Clan = "uchiha" | "leaf";

export type CharacterTheme = {
  /** matches data-theme + the CSS block id */
  id: string;
  /** display name */
  name: string;
  /** surname / clan in kana, shown small above the name */
  reading: string;
  /** single "mon" glyph — a kanji tied to the character's signature */
  glyph: string;
  /** which crest to draw behind the glyph */
  clan: Clan;
  /** the epithet fans know them by */
  epithet: string;
  /** one line on what the palette is drawn from */
  note: string;
  /** preview swatches — [surface, primary accent, secondary, metal/highlight] */
  swatches: [string, string, string, string];
  /** primary accent (card ring + glow) — mirrors --vermillion */
  accent: string;
  /** page background for the preview tile — mirrors --background */
  bg: string;
  /** text colour for the preview tile — mirrors --foreground */
  fg: string;
};

export const THEMES: CharacterTheme[] = [
  {
    id: "naruto",
    name: "Naruto",
    reading: "うずまき",
    glyph: "螺",
    clan: "leaf",
    epithet: "The Number-One Hyperactive Knucklehead",
    note: "Orange jacket and pants, headband blue, white collar, and blonde hair.",
    swatches: ["#1b2437", "#f47a20", "#244f9f", "#f4c64f"],
    accent: "#f47a20",
    bg: "#111827",
    fg: "#fff1d9",
  },
  {
    id: "sasuke",
    name: "Sasuke",
    reading: "うちは",
    glyph: "雷",
    clan: "uchiha",
    epithet: "The Last Uchiha",
    note: "Navy Uchiha clothes, white/grey fabric, purple rope belt, and a Sharingan red cut.",
    swatches: ["#11182b", "#3f5f9d", "#6f54b8", "#d8dee8"],
    accent: "#3f5f9d",
    bg: "#0b1020",
    fg: "#eef2ff",
  },
  {
    id: "kakashi",
    name: "Kakashi",
    reading: "はたけ",
    glyph: "写",
    clan: "leaf",
    epithet: "The Copy Ninja",
    note: "Green Konoha flak jacket over dark blue infantry clothes, silver hair, Raikiri blue.",
    swatches: ["#17212a", "#6f8f4e", "#283a5c", "#cbd3d9"],
    accent: "#6f8f4e",
    bg: "#101820",
    fg: "#edf2e8",
  },
  {
    id: "sakura",
    name: "Sakura",
    reading: "はるの",
    glyph: "桜",
    clan: "leaf",
    epithet: "The Medic of Team 7",
    note: "Red qipao/top, pink hair and protectors, black gloves, medical green.",
    swatches: ["#341621", "#d82f4b", "#5fe0a5", "#f2a0b8"],
    accent: "#d82f4b",
    bg: "#241018",
    fg: "#ffeef2",
  },
  {
    id: "rocklee",
    name: "Rock Lee",
    reading: "ロック・リー",
    glyph: "蓮",
    clan: "leaf",
    epithet: "The Handsome Devil of the Leaf",
    note: "Green jumpsuit, orange leg warmers, red belt protector, and bandage cream.",
    swatches: ["#102719", "#2db653", "#f27a28", "#e2c68b"],
    accent: "#2db653",
    bg: "#08170d",
    fg: "#f2f7e8",
  },
  {
    id: "mightguy",
    name: "Might Guy",
    reading: "マイト・ガイ",
    glyph: "門",
    clan: "leaf",
    epithet: "The Sublime Green Beast",
    note: "Green jumpsuit and flak jacket, orange-striped leg warmers, red waist protector.",
    swatches: ["#152319", "#3c9f48", "#f06b2d", "#e7c475"],
    accent: "#3c9f48",
    bg: "#0b160d",
    fg: "#f2f3e8",
  },
  {
    id: "madara",
    name: "Madara",
    reading: "うちは",
    glyph: "斑",
    clan: "uchiha",
    epithet: "Ghost of the Uchiha",
    note: "Crimson armour, blue Uchiha mantle and pants, light-brown obi and gunbai.",
    swatches: ["#1b1018", "#a9252d", "#263a66", "#b9824d"],
    accent: "#a9252d",
    bg: "#100b14",
    fg: "#f4e9ec",
  },
  {
    id: "itachi",
    name: "Itachi",
    reading: "うちは",
    glyph: "鴉",
    clan: "uchiha",
    epithet: "Genius of the Uchiha",
    note: "Black Akatsuki cloak, red clouds and ring, navy underlayers, tan accents.",
    swatches: ["#101113", "#c8262d", "#25344f", "#aa8a60"],
    accent: "#c8262d",
    bg: "#060607",
    fg: "#eee9e9",
  },
  {
    id: "minato",
    name: "Minato",
    reading: "なみかぜ",
    glyph: "閃",
    clan: "leaf",
    epithet: "The Yellow Flash",
    note: "White Hokage haori, red flame hem, green flak jacket, blue protector, blonde hair.",
    swatches: ["#1b2634", "#e64a2e", "#2c4f92", "#f4d05f"],
    accent: "#e64a2e",
    bg: "#141b28",
    fg: "#fff8e9",
  },
  {
    id: "thirdhokage",
    name: "Third Hokage",
    reading: "さるとび",
    glyph: "火",
    clan: "leaf",
    epithet: "The God of Shinobi",
    note: "Red Hokage kimono, white sash, Hokage hat gold, and pipe-smoke grey.",
    swatches: ["#2a1510", "#b83a2e", "#59606d", "#dfb864"],
    accent: "#b83a2e",
    bg: "#1a0e0b",
    fg: "#f6ead8",
  },
];

export const DEFAULT_THEME = "naruto";

const THEME_IDS = new Set(THEMES.map((t) => t.id));

/** Guard an arbitrary string down to a known theme id. */
export function normalizeTheme(id: string | null | undefined): string {
  return id && THEME_IDS.has(id) ? id : DEFAULT_THEME;
}

export function getTheme(id: string): CharacterTheme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
