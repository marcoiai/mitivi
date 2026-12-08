import { OPERATOR_FOOTAGE } from "../../programming";

const GOSPEL = {
  choir: "/assets/videos/gospel/church-choir-8775639.mp4",
  stainedGlass: "/assets/videos/gospel/stained-glass-12350441.mp4",
  crowdHands: "/assets/videos/punk-metal/crowd-hands-34594434.mp4",
  rooftopsNight: "/assets/videos/rise-up/rooftops-night-34799911.mp4",
};

export const COENGINEERS_NUMBER_06 = {
  id: "coengineers-number-06",
  name: "COENGINEERS NUMBER 6",
  trackId: "jason-shaw-sunday-spirit",
  duration: 103.814,
  shots: [
    { start: 0, end: 8, video: GOSPEL.stainedGlass, label: "stained glass open", x: 0, y: 0, zoom: 1.1, offset: 0 },
    { start: 8, end: 17, video: GOSPEL.choir, label: "choir praise 01", x: -1, y: 0, zoom: 1.12, offset: 1 },
    { start: 17, end: 25, video: GOSPEL.crowdHands, label: "hands lifted 01", x: 1, y: -1, zoom: 1.16, offset: 2 },
    { start: 25, end: 33, video: GOSPEL.stainedGlass, label: "light window 01", x: 0, y: 0, zoom: 1.18, offset: 3 },
    { start: 33, end: 41, video: GOSPEL.choir, label: "choir praise 02", x: 2, y: 0, zoom: 1.14, offset: 5 },
    { start: 41, end: 49, video: OPERATOR_FOOTAGE[3], label: "operator witness 01", x: -1, y: 1, zoom: 1.18, offset: 6 },
    { start: 49, end: 58, video: GOSPEL.rooftopsNight, label: "city prayer 01", x: 1, y: 0, zoom: 1.18, offset: 7 },
    { start: 58, end: 66, video: GOSPEL.crowdHands, label: "hands lifted 02", x: -2, y: 0, zoom: 1.2, offset: 4 },
    { start: 66, end: 75, video: GOSPEL.choir, label: "choir praise 03", x: 0, y: -1, zoom: 1.16, offset: 9 },
    { start: 75, end: 83, video: GOSPEL.stainedGlass, label: "light window 02", x: 1, y: 0, zoom: 1.2, offset: 6 },
    { start: 83, end: 92, video: OPERATOR_FOOTAGE[1], label: "operator witness 02", x: 0, y: 1, zoom: 1.22, offset: 8 },
    { start: 92, end: 103.814, video: GOSPEL.choir, label: "choir praise end", x: -1, y: 0, zoom: 1.13, offset: 12 },
  ],
  cues: [
    { start: 2, end: 7, text: "GOSPEL" },
    { start: 23, end: 29, text: "JESUS IS MY LORD" },
    { start: 47, end: 53, text: "SUNDAY SPIRIT" },
    { start: 70, end: 77, text: "MY SAVIOR" },
    { start: 84, end: 91, text: "SPREAD THE WORD" },
    { start: 94, end: 100, text: "UMTV GOSPEL SIGNAL" },
  ],
};
