import { CharId, Rect, Sprite, SPRITES, getProceduralSprite } from "./sprites";
import { AnimStyle } from "./roster";

function Rects({ rects }: { rects: Rect[] }) {
  return (
    <>
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />
      ))}
    </>
  );
}

function normalizeId(id: string | number): string {
  const s = String(id).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (s.includes("naruto")) return "naruto";
  if (s.includes("sasuke")) return "sasuke";
  if (s.includes("sakura")) return "sakura";
  if (s.includes("kakashi")) return "kakashi";
  if (s.includes("gaara")) return "gaara";
  if (s.includes("temari")) return "temari";
  if (s.includes("hinata")) return "hinata";
  if (s.includes("rocklee") || (s.includes("rock") && s.includes("lee"))) return "rocklee";
  if (s.includes("shikamaru")) return "shikamaru";
  if (s.includes("neji")) return "neji";
  if (s.includes("ino")) return "ino";
  if (s.includes("choji")) return "choji";
  if (s.includes("kiba")) return "kiba";
  if (s.includes("itachi")) return "itachi";
  if (s.includes("jiraiya")) return "jiraiya";
  if (s.includes("tsunade")) return "tsunade";
  if (s.includes("minato")) return "minato";
  if (s.includes("pain")) return "pain";
  if (s.includes("obito")) return "obito";
  if (s.includes("kankuro")) return "kankuro";
  if (s.includes("zabuza")) return "zabuza";
  if (s.includes("haku")) return "haku";
  if (s.includes("mei")) return "mei";
  if (s.includes("kisame")) return "kisame";
  if (s.includes("killerb") || s.includes("killerbee")) return "killerb";
  if (s.includes("raikage")) return "raikage";
  if (s.includes("darui")) return "darui";
  if (s.includes("deidara")) return "deidara";
  if (s.includes("onoki")) return "onoki";
  if (s.includes("kurotsuchi")) return "kurotsuchi";
  if (s.includes("hashirama")) return "hashirama";
  if (s.includes("hiruzen")) return "hiruzen";
  if (s.includes("guy")) return "guy";
  if (s.includes("chiyo")) return "chiyo";
  if (s.includes("sasori")) return "sasori";
  if (s.includes("madara")) return "madara";
  if (s.includes("orochimaru")) return "orochimaru";
  if (s.includes("kabuto")) return "kabuto";
  if (s.includes("yamato")) return "yamato";
  if (s.includes("konohamaru")) return "konohamaru";
  if (s.includes("mitsuki")) return "mitsuki";
  if (s.includes("boruto")) return "boruto";
  if (s.includes("koji")) return "koji";
  return s;
}

/**
 * Renders a pixel sprite with an idle walk-in-place loop:
 * body bobs, arms swing, legs alternate, eyes blink.
 * `active` speeds the loop up (used on hover).
 */
export default function PixelNinja({
  id,
  scale = 12,
  active = false,
  anim = "energetic",
  name = "",
  team = "",
  village = "",
  clan = "",
}: {
  id: string | number;
  scale?: number;
  active?: boolean;
  anim?: AnimStyle;
  name?: string;
  team?: string;
  village?: string;
  clan?: string;
}) {
  const norm = normalizeId(id);
  const s: Sprite = SPRITES[norm as CharId] || getProceduralSprite(name || String(id), team, village, clan);
  const W = 12;
  const H = 17;

  return (
    <svg
      width={W * scale}
      height={H * scale}
      viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges"
      className={`px-sprite v-${anim} ${active ? "px-active" : ""}`}
      style={{ overflow: "visible" }}
      aria-hidden
    >
      {/* ground shadow */}
      <ellipse className="px-shadow" cx={6} cy={16.6} rx={4} ry={0.7} fill="#000" opacity={0.35} />

      <g className="px-behind">
        <Rects rects={s.behind} />
      </g>

      {/* legs (alternate) */}
      <g className="px-legL" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
        <Rects rects={s.legL} />
      </g>
      <g className="px-legR" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
        <Rects rects={s.legR} />
      </g>

      {/* torso */}
      <Rects rects={s.bodyStatic} />

      {/* arms (swing) */}
      <g className="px-armL" style={{ transformBox: "fill-box", transformOrigin: "50% 10%" }}>
        <Rects rects={s.armL} />
      </g>
      <g className="px-armR" style={{ transformBox: "fill-box", transformOrigin: "50% 10%" }}>
        <Rects rects={s.armR} />
      </g>

      {/* head + blinking eyes */}
      <Rects rects={s.headStatic} />
      <g className="px-eye" style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
        <Rects rects={s.eye} />
      </g>
    </svg>
  );
}

