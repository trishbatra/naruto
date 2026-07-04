// Pixel-art shinobi, authored on a 12-wide × 17-tall grid.
// Each rect is one or more "pixels"; parts are grouped so the renderer can
// animate arms / legs / eyes independently for an idle walk-in-place loop.

export type Rect = { x: number; y: number; w: number; h: number; c: string };

export type Sprite = {
  behind: Rect[];
  bodyStatic: Rect[];
  armL: Rect[];
  armR: Rect[];
  legL: Rect[];
  legR: Rect[];
  headStatic: Rect[];
  eye: Rect[];
};

const px = (x: number, y: number, w: number, h: number, c: string): Rect => ({
  x,
  y,
  w,
  h,
  c,
});

type BodyColors = {
  jacket: string;
  jacketDark: string;
  accent: string;
  skin: string;
  pants: string;
  boots: string;
  zip: string;
};

type Body = Omit<Sprite, "headStatic" | "eye">;

function ninjaBody(p: BodyColors): Body {
  return {
    behind: [],
    bodyStatic: [
      px(5, 6, 2, 1, p.skin),
      px(2, 7, 8, 1, p.accent),
      px(2, 8, 8, 3, p.jacket),
      px(2, 8, 1, 3, p.jacketDark),
      px(9, 8, 1, 3, p.jacketDark),
      px(5, 8, 2, 3, p.zip),
      px(2, 11, 8, 1, p.accent),
    ],
    armL: [px(1, 8, 1, 3, p.jacket), px(1, 11, 1, 1, p.skin)],
    armR: [px(10, 8, 1, 3, p.jacket), px(10, 11, 1, 1, p.skin)],
    legL: [px(3, 12, 2, 3, p.pants), px(3, 15, 2, 1, p.boots)],
    legR: [px(7, 12, 2, 3, p.pants), px(7, 15, 2, 1, p.boots)],
  };
}

function dressBody(p: BodyColors): Body {
  return {
    behind: [],
    bodyStatic: [
      px(5, 6, 2, 1, p.skin),
      px(2, 7, 8, 1, p.accent),
      px(3, 8, 6, 2, p.jacket),
      px(2, 10, 8, 2, p.jacket),
      px(5, 8, 2, 2, p.zip),
    ],
    armL: [px(1, 8, 1, 3, p.jacket), px(1, 11, 1, 1, p.skin)],
    armR: [px(10, 8, 1, 3, p.jacket), px(10, 11, 1, 1, p.skin)],
    legL: [px(3, 12, 2, 2, p.skin), px(3, 14, 2, 1, p.boots)],
    legR: [px(7, 12, 2, 2, p.skin), px(7, 14, 2, 1, p.boots)],
  };
}

// Akatsuki cloak: charcoal with red clouds (kept light enough to read on ink)
function cloakBody(skin = "#ffcf9e"): Body {
  const B = "#2b2d38";
  const BD = "#23252e";
  const cloud = "#c23b30";
  return {
    behind: [],
    bodyStatic: [
      px(5, 6, 2, 1, skin),
      px(2, 7, 8, 1, "#3a2020"),
      px(2, 8, 8, 4, B),
      px(2, 8, 1, 4, BD),
      px(9, 8, 1, 4, BD),
      px(4, 8, 2, 1, cloud),
      px(6, 10, 2, 1, cloud),
      px(2, 11, 8, 1, "#48343a"),
    ],
    armL: [px(1, 8, 1, 4, BD)],
    armR: [px(10, 8, 1, 4, BD)],
    legL: [px(3, 12, 2, 3, B), px(3, 15, 2, 1, "#171820")],
    legR: [px(7, 12, 2, 3, B), px(7, 15, 2, 1, "#171820")],
  };
}

const EYE = "#1b2233";
const SKIN = "#ffcf9e";
const PALE = "#f3ddc9";
const face = (s = SKIN) => px(3, 3, 6, 3, s);
const band = (c = "#24408f") => px(1, 2, 10, 1, c);
const plate = () => px(4, 2, 4, 1, "#cfd8e6");
const spiky = (H: string) => [
  px(3, 0, 6, 1, H),
  px(2, 1, 8, 1, H),
  px(2, 0, 1, 1, H),
  px(9, 0, 1, 1, H),
];
const round = (H: string) => [px(3, 0, 6, 1, H), px(2, 1, 8, 1, H), px(2, 2, 8, 1, H)];
const sideHair = (H: string, len = 2) => [
  px(2, 3, 1, len, H),
  px(9, 3, 1, len, H),
];
const eyes = (c = EYE, l = 4, r = 7) => [px(l, 4, 1, 1, c), px(r, 4, 1, 1, c)];

function assemble(
  body: Body,
  headStatic: Rect[],
  eye: Rect[],
  behind: Rect[] = []
): Sprite {
  return { ...body, behind: [...body.behind, ...behind], headStatic, eye };
}

/* ============================= TEAM 7 ============================= */

const NARUTO_COLORS: BodyColors = {
  jacket: "#ef7d1a",
  jacketDark: "#c9631a",
  accent: "#24408f",
  skin: SKIN,
  pants: "#24408f",
  boots: "#1a2b52",
  zip: "#a24e12",
};

const NARUTO_HEAD: Rect[] = [
  ...spiky("#f4c500"),
  band("#24408f"),
  plate(),
  ...sideHair("#f4c500"),
  face(),
  px(3, 4, 1, 1, "#c98d4b"),
  px(8, 4, 1, 1, "#c98d4b"),
  px(3, 5, 1, 1, "#c98d4b"),
  px(8, 5, 1, 1, "#c98d4b"),
  px(5, 5, 2, 1, "#7c2a20"),
];

const naruto = assemble(ninjaBody(NARUTO_COLORS), NARUTO_HEAD, eyes());

const sasuke = assemble(
  ninjaBody({
    jacket: "#2f5fa8",
    jacketDark: "#1e3a66",
    accent: "#e6e6e6",
    skin: SKIN,
    pants: "#dfe2e6",
    boots: "#2a2a2a",
    zip: "#b23b2e",
  }),
  [
    ...round("#2b2f45"),
    px(1, 2, 1, 1, "#2b2f45"),
    px(10, 1, 1, 2, "#2b2f45"),
    px(2, 0, 1, 1, "#2b2f45"),
    px(9, 0, 1, 1, "#2b2f45"),
    face(),
    ...sideHair("#2b2f45", 3),
    px(3, 3, 1, 1, "#2b2f45"),
    px(8, 3, 1, 1, "#2b2f45"),
  ],
  eyes()
);

const sakura = assemble(
  dressBody({
    jacket: "#c23a52",
    jacketDark: "#8f2439",
    accent: "#8f2439",
    skin: SKIN,
    pants: SKIN,
    boots: "#2a2a2a",
    zip: "#e8c0cb",
  }),
  [
    px(3, 0, 6, 1, "#f0a5c0"),
    px(2, 1, 8, 1, "#f0a5c0"),
    px(2, 2, 8, 1, "#b7343f"),
    px(2, 3, 1, 4, "#f0a5c0"),
    px(9, 3, 1, 4, "#f0a5c0"),
    face(),
    px(3, 3, 1, 1, "#f0a5c0"),
    px(8, 3, 1, 1, "#f0a5c0"),
  ],
  eyes("#3a6b4a")
);

const kakashi = assemble(
  ninjaBody({
    jacket: "#3f6b3f",
    jacketDark: "#2b2e34",
    accent: "#2b2e34",
    skin: SKIN,
    pants: "#2b2e34",
    boots: "#1c1c1c",
    zip: "#2b2e34",
  }),
  [
    px(3, 0, 6, 1, "#b9c0cc"),
    px(2, 1, 7, 1, "#b9c0cc"),
    px(2, 2, 3, 1, "#b9c0cc"),
    px(2, 0, 1, 1, "#b9c0cc"),
    px(4, 0, 1, 1, "#b9c0cc"),
    px(6, 0, 1, 1, "#b9c0cc"),
    band("#24408f"),
    px(3, 2, 3, 1, "#cfd8e6"),
    px(3, 3, 2, 1, "#cfd8e6"),
    face(),
    px(3, 5, 6, 1, "#23262e"),
    px(3, 4, 6, 1, "#23262e"),
  ],
  [px(7, 4, 1, 1, EYE)]
);

/* ============================= SAND ============================== */

const gaara = assemble(
  ninjaBody({
    jacket: "#7a2f34",
    jacketDark: "#5a2126",
    accent: "#3a2a20",
    skin: PALE,
    pants: "#3a2a20",
    boots: "#241a12",
    zip: "#5a2126",
  }),
  [
    ...round("#a3372c"),
    ...sideHair("#a3372c"),
    px(3, 1, 1, 1, "#b0201c"),
    face(PALE),
    px(4, 3, 1, 2, "#5a2a28"),
    px(7, 3, 1, 2, "#5a2a28"),
  ],
  eyes("#2a6a74"),
  [
    px(8, 7, 3, 5, "#b98a4a"),
    px(8, 8, 1, 3, "#7a5a30"),
    px(10, 6, 1, 1, "#7a5a30"),
  ]
);

const temari = assemble(
  ninjaBody({
    jacket: "#2a2f38",
    jacketDark: "#1c2029",
    accent: "#6a5a3a",
    skin: SKIN,
    pants: "#2a2f38",
    boots: "#1c1c1c",
    zip: "#3a4048",
  }),
  [
    px(3, 0, 6, 1, "#e6c96a"),
    px(2, 1, 8, 1, "#e6c96a"),
    // four ponytails
    px(2, 0, 1, 1, "#e6c96a"),
    px(4, 0, 1, 1, "#e6c96a"),
    px(6, 0, 1, 1, "#e6c96a"),
    px(8, 0, 1, 1, "#e6c96a"),
    face(),
  ],
  eyes(),
  [px(9, 6, 2, 5, "#3a3f48"), px(9, 6, 2, 1, "#8a7440")]
);

/* ========================= KONOHA GENIN ========================== */

const hinata = assemble(
  ninjaBody({
    jacket: "#e6dcc2",
    jacketDark: "#c9bd9a",
    accent: "#3a4a6a",
    skin: SKIN,
    pants: "#3a4a6a",
    boots: "#2a2a2a",
    zip: "#c9bd9a",
  }),
  [
    px(3, 0, 6, 1, "#2e3550"),
    px(2, 1, 8, 1, "#2e3550"),
    px(2, 2, 8, 1, "#2e3550"),
    px(2, 3, 1, 4, "#2e3550"),
    px(9, 3, 1, 4, "#2e3550"),
    face(),
    px(3, 3, 1, 1, "#2e3550"),
    px(8, 3, 1, 1, "#2e3550"),
  ],
  eyes("#c9c4dc")
);

const rocklee = assemble(
  ninjaBody({
    jacket: "#2f8f3f",
    jacketDark: "#237030",
    accent: "#c2362a",
    skin: SKIN,
    pants: "#2f8f3f",
    boots: "#c9631a",
    zip: "#237030",
  }),
  [
    px(3, 0, 6, 1, "#161616"),
    px(2, 1, 8, 1, "#161616"),
    px(2, 2, 8, 1, "#161616"),
    px(2, 3, 1, 2, "#161616"),
    px(9, 3, 1, 2, "#161616"),
    face(),
    px(3, 3, 2, 1, "#161616"),
    px(7, 3, 2, 1, "#161616"),
  ],
  eyes()
);

const shikamaru = assemble(
  ninjaBody({
    jacket: "#3f4f3a",
    jacketDark: "#2a331f",
    accent: "#6a6a6a",
    skin: SKIN,
    pants: "#4a4a4a",
    boots: "#2a2a2a",
    zip: "#2a331f",
  }),
  [
    // pineapple ponytail
    px(4, 0, 1, 2, "#1a1a1a"),
    px(6, 0, 1, 2, "#1a1a1a"),
    px(3, 1, 6, 1, "#1a1a1a"),
    px(3, 2, 6, 1, "#1a1a1a"),
    band("#24408f"),
    face(),
  ],
  eyes()
);

const neji = assemble(
  ninjaBody({
    jacket: "#d8cbb0",
    jacketDark: "#b8a988",
    accent: "#4a3626",
    skin: SKIN,
    pants: "#3a2e22",
    boots: "#2a2018",
    zip: "#b8a988",
  }),
  [
    px(3, 0, 6, 1, "#4a3626"),
    px(2, 1, 8, 1, "#4a3626"),
    px(2, 3, 1, 5, "#4a3626"),
    px(9, 3, 1, 5, "#4a3626"),
    band("#2a2a2a"),
    face(),
    px(3, 3, 1, 1, "#4a3626"),
    px(8, 3, 1, 1, "#4a3626"),
  ],
  eyes("#e0dce8")
);

const ino = assemble(
  dressBody({
    jacket: "#7a4a8f",
    jacketDark: "#5a3369",
    accent: "#5a3369",
    skin: SKIN,
    pants: SKIN,
    boots: "#2a2a2a",
    zip: "#c9a6d6",
  }),
  [
    px(3, 0, 6, 1, "#f0dc8a"),
    px(2, 1, 8, 1, "#f0dc8a"),
    px(9, 2, 1, 5, "#f0dc8a"),
    px(2, 3, 1, 1, "#f0dc8a"),
    px(3, 2, 3, 1, "#f0dc8a"),
    face(),
  ],
  [px(7, 4, 1, 1, "#3a6b8a")]
);

const choji = assemble(
  ninjaBody({
    jacket: "#3f6b3f",
    jacketDark: "#2a4a2a",
    accent: "#c2a35a",
    skin: SKIN,
    pants: "#4a4a4a",
    boots: "#2a2a2a",
    zip: "#2a4a2a",
  }),
  [
    ...spiky("#b5642a"),
    band("#24408f"),
    face(),
    px(3, 5, 1, 1, "#d19a5a"),
    px(8, 5, 1, 1, "#d19a5a"),
  ],
  eyes()
);

const kiba = assemble(
  ninjaBody({
    jacket: "#6a6a70",
    jacketDark: "#4a4a50",
    accent: "#3a3a40",
    skin: SKIN,
    pants: "#3a3a40",
    boots: "#2a2a2a",
    zip: "#4a4a50",
  }),
  [
    ...spiky("#6a4a30"),
    px(2, 2, 8, 1, "#6a4a30"),
    band("#24408f"),
    face(),
    px(3, 4, 1, 1, "#b23b2e"),
    px(8, 4, 1, 1, "#b23b2e"),
  ],
  eyes()
);

/* ============================ LEGENDS ============================ */

const itachi = assemble(cloakBody(), [
  px(3, 0, 6, 1, "#1c1e28"),
  px(2, 1, 8, 1, "#1c1e28"),
  px(2, 3, 1, 5, "#1c1e28"),
  px(9, 3, 1, 5, "#1c1e28"),
  band("#24408f"),
  face(),
  px(4, 5, 1, 1, "#6a5a52"),
  px(7, 5, 1, 1, "#6a5a52"),
], eyes("#b0201c"));

const jiraiya = assemble(
  ninjaBody({
    jacket: "#6f8f3f",
    jacketDark: "#557030",
    accent: "#b23b2e",
    skin: SKIN,
    pants: "#3a4a2a",
    boots: "#3a2a1a",
    zip: "#8a3a2a",
  }),
  [
    px(2, 0, 8, 1, "#e8e2d8"),
    px(1, 1, 10, 1, "#e8e2d8"),
    px(1, 3, 1, 5, "#e8e2d8"),
    px(10, 3, 1, 5, "#e8e2d8"),
    px(2, 0, 1, 1, "#e8e2d8"),
    px(9, 0, 1, 1, "#e8e2d8"),
    band("#b23b2e"),
    face(),
    px(4, 5, 1, 1, "#b0201c"),
    px(7, 5, 1, 1, "#b0201c"),
  ],
  eyes()
);

const tsunade = assemble(
  ninjaBody({
    jacket: "#5f7a4f",
    jacketDark: "#47603a",
    accent: "#c2c2c2",
    skin: SKIN,
    pants: "#9a9a9a",
    boots: "#2a2a2a",
    zip: "#47603a",
  }),
  [
    px(3, 0, 6, 1, "#e6d27a"),
    px(2, 1, 8, 1, "#e6d27a"),
    px(2, 3, 1, 5, "#e6d27a"),
    px(9, 3, 1, 5, "#e6d27a"),
    px(5, 2, 2, 1, "#9a6ab0"),
    face(),
  ],
  eyes("#6a4a2a")
);

const minato = assemble(
  ninjaBody({
    jacket: "#e6e0cc",
    jacketDark: "#c9c2a8",
    accent: "#24408f",
    skin: SKIN,
    pants: "#24408f",
    boots: "#1a2b52",
    zip: "#c2362a",
  }),
  [
    ...spiky("#f2c94a"),
    px(1, 1, 10, 1, "#f2c94a"),
    ...sideHair("#f2c94a", 3),
    band("#24408f"),
    plate(),
    face(),
  ],
  eyes("#2f7fd6")
);

const pain = assemble(cloakBody("#c8b8a8"), [
  ...spiky("#d5772a"),
  px(2, 2, 8, 1, "#d5772a"),
  face("#c8b8a8"),
  px(5, 3, 1, 1, "#3a3a3a"),
  px(4, 5, 1, 1, "#3a3a3a"),
  px(7, 5, 1, 1, "#3a3a3a"),
], [px(4, 4, 1, 1, "#9a7ac0"), px(7, 4, 1, 1, "#9a7ac0")]);

const obito = assemble(cloakBody(), [
  px(3, 0, 6, 1, "#161616"),
  px(2, 1, 8, 1, "#161616"),
  px(2, 0, 1, 1, "#161616"),
  px(9, 0, 1, 1, "#161616"),
  // orange spiral mask
  px(3, 2, 6, 4, "#e07a1a"),
  px(4, 2, 4, 1, "#c25e0e"),
  px(5, 3, 2, 1, "#c25e0e"),
  px(4, 4, 1, 1, "#c25e0e"),
  px(6, 5, 2, 1, "#c25e0e"),
], [px(7, 4, 1, 1, "#111")]);

/* ================= OTHER GREAT VILLAGES (Sand/Mist/Cloud/Stone) ==== */

// SAND — Kankurō, the hooded puppeteer with purple war paint
const kankuro = assemble(
  ninjaBody({
    jacket: "#26262e", jacketDark: "#191920", accent: "#5a3a6a",
    skin: SKIN, pants: "#26262e", boots: "#15151a", zip: "#3a2a44",
  }),
  [
    ...round("#17171b"),
    px(2, 0, 1, 1, "#17171b"),
    px(9, 0, 1, 1, "#17171b"),
    face(),
    px(4, 4, 1, 1, "#7a3a8a"),
    px(7, 4, 1, 1, "#7a3a8a"),
    px(4, 5, 4, 1, "#7a3a8a"),
  ],
  eyes()
);

// MIST — Zabuza, Demon of the Hidden Mist (bandaged mask, huge cleaver)
const zabuza = assemble(
  ninjaBody({
    jacket: "#3a4048", jacketDark: "#262a30", accent: "#6a7078",
    skin: SKIN, pants: "#2a2e34", boots: "#1a1a1a", zip: "#4a5058",
  }),
  [
    ...spiky("#141414"),
    px(2, 2, 8, 1, "#141414"),
    face(),
    px(3, 5, 6, 1, "#d6d6cc"),
    px(3, 4, 6, 1, "#d6d6cc"),
  ],
  [px(4, 4, 1, 1, EYE), px(7, 4, 1, 1, EYE)],
  [px(9, 4, 2, 9, "#9aa0a6"), px(9, 4, 1, 9, "#6a7076"), px(9, 3, 2, 1, "#5a4a2a")]
);

// MIST — Haku (long black hair, pale, gentle)
const haku = assemble(
  dressBody({
    jacket: "#6f8f7a", jacketDark: "#537060", accent: "#b7343f",
    skin: PALE, pants: PALE, boots: "#3a2a2a", zip: "#d8c0c8",
  }),
  [
    ...round("#1a1a1a"),
    ...sideHair("#1a1a1a", 4),
    px(4, 0, 1, 1, "#1a1a1a"),
    face(PALE),
  ],
  eyes("#5a3a2a")
);

// MIST — Mei Terumī, Fifth Mizukage (auburn hair, blue dress)
const mei = assemble(
  dressBody({
    jacket: "#2f5a8f", jacketDark: "#22436a", accent: "#c2c2cc",
    skin: SKIN, pants: SKIN, boots: "#2a2a2a", zip: "#8fb0d6",
  }),
  [
    ...round("#7a3a2a"),
    ...sideHair("#7a3a2a", 4),
    px(4, 3, 1, 2, "#7a3a2a"),
    face(),
  ],
  eyes("#3a6b4a")
);

// MIST/AKATSUKI — Kisame (blue shark skin, gills, Samehada)
const kisame = assemble(
  cloakBody("#6a9ab0"),
  [
    ...spiky("#39506e"),
    px(2, 2, 8, 1, "#39506e"),
    face("#6a9ab0"),
    px(3, 5, 1, 1, "#3a5a70"),
    px(8, 5, 1, 1, "#3a5a70"),
    px(4, 5, 1, 1, "#3a5a70"),
    px(7, 5, 1, 1, "#3a5a70"),
  ],
  eyes(EYE, 4, 7),
  [px(9, 3, 2, 10, "#6a5a3a"), px(9, 3, 2, 1, "#8a7440")]
);

// CLOUD — Killer B (dark skin, white hair, red shades, goatee)
const killerb = assemble(
  ninjaBody({
    jacket: "#dcd6c6", jacketDark: "#b8b2a2", accent: "#2a2a30",
    skin: "#6a4a30", pants: "#2a2a30", boots: "#1a1a1a", zip: "#b8b2a2",
  }),
  [
    ...round("#e8e2d8"),
    face("#6a4a30"),
    px(3, 4, 6, 1, "#c23a2a"),
    px(3, 3, 6, 1, "#151515"),
    px(5, 5, 2, 1, "#3a2818"),
  ],
  []
);

// CLOUD — A, Fourth Raikage (muscular, white hair, mustache, gold haori)
const raikage = assemble(
  ninjaBody({
    jacket: "#d8b64a", jacketDark: "#b2923a", accent: "#2a2a2a",
    skin: "#6a4a30", pants: "#e6e0d0", boots: "#2a2a2a", zip: "#b2923a",
  }),
  [
    ...spiky("#e8e2d8"),
    px(1, 1, 10, 1, "#e8e2d8"),
    face("#6a4a30"),
    px(4, 5, 4, 1, "#d8d0c0"),
  ],
  eyes("#e0dce8")
);

// CLOUD — Darui (dark skin, white hair over one eye, black coat)
const darui = assemble(
  ninjaBody({
    jacket: "#26262e", jacketDark: "#191920", accent: "#8a8f97",
    skin: "#7a5230", pants: "#26262e", boots: "#1a1a1a", zip: "#3a3a42",
  }),
  [
    ...round("#e8e2d8"),
    px(2, 3, 2, 4, "#e8e2d8"),
    face("#7a5230"),
  ],
  [px(7, 4, 1, 1, EYE)]
);

// STONE/AKATSUKI — Deidara (blonde ponytail + eye-covering fringe)
const deidara = assemble(
  cloakBody(),
  [
    ...round("#f0dc6a"),
    px(2, 2, 2, 5, "#f0dc6a"),
    face(),
    px(7, 4, 1, 1, "#3a6a8a"),
  ],
  [],
  [px(9, 1, 2, 8, "#f0dc6a"), px(9, 1, 1, 8, "#d8c04a")]
);

// STONE — Ōnoki, Third Tsuchikage (bald dome, grey sides, big nose, stache)
const onoki = assemble(
  ninjaBody({
    jacket: "#d8b64a", jacketDark: "#b2923a", accent: "#b23b2e",
    skin: "#e8b98a", pants: "#c8c2b0", boots: "#3a3a3a", zip: "#b2923a",
  }),
  [
    px(3, 1, 6, 1, "#e8b98a"),
    px(2, 2, 1, 3, "#cfcfcf"),
    px(9, 2, 1, 3, "#cfcfcf"),
    face("#e8b98a"),
    px(5, 4, 2, 2, "#e0a878"),
    px(4, 5, 4, 1, "#cfcfcf"),
  ],
  eyes()
);

// STONE — Kurotsuchi (black bob, pink eyes, red top)
const kurotsuchi = assemble(
  ninjaBody({
    jacket: "#b23b2e", jacketDark: "#8f2a20", accent: "#2a2a2a",
    skin: SKIN, pants: "#2a2a2a", boots: "#1a1a1a", zip: "#8f2a20",
  }),
  [
    ...round("#18181c"),
    ...sideHair("#18181c", 3),
    px(3, 2, 6, 1, "#18181c"),
    face(),
  ],
  eyes("#d86a8a")
);

/* ================= LEAF & SAND ELDERS ============================ */

// LEAF — Hashirama Senju, First Hokage (long dark hair, red armour)
const hashirama = assemble(
  ninjaBody({
    jacket: "#a83226", jacketDark: "#7c241c", accent: "#7c241c",
    skin: SKIN, pants: "#3a3a3a", boots: "#1a1a1a", zip: "#c2452e",
  }),
  [
    ...round("#241f1a"),
    ...sideHair("#241f1a", 3),
    face(),
  ],
  eyes(),
  [px(1, 2, 1, 10, "#241f1a"), px(10, 2, 1, 10, "#241f1a")]
);

// LEAF — Hiruzen Sarutobi, Third Hokage (Hokage hat, grey goatee)
const hiruzen = assemble(
  ninjaBody({
    jacket: "#ece6da", jacketDark: "#cfc8b8", accent: "#b23b2e",
    skin: "#e8b98a", pants: "#ece6da", boots: "#3a2a1a", zip: "#b23b2e",
  }),
  [
    px(4, 0, 4, 1, "#ece6da"),
    px(3, 1, 6, 1, "#ece6da"),
    px(2, 2, 8, 1, "#b23b2e"),
    face("#e8b98a"),
    px(5, 5, 2, 1, "#8a8378"),
  ],
  eyes()
);

// LEAF — Might Guy (bowl cut, mighty eyebrows, green jumpsuit)
const guy = assemble(
  ninjaBody({
    jacket: "#3f8f45", jacketDark: "#2f6b34", accent: "#b23b2e",
    skin: SKIN, pants: "#3f8f45", boots: "#e07a1a", zip: "#2f6b34",
  }),
  [
    ...round("#1d2018"),
    ...sideHair("#1d2018", 1),
    face(),
    px(3, 3, 2, 1, "#1d2018"),
    px(7, 3, 2, 1, "#1d2018"),
    px(5, 5, 2, 1, "#f5f0e0"),
  ],
  eyes()
);

// SAND — Chiyo, honoured puppeteer grandmother (grey bun, dark robe)
const chiyo = assemble(
  dressBody({
    jacket: "#4a4456", jacketDark: "#37323f", accent: "#8a8478",
    skin: "#e8b98a", pants: "#4a4456", boots: "#2a2a2a", zip: "#6a6478",
  }),
  [
    px(4, 0, 4, 1, "#b9b3a8"),
    px(3, 1, 6, 1, "#b9b3a8"),
    px(2, 2, 8, 1, "#b9b3a8"),
    face("#e8b98a"),
    px(4, 5, 1, 1, "#c09068"),
    px(7, 5, 1, 1, "#c09068"),
  ],
  eyes()
);

// SAND/AKATSUKI — Sasori (crimson hair, bored half-lidded eyes)
const sasori = assemble(
  cloakBody(),
  [
    ...round("#c04a30"),
    px(2, 3, 1, 1, "#c04a30"),
    px(9, 3, 1, 1, "#c04a30"),
    face(),
  ],
  eyes("#6a4a2a")
);

/* ==================== PARADE-ONLY SPRITES ======================== */

// Naruto strolling — hands clasped behind his head
const narutostroll = assemble(
  {
    ...ninjaBody(NARUTO_COLORS),
    armL: [
      px(1, 7, 1, 1, "#ef7d1a"),
      px(1, 5, 1, 2, "#ef7d1a"),
      px(1, 4, 1, 1, SKIN),
    ],
    armR: [
      px(10, 7, 1, 1, "#ef7d1a"),
      px(10, 5, 1, 2, "#ef7d1a"),
      px(10, 4, 1, 1, SKIN),
    ],
  },
  NARUTO_HEAD,
  eyes()
);

// Pakkun — Kakashi's ninken pug (lives in the lower half of the grid)
const pakkun = assemble(
  {
    behind: [px(9, 10, 1, 2, "#7a5c46")],
    bodyStatic: [
      px(3, 11, 6, 3, "#8a6a52"),
      px(3, 11, 6, 1, "#31436b"),
    ],
    armL: [],
    armR: [],
    legL: [px(3, 14, 1, 2, "#7a5c46"), px(6, 14, 1, 2, "#7a5c46")],
    legR: [px(5, 14, 1, 2, "#8a6a52"), px(8, 14, 1, 2, "#8a6a52")],
  },
  [
    px(1, 8, 5, 3, "#8a6a52"),
    px(1, 7, 1, 1, "#6a4e3c"),
    px(5, 7, 1, 1, "#6a4e3c"),
    px(1, 11, 5, 1, "#7a5c46"),
    px(2, 10, 3, 1, "#9c7d64"),
  ],
  [px(2, 9, 1, 1, EYE), px(4, 9, 1, 1, EYE)]
);

// Townsfolk girls (for a certain Sannin's "research")
const girlA = assemble(
  dressBody({
    jacket: "#3f8f8a", jacketDark: "#2f6b66", accent: "#e0d8c0",
    skin: SKIN, pants: SKIN, boots: "#7a3a2a", zip: "#e0d8c0",
  }),
  [
    ...round("#6a4a2a"),
    ...sideHair("#6a4a2a", 4),
    face(),
    px(3, 5, 1, 1, "#e88a8a"),
    px(8, 5, 1, 1, "#e88a8a"),
  ],
  eyes("#3a6b4a")
);

const girlB = assemble(
  dressBody({
    jacket: "#9a4a6a", jacketDark: "#7a3652", accent: "#e8c0cb",
    skin: PALE, pants: PALE, boots: "#2a2a2a", zip: "#e8c0cb",
  }),
  [
    px(4, 0, 4, 1, "#241f1a"),
    px(3, 1, 6, 1, "#241f1a"),
    px(2, 2, 8, 1, "#241f1a"),
    ...sideHair("#241f1a", 2),
    face(PALE),
    px(3, 5, 1, 1, "#e88a8a"),
    px(8, 5, 1, 1, "#e88a8a"),
  ],
  eyes()
);

export type CharId =
  | "naruto"
  | "sasuke"
  | "sakura"
  | "kakashi"
  | "gaara"
  | "temari"
  | "hinata"
  | "rocklee"
  | "shikamaru"
  | "neji"
  | "ino"
  | "choji"
  | "kiba"
  | "itachi"
  | "jiraiya"
  | "tsunade"
  | "minato"
  | "pain"
  | "obito"
  | "kankuro"
  | "zabuza"
  | "haku"
  | "mei"
  | "kisame"
  | "killerb"
  | "raikage"
  | "darui"
  | "deidara"
  | "onoki"
  | "kurotsuchi"
  | "hashirama"
  | "hiruzen"
  | "guy"
  | "chiyo"
  | "sasori"
  | "narutostroll"
  | "pakkun"
  | "girlA"
  | "girlB";

export const SPRITES: Record<CharId, Sprite> = {
  naruto,
  sasuke,
  sakura,
  kakashi,
  gaara,
  temari,
  hinata,
  rocklee,
  shikamaru,
  neji,
  ino,
  choji,
  kiba,
  itachi,
  jiraiya,
  tsunade,
  minato,
  pain,
  obito,
  kankuro,
  zabuza,
  haku,
  mei,
  kisame,
  killerb,
  raikage,
  darui,
  deidara,
  onoki,
  kurotsuchi,
  hashirama,
  hiruzen,
  guy,
  chiyo,
  sasori,
  narutostroll,
  pakkun,
  girlA,
  girlB,
};
