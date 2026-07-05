export type DetailedInfo = {
  id: string;
  name: string;
  images: string[];
  debut: {
    manga?: string;
    anime?: string;
    novel?: string;
    movie?: string;
    game?: string;
    ova?: string;
    appearsIn?: string;
  };
  family?: Record<string, string>;
  jutsu?: string[];
  natureType?: string[];
  personal: {
    birthdate?: string;
    sex?: string;
    age?: Record<string, string>;
    height?: Record<string, string>;
    weight?: Record<string, string>;
    bloodType?: string;
    kekkeiGenkai?: string | string[];
    classification?: string | string[];
    tailedBeast?: string;
    occupation?: string | string[];
    affiliation?: string | string[];
    team?: string | string[];
    clan?: string | string[];
    titles?: string[];
    species?: string;
  };
  rank?: {
    ninjaRank?: Record<string, string>;
    ninjaRegistration?: string;
  };
  tools?: string[];
  uniqueTraits?: string[];
  voiceActors?: {
    japanese?: string | string[];
    english?: string | string[];
  };
};

export const CHARACTER_DETAILS: Record<string, DetailedInfo> = {
  naruto: {
    id: "naruto",
    name: "Naruto Uzumaki",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/d/d6/Naruto_Part_I.png",
      "https://static.wikia.nocookie.net/naruto/images/7/7d/Naruto_Part_II.png"
    ],
    debut: {
      manga: "Naruto Chapter #1",
      anime: "Naruto Episode #1",
      novel: "Naruto: Innocent Heart, Demonic Blood",
      movie: "Naruto the Movie: Ninja Clash in the Land of Snow",
      game: "Naruto: Konoha Ninpōchō",
      ova: "Find the Four-Leaf Red Clover!",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Minato Namikaze",
      mother: "Kushina Uzumaki",
      son: "Boruto Uzumaki",
      daughter: "Himawari Uzumaki",
      wife: "Hinata Uzumaki",
      "adoptive son": "Kawaki",
      godfather: "Jiraiya"
    },
    jutsu: [
      "Baryon Mode", "Rasengan", "Wind Release: Rasenshuriken", "Multiple Shadow Clone Technique", "Sage Mode", "Nine-Tails Chakra Mode", "Tailed Beast Ball"
    ],
    natureType: [
      "Wind Release (Affinity)", "Lightning Release", "Earth Release", "Water Release", "Fire Release", "Lava Release", "Magnet Release", "Boil Release", "Yin Release", "Yang Release", "Yin–Yang Release"
    ],
    personal: {
      birthdate: "October 10",
      sex: "Male",
      age: { "Part I": "12–13", "Part II": "15–17", "Academy Graduate": "12" },
      height: { "Part I": "145.3cm - 147.5cm", "Part II": "166cm", "Blank Period": "180cm" },
      weight: { "Part I": "40.1kg - 40.6kg", "Part II": "50.9kg" },
      bloodType: "B",
      kekkeiGenkai: ["Lava Release", "Magnet Release", "Boil Release"],
      classification: ["Jinchūriki", "Sage", "Sensor Type"],
      tailedBeast: "Kurama (and other Tailed Beasts)",
      occupation: ["Hokage"],
      affiliation: ["Konohagakure", "Mount Myōboku"],
      team: ["Team Kakashi", "Sasuke Recovery Team", "Konoha 11"],
      clan: ["Uzumaki"]
    },
    voiceActors: {
      japanese: "Junko Takeuchi",
      english: "Maile Flanagan"
    }
  },
  sasuke: {
    id: "sasuke",
    name: "Sasuke Uchiha",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/2/21/Sasuke_Part_1.png",
      "https://static.wikia.nocookie.net/naruto/images/1/13/Sasuke_Part_2.png"
    ],
    debut: {
      manga: "Naruto Chapter #3",
      anime: "Naruto Episode #1",
      novel: "Naruto: Innocent Heart, Demonic Blood",
      movie: "Naruto the Movie: Ninja Clash in the Land of Snow",
      game: "Naruto: Konoha Ninpōchō",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Fugaku Uchiha",
      mother: "Mikoto Uchiha",
      brother: "Itachi Uchiha",
      daughter: "Sarada Uchiha",
      wife: "Sakura Uchiha"
    },
    jutsu: [
      "Chidori", "Amaterasu", "Susanoo", "Kirin", "Kagutsuchi", "Chibaku Tensei", "Amenotejikara"
    ],
    natureType: [
      "Lightning Release (Affinity)", "Fire Release", "Wind Release", "Earth Release", "Water Release", "Yin Release"
    ],
    personal: {
      birthdate: "July 23",
      sex: "Male",
      age: { "Part I": "12–13", "Part II": "16–17", "Academy Graduate": "12" },
      height: { "Part I": "150.8cm - 153.2cm", "Part II": "168cm", "Blank Period": "182cm" },
      weight: { "Part I": "42.2kg - 43.5kg", "Part II": "52.2kg" },
      bloodType: "AB",
      kekkeiGenkai: ["Sharingan", "Eternal Mangekyō Sharingan", "Rinnegan"],
      classification: "Missing-nin",
      occupation: "Head of the Uchiha Clan / Supporting Kage",
      affiliation: ["Konohagakure", "Otogakure", "Ryūchi Cave", "Akatsuki"],
      team: ["Team Kakashi", "Sound Four", "Taka"],
      clan: ["Uchiha"]
    },
    voiceActors: {
      japanese: "Noriaki Sugiyama",
      english: "Yuri Lowenthal"
    }
  },
  madara: {
    id: "madara",
    name: "Madara Uchiha",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/f/fd/Madara.png"
    ],
    debut: {
      manga: "Naruto Chapter #370",
      anime: "Naruto Shippūden Episode #130",
      movie: "The Last: Naruto the Movie",
      game: "Naruto Shippūden: Ultimate Ninja Storm 2",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Tajima Uchiha",
      brother: "Izuna Uchiha"
    },
    jutsu: [
      "Infinite Tsukuyomi", "Tengai Shinsei", "Susanoo", "Limbo: Border Jail", "Wood Release Secret Technique: Nativity of a World of Trees", "Yasaka Magatama"
    ],
    natureType: [
      "Fire Release", "Wind Release", "Lightning Release", "Earth Release", "Water Release", "Wood Release", "Storm Release", "Yin Release", "Yang Release", "Yin–Yang Release"
    ],
    personal: {
      birthdate: "December 24",
      sex: "Male",
      age: { "Part II": "Deceased" },
      height: { "Part II": "179cm" },
      weight: { "Part II": "71.3kg" },
      bloodType: "O",
      kekkeiGenkai: ["Sharingan", "Eternal Mangekyō Sharingan", "Rinnegan", "Wood Release", "Storm Release"],
      classification: ["Jinchūriki", "Missing-nin", "Sensor Type", "Sage"],
      tailedBeast: "Ten-Tails",
      occupation: ["Co-founder of Konohagakure", "Head of the Uchiha clan (Former)"],
      affiliation: ["Konohagakure", "Akatsuki"],
      clan: ["Uchiha"]
    },
    voiceActors: {
      japanese: "Naoya Uchida",
      english: "Neil Kaplan"
    }
  },
  kakashi: {
    id: "kakashi",
    name: "Kakashi Hatake",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/2/27/Kakashi_Hatake.png"
    ],
    debut: {
      manga: "Naruto Chapter #3",
      anime: "Naruto Episode #3",
      movie: "Naruto the Movie: Ninja Clash in the Land of Snow",
      game: "Naruto: Konoha Ninpōchō",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Sakumo Hatake"
    },
    jutsu: [
      "Chidori / Lightning Cutter", "Lightning Release: Purple Electricity", "Kamui", "Rasengan", "Water Release: Water Dragon Bullet", "Earth Release: Earth-Style Wall"
    ],
    natureType: [
      "Lightning Release (Affinity)", "Earth Release", "Water Release", "Fire Release", "Wind Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "September 15",
      sex: "Male",
      age: { "Part I": "26–27", "Part II": "29–31" },
      height: { "Part I": "181cm" },
      weight: { "Part I": "67.5kg" },
      bloodType: "O",
      kekkeiGenkai: ["Sharingan", "Mangekyō Sharingan"],
      classification: "Sage / Kage candidate",
      occupation: ["Anbu Captain (Former)", "Hokage"],
      affiliation: ["Konohagakure", "Allied Shinobi Forces"],
      team: ["Team Minato", "Team Kakashi", "Third Division"],
      clan: ["Hatake"]
    },
    voiceActors: {
      japanese: "Kazuhiko Inoue",
      english: "Dave Wittenberg"
    }
  },
  orochimaru: {
    id: "orochimaru",
    name: "Orochimaru",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/1/14/Orochimaru_Infobox.png"
    ],
    debut: {
      manga: "Naruto Chapter #45",
      anime: "Naruto Episode #27",
      movie: "Naruto Shippūden the Movie: Bonds",
      game: "Naruto: Ninja Council",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      "clone/son": "Mitsuki"
    },
    jutsu: [
      "Eight Branches Technique", "Formation of Ten Thousand Snakes", "Living Corpse Reincarnation", "Summoning: Impure World Reincarnation", "Summoning: Triple Rashōmon"
    ],
    natureType: [
      "Wind Release", "Lightning Release", "Earth Release", "Water Release", "Fire Release", "Wood Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "October 27",
      sex: "Various (Gender-fluid)",
      age: { "Part I": "50–51", "Part II": "54" },
      height: { "Part I": "179.4cm - 172cm", "Part II": "172cm" },
      weight: { "Part I": "63.9kg - 57.3kg" },
      bloodType: "B",
      kekkeiGenkai: ["Wood Release", "Jūgo's Clan's Kekkei Genkai", "Sakon and Ukon's Kekkei Genkai", "Shikotsumyaku"],
      classification: ["Missing-nin", "S-rank", "Sannin"],
      occupation: ["Founder and Leader of Otogakure", "Scientist"],
      affiliation: ["Konohagakure", "Root", "Akatsuki", "Otogakure"],
      team: ["Team Hiruzen", "Team Orochimaru"]
    },
    voiceActors: {
      japanese: "Kujira",
      english: "Steven Blum"
    }
  },
  obito: {
    id: "obito",
    name: "Obito Uchiha",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/4/4a/Obito_Uchiha.png"
    ],
    debut: {
      manga: "Naruto Chapter #239",
      anime: "Naruto Shippūden Episode #32",
      movie: "Road to Ninja: Naruto the Movie",
      game: "Naruto Shippūden: Ultimate Ninja Heroes 3",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      "grandmother": "Obito's Grandmother"
    },
    jutsu: [
      "Kamui", "Fire Release: Blast Wave Wild Dance", "Izanagi", "Wood Release: Cutting Technique", "Tailed Beast Ball"
    ],
    natureType: [
      "Fire Release", "Wind Release", "Lightning Release", "Earth Release", "Water Release", "Wood Release", "Yin Release", "Yang Release", "Yin–Yang Release"
    ],
    personal: {
      birthdate: "February 10",
      sex: "Male",
      age: { "Part I": "13", "Part II": "31" },
      height: { "Part I": "154.2cm", "Part II": "175cm - 182cm" },
      weight: { "Part I": "44.5kg", "Part II": "55.9kg - 70.3kg" },
      bloodType: "O",
      kekkeiGenkai: ["Sharingan", "Mangekyō Sharingan", "Rinnegan", "Wood Release"],
      classification: ["Jinchūriki", "Missing-nin", "S-rank", "Sensor Type"],
      tailedBeast: "Ten-Tails",
      occupation: ["Leader of Akatsuki", "Secret Leader of Kirigakure"],
      affiliation: ["Konohagakure", "Akatsuki", "Kirigakure"],
      team: ["Team Minato"]
    },
    voiceActors: {
      japanese: "Wataru Takagi",
      english: "Michael Yurchak"
    }
  },
  gaara: {
    id: "gaara",
    name: "Gaara",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/2/20/Gaara_in_Part_I.png"
    ],
    debut: {
      manga: "Naruto Chapter #35",
      anime: "Naruto Episode #20",
      movie: "Naruto the Movie: Legend of the Stone of Gelel",
      game: "Naruto: Ninja Council",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Rasa",
      mother: "Karura",
      brother: "Kankurō",
      sister: "Temari",
      nephew: "Shikadai Nara",
      "adoptive son": "Shinki"
    },
    jutsu: [
      "Sand Binding Coffin", "Sand Waterfall Funeral", "Shield of Sand", "Armour of Sand", "Desert Layered Imperial Funeral Seal", "Third Eye"
    ],
    natureType: [
      "Magnet Release (Novel only)", "Wind Release", "Earth Release", "Lightning Release"
    ],
    personal: {
      birthdate: "January 19",
      sex: "Male",
      age: { "Part I": "12–13", "Part II": "15–17" },
      height: { "Part I": "146.1cm - 148.1cm", "Part II": "166.1cm" },
      weight: { "Part I": "39kg - 40.2kg", "Part II": "50.9kg" },
      bloodType: "AB",
      kekkeiGenkai: "Magnet Release (Novel only)",
      classification: ["Jinchūriki", "Sensor Type"],
      tailedBeast: "Shukaku",
      occupation: ["Kazekage", "Fourth Division Commander of Allied Shinobi Forces"],
      affiliation: ["Sunagakure", "Allied Shinobi Forces"],
      team: ["Three Sand Siblings"]
    },
    voiceActors: {
      japanese: "Akira Ishida",
      english: "Liam O'Brien"
    }
  },
  kabuto: {
    id: "kabuto",
    name: "Kabuto Yakushi",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/c/c9/Kabuto_Part_1.png"
    ],
    debut: {
      manga: "Naruto Chapter #39",
      anime: "Naruto Episode #23",
      movie: "Naruto Shippūden the Movie: Bonds",
      game: "Naruto: Ultimate Ninja",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      "adoptive mother": "Nonō Yakushi",
      "adoptive sons": "Shin Uchiha",
      "adoptive brother": "Urushi"
    },
    jutsu: [
      "Mystical Palm Technique", "Chakra Scalpel", "Dead Soul Technique", "Sage Mode", "Sage Art: White Rage Technique", "Sage Art: Inorganic Reincarnation", "Summoning: Impure World Reincarnation"
    ],
    natureType: [
      "Earth Release", "Water Release", "Wind Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "February 29",
      sex: "Male",
      age: { "Part I": "19–20", "Part II": "23–24" },
      height: { "Part I": "176.2cm", "Part II": "177cm" },
      weight: { "Part I": "65kg" },
      bloodType: "AB",
      kekkeiGenkai: ["Jūgo's Clan's Kekkei Genkai", "Sakon and Ukon's Kekkei Genkai", "Shikotsumyaku"],
      classification: ["Medical-nin", "Missing-nin", "Sage"],
      occupation: ["Orochimaru's right-hand man", "Caretaker at the Konoha Orphanage"],
      affiliation: ["Konohagakure", "Root", "Otogakure", "Ryūchi Cave"],
      team: ["Team Kabuto"]
    },
    voiceActors: {
      japanese: "Nobutoshi Canna",
      english: "Henry Dittman"
    }
  },
  jiraiya: {
    id: "jiraiya",
    name: "Jiraiya",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/2/21/Profile_Jiraiya.png"
    ],
    debut: {
      manga: "Naruto Chapter #90",
      anime: "Naruto Episode #52",
      movie: "Naruto the Movie: Ninja Clash in the Land of Snow",
      game: "Naruto: Ultimate Ninja 2",
      appearsIn: "Anime, Manga, Game, Movie"
    },
    family: {
      "godson": "Naruto Uzumaki"
    },
    jutsu: [
      "Rasengan", "Summoning Technique (Toad)", "Sage Mode", "Earth Release: Swamp of the Underworld", "Fire Release: Toad Oil Flame Bullet", "Wild Lion's Mane Technique"
    ],
    natureType: [
      "Fire Release", "Wind Release", "Earth Release", "Water Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "November 11",
      sex: "Male",
      age: { "Part I": "50–51", "Part II": "54" },
      height: { "Part I": "191.2cm" },
      weight: { "Part I": "87.5kg" },
      bloodType: "B",
      classification: ["Sage", "Sannin"],
      occupation: "Writer",
      affiliation: ["Konohagakure", "Mount Myōboku"],
      team: ["Team Hiruzen", "Ame Orphans", "Team Jiraiya"]
    },
    voiceActors: {
      japanese: "Hōchū Ōtsuka",
      english: "David Lodge"
    }
  },
  yamato: {
    id: "yamato",
    name: "Yamato",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/f/f7/Yamato_newshot.png"
    ],
    debut: {
      manga: "Naruto Chapter #284",
      anime: "Naruto Shippūden Episode #34",
      movie: "Naruto Shippūden the Movie: Bonds",
      game: "Naruto Shippūden: Gekitō Ninja Taisen! EX 2",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    jutsu: [
      "Wood Release: Great Forest Technique", "Wood Release: Foo Dog Heads", "Wood Release: Four-Pillar House Technique", "Earth Release: Earth-Style Wall", "Water Release: Waterfall Basin Technique"
    ],
    natureType: [
      "Wood Release", "Earth Release", "Water Release", "Yang Release"
    ],
    personal: {
      birthdate: "August 10",
      sex: "Male",
      age: { "Part II": "26–27", "Academy Graduate": "6" },
      height: { "Part II": "178cm" },
      weight: { "Part II": "58.4kg" },
      bloodType: "A",
      kekkeiGenkai: "Wood Release",
      affiliation: ["Konohagakure", "Root", "Allied Shinobi Forces"],
      team: ["Team Ro", "Team Kakashi", "Eight Man Squad"]
    },
    voiceActors: {
      japanese: "Rikiya Koyama",
      english: "Troy Baker / Matthew Mercer"
    }
  },
  guy: {
    id: "guy",
    name: "Might Guy",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/3/31/Might_Guy.png"
    ],
    debut: {
      manga: "Naruto Chapter #38",
      anime: "Naruto Episode #21",
      movie: "Naruto Shippūden the Movie",
      game: "Naruto: Konoha Ninpōchō",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Might Duy"
    },
    jutsu: [
      "Eight Gates", "Morning Peacock", "Daytime Tiger", "Evening Elephant", "Night Guy", "Dynamic Entry"
    ],
    natureType: [
      "Fire Release", "Lightning Release"
    ],
    personal: {
      birthdate: "January 1",
      sex: "Male",
      age: { "Part I": "26–27", "Part II": "30–31" },
      height: { "Part I": "184cm" },
      weight: { "Part I": "76kg" },
      bloodType: "B",
      affiliation: ["Konohagakure", "Allied Shinobi Forces"],
      team: ["Team Chōza", "Team Guy", "Third Division"]
    },
    voiceActors: {
      japanese: "Masashi Ebara",
      english: "Skip Stellrecht"
    }
  },
  konohamaru: {
    id: "konohamaru",
    name: "Konohamaru Sarutobi",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/3/37/Konohamaru_Sarutobi.png"
    ],
    debut: {
      manga: "Naruto Chapter #2",
      anime: "Naruto Episode #2",
      movie: "Naruto the Movie: Blood Prison",
      game: "Naruto: Konoha Ninpōchō",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      grandfather: "Hiruzen Sarutobi",
      grandmother: "Biwako Sarutobi",
      uncle: "Asuma Sarutobi",
      cousin: "Mirai Sarutobi"
    },
    jutsu: [
      "Rasengan", "Fire Release: Fire Dragon Bullet", "Sexy Technique", "Shadow Clone Technique"
    ],
    natureType: [
      "Fire Release", "Wind Release", "Yang Release"
    ],
    personal: {
      birthdate: "December 30",
      sex: "Male",
      age: { "Part I": "8–9", "Part II": "11–12" },
      height: { "Part I": "128.8cm - 130.6cm", "Part II": "141.1cm", "Gaiden": "177.5cm" },
      weight: { "Part I": "27.8kg - 29.5kg", "Part II": "36.9kg" },
      bloodType: "B",
      occupation: ["Academy Teacher", "Genin Exams Proctor"],
      affiliation: ["Konohagakure"],
      team: ["Team Ebisu", "Team 7"],
      clan: ["Sarutobi"]
    },
    voiceActors: {
      japanese: "Ikue Ōtani / Hidenori Takahashi",
      english: "Colleen Villard / Max Mittelman"
    }
  },
  mitsuki: {
    id: "mitsuki",
    name: "Mitsuki",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/5/5c/Mitsuki.png"
    ],
    debut: {
      manga: "Naruto Chapter #700+1",
      anime: "Boruto Episode #4",
      movie: "Boruto: Naruto the Movie",
      game: "Naruto Shippūden: Ultimate Ninja Storm 4",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      parent: "Orochimaru",
      brother: "Log"
    },
    jutsu: [
      "Soft Physique Modification", "Snake Clone Technique", "Lightning Release: Snake Lightning", "Wind Release: Breakthrough", "Sage Mode"
    ],
    natureType: [
      "Wind Release", "Lightning Release"
    ],
    personal: {
      birthdate: "July 25",
      sex: "Male",
      species: "Synthetic Human",
      height: { "Gaiden": "149cm" },
      kekkeiGenkai: "Jūgo's Clan's Kekkei Genkai",
      classification: ["Medical-nin", "Sage", "Sensor Type"],
      affiliation: ["Otogakure", "Ryūchi Cave", "Konohagakure"],
      team: ["Team 7"]
    },
    voiceActors: {
      japanese: "Ryūichi Kijima",
      english: "Robbie Daymond"
    }
  },
  boruto: {
    id: "boruto",
    name: "Boruto Uzumaki",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/d/de/Boruto_Infobox.png"
    ],
    debut: {
      manga: "Naruto Chapter #700",
      anime: "Boruto Episode #1",
      movie: "The Last: Naruto the Movie",
      game: "Naruto Shippūden: Ultimate Ninja Storm 4",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Naruto Uzumaki",
      mother: "Hinata Hyūga",
      sister: "Himawari Uzumaki",
      grandfather: "Minato Namikaze",
      "adoptive brother": "Kawaki"
    },
    jutsu: [
      "Vanishing Rasengan", "Shadow Clone Technique", "Boruto Stream", "Wind Release: Gale Palm", "Kāma"
    ],
    natureType: [
      "Lightning Release (Affinity)", "Wind Release", "Water Release"
    ],
    personal: {
      birthdate: "March 27",
      sex: "Male",
      species: "Celestial Being (Otsutsuki hybrid)",
      age: { "Boruto Movie": "12", "Boruto Manga": "16 (Future)" },
      height: { "Boruto Movie": "145cm", "Boruto/Future": "163cm" },
      kekkeiGenkai: "Jōgan",
      classification: "Sensor Type",
      affiliation: ["Konohagakure"],
      team: ["Team 7"],
      clan: ["Uzumaki", "Hyūga Clan"]
    },
    voiceActors: {
      japanese: "Yūko Sanpei",
      english: "Amanda Celine Miller"
    }
  },
  itachi: {
    id: "itachi",
    name: "Itachi Uchiha",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/b/bb/Itachi.png"
    ],
    debut: {
      manga: "Naruto Chapter #139",
      anime: "Naruto Episode #80",
      movie: "Road to Ninja: Naruto the Movie",
      game: "Naruto: Ultimate Ninja 2",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Fugaku Uchiha",
      mother: "Mikoto Uchiha",
      brother: "Sasuke Uchiha",
      niece: "Sarada Uchiha"
    },
    jutsu: [
      "Tsukuyomi", "Amaterasu", "Susanoo (Totsuka Blade & Yata Mirror)", "Izanami", "Clone Great Explosion", "Fire Release: Great Fireball Technique"
    ],
    natureType: [
      "Fire Release", "Wind Release", "Water Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "June 9",
      sex: "Male",
      age: { "Part I": "17–18", "Part II": "21" },
      height: { "Part I": "175.2cm", "Part II": "178cm" },
      weight: { "Part I": "57.1kg", "Part II": "58kg" },
      bloodType: "AB",
      kekkeiGenkai: ["Sharingan", "Mangekyō Sharingan"],
      classification: ["S-rank", "Missing-nin"],
      occupation: "Anbu Captain (Former)",
      affiliation: ["Konohagakure", "Akatsuki"],
      team: ["Team 2", "Team Ro"],
      clan: ["Uchiha"]
    },
    voiceActors: {
      japanese: "Hideo Ishikawa",
      english: "Crispin Freeman"
    }
  },
  hashirama: {
    id: "hashirama",
    name: "Hashirama Senju",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/7/7e/Hashirama_Senju.png"
    ],
    debut: {
      manga: "Naruto Chapter #118",
      anime: "Naruto Episode #69",
      game: "Naruto: Ultimate Ninja",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      father: "Butsuma Senju",
      brother: "Tobirama Senju",
      wife: "Mito Uzumaki",
      granddaughter: "Tsunade"
    },
    jutsu: [
      "Wood Release Secret Technique: Nativity of a World of Trees", "Sage Art Wood Release: True Several Thousand Hands", "Sage Mode", "Wood Release: Wood Dragon Technique"
    ],
    natureType: [
      "Wood Release", "Earth Release", "Water Release", "Fire Release", "Wind Release", "Lightning Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "October 23",
      sex: "Male",
      age: { "Part II": "Deceased" },
      height: { "Part II": "185.1cm" },
      weight: { "Part II": "74kg" },
      bloodType: "B",
      kekkeiGenkai: "Wood Release",
      classification: "Sage",
      occupation: ["Head of the Senju clan", "Hokage"],
      affiliation: ["Konohagakure", "Allied Shinobi Forces"],
      clan: ["Senju"]
    },
    voiceActors: {
      japanese: "Takayuki Sugō",
      english: "Jamieson Price"
    }
  },
  tsunade: {
    id: "tsunade",
    name: "Tsunade",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/b/b3/Tsunade_infobox2.png"
    ],
    debut: {
      manga: "Naruto Chapter #139",
      anime: "Naruto Episode #83",
      movie: "Naruto Shippūden the Movie",
      game: "Naruto: Ultimate Ninja 2",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      grandfather: "Hashirama Senju",
      grandmother: "Mito Uzumaki",
      brother: "Nawaki",
      lover: "Dan Katō"
    },
    jutsu: [
      "Strength of a Hundred Seal", "Creation Rebirth", "Chakra Enhanced Strength", "Mystical Palm Technique", "Summoning Technique (Slug Katsuyu)"
    ],
    natureType: [
      "Lightning Release", "Earth Release", "Water Release", "Fire Release", "Yin Release", "Yang Release"
    ],
    personal: {
      birthdate: "August 2",
      sex: "Female",
      age: { "Part I": "51", "Part II": "54–55" },
      height: { "Part I": "163.1cm", "Part II": "163.1cm" },
      weight: { "Part I": "48.9kg", "Part II": "48.9kg" },
      bloodType: "B",
      classification: ["Medical-nin", "Sannin"],
      occupation: ["Hokage"],
      affiliation: ["Konohagakure", "Shikkotsu Forest", "Allied Shinobi Forces"],
      team: ["Team Hiruzen"],
      clan: ["Senju"]
    },
    voiceActors: {
      japanese: "Masako Katsuki",
      english: "Debi Mae West"
    }
  },
  rocklee: {
    id: "rocklee",
    name: "Rock Lee",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/9/97/Rock_Lee_Part_I.png"
    ],
    debut: {
      manga: "Naruto Chapter #36",
      anime: "Naruto Episode #21",
      movie: "Naruto the Movie: Guardians of the Crescent Moon Kingdom",
      game: "Naruto: Konoha Ninpōchō",
      appearsIn: "Anime, Manga, Novel, Game, Movie"
    },
    family: {
      son: "Metal Lee"
    },
    jutsu: [
      "Eight Gates", "Drunken Fist", "Front Lotus", "Reverse Lotus", "Leaf Great Whirlwind"
    ],
    natureType: [],
    personal: {
      birthdate: "November 27",
      sex: "Male",
      age: { "Part I": "13–14", "Part II": "17" },
      height: { "Part I": "158.5cm - 162.1cm", "Part II": "172cm" },
      weight: { "Part I": "46.6kg - 47.5kg", "Part II": "54.7kg" },
      bloodType: "A",
      occupation: "Chūnin Exams Proctor",
      affiliation: ["Konohagakure", "Allied Shinobi Forces"],
      team: ["Team Guy", "Third Division"]
    },
    voiceActors: {
      japanese: "Yōichi Masukawa",
      english: "Brian Donovan"
    }
  },
  koji: {
    id: "koji",
    name: "Koji Kashin",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/f/f2/Koji.png"
    ],
    debut: {
      manga: "Boruto Chapter #15",
      anime: "Boruto Episode #53",
      game: "Naruto x Boruto: Ninja Voltage",
      appearsIn: "Anime, Manga, Game"
    },
    family: {
      creator: "Amado Sanzu",
      "genetic template": "Jiraiya"
    },
    jutsu: [
      "True Fire of Samadhi", "Rasengan", "Sage Mode", "Earth Release: Swamp of the Underworld", "Fire Release: Big Flame Bullet"
    ],
    natureType: [
      "Fire Release", "Earth Release", "Yin Release"
    ],
    personal: {
      sex: "Male",
      classification: "Sage",
      occupation: "Inner (Former)",
      affiliation: ["Kara", "Mount Myōboku"]
    },
    voiceActors: {
      japanese: "Yūichi Nakamura",
      english: "Kaiji Tang"
    }
  }
};
