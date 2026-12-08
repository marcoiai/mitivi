import { OPERATOR_FOOTAGE } from "../../programming";

const GOSPEL_HIPHOP = {
  choir: "/assets/videos/gospel/church-choir-8775639.mp4",
  stainedGlass: "/assets/videos/gospel/stained-glass-12350441.mp4",
  crowdHands: "/assets/videos/punk-metal/crowd-hands-34594434.mp4",
  neonStreet: "/assets/videos/jailbreak-modern/neon-street-29834228.mp4",
  tunnel: "/assets/videos/jailbreak-modern/tunnel-pathway-36107238.mp4",
};

export const COENGINEERS_NUMBER_08 = {
  id: "coengineers-number-08",
  name: "COENGINEERS NUMBER 8",
  trackId: "gichco-jesus-is-my-lord",
  duration: 113.953,
  shots: [
    { start: 0, end: 8, video: GOSPEL_HIPHOP.neonStreet, label: "gospel hiphop city open", x: 0, y: -1, zoom: 1.18, offset: 0 },
    { start: 8, end: 16, video: GOSPEL_HIPHOP.choir, label: "hook choir", x: -1, y: 0, zoom: 1.14, offset: 2 },
    { start: 16, end: 28, video: GOSPEL_HIPHOP.tunnel, label: "verse tunnel walk", x: 1, y: 0, zoom: 1.24, offset: 1 },
    { start: 28, end: 39, video: GOSPEL_HIPHOP.crowdHands, label: "faith hands", x: -2, y: 0, zoom: 1.2, offset: 4 },
    { start: 39, end: 50, video: OPERATOR_FOOTAGE[4], label: "operator witness", x: 1, y: 1, zoom: 1.24, offset: 5 },
    { start: 50, end: 62, video: GOSPEL_HIPHOP.stainedGlass, label: "grace window", x: 0, y: 0, zoom: 1.22, offset: 6 },
    { start: 62, end: 74, video: GOSPEL_HIPHOP.neonStreet, label: "city faith", x: 2, y: -1, zoom: 1.26, offset: 2 },
    { start: 74, end: 86, video: GOSPEL_HIPHOP.choir, label: "hook return", x: -1, y: 0, zoom: 1.16, offset: 8 },
    { start: 86, end: 100, video: GOSPEL_HIPHOP.crowdHands, label: "final praise", x: 1, y: 0, zoom: 1.22, offset: 10 },
    { start: 100, end: 113.953, video: GOSPEL_HIPHOP.stainedGlass, label: "word end", x: 0, y: 0, zoom: 1.2, offset: 9 },
  ],
  cues: [
    { start: 2, end: 6, text: "GOSPEL HIP-HOP" },
    { start: 10, end: 15, text: "JESUS IS MY LORD" },
    { start: 24, end: 30, text: "MERCY SET FREE" },
    { start: 42, end: 48, text: "THE WAY FOR ME" },
    { start: 72, end: 78, text: "I RISE BY GRACE" },
    { start: 96, end: 104, text: "SPREAD THE WORD" },
  ],
};
