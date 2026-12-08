import { OPERATOR_FOOTAGE } from "../../programming";

const GOSPEL_RAP = {
  choir: "/assets/videos/gospel/church-choir-8775639.mp4",
  stainedGlass: "/assets/videos/gospel/stained-glass-12350441.mp4",
  crowdHands: "/assets/videos/punk-metal/crowd-hands-34594434.mp4",
  rooftopsNight: "/assets/videos/rise-up/rooftops-night-34799911.mp4",
  neonStreet: "/assets/videos/jailbreak-modern/neon-street-29834228.mp4",
};

export const COENGINEERS_NUMBER_07 = {
  id: "coengineers-number-07",
  name: "COENGINEERS NUMBER 7",
  trackId: "jason-shaw-sunday-spirit-gospel-rap",
  duration: 103.811,
  shots: [
    { start: 0, end: 6, video: GOSPEL_RAP.stainedGlass, label: "rap gospel intro", x: 0, y: 0, zoom: 1.12, offset: 0 },
    { start: 6, end: 14, video: GOSPEL_RAP.choir, label: "hook choir 01", x: -1, y: 0, zoom: 1.14, offset: 2 },
    { start: 14, end: 25, video: GOSPEL_RAP.neonStreet, label: "verse city light 01", x: 1, y: -1, zoom: 1.22, offset: 1 },
    { start: 25, end: 33, video: GOSPEL_RAP.crowdHands, label: "hook hands 01", x: -1, y: 0, zoom: 1.18, offset: 4 },
    { start: 33, end: 43, video: OPERATOR_FOOTAGE[1], label: "operator testimony 01", x: 1, y: 1, zoom: 1.22, offset: 5 },
    { start: 43, end: 56, video: GOSPEL_RAP.rooftopsNight, label: "verse city prayer 02", x: 0, y: 0, zoom: 1.19, offset: 7 },
    { start: 56, end: 66, video: GOSPEL_RAP.choir, label: "hook choir 02", x: 2, y: 0, zoom: 1.15, offset: 9 },
    { start: 66, end: 78, video: GOSPEL_RAP.stainedGlass, label: "light witness", x: -1, y: 0, zoom: 1.24, offset: 5 },
    { start: 78, end: 91, video: GOSPEL_RAP.crowdHands, label: "final hook hands", x: 1, y: -1, zoom: 1.21, offset: 10 },
    { start: 91, end: 103.811, video: GOSPEL_RAP.choir, label: "spread word end", x: 0, y: 0, zoom: 1.16, offset: 13 },
  ],
  cues: [
    { start: 1, end: 5, text: "UMTV GOSPEL RAP" },
    { start: 6, end: 12, text: "JESUS IS MY LORD" },
    { start: 28, end: 34, text: "I WALK BY FAITH" },
    { start: 58, end: 64, text: "I RISE BY GRACE" },
    { start: 86, end: 92, text: "MY SAVIOR" },
    { start: 96, end: 101, text: "SPREAD THE WORD" },
  ],
};
