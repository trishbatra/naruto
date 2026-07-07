import type { JutsuSound } from "../../rasengan/sound";

/**
 * The 16 visual archetypes every jutsu in the series maps onto. Each has a
 * distinct animation family (see JutsuVfx / JutsuFX / JutsuAura) and a sound.
 * Sub-styles (ice, wood, lava, bijūdama…) reuse an archetype with their own
 * palette so ANY of the 1,400+ API jutsu names renders something plausible.
 */
export type JutsuKind = JutsuSound;

export type JutsuFxSpec = {
  kind: JutsuKind;
  /** primary chakra colour */
  color: string;
  /** hot core / highlight colour */
  core: string;
  /** kanji stamped on full-screen casts + duel callouts */
  kanji: string;
  label: string;
};

type Rule = {
  re: RegExp;
  kind: JutsuKind;
  color?: string;
  core?: string;
  kanji?: string;
  label?: string;
};

/** Archetype defaults — palette + kanji used when no rule overrides them. */
export const KIND_DEFAULTS: Record<JutsuKind, Omit<JutsuFxSpec, "kind">> = {
  rasengan:   { color: "#4dc3ff", core: "#eaf7ff", kanji: "螺旋丸", label: "RASENGAN" },
  lightning:  { color: "#8fd0ff", core: "#ffffff", kanji: "千鳥",   label: "LIGHTNING" },
  fire:       { color: "#ff7a2a", core: "#ffe9a8", kanji: "火遁",   label: "FIRE RELEASE" },
  amaterasu:  { color: "#16161d", core: "#c22a22", kanji: "天照",   label: "AMATERASU" },
  water:      { color: "#3fa0d8", core: "#d8f2ff", kanji: "水遁",   label: "WATER RELEASE" },
  wind:       { color: "#8fe8c8", core: "#f0fff8", kanji: "風遁",   label: "WIND RELEASE" },
  earth:      { color: "#b08350", core: "#e8d2b0", kanji: "土遁",   label: "EARTH RELEASE" },
  sand:       { color: "#d7a13f", core: "#f2dfa8", kanji: "砂縛",   label: "SAND" },
  shadow:     { color: "#5a4a8a", core: "#9a86d0", kanji: "影",     label: "SHADOW" },
  clone:      { color: "#ef8f3a", core: "#ffd9a8", kanji: "影分身", label: "SHADOW CLONE" },
  summon:     { color: "#c2a35a", core: "#f0e2b8", kanji: "口寄せ", label: "SUMMONING" },
  transform:  { color: "#c9a8e6", core: "#f2e8fa", kanji: "変化",   label: "TRANSFORM" },
  genjutsu:   { color: "#c22a22", core: "#ff8f88", kanji: "幻術",   label: "GENJUTSU" },
  susanoo:    { color: "#7d5fb8", core: "#c8b2f2", kanji: "須佐能乎", label: "SUSANOO" },
  taijutsu:   { color: "#ffc24a", core: "#fff2cc", kanji: "体術",   label: "TAIJUTSU" },
  kamui:      { color: "#8a6ad0", core: "#e0d2ff", kanji: "神威",   label: "KAMUI" },
};

/**
 * Ordered keyword rules — first match wins, so specific names (Amaterasu,
 * Rasenshuriken, Gentle Fist) are tested before broad elements (fire, wind).
 */
const RULES: Rule[] = [
  // --- named Uchiha / dōjutsu techniques ---
  { re: /amaterasu|blaze release|kagutsuchi|black flame/, kind: "amaterasu", kanji: "天照", label: "AMATERASU" },
  { re: /susanoo|susano'o/, kind: "susanoo" },
  { re: /kamui|space[- –]time|dimension/, kind: "kamui" },
  { re: /flying thunder god|hiraishin/, kind: "kamui", color: "#f2c94a", core: "#fff6d0", kanji: "飛雷神", label: "FLYING THUNDER GOD" },
  { re: /tsukuyomi|izanagi|izanami|kotoamatsukami/, kind: "genjutsu", kanji: "月読", label: "TSUKUYOMI" },
  { re: /genjutsu|sharingan|rinnegan|illusion|mind transfer|mind body|temple of nirvana|demonic illusion/, kind: "genjutsu" },

  // --- spiral chakra shapes ---
  { re: /rasenshuriken/, kind: "wind", color: "#7fd4ff", core: "#f0faff", kanji: "螺旋手裏剣", label: "RASENSHURIKEN" },
  { re: /tailed beast ball|bijudama|bijūdama|tailed beast bomb/, kind: "rasengan", color: "#6a3aa8", core: "#e8d0ff", kanji: "尾獣玉", label: "TAILED BEAST BALL" },
  { re: /rasengan|spirali[sz]ing sphere|big ball/, kind: "rasengan" },

  // --- lightning ---
  { re: /chidori|raikiri|lightning blade/, kind: "lightning", kanji: "千鳥", label: "CHIDORI" },
  { re: /black lightning/, kind: "lightning", color: "#5a5a66", core: "#c8c8d8", label: "BLACK LIGHTNING" },
  { re: /kirin/, kind: "lightning", color: "#6fa8ff", kanji: "麒麟", label: "KIRIN" },
  { re: /lightning|raiton|thunder|electric|lariat|shock|volt/, kind: "lightning" },

  // --- fire family (+ explosive / lava sub-styles) ---
  { re: /explosive|explosion|bakuton|c[0-4]\b|detonat/, kind: "fire", color: "#f0dc6a", core: "#fff8d0", kanji: "起爆", label: "EXPLOSIVE" },
  { re: /lava|yoton|quicklime|scorch|shakuton/, kind: "fire", color: "#e8452a", core: "#ffcf6a", kanji: "熔遁", label: "LAVA RELEASE" },
  { re: /fire|katon|fireball|flame|phoenix|dragon flame|ash|burning/, kind: "fire" },

  // --- gentle fist BEFORE wind ("vacuum palm") and taijutsu ---
  { re: /gentle fist|eight trigrams|byakugan|rotation|64 palms|sixty-four|vacuum palm|air palm/, kind: "taijutsu", color: "#b9b3cc", core: "#f0ecff", kanji: "柔拳", label: "GENTLE FIST" },

  // --- ice / water ---
  { re: /ice|hyoton|hyōton|demonic mirror|snow|frost|haku/, kind: "water", color: "#bfe8f0", core: "#ffffff", kanji: "氷遁", label: "ICE RELEASE" },
  { re: /water|suiton|shark|wave|rain|hidden mist|aqua|torrent|whirlpool|coral/, kind: "water" },

  // --- wind ---
  { re: /wind|futon|fūton|scythe|gale|tornado|vacuum|cyclone|air bullet/, kind: "wind" },

  // --- sand ---
  { re: /sand|desert|shukaku|gaara/, kind: "sand" },

  // --- clone BEFORE shadow (shadow clone) ---
  { re: /clone|bunshin/, kind: "clone" },
  { re: /shadow|kagemane|nara|shade/, kind: "shadow" },

  // --- insects / poison ride the shadow (creeping swarm) archetype ---
  { re: /insect|bug|parasit|beetle|kikaichu|poison/, kind: "shadow", color: "#7a9a4a", core: "#c8e0a0", kanji: "虫",  label: "INSECT SWARM" },

  // --- earth family (+ wood / dust sub-styles) ---
  { re: /wood|mokuton|forest|deep forest|tree|root/, kind: "earth", color: "#4f9d54", core: "#c0e8b8", kanji: "木遁", label: "WOOD RELEASE" },
  { re: /dust release|jinton|particle/, kind: "earth", color: "#d8cfc0", core: "#ffffff", kanji: "塵遁", label: "DUST RELEASE" },
  { re: /earth|doton|rock|stone|mud|golem|landslide|mountain|headhunter/, kind: "earth" },

  // --- summoning / puppets / sealing ---
  { re: /puppet|chikamatsu|kugutsu/, kind: "summon", color: "#8a5aa0", core: "#d8b8e8", kanji: "傀儡", label: "PUPPET" },
  { re: /summon|kuchiyose|toad|slug|snake|manda|gamabunta|reaper death|sealing|seal\b|shiki fujin|reincarnation|edo tensei/, kind: "summon" },

  // --- transformation / expansion ---
  { re: /transform|henge|sexy/, kind: "transform" },
  { re: /expansion|multi-size|human boulder|butterfly/, kind: "taijutsu", color: "#c99a5a", core: "#ffe2b0", kanji: "倍化", label: "EXPANSION" },

  // --- medical → glowing green palm orb (rasengan family) ---
  { re: /heal|medical|mystical palm|hundred healings|creation rebirth|chakra scalpel/, kind: "rasengan", color: "#5fd08a", core: "#e0ffe8", kanji: "医療", label: "MEDICAL NINJUTSU" },

  // --- sage / gravity / raw power ---
  { re: /sage|senjutsu|frog kata/, kind: "rasengan", color: "#8fae4f", core: "#f0ffd0", kanji: "仙人", label: "SAGE MODE" },
  { re: /shinra tensei|almighty push|chibaku tensei|banshō|universal pull|gravity/, kind: "kamui", color: "#d5772a", core: "#ffe0b8", kanji: "神羅天征", label: "SHINRA TENSEI" },

  // --- taijutsu catch-alls ---
  { re: /eight gates|inner gates|lotus|leaf hurricane|dynamic entry|taijutsu|strong fist|fist|kick|punch|cherry blossom|strength of a hundred|fang over fang|drunken/, kind: "taijutsu" },
];

/**
 * Map any jutsu name to its visual archetype + palette. `fallbackColor`
 * (usually the character's accent) tints the generic-chakra fallback so an
 * unknown jutsu still matches its caster.
 */
export function classifyJutsu(name: string, fallbackColor?: string): JutsuFxSpec {
  const n = name.toLowerCase();
  for (const r of RULES) {
    if (r.re.test(n)) {
      const d = KIND_DEFAULTS[r.kind];
      return {
        kind: r.kind,
        color: r.color ?? d.color,
        core: r.core ?? d.core,
        kanji: r.kanji ?? d.kanji,
        label: r.label ?? d.label,
      };
    }
  }
  // unknown technique → a raw chakra orb in the caster's colour
  const d = KIND_DEFAULTS.rasengan;
  return {
    kind: "rasengan",
    color: fallbackColor ?? d.color,
    core: "#ffffff",
    kanji: "忍術",
    label: "NINJUTSU",
  };
}
