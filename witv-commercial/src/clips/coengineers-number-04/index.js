import { OPERATOR_FOOTAGE } from "../../programming";

const RISE_UP = {
  protestNight: "/assets/videos/rise-up/protest-night-4766160.mp4",
  protestUrban: "/assets/videos/rise-up/protest-urban-4766149.mp4",
  rooftopsNight: "/assets/videos/rise-up/rooftops-night-34799911.mp4",
  nightlifeCity: "/assets/videos/rise-up/nightlife-city-2099536.mp4",
};

export const COENGINEERS_NUMBER_04 = {
  id: "coengineers-number-04",
  name: "COENGINEERS NUMBER 4",
  trackId: "nokings-xxx-rise-up",
  duration: 170.622,
  shots: [
    { start: 0, end: 8, video: RISE_UP.rooftopsNight, label: "rooftop open", x: 0, y: 0, zoom: 1.18, offset: 0 },
    { start: 8, end: 17, video: RISE_UP.protestNight, label: "night march 01", x: -1, y: 0, zoom: 1.16, offset: 2 },
    { start: 17, end: 25, video: "/assets/videos/fast/times-square.mp4", label: "city cut 01", x: 1, y: -1, zoom: 1.18, offset: 3 },
    { start: 25, end: 33, video: OPERATOR_FOOTAGE[0], label: "operator rise 01", x: -2, y: 1, zoom: 1.22, offset: 4 },
    { start: 33, end: 42, video: RISE_UP.nightlifeCity, label: "night traffic 01", x: 1, y: 0, zoom: 1.2, offset: 5 },
    { start: 42, end: 51, video: RISE_UP.protestUrban, label: "urban march 01", x: 0, y: 0, zoom: 1.17, offset: 6 },
    { start: 51, end: 59, video: "/assets/videos/fast/dance.mp4", label: "body pulse 01", x: -1, y: 0, zoom: 1.21, offset: 7 },
    { start: 59, end: 67, video: OPERATOR_FOOTAGE[3], label: "operator rise 02", x: 2, y: -1, zoom: 1.24, offset: 8 },
    { start: 67, end: 76, video: RISE_UP.protestNight, label: "night march 02", x: 2, y: 0, zoom: 1.18, offset: 10 },
    { start: 76, end: 84, video: "/assets/videos/fast/demolition.mp4", label: "impact signal 01", x: -1, y: 0, zoom: 1.22, offset: 11 },
    { start: 84, end: 93, video: RISE_UP.nightlifeCity, label: "night traffic 02", x: -2, y: 0, zoom: 1.19, offset: 12 },
    { start: 93, end: 101, video: OPERATOR_FOOTAGE[4], label: "operator rise 03", x: 1, y: 1, zoom: 1.24, offset: 13 },
    { start: 101, end: 110, video: RISE_UP.protestUrban, label: "urban march 02", x: -1, y: 0, zoom: 1.18, offset: 14 },
    { start: 110, end: 119, video: "/assets/videos/fast/acrobats.mp4", label: "air signal 01", x: 0, y: -1, zoom: 1.2, offset: 15 },
    { start: 119, end: 128, video: RISE_UP.rooftopsNight, label: "rooftop return", x: 1, y: 0, zoom: 1.24, offset: 2 },
    { start: 128, end: 137, video: "/assets/videos/fast/parade.mp4", label: "public signal 01", x: -2, y: 0, zoom: 1.19, offset: 16 },
    { start: 137, end: 146, video: RISE_UP.protestNight, label: "night march 03", x: 1, y: -1, zoom: 1.2, offset: 18 },
    { start: 146, end: 154, video: OPERATOR_FOOTAGE[2], label: "operator rise 04", x: 0, y: 0, zoom: 1.25, offset: 19 },
    { start: 154, end: 162, video: RISE_UP.nightlifeCity, label: "night traffic 03", x: 2, y: 0, zoom: 1.22, offset: 6 },
    { start: 162, end: 170.622, video: RISE_UP.protestUrban, label: "urban march end", x: 0, y: 0, zoom: 1.18, offset: 20 },
  ],
  cues: [
    { start: 2, end: 6, text: "NOKINGS XXX" },
    { start: 38, end: 43, text: "USER ADDED ROTATION" },
    { start: 79, end: 84, text: "RISE UP / NO PERMISSION ASKED" },
    { start: 121, end: 126, text: "FREE SIGNAL / HUMAN CUT" },
    { start: 156, end: 162, text: "STILL TRANSMITTING" },
  ],
};
