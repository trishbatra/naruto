import type { VillageType } from "@/components/crests";

export type Village = {
  type: VillageType;
  banner: string;
  name: string;
  jp: string;
  romaji: string;
  nation: string;
  nationJp: string;
  kage: string;
  element: { kanji: string; label: string };
  accent: string;
  blurb: string;
  map: { x: number; y: number; path: string };
  mood: string;
};

export const VILLAGES: Village[] = [
  {
    type: "leaf",
    banner: "LEAF",
    name: "Hidden Leaf",
    jp: "Village Hidden in the Leaves",
    romaji: "Konohagakure",
    nation: "Land of Fire",
    nationJp: "FIRE",
    kage: "Hokage",
    element: { kanji: "F", label: "Fire" },
    accent: "#4f9d54",
    blurb:
      "Strongest of the five great villages and home of Team 7. Its shinobi are bound by the Will of Fire - the belief that the village is one family worth dying for.",
    map: {
      x: 50,
      y: 53,
      path: "M50 27 C63 30 71 41 69 55 C66 70 52 78 38 72 C24 65 20 47 31 36 C36 30 42 27 50 27 Z",
    },
    mood: "Warm forest light, training grounds, and banners moving in the wind.",
  },
  {
    type: "sand",
    banner: "SAND",
    name: "Hidden Sand",
    jp: "Village Hidden in the Sand",
    romaji: "Sunagakure",
    nation: "Land of Wind",
    nationJp: "WIND",
    kage: "Kazekage",
    element: { kanji: "W", label: "Wind" },
    accent: "#d7a13f",
    blurb:
      "A village of puppet masters hidden deep in the desert. Home of Gaara, who rose from feared jinchuriki to the youngest Kazekage in its history.",
    map: {
      x: 24,
      y: 57,
      path: "M17 36 C28 29 39 36 40 50 C42 64 31 77 17 74 C5 72 -2 58 4 47 C7 42 11 39 17 36 Z",
    },
    mood: "Rolling dunes, amber haze, and sand cutting across cloth banners.",
  },
  {
    type: "mist",
    banner: "MIST",
    name: "Hidden Mist",
    jp: "Village Hidden in the Mist",
    romaji: "Kirigakure",
    nation: "Land of Water",
    nationJp: "WATER",
    kage: "Mizukage",
    element: { kanji: "A", label: "Water" },
    accent: "#3fa6a6",
    blurb:
      "Once called the Bloody Mist for its brutal graduation trials. Birthplace of the Seven Ninja Swordsmen and their legendary blades.",
    map: {
      x: 78,
      y: 60,
      path: "M75 36 C88 35 98 46 96 61 C94 74 81 82 70 75 C60 69 58 52 66 43 C69 39 72 37 75 36 Z",
    },
    mood: "Low fog, cold water, and silhouettes appearing before their footsteps.",
  },
  {
    type: "cloud",
    banner: "CLOUD",
    name: "Hidden Cloud",
    jp: "Village Hidden in the Clouds",
    romaji: "Kumogakure",
    nation: "Land of Lightning",
    nationJp: "LIGHTNING",
    kage: "Raikage",
    element: { kanji: "L", label: "Lightning" },
    accent: "#7d88d6",
    blurb:
      "A fortress raised among mountain peaks and thunderheads. A village of raw power, home to Killer B and the ever-charging Raikage.",
    map: {
      x: 67,
      y: 25,
      path: "M63 4 C77 1 89 11 89 27 C89 40 78 49 64 47 C51 45 43 34 46 21 C48 12 54 7 63 4 Z",
    },
    mood: "High cliffs, pressure in the air, and thunder moving behind stone.",
  },
  {
    type: "stone",
    banner: "STONE",
    name: "Hidden Stone",
    jp: "Village Hidden in the Stones",
    romaji: "Iwagakure",
    nation: "Land of Earth",
    nationJp: "EARTH",
    kage: "Tsuchikage",
    element: { kanji: "E", label: "Earth" },
    accent: "#bb8353",
    blurb:
      "A rugged stronghold carved into sheer cliffs. Proud, stubborn and unbreakable - home of Deidara and the diminutive, immovable Tsuchikage.",
    map: {
      x: 37,
      y: 23,
      path: "M31 5 C45 -2 58 9 56 25 C54 40 40 49 26 43 C14 38 10 22 18 12 C21 9 26 6 31 5 Z",
    },
    mood: "Cliff shadows, dust motes, and distant stone cracking loose.",
  },
];
