import { OPERATOR_FOOTAGE } from "../../programming";

const JAILBREAK = {
  super8Police: "/assets/videos/jailbreak/super8-police-4970461.mp4",
  barbedWire: "/assets/videos/jailbreak/barbed-wire-5988813.mp4",
  policeNight: "/assets/videos/jailbreak/police-night-6581005.mp4",
  emergencyBlur: "/assets/videos/jailbreak/emergency-blur-3350820.mp4",
  neonStreet: "/assets/videos/jailbreak-modern/neon-street-29834228.mp4",
  nightWalkTram: "/assets/videos/jailbreak-modern/night-walk-tram-35140500.mp4",
  tunnelPathway: "/assets/videos/jailbreak-modern/tunnel-pathway-36107238.mp4",
};

export const COENGINEERS_NUMBER_05 = {
  id: "coengineers-number-05",
  name: "COENGINEERS NUMBER 5",
  trackId: "superare-jailbreak",
  duration: 108.019,
  shots: [
    { start: 0, end: 6, video: JAILBREAK.neonStreet, label: "neon street open", x: 0, y: -1, zoom: 1.2, offset: 0 },
    { start: 6, end: 12, video: JAILBREAK.nightWalkTram, label: "night walk 01", x: -1, y: 0, zoom: 1.18, offset: 4 },
    { start: 12, end: 18, video: JAILBREAK.tunnelPathway, label: "tunnel signal 01", x: 1, y: 0, zoom: 1.24, offset: 1 },
    { start: 18, end: 24, video: OPERATOR_FOOTAGE[1], label: "operator escape 01", x: -1, y: 1, zoom: 1.26, offset: 3 },
    { start: 24, end: 30, video: JAILBREAK.neonStreet, label: "neon street 02", x: 2, y: 0, zoom: 1.28, offset: 2 },
    { start: 30, end: 36, video: "/assets/videos/fast/times-square.mp4", label: "city run 01", x: -2, y: 0, zoom: 1.24, offset: 5 },
    { start: 36, end: 42, video: JAILBREAK.nightWalkTram, label: "tram cut 01", x: 1, y: -1, zoom: 1.2, offset: 14 },
    { start: 42, end: 48, video: OPERATOR_FOOTAGE[4], label: "operator escape 02", x: 0, y: -1, zoom: 1.27, offset: 7 },
    { start: 48, end: 54, video: JAILBREAK.emergencyBlur, label: "alarm flash 01", x: -1, y: 0, zoom: 1.34, offset: 3 },
    { start: 54, end: 60, video: "/assets/videos/fast/demolition.mp4", label: "break frame 01", x: 1, y: 0, zoom: 1.28, offset: 8 },
    { start: 60, end: 66, video: JAILBREAK.tunnelPathway, label: "tunnel signal 02", x: -2, y: 0, zoom: 1.3, offset: 4 },
    { start: 66, end: 73, video: JAILBREAK.nightWalkTram, label: "night walk 02", x: 2, y: 0, zoom: 1.22, offset: 24 },
    { start: 73, end: 79, video: OPERATOR_FOOTAGE[0], label: "operator escape 03", x: -1, y: 1, zoom: 1.28, offset: 10 },
    { start: 79, end: 85, video: JAILBREAK.neonStreet, label: "neon street 03", x: 1, y: 0, zoom: 1.25, offset: 1 },
    { start: 85, end: 92, video: JAILBREAK.tunnelPathway, label: "tunnel signal 03", x: 0, y: 0, zoom: 1.34, offset: 0 },
    { start: 92, end: 99, video: JAILBREAK.emergencyBlur, label: "alarm flash 02", x: 2, y: 1, zoom: 1.38, offset: 8 },
    { start: 99, end: 108.019, video: JAILBREAK.nightWalkTram, label: "city exit", x: 0, y: 0, zoom: 1.22, offset: 32 },
  ],
  cues: [
    { start: 1, end: 4, text: "SUPERARE" },
    { start: 20, end: 25, text: "CITY ESCAPE FILE" },
    { start: 45, end: 50, text: "RUN SIGNAL / NO MASTER KEY" },
    { start: 70, end: 75, text: "USER ADDED ROTATION" },
    { start: 96, end: 102, text: "EXIT FOUND OPEN" },
  ],
};
