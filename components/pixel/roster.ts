import { CharId } from "./sprites";

export type AnimStyle =
  | "energetic"
  | "calm"
  | "float"
  | "flash"
  | "lazy"
  | "shy"
  | "bold"
  | "sway";

export type CharMeta = {
  id: CharId;
  name: string;
  jp: string;
  village: string;
  team:
    | "Team 7"
    | "Sand"
    | "Konoha"
    | "Legends"
    | "Akatsuki"
    | "Mist"
    | "Cloud"
    | "Stone";
  jutsu: string;
  accent: string;
  anim: AnimStyle;
  /** compact display name for tight spots (defaults to first word of name) */
  short?: string;
};

export const ROSTER: CharMeta[] = [
  { id: "naruto", name: "Naruto Uzumaki", jp: "うずまきナルト", village: "Hidden Leaf", team: "Team 7", jutsu: "Rasengan", accent: "#ef8f3a", anim: "energetic" },
  { id: "sasuke", name: "Sasuke Uchiha", jp: "うちはサスケ", village: "Hidden Leaf", team: "Team 7", jutsu: "Chidori", accent: "#6f7bd0", anim: "calm" },
  { id: "sakura", name: "Sakura Haruno", jp: "はるのサクラ", village: "Hidden Leaf", team: "Team 7", jutsu: "Cherry Blossom", accent: "#e884a3", anim: "shy" },
  { id: "kakashi", name: "Kakashi Hatake", jp: "はたけカカシ", village: "Hidden Leaf", team: "Team 7", jutsu: "Lightning Blade", accent: "#8a94a6", anim: "sway" },
  { id: "gaara", name: "Gaara", jp: "我愛羅", village: "Hidden Sand", team: "Sand", jutsu: "Sand Coffin", accent: "#d7a13f", anim: "float" },
  { id: "temari", name: "Temari", jp: "テマリ", village: "Hidden Sand", team: "Sand", jutsu: "Wind Scythe", accent: "#c9b25a", anim: "sway" },
  { id: "hinata", name: "Hinata Hyūga", jp: "日向ヒナタ", village: "Hidden Leaf", team: "Konoha", jutsu: "Gentle Fist", accent: "#b9b3cc", anim: "shy" },
  { id: "rocklee", name: "Rock Lee", jp: "ロック・リー", village: "Hidden Leaf", team: "Konoha", jutsu: "Eight Gates", accent: "#4fae55", anim: "energetic" },
  { id: "shikamaru", name: "Shikamaru Nara", jp: "奈良シカマル", village: "Hidden Leaf", team: "Konoha", jutsu: "Shadow Bind", accent: "#6b7a5a", anim: "lazy" },
  { id: "neji", name: "Neji Hyūga", jp: "日向ネジ", village: "Hidden Leaf", team: "Konoha", jutsu: "Eight Trigrams", accent: "#b3a888", anim: "calm" },
  { id: "ino", name: "Ino Yamanaka", jp: "山中いの", village: "Hidden Leaf", team: "Konoha", jutsu: "Mind Transfer", accent: "#b57fce", anim: "shy" },
  { id: "choji", name: "Chōji Akimichi", jp: "秋道チョウジ", village: "Hidden Leaf", team: "Konoha", jutsu: "Expansion", accent: "#c99a5a", anim: "lazy" },
  { id: "kiba", name: "Kiba Inuzuka", jp: "犬塚キバ", village: "Hidden Leaf", team: "Konoha", jutsu: "Fang Over Fang", accent: "#9a8a70", anim: "energetic" },
  { id: "itachi", name: "Itachi Uchiha", jp: "うちはイタチ", village: "Akatsuki", team: "Akatsuki", jutsu: "Tsukuyomi", accent: "#b0201c", anim: "calm" },
  { id: "jiraiya", name: "Jiraiya", jp: "自来也", village: "Hidden Leaf", team: "Legends", jutsu: "Sage Mode", accent: "#8fae4f", anim: "bold" },
  { id: "tsunade", name: "Tsunade", jp: "綱手", village: "Hidden Leaf", team: "Legends", jutsu: "Hundred Healings", accent: "#7fae6f", anim: "bold" },
  { id: "minato", name: "Minato Namikaze", jp: "波風ミナト", village: "Hidden Leaf", team: "Legends", jutsu: "Flying Thunder God", accent: "#f2c94a", anim: "flash" },
  { id: "pain", name: "Pain", jp: "ペイン", village: "Akatsuki", team: "Akatsuki", jutsu: "Shinra Tensei", accent: "#d5772a", anim: "float" },
  { id: "obito", name: "Obito Uchiha", jp: "うちはオビト", village: "Akatsuki", team: "Akatsuki", jutsu: "Kamui", accent: "#e07a1a", anim: "float" },
  // ---- Sand ----
  { id: "kankuro", name: "Kankurō", jp: "歌舞伎", village: "Hidden Sand", team: "Sand", jutsu: "Puppet Master", accent: "#7a3a8a", anim: "calm" },
  // ---- Hidden Mist ----
  { id: "zabuza", name: "Zabuza Momochi", jp: "桃地再不斬", village: "Hidden Mist", team: "Mist", jutsu: "Silent Killing", accent: "#6a7078", anim: "bold" },
  { id: "haku", name: "Haku", jp: "白", village: "Hidden Mist", team: "Mist", jutsu: "Demonic Ice Mirrors", accent: "#8fae9f", anim: "shy" },
  { id: "mei", name: "Mei Terumī", jp: "照美メイ", village: "Hidden Mist", team: "Mist", jutsu: "Lava & Boil Release", accent: "#3fa6a6", anim: "sway" },
  { id: "kisame", name: "Kisame Hoshigaki", jp: "干柿鬼鮫", village: "Hidden Mist", team: "Akatsuki", jutsu: "Water Shark Bomb", accent: "#4a7fa0", anim: "bold" },
  // ---- Hidden Cloud ----
  { id: "killerb", name: "Killer B", jp: "キラービー", village: "Hidden Cloud", team: "Cloud", jutsu: "Seven Swords Dance", accent: "#c94a2a", anim: "energetic", short: "Killer B" },
  { id: "raikage", name: "A · Fourth Raikage", jp: "四代目雷影", village: "Hidden Cloud", team: "Cloud", jutsu: "Lightning Armour", accent: "#d8b64a", anim: "bold", short: "Raikage A" },
  { id: "darui", name: "Darui", jp: "ダルイ", village: "Hidden Cloud", team: "Cloud", jutsu: "Black Lightning", accent: "#8a8f97", anim: "lazy" },
  // ---- Hidden Stone ----
  { id: "deidara", name: "Deidara", jp: "デイダラ", village: "Hidden Stone", team: "Akatsuki", jutsu: "Explosive Clay", accent: "#f0dc6a", anim: "flash" },
  { id: "onoki", name: "Ōnoki", jp: "大野木", village: "Hidden Stone", team: "Stone", jutsu: "Dust Release", accent: "#d8b64a", anim: "float" },
  { id: "kurotsuchi", name: "Kurotsuchi", jp: "黒ツチ", village: "Hidden Stone", team: "Stone", jutsu: "Lava Quicklime", accent: "#b23b2e", anim: "calm" },
  // ---- Leaf legends & elders ----
  { id: "hashirama", name: "Hashirama Senju", jp: "千手柱間", village: "Hidden Leaf", team: "Legends", jutsu: "Wood Release", accent: "#4f9d54", anim: "bold" },
  { id: "hiruzen", name: "Hiruzen Sarutobi", jp: "猿飛ヒルゼン", village: "Hidden Leaf", team: "Legends", jutsu: "Fire Dragon Flame", accent: "#b23b2e", anim: "calm" },
  { id: "guy", name: "Might Guy", jp: "マイト・ガイ", village: "Hidden Leaf", team: "Konoha", jutsu: "Eight Inner Gates", accent: "#3f8f45", anim: "energetic", short: "Might Guy" },
  // ---- Sand elders ----
  { id: "chiyo", name: "Chiyo", jp: "チヨ", village: "Hidden Sand", team: "Sand", jutsu: "Chikamatsu Puppets", accent: "#8a8478", anim: "calm" },
  { id: "sasori", name: "Sasori", jp: "サソリ", village: "Hidden Sand", team: "Akatsuki", jutsu: "Puppet Mastery", accent: "#c04a30", anim: "calm" },
  { id: "madara", name: "Madara Uchiha", jp: "Madara Uchiha", village: "Hidden Leaf", team: "Legends", jutsu: "Infinite Tsukuyomi", accent: "#b0201c", anim: "bold" },
  { id: "orochimaru", name: "Orochimaru", jp: "Orochimaru", village: "Hidden Leaf", team: "Legends", jutsu: "Impure World Reincarnation", accent: "#7d5fb8", anim: "calm" },
  { id: "kabuto", name: "Kabuto Yakushi", jp: "Kabuto Yakushi", village: "Hidden Leaf", team: "Akatsuki", jutsu: "Inorganic Reincarnation", accent: "#9a4a6a", anim: "shy" },
  { id: "yamato", name: "Yamato", jp: "Yamato", village: "Hidden Leaf", team: "Team 7", jutsu: "Great Forest", accent: "#3f8f45", anim: "calm" },
  { id: "konohamaru", name: "Konohamaru Sarutobi", jp: "Konohamaru", village: "Hidden Leaf", team: "Konoha", jutsu: "Rasengan", accent: "#295da3", anim: "energetic", short: "Konohamaru" },
  { id: "mitsuki", name: "Mitsuki", jp: "Mitsuki", village: "Hidden Leaf", team: "Team 7", jutsu: "Snake Lightning", accent: "#4dc3ff", anim: "calm" },
  { id: "boruto", name: "Boruto Uzumaki", jp: "Boruto Uzumaki", village: "Hidden Leaf", team: "Team 7", jutsu: "Vanishing Rasengan", accent: "#ff66b2", anim: "energetic", short: "Boruto" },
  { id: "koji", name: "Koji Kashin", jp: "Koji Kashin", village: "Hidden Leaf", team: "Legends", jutsu: "True Fire of Samadhi", accent: "#8f201d", anim: "bold" },
];
