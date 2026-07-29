import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { getLiveSlot, MUSIC_SOURCE, TRACKS } from "./programming";
import "./styles.css";

const CLIP_VISUAL_DURATION = 42;
const BUMPER_DURATION = 8;
const PRELOAD_SLOT_COUNT = 1;

const CLIP_SHOTS = [
  { start: 0, end: 6.2, label: "performance", x: 0, y: 0, zoom: 1.05 },
  { start: 6.2, end: 10.9, label: "vocal", x: 1.5, y: -1.5, zoom: 1.08, offset: 1 },
  { start: 10.9, end: 14.8, label: "guitar", x: -2.5, y: 0, zoom: 1.11, offset: 2 },
  { start: 14.8, end: 17.8, label: "signal", x: 1.5, y: 0, zoom: 1.06, offset: 3 },
  { start: 17.8, end: 22.8, label: "chorus", x: -1, y: 0, zoom: 1.12 },
  { start: 22.8, end: 27.2, label: "chorus close", x: -2, y: 1, zoom: 1.16, offset: 4 },
  { start: 27.2, end: 31.4, label: "break", x: 2.5, y: -1, zoom: 1.18, offset: 5 },
  { start: 31.4, end: 35.3, label: "late signal", x: -1.5, y: 0, zoom: 1.09, offset: 6 },
  { start: 35.3, end: 42, label: "final chorus", x: 0, y: 0, zoom: 1.15 },
];

function noise(seed) {
  const x = Math.sin(seed * 997.31) * 43758.5453;
  return x - Math.floor(x);
}

function useLiveClock(running) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!running) return undefined;
    const interval = window.setInterval(() => setNow(new Date()), 250);
    return () => window.clearInterval(interval);
  }, [running]);

  return now;
}

function formatClock(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function findClipShot(clipTime, fallbackImage) {
  const shot = CLIP_SHOTS.find((item) => clipTime >= item.start && clipTime < item.end) ?? CLIP_SHOTS[0];
  return { ...shot, video: shot.video ?? fallbackImage };
}

function getUpcomingAssets(now, live) {
  const assets = [];
  const seen = new Set();
  const cursor = new Date(now);
  cursor.setMilliseconds(cursor.getMilliseconds() + (live.slot.duration - live.slotElapsed) * 1000 + 250);

  for (let index = 0; index < PRELOAD_SLOT_COUNT * 2 && assets.length < PRELOAD_SLOT_COUNT; index += 1) {
    const upcoming = getLiveSlot(cursor).slot;
    if (!seen.has(upcoming.id) && (upcoming.track?.audio || upcoming.visual)) {
      seen.add(upcoming.id);
      assets.push({
        id: upcoming.id,
        audio: upcoming.track?.audio,
        video: upcoming.visual,
      });
    }
    cursor.setMilliseconds(cursor.getMilliseconds() + upcoming.duration * 1000 + 250);
  }

  return assets;
}

function Bumper({ bumper, progress }) {
  return (
    <section className="clip-ident">
      <div className="clip-ident-mark">
        <span className="um">UM</span><span className="tv">TV</span>
      </div>
      <p>{bumper.line1}</p>
      <span className="bumper-line">{bumper.line2}</span>
      <div className="bumper-meter" style={{ transform: `scaleX(${progress})` }} />
    </section>
  );
}

function MusicShot({ slot, clipTime }) {
  const shot = findClipShot(clipTime, slot.visual);
  const videoRef = useRef(null);
  const progress = Math.min(1, Math.max(0, (clipTime - shot.start) / (shot.end - shot.start)));
  const beat = Math.floor(clipTime * 2.4);
  const shake = beat % 4 === 0 ? 0.35 + noise(beat) * 0.5 : 0.12;
  const x = shot.x + Math.sin(clipTime * 1.7) * shake;
  const y = shot.y + Math.cos(clipTime * 1.35) * shake;
  const zoom = shot.zoom + progress * 0.045 + Math.sin(clipTime * 4.8) * 0.004;
  const flash = beat % 16 === 0 && progress < 0.14;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = (clipTime + (shot.offset ?? 0) * 5) % video.duration;
      }
      video.play().catch(() => {});
    };
    if (video.readyState >= 1) sync();
    else video.addEventListener("loadedmetadata", sync, { once: true });
  }, [shot.video]);

  return (
    <section className={`music-shot ${shot.label.replaceAll(" ", "-")}`}>
      <video
        ref={videoRef}
        src={shot.video}
        muted
        loop
        playsInline
        preload="auto"
        style={{ transform: `translate(${x}%, ${y}%) scale(${zoom})` }}
      />
      <div className="shot-grade" />
      {flash ? <div className="beat-flash" /> : null}
    </section>
  );
}

function ChannelBug() {
  return (
    <div className="bug" aria-label="UndergroundMusic TV channel bug">
      <span className="um">UM</span><span className="tv">TV</span>
    </div>
  );
}

function MusicCredits({ slot, clipTime }) {
  const visible = slot.type === "clip" && clipTime < 9;
  const track = slot.track;

  if (!track) return null;

  return (
    <section className={`lower-third ${visible ? "visible" : ""}`} aria-label="Music video credits">
      <div className="witv-mark">
        <span className="um">UM</span><span className="tv">TV</span>
      </div>
      <div className="wise">UndergroundMusic TV</div>
      <div className="credit-card">
        <span className="artist">{track.artist}</span>
        <span className="song">&ldquo;{track.title}&rdquo;</span>
        <span className="meta">
          {track.album} · {track.label} · {track.year}
        </span>
      </div>
    </section>
  );
}

function BlockTag({ live, now }) {
  const visible = live.slotElapsed < 12 || live.slotElapsed > live.slot.duration - 12;

  return (
    <div className={`block-tag ${visible ? "visible" : ""}`}>
      <span>{formatClock(now)}</span>
      <strong>{live.block.name}</strong>
    </div>
  );
}

function SourceDisclosure({ clipTime }) {
  const visible = clipTime > 37;
  return (
    <div className={`source-disclosure ${visible ? "visible" : ""}`}>
      Music source: {MUSIC_SOURCE.license}
    </div>
  );
}

function SubliminalMealware({ live }) {
  const pulse = live.secondsIntoHour % 47;
  const visible = pulse > 13 && pulse < 18;

  return (
    <div className={`subliminal-mealware ${visible ? "visible" : ""}`} aria-hidden="true">
      <iframe title="Mealware signal" src="/assets/mealware_day.html" />
    </div>
  );
}

function StaticLayer() {
  return (
    <>
      <div className="scanlines" />
      <div className="vignette" />
      <div className="tracking" />
      <div className="noise" />
    </>
  );
}

function PreloadDeck({ assets }) {
  return (
    <div className="preload-deck" aria-hidden="true">
      {assets.map((asset) => (
        <React.Fragment key={asset.id}>
          {asset.video ? <video src={asset.video} preload="auto" muted playsInline /> : null}
          {asset.audio ? <audio src={asset.audio} preload="auto" /> : null}
        </React.Fragment>
      ))}
    </div>
  );
}

function App() {
  const [running, setRunning] = useState(true);
  const [retuneTick, setRetuneTick] = useState(0);
  const [debugNow, setDebugNow] = useState(null);
  const realNow = useLiveClock(running);
  const now = debugNow ?? realNow;
  const audioRef = useRef(null);
  const liveRef = useRef(null);
  const live = useMemo(() => getLiveSlot(now), [now, retuneTick]);
  const currentAudio = live.slot.track?.audio ?? live.nextSlot?.track?.audio ?? "/assets/music/Alexander%20Ehlers%20-%20Doomed.mp3";
  const clipTime =
    live.slot.type === "clip"
      ? (live.slotElapsed / live.slot.duration) * CLIP_VISUAL_DURATION
      : (live.slotElapsed / live.slot.duration) * BUMPER_DURATION;
  const preloadAssets = useMemo(() => getUpcomingAssets(now, live), [live.slot.id]);

  liveRef.current = live;

  const syncAudio = () => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const latestLive = liveRef.current;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (latestLive?.slotElapsed ?? 0) % audio.duration;
    }
    audio.volume = 0.76;
  };

  useEffect(() => {
    if (!running || !audioRef.current) return;
    syncAudio();
    audioRef.current.play().catch(() => {});
  }, [currentAudio]);

  const enableSound = () => {
    syncAudio();
    audioRef.current?.play().catch(() => {});
    setRunning(true);
    setRetuneTick((value) => value + 1);
  };

  const jumpToNextSlot = () => {
    const next = new Date(now);
    next.setSeconds(next.getSeconds() + live.slot.duration - live.slotElapsed + 0.25);
    setDebugNow(next);
    setRetuneTick((value) => value + 1);
  };

  const jumpToNextMusic = () => {
    const currentIndex = live.slot.track ? TRACKS.findIndex((track) => track.id === live.slot.track.id) : -1;
    const nextTrack = TRACKS[(currentIndex + 1 + TRACKS.length) % TRACKS.length];
    const next = new Date(now);
    let guard = 0;
    do {
      next.setSeconds(next.getSeconds() + 20);
      guard += 1;
    } while (guard < 200 && getLiveSlot(next).slot.track?.id !== nextTrack.id);
    setDebugNow(next);
    setRetuneTick((value) => value + 1);
  };

  const returnLive = () => {
    setDebugNow(null);
    setRetuneTick((value) => value + 1);
  };

  useEffect(() => {
    const unlock = () => enableSound();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [currentAudio]);

  return (
    <main className="broadcast-shell">
      <audio ref={audioRef} src={currentAudio} preload="auto" autoPlay loop />
      <PreloadDeck assets={preloadAssets} />
      <div className="broadcast-frame">
        {live.slot.type === "bumper" ? (
          <Bumper bumper={live.slot.bumper} progress={live.slotProgress} />
        ) : (
          <MusicShot slot={live.slot} clipTime={clipTime} />
        )}
        <MusicCredits slot={live.slot} clipTime={clipTime} />
        <BlockTag live={live} now={now} />
        <SourceDisclosure clipTime={clipTime} />
        <SubliminalMealware live={live} />
        <ChannelBug />
        <StaticLayer />
      </div>
      <div className="debug-panel">
        <button type="button" onClick={jumpToNextSlot}>next slot</button>
        <button type="button" onClick={jumpToNextMusic}>next song</button>
        <button type="button" onClick={returnLive}>live</button>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
