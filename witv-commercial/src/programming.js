export const MUSIC_SOURCE = {
  license: "CC0 / free-use packs documented in public/assets/MUSIC_LICENSE.txt",
};

export const VISUALS = [
  "/assets/videos/fast/acrobats.mp4",
  "/assets/videos/fast/dance.mp4",
  "/assets/videos/fast/cleopatra.mp4",
  "/assets/videos/fast/toy-loop.mp4",
  "/assets/videos/fast/demolition.mp4",
  "/assets/videos/fast/times-square.mp4",
  "/assets/videos/fast/jazz-etude.mp4",
  "/assets/videos/fast/parade.mp4",
];

const PUNK_METAL_VISUALS = [
  "/assets/videos/punk-metal/band-wide-7722450.mp4",
  "/assets/videos/punk-metal/band-vertical-7722619.mp4",
  "/assets/videos/punk-metal/guitar-vertical-9481098.mp4",
  "/assets/videos/punk-metal/crowd-hands-34594434.mp4",
  "/assets/videos/punk-metal/singers-crowd-9005887.mp4",
  "/assets/videos/punk-metal/bar-crowd-6174184.mp4",
];

const RISE_UP_VISUALS = [
  "/assets/videos/rise-up/protest-night-4766160.mp4",
  "/assets/videos/rise-up/protest-urban-4766149.mp4",
  "/assets/videos/rise-up/rooftops-night-34799911.mp4",
  "/assets/videos/rise-up/nightlife-city-2099536.mp4",
];

const JAILBREAK_VISUALS = [
  "/assets/videos/jailbreak-modern/neon-street-29834228.mp4",
  "/assets/videos/jailbreak-modern/night-walk-tram-35140500.mp4",
  "/assets/videos/jailbreak-modern/tunnel-pathway-36107238.mp4",
  "/assets/videos/jailbreak/emergency-blur-3350820.mp4",
  "/assets/videos/jailbreak/police-night-6581005.mp4",
];

const GOSPEL_VISUALS = [
  "/assets/videos/gospel/church-choir-8775639.mp4",
  "/assets/videos/gospel/stained-glass-12350441.mp4",
  "/assets/videos/punk-metal/crowd-hands-34594434.mp4",
  "/assets/videos/rise-up/rooftops-night-34799911.mp4",
];

export const VISUAL_MOOD_POOLS = {
  gospel: [
    ...GOSPEL_VISUALS,
    "/assets/videos/fast/acrobats.mp4",
    "/assets/videos/fast/parade.mp4",
  ],
  morning: [
    "/assets/videos/fast/toy-loop.mp4",
    "/assets/videos/fast/parade.mp4",
    "/assets/videos/fast/acrobats.mp4",
    ...GOSPEL_VISUALS,
    ...RISE_UP_VISUALS,
  ],
  day: [
    "/assets/videos/fast/dance.mp4",
    "/assets/videos/fast/parade.mp4",
    "/assets/videos/fast/times-square.mp4",
    ...RISE_UP_VISUALS,
    ...PUNK_METAL_VISUALS.slice(0, 3),
  ],
  new: [
    ...PUNK_METAL_VISUALS,
    ...RISE_UP_VISUALS,
    ...JAILBREAK_VISUALS.slice(0, 3),
    "/assets/videos/fast/dance.mp4",
  ],
  garage: [
    ...PUNK_METAL_VISUALS,
    ...JAILBREAK_VISUALS,
    "/assets/videos/fast/demolition.mp4",
    "/assets/videos/fast/times-square.mp4",
  ],
  alt: [
    ...PUNK_METAL_VISUALS,
    ...JAILBREAK_VISUALS,
    "/assets/videos/fast/dance.mp4",
    "/assets/videos/fast/jazz-etude.mp4",
    "/assets/videos/fast/cleopatra.mp4",
  ],
  prime: [
    ...RISE_UP_VISUALS,
    ...PUNK_METAL_VISUALS,
    "/assets/videos/fast/dance.mp4",
    "/assets/videos/fast/acrobats.mp4",
    "/assets/videos/fast/times-square.mp4",
  ],
  dark: [
    ...JAILBREAK_VISUALS,
    "/assets/videos/fast/cleopatra.mp4",
    "/assets/videos/fast/demolition.mp4",
    "/assets/videos/fast/jazz-etude.mp4",
  ],
  night: [
    ...JAILBREAK_VISUALS,
    ...RISE_UP_VISUALS,
    "/assets/videos/fast/times-square.mp4",
    "/assets/videos/fast/jazz-etude.mp4",
  ],
  late: [
    ...JAILBREAK_VISUALS,
    "/assets/videos/fast/cleopatra.mp4",
    "/assets/videos/fast/toy-loop.mp4",
    "/assets/videos/fast/jazz-etude.mp4",
  ],
};

export const OPERATOR_FOOTAGE = [
  "/assets/operator-footage/fast/13284743_2160_3840_24fps.mp4",
  "/assets/operator-footage/fast/13979438_2160_3840_30fps.mp4",
  "/assets/operator-footage/fast/14335732_2160_3840_30fps.mp4",
  "/assets/operator-footage/fast/15348553_3840_2160_50fps.mp4",
  "/assets/operator-footage/fast/15537741-hd_1080_1920_30fps.mp4",
];

export const FEATURED_CLIPS = {
  "zane-little-ill-fated-fantasy": {
    duration: 240,
    shots: [
      { start: 0, end: 9, video: "/assets/videos/fast/times-square.mp4", label: "city scan", x: 0, y: 0, zoom: 1.08, offset: 0 },
      { start: 9, end: 18, video: OPERATOR_FOOTAGE[0], label: "operator 01", x: -3, y: 0, zoom: 1.17, offset: 1 },
      { start: 18, end: 29, video: "/assets/videos/fast/dance.mp4", label: "dance relay", x: 1, y: 0, zoom: 1.12, offset: 2 },
      { start: 29, end: 38, video: OPERATOR_FOOTAGE[3], label: "operator 02", x: 0, y: -2, zoom: 1.08, offset: 3 },
      { start: 38, end: 48, video: "/assets/videos/fast/demolition.mp4", label: "impact feed", x: -2, y: 0, zoom: 1.15, offset: 4 },
      { start: 48, end: 58, video: OPERATOR_FOOTAGE[4], label: "operator 03", x: 2, y: 0, zoom: 1.19, offset: 5 },
      { start: 58, end: 70, video: "/assets/videos/fast/acrobats.mp4", label: "air relay", x: 0, y: 1, zoom: 1.14, offset: 6 },
      { start: 70, end: 80, video: OPERATOR_FOOTAGE[1], label: "operator 04", x: -2, y: 0, zoom: 1.18, offset: 7 },
      { start: 80, end: 92, video: "/assets/videos/fast/jazz-etude.mp4", label: "night relay", x: 1, y: -1, zoom: 1.14, offset: 8 },
      { start: 92, end: 102, video: OPERATOR_FOOTAGE[2], label: "operator 05", x: 0, y: 0, zoom: 1.2, offset: 9 },
      { start: 102, end: 112, video: "/assets/videos/fast/parade.mp4", label: "signal exit", x: -1, y: 0, zoom: 1.13, offset: 10 },
      { start: 112, end: 122, video: "/assets/videos/fast/cleopatra.mp4", label: "mirror relay", x: 2, y: 0, zoom: 1.16, offset: 3 },
      { start: 122, end: 132, video: "/assets/videos/fast/toy-loop.mp4", label: "toy signal", x: -1, y: 0, zoom: 1.12, offset: 7 },
      { start: 132, end: 142, video: OPERATOR_FOOTAGE[0], label: "operator return", x: 2, y: -1, zoom: 1.22, offset: 11 },
      { start: 142, end: 153, video: "/assets/videos/fast/dance.mp4", label: "dance return", x: -2, y: 1, zoom: 1.18, offset: 12 },
      { start: 153, end: 163, video: "/assets/videos/fast/demolition.mp4", label: "impact return", x: 1, y: 0, zoom: 1.19, offset: 13 },
      { start: 163, end: 173, video: OPERATOR_FOOTAGE[4], label: "operator 06", x: -1, y: 0, zoom: 1.2, offset: 14 },
      { start: 173, end: 184, video: "/assets/videos/fast/acrobats.mp4", label: "air return", x: 1, y: -1, zoom: 1.17, offset: 15 },
      { start: 184, end: 194, video: OPERATOR_FOOTAGE[1], label: "operator 07", x: 0, y: 1, zoom: 1.2, offset: 16 },
      { start: 194, end: 204, video: "/assets/videos/fast/jazz-etude.mp4", label: "night return", x: -2, y: 0, zoom: 1.16, offset: 17 },
      { start: 204, end: 214, video: OPERATOR_FOOTAGE[2], label: "operator 08", x: 2, y: 0, zoom: 1.2, offset: 18 },
      { start: 214, end: 224, video: "/assets/videos/fast/cleopatra.mp4", label: "mirror end", x: 0, y: -1, zoom: 1.17, offset: 19 },
      { start: 224, end: 232, video: "/assets/videos/fast/toy-loop.mp4", label: "last signal", x: 1, y: 0, zoom: 1.15, offset: 20 },
      { start: 232, end: 240, video: "/assets/videos/fast/times-square.mp4", label: "transmission end", x: 0, y: 0, zoom: 1.14, offset: 21 },
    ],
    cues: [
      { start: 2, end: 7, text: "SIGNAL FOUND" },
      { start: 74, end: 80, text: "NO REPLY REQUIRED" },
      { start: 138, end: 144, text: "HUMAN CAPTURE / MACHINE TRANSMISSION" },
      { start: 216, end: 223, text: "SIGNAL RETAINED" },
    ],
  },
  "superare-jailbreak": {
    duration: 108.019,
    shots: [
      { start: 0, end: 7, video: "/assets/videos/fast/times-square.mp4", label: "city scan", x: 0, y: 0, zoom: 1.08 },
      { start: 7, end: 14, video: OPERATOR_FOOTAGE[0], label: "operator 01", x: -3, y: 0, zoom: 1.17, offset: 1 },
      { start: 14, end: 23, video: "/assets/videos/fast/dance.mp4", label: "dance relay", x: 1, y: 0, zoom: 1.12, offset: 2 },
      { start: 23, end: 30, video: OPERATOR_FOOTAGE[3], label: "operator 02", x: 0, y: -2, zoom: 1.08, offset: 3 },
      { start: 30, end: 40, video: "/assets/videos/fast/demolition.mp4", label: "impact feed", x: -2, y: 0, zoom: 1.15, offset: 4 },
      { start: 40, end: 48, video: OPERATOR_FOOTAGE[4], label: "operator 03", x: 2, y: 0, zoom: 1.19, offset: 5 },
      { start: 48, end: 60, video: "/assets/videos/fast/acrobats.mp4", label: "air relay", x: 0, y: 1, zoom: 1.14, offset: 6 },
      { start: 60, end: 72, video: OPERATOR_FOOTAGE[1], label: "operator 04", x: -2, y: 0, zoom: 1.18, offset: 7 },
      { start: 72, end: 84, video: "/assets/videos/fast/jazz-etude.mp4", label: "night relay", x: 1, y: -1, zoom: 1.14, offset: 8 },
      { start: 84, end: 94, video: OPERATOR_FOOTAGE[2], label: "operator 05", x: 0, y: 0, zoom: 1.2, offset: 9 },
      { start: 94, end: 108.019, video: "/assets/videos/fast/parade.mp4", label: "signal exit", x: -1, y: 0, zoom: 1.13, offset: 10 },
    ],
    cues: [
      { start: 1, end: 5, text: "SIGNAL FOUND" },
      { start: 31, end: 36, text: "HUMAN CAPTURE / MACHINE TRANSMISSION" },
      { start: 85, end: 91, text: "NO REPLY REQUIRED" },
    ],
  },
};

export const TRACKS = [
  {
    id: "jason-shaw-sunday-spirit",
    artist: "JASON SHAW",
    title: "Sunday Spirit",
    album: "AudionautiX Gospel",
    label: "Jesus Vocal UMTV Edit",
    year: "2026",
    mood: "gospel",
    duration: 103.814,
    audio: "/assets/music/gospel/Jason%20Shaw%20-%20Sunday%20Spirit%20(Jesus%20Vocal%20UMTV%20Edit).mp3",
  },
  {
    id: "jason-shaw-sunday-spirit-gospel-rap",
    artist: "JASON SHAW + UMTV",
    title: "Sunday Spirit Gospel Rap",
    album: "AudionautiX Gospel",
    label: "Gospel Rap UMTV Edit",
    year: "2026",
    mood: "gospel",
    duration: 103.811,
    audio: "/assets/music/gospel/Jason%20Shaw%20-%20Sunday%20Spirit%20(Gospel%20Rap%20UMTV%20Edit).mp3",
  },
  {
    id: "gichco-jesus-is-my-lord",
    artist: "GICHCO + UMTV",
    title: "Jesus Is My Lord",
    album: "OpenGameArt Hip-Hop Gospel",
    label: "Fluid Gospel Rap UMTV Edit",
    year: "2026",
    mood: "gospel",
    duration: 113.953,
    audio: "/assets/music/gospel-rap/Gichco%20-%20Jesus%20Is%20My%20Lord%20(Fluid%20Gospel%20Rap%20UMTV%20Edit).mp3",
  },
  {
    id: "doomed",
    artist: "ALEXANDER EHLERS",
    title: "Doomed",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "dark",
    duration: 151.248,
    audio: "/assets/music/Alexander%20Ehlers%20-%20Doomed.mp3",
  },
  {
    id: "flags",
    artist: "ALEXANDER EHLERS",
    title: "Flags",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "day",
    audio: "/assets/music/Alexander%20Ehlers%20-%20Flags.mp3",
  },
  {
    id: "great-mission",
    artist: "ALEXANDER EHLERS",
    title: "Great Mission",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "prime",
    audio: "/assets/music/Alexander%20Ehlers%20-%20Great%20mission.mp3",
  },
  {
    id: "spacetime",
    artist: "ALEXANDER EHLERS",
    title: "Spacetime",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "night",
    audio: "/assets/music/Alexander%20Ehlers%20-%20Spacetime.mp3",
  },
  {
    id: "twists",
    artist: "ALEXANDER EHLERS",
    title: "Twists",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "alt",
    audio: "/assets/music/Alexander%20Ehlers%20-%20Twists.mp3",
  },
  {
    id: "waking-the-devil",
    artist: "ALEXANDER EHLERS",
    title: "Waking The Devil",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "garage",
    audio: "/assets/music/Alexander%20Ehlers%20-%20Waking%20the%20devil.mp3",
  },
  {
    id: "warped",
    artist: "ALEXANDER EHLERS",
    title: "Warped",
    album: "Free Music Pack",
    label: "OpenGameArt Rotation",
    year: "2026",
    mood: "late",
    audio: "/assets/music/Alexander%20Ehlers%20-%20Warped.mp3",
  },
  {
    id: "grasslands",
    artist: "JUHANI JUNKALA",
    title: "Grasslands",
    album: "JRPG Pack 1",
    label: "CC0 Exploration Rotation",
    year: "2026",
    mood: "morning",
    audio: "/assets/music/Exploration1%20-%20Grasslands.ogg",
  },
  { id: "military-base", artist: "JUHANI JUNKALA", title: "Military Base", album: "JRPG Pack 1", label: "CC0 Exploration Rotation", year: "2026", mood: "garage", audio: "/assets/music/Exploration2%20-%20Military%20Base.ogg" },
  { id: "thael-mines", artist: "JUHANI JUNKALA", title: "Tha'el Mines", album: "JRPG Pack 1", label: "CC0 Exploration Rotation", year: "2026", mood: "dark", audio: "/assets/music/Exploration3%20-%20Tha%27el%20Mines.ogg" },
  { id: "prairie-nights", artist: "JUHANI JUNKALA", title: "Prairie Nights", album: "JRPG Pack 1", label: "CC0 Exploration Rotation", year: "2026", mood: "night", audio: "/assets/music/Exploration4%20-%20Prairie%20Nights.ogg" },
  { id: "sneaking-around", artist: "JUHANI JUNKALA", title: "Sneaking Around", album: "JRPG Pack 1", label: "CC0 Exploration Rotation", year: "2026", mood: "late", audio: "/assets/music/Exploration5%20-%20Sneaking%20Around.ogg" },
  { id: "tropical-island", artist: "JUHANI JUNKALA", title: "Tropical Island", album: "JRPG Pack 1", label: "CC0 Exploration Rotation", year: "2026", mood: "day", audio: "/assets/music/Exploration6%20-%20Tropical%20Island.ogg" },
  { id: "home-town", artist: "JUHANI JUNKALA", title: "Home Town", album: "JRPG Pack 2", label: "CC0 Town Rotation", year: "2026", mood: "morning", audio: "/assets/music/Town1%20-%20Home%20Town.ogg" },
  { id: "where-time-stands-still", artist: "JUHANI JUNKALA", title: "Where Time Stands Still", album: "JRPG Pack 2", label: "CC0 Town Rotation", year: "2026", mood: "late", audio: "/assets/music/Town2%20-%20Where%20Time%20Stands%20Still.ogg" },
  { id: "sunshine-coast", artist: "JUHANI JUNKALA", title: "Sunshine Coast", album: "JRPG Pack 2", label: "CC0 Town Rotation", year: "2026", mood: "day", audio: "/assets/music/Town3%20-%20Sunshine%20Coast.ogg" },
  { id: "bazaar", artist: "JUHANI JUNKALA", title: "Bazaar", album: "JRPG Pack 2", label: "CC0 Town Rotation", year: "2026", mood: "new", audio: "/assets/music/Town4%20-%20Bazaar.ogg" },
  { id: "nes-doom", artist: "PHILLIP MILLER", title: "NES Doom", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "dark", audio: "/assets/music/nes_02-doom.wav" },
  { id: "nes-blues", artist: "PHILLIP MILLER", title: "NES Blues", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "alt", audio: "/assets/music/nes_03-blues.wav" },
  { id: "nes-cheery", artist: "PHILLIP MILLER", title: "NES Cheery", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "morning", audio: "/assets/music/nes_03-cheery.wav" },
  { id: "nes-hectic", artist: "PHILLIP MILLER", title: "NES Hectic", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "garage", audio: "/assets/music/nes_05-hectic.wav" },
  { id: "nes-jazz", artist: "PHILLIP MILLER", title: "NES Jazz", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "prime", audio: "/assets/music/nes_07-jazz.wav" },
  { id: "nes-simple", artist: "PHILLIP MILLER", title: "NES Simple", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "new", audio: "/assets/music/nes_07-simple.wav" },
  { id: "nes-soft-then-loud", artist: "PHILLIP MILLER", title: "NES Soft Then Loud", album: "Free NES Music Pack", label: "Free-Use Chiptune Rotation", year: "2026", mood: "alt", audio: "/assets/music/nes_11-soft_then_loud.wav" },
  { id: "zane-little-got-a-feeling", artist: "ZANE LITTLE", title: "Got a Feeling", album: "New Music", label: "User Added Rotation", year: "2026", mood: "day", duration: 199.967, audio: "/assets/music/new-music/Zane%20Little%20-%20Got%20a%20Feeling.mp3" },
  { id: "superare-jailbreak", artist: "SUPERARE", title: "Jailbreak", album: "New Music", label: "User Added Rotation", year: "2026", mood: "garage", duration: 108.019, audio: "/assets/music/new-music/SUPERARE%20-%20Jailbreak.mp3" },
  { id: "superare-love", artist: "SUPERARE", title: "Love", album: "New Music", label: "User Added Rotation", year: "2026", mood: "prime", duration: 172.176, audio: "/assets/music/new-music/SUPERARE%20-%20Love.mp3" },
  { id: "holiznacc0-mutant-club", artist: "HOLIZNA CC0", title: "Mutant Club", album: "New Music", label: "User Added Rotation", year: "2026", mood: "night", duration: 130.668, audio: "/assets/music/new-music/HoliznaCC0%20-%20Mutant%20Club.mp3" },
  { id: "nokings-xxx-rise-up", artist: "NOKINGS XXX", title: "Rise Up", album: "New Music", label: "User Added Rotation", year: "2026", mood: "garage", duration: 170.622, audio: "/assets/music/new-music/NoKings%20XXX%20-%20Rise%20Up%20%28NoKings%20XXX%29.mp3" },
  { id: "zane-little-ill-fated-fantasy", artist: "ZANE LITTLE", title: "Ill-Fated Fantasy", album: "New Music", label: "User Added Rotation", year: "2026", mood: "dark", duration: 240, audio: "/assets/music/new-music/Zane%20Little%20-%20Ill-Fated%20Fantasy%20%28UMTV%204m%20edit%29.mp3" },
  { id: "whats-it-to-ya-punk", artist: "UNKNOWN SIGNAL", title: "WhatsItToYaPunk", album: "New Music", label: "User Added Rotation", year: "2026", mood: "alt", duration: 121.737, audio: "/assets/music/new-music/WhatsItToYaPunk.mp3" },
  { id: "nokings-xxx-sunflower-seed-curse", artist: "NOKINGS XXX", title: "Sunflower Seed Curse", album: "New Music", label: "User Added Rotation", year: "2026", mood: "late", duration: 173.881, audio: "/assets/music/new-music/NoKings%20XXX%20-%20Sunflower%20Seed%20Curse.mp3" },
];

export const BUMPERS = [
  { id: "signal-found", line1: "Signal Found", line2: "Do Not Adjust" },
  { id: "umtv-music-television", line1: "UMTV", line2: "Music Television" },
  { id: "you-are-watching", line1: "You Are Watching", line2: "UndergroundMusic TV" },
  { id: "from-below", line1: "Music Television", line2: "From Below" },
  { id: "new-rotation", line1: "New Rotation", line2: "UndergroundMusic TV" },
  { id: "late-signal", line1: "Late Signal", line2: "Stay Tuned" },
  { id: "want-your-clip", line1: "Adoraria ter seu clipe aqui", line2: "mas nao pode ^ ^" },
];

export const SILENT_BUMPERS = [
  {
    id: "silent-wrong-door",
    title: "UMTV INTERNAL SHORT",
    text: "A porta estava aberta, mas ninguem tinha combinado com a porta.",
    credit: "assembled from free digital material",
    duration: 10,
    video: "/assets/videos/fast/toy-loop.mp4",
    audio: "/assets/music/nes_03-cheery.wav",
  },
  {
    id: "silent-no-proof",
    title: "PUBLIC SERVICE INTERRUPTION",
    text: "Nao temos provas de que esse canal existe.",
    credit: "approved transmission",
    duration: 9,
    video: "/assets/videos/fast/parade.mp4",
    audio: "/assets/music/nes_03-blues.wav",
  },
  {
    id: "silent-please-ignore",
    title: "PLEASE IGNORE",
    text: "Se voce achou normal, avise a equipe imediatamente.",
    credit: "free resources / bad judgment",
    duration: 11,
    video: "/assets/videos/fast/cleopatra.mp4",
    audio: "/assets/music/nes_07-simple.wav",
  },
];

export const BLOCKS = [
  { hour: 0, name: "Late Signal", moods: ["late", "dark", "night"] },
  { hour: 1, name: "Late Signal", moods: ["late", "dark", "alt"] },
  { hour: 2, name: "Static Room", moods: ["night", "late", "dark"] },
  { hour: 3, name: "Static Room", moods: ["night", "late", "new"] },
  { hour: 4, name: "Deep Rotation", moods: ["late", "night", "morning"] },
  { hour: 5, name: "Gospel Signal", moods: ["gospel", "morning", "night"] },
  { hour: 6, name: "Morning Gospel", moods: ["gospel", "morning", "day"] },
  { hour: 7, name: "Morning Underground", moods: ["morning", "alt", "day", "gospel"] },
  { hour: 8, name: "Fresh Cuts", moods: ["new", "alt", "day"] },
  { hour: 9, name: "Fresh Cuts", moods: ["new", "garage", "day"] },
  { hour: 10, name: "Day Videos", moods: ["day", "alt", "new"] },
  { hour: 11, name: "Day Videos", moods: ["day", "garage", "morning"] },
  { hour: 12, name: "Midday Loop", moods: ["day", "alt", "new"] },
  { hour: 13, name: "Midday Loop", moods: ["day", "morning", "alt"] },
  { hour: 14, name: "New Artificial Music", moods: ["new", "alt", "dark"] },
  { hour: 15, name: "New Artificial Music", moods: ["new", "garage", "alt"] },
  { hour: 16, name: "Garage Transmission", moods: ["garage", "alt", "day"] },
  { hour: 17, name: "Garage Transmission", moods: ["garage", "new", "alt"] },
  { hour: 18, name: "Golden Hour", moods: ["prime", "alt", "day", "morning"] },
  { hour: 19, name: "Golden Hour", moods: ["prime", "alt", "new", "day"] },
  { hour: 20, name: "Prime Rotation", moods: ["prime", "new", "alt", "garage"] },
  { hour: 21, name: "Prime Rotation", moods: ["prime", "alt", "garage", "dark"] },
  { hour: 22, name: "After Dark", moods: ["dark", "late", "night"] },
  { hour: 23, name: "After Dark", moods: ["dark", "night", "late"] },
];

const HOUR_DURATION = 3600;
const BUMPER_DURATION = 8;
const FALLBACK_CLIP_DURATION = 180;
const BUMPER_AFTER_CLIPS = 4;

function seededIndex(seed, length) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % length;
}

function tracksForBlock(block) {
  return TRACKS.filter((track) => block.moods.includes(track.mood));
}

export function buildHourSlots(hour) {
  const block = BLOCKS[hour];
  const blockTracks = tracksForBlock(block);
  const slots = [];
  let cursor = 0;
  let clipIndex = 0;
  let bumperIndex = 0;
  let clipsSinceBumper = 0;

  while (cursor < HOUR_DURATION) {
    const remaining = HOUR_DURATION - cursor;
    const shouldRunBumper = clipsSinceBumper >= BUMPER_AFTER_CLIPS && remaining > BUMPER_DURATION + 45;

    if (shouldRunBumper) {
      const silentBumper = bumperIndex === 0 && hour % 2 === 0
        ? SILENT_BUMPERS[seededIndex(`${hour}-silent-bumper`, SILENT_BUMPERS.length)]
        : null;
      const bumper =
        silentBumper ??
        (bumperIndex === 1 && hour % 4 === 0
          ? BUMPERS.find((item) => item.id === "want-your-clip")
          : BUMPERS[seededIndex(`${hour}-${bumperIndex}`, BUMPERS.length)]);
      const duration = Math.min(bumper.duration ?? BUMPER_DURATION, remaining);
      const start = cursor;
      cursor += duration;
      slots.push({ type: "bumper", id: `${hour}-${slots.length}-${bumper.id}`, block, bumper, start, duration });
      bumperIndex += 1;
      clipsSinceBumper = 0;
      continue;
    }

    const track = blockTracks[(hour + clipIndex) % blockTracks.length] ?? TRACKS[(hour + clipIndex) % TRACKS.length];
    const visual = VISUALS[(hour + clipIndex) % VISUALS.length];
    const duration = Math.min(track.duration ?? FALLBACK_CLIP_DURATION, remaining);
    const start = cursor;
    cursor += duration;
    slots.push({ type: "clip", id: `${hour}-${slots.length}-${track.id}`, block, track, visual, start, duration });
    clipIndex += 1;
    clipsSinceBumper += 1;
  }

  return slots;
}

export function getLiveSlot(date = new Date()) {
  const hour = date.getHours();
  const secondsIntoHour = date.getMinutes() * 60 + date.getSeconds() + date.getMilliseconds() / 1000;
  const slots = buildHourSlots(hour);
  const slot = slots.find((item) => secondsIntoHour >= item.start && secondsIntoHour < item.start + item.duration) ?? slots[0];
  const slotIndex = slots.indexOf(slot);
  const slotElapsed = secondsIntoHour - slot.start;
  const nextSlot = slots[slotIndex + 1] ?? buildHourSlots((hour + 1) % 24)[0];

  return {
    hour,
    block: BLOCKS[hour],
    slot,
    nextSlot,
    slotElapsed,
    slotProgress: slotElapsed / slot.duration,
    secondsIntoHour,
  };
}
