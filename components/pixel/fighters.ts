import { AnimStyle, CharMeta, ROSTER } from "./roster";
import { CHARACTER_DETAILS } from "./characterDetails";

/**
 * A duel-ready fighter: everything <PixelNinja> and the clash need to render
 * any character — curated roster shinobi *or* one pulled live from the API.
 * `id` may be a roster key (has a hand-drawn sprite) or a numeric API id
 * (falls back to the procedural sprite generator via name/team/village/clan).
 */
export type Fighter = {
  id: string;
  name: string;
  short: string;
  accent: string;
  anim: AnimStyle;
  team: string;
  village: string;
  clan: string;
  /** signature jutsu, cycled through as the fight's name-calls */
  jutsuList: string[];
};

function clanStr(clan: unknown): string {
  if (!clan) return "";
  return Array.isArray(clan) ? clan.join(", ") : String(clan);
}

/** Build a fighter from a curated roster entry (uses rich local detail data). */
export function fighterFromMeta(c: CharMeta): Fighter {
  const d = CHARACTER_DETAILS[c.id];
  const jutsuList = d?.jutsu?.length ? d.jutsu.slice(0, 6) : [c.jutsu];
  return {
    id: String(c.id),
    name: c.name,
    short: c.short ?? c.name.split(" ")[0],
    accent: c.accent,
    anim: c.anim,
    team: c.team,
    village: c.village,
    clan: clanStr(d?.personal?.clan),
    jutsuList,
  };
}

// village → banner accent (mirrors the mapping used in the Shinobi Archive)
const VILLAGE_ACCENT: [string, string][] = [
  ["leaf", "#4f9d54"],
  ["konoha", "#4f9d54"],
  ["sand", "#d7a13f"],
  ["suna", "#d7a13f"],
  ["mist", "#3fa6a6"],
  ["kiri", "#3fa6a6"],
  ["cloud", "#7d88d6"],
  ["kumo", "#7d88d6"],
  ["stone", "#bb8353"],
  ["iwa", "#bb8353"],
  ["akatsuki", "#c2362a"],
];

/**
 * Build a fighter from a raw dattebayo-api character. Reuses the curated
 * version when we already have that shinobi so the good sprite wins.
 */
export function fighterFromApi(apiChar: any): Fighter {
  const nameL = String(apiChar?.name ?? "").toLowerCase();
  const local = ROSTER.find(
    (c) => c.name.toLowerCase() === nameL || c.short?.toLowerCase() === nameL
  );
  if (local) return fighterFromMeta(local);

  const affiliation = apiChar.personal?.affiliation;
  const village = affiliation
    ? Array.isArray(affiliation)
      ? affiliation[0]
      : affiliation
    : "Independent";
  const vilL = String(village).toLowerCase();
  let accent = "#c2a35a";
  for (const [k, v] of VILLAGE_ACCENT) {
    if (vilL.includes(k)) {
      accent = v;
      break;
    }
  }

  const team = apiChar.personal?.team
    ? Array.isArray(apiChar.personal.team)
      ? apiChar.personal.team[0]
      : apiChar.personal.team
    : "Shinobi";

  const jutsuList =
    Array.isArray(apiChar.jutsu) && apiChar.jutsu.length
      ? apiChar.jutsu.slice(0, 6)
      : ["Taijutsu"];

  return {
    id: String(apiChar.id),
    name: apiChar.name,
    short: String(apiChar.name).split(" ")[0],
    accent,
    anim: "calm",
    team,
    village: String(village),
    clan: clanStr(apiChar.personal?.clan),
    jutsuList,
  };
}

/** All curated roster fighters (excludes parade-only bystanders). */
export const ROSTER_FIGHTERS: Fighter[] = ROSTER.map(fighterFromMeta);
