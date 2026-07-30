import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { FastForward, MessageSquarePlus, Radio, RotateCcw } from "lucide-react";
import { FEATURED_CLIPS } from "./clips";
import { getLiveSlot, MUSIC_SOURCE, OPERATOR_FOOTAGE, VISUALS } from "./programming";
import "./styles.css";

const BUMPER_DURATION = 8;
const PRELOAD_SLOT_COUNT = 1;
const USER_BUMPS_STORAGE_KEY = "umtv-user-bumps";
const GENERATED_SHOT_LENGTHS = [5.4, 6.2, 7.1, 4.6, 8.3, 5.8, 6.7, 4.9];
const GENERATED_VISUAL_POOL = [...VISUALS, ...OPERATOR_FOOTAGE];
const generatedShotCache = new Map();

function noise(seed) {
  const x = Math.sin(seed * 997.31) * 43758.5453;
  return x - Math.floor(x);
}

function seededIndex(seed, length) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % length;
}

function readUserBumps() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(USER_BUMPS_STORAGE_KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter((item) => typeof item === "string" && item.trim()) : [];
  } catch {
    return [];
  }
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

function generatedShotsFor(slot) {
  const track = slot.track;
  const key = `${track?.id ?? slot.id}-${slot.duration}`;
  const cached = generatedShotCache.get(key);
  if (cached) return cached;

  const shots = [];
  let cursor = 0;
  let previousVisual = -1;
  let shotIndex = 0;

  while (cursor < slot.duration) {
    const length = GENERATED_SHOT_LENGTHS[seededIndex(`${track.id}-length-${shotIndex}`, GENERATED_SHOT_LENGTHS.length)];
    let visualIndex = seededIndex(`${track.id}-visual-${shotIndex}`, GENERATED_VISUAL_POOL.length);
    if (visualIndex === previousVisual) visualIndex = (visualIndex + 1) % GENERATED_VISUAL_POOL.length;
    const end = Math.min(slot.duration, cursor + length);
    shots.push({
      start: cursor,
      end,
      video: GENERATED_VISUAL_POOL[visualIndex],
      label: `generated-${shotIndex}`,
      x: seededIndex(`${track.id}-x-${shotIndex}`, 9) - 4,
      y: seededIndex(`${track.id}-y-${shotIndex}`, 7) - 3,
      zoom: 1.07 + seededIndex(`${track.id}-zoom-${shotIndex}`, 13) / 100,
      offset: seededIndex(`${track.id}-offset-${shotIndex}`, 12),
    });
    cursor = end;
    previousVisual = visualIndex;
    shotIndex += 1;
  }

  generatedShotCache.set(key, shots);
  return shots;
}

function findClipShot(clipTime, slot) {
  const featured = FEATURED_CLIPS[slot.track?.id];
  const shots = featured?.shots ?? generatedShotsFor(slot);
  const shot = shots.find((item) => clipTime >= item.start && clipTime < item.end) ?? shots[0];
  return { ...shot, video: shot.video ?? slot.visual };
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

function Bumper({ bumper, progress, slotId, userBumps }) {
  const showUserBump = userBumps.length > 0 && seededIndex(`${slotId}-user-bump`, 3) !== 0;
  const line1 = showUserBump ? userBumps[seededIndex(`${slotId}-text`, userBumps.length)] : bumper.line1;
  const line2 = showUserBump ? "UMTV / DO NOT ADJUST" : bumper.line2;

  return (
    <section className="clip-ident">
      <div className="clip-ident-mark">
        <span className="um">UM</span><span className="tv">TV</span>
      </div>
      <p>{line1}</p>
      <span className="bumper-line">{line2}</span>
      <div className="bumper-meter" style={{ transform: `scaleX(${progress})` }} />
    </section>
  );
}

function MusicShot({ slot, clipTime }) {
  const shot = findClipShot(clipTime, slot);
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

function FeaturedClipCue({ slot, clipTime }) {
  const featured = FEATURED_CLIPS[slot.track?.id];
  if (!featured) return null;

  const cue = featured.cues.find((item) => clipTime >= item.start && clipTime < item.end);
  return <div className={`featured-cue ${cue ? "visible" : ""}`}>{cue?.text}</div>;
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

function EndCredits({ live }) {
  const track = live.slot.track;
  const edit = FEATURED_CLIPS[track?.id];
  const visible = live.slot.type === "clip" && live.slotElapsed >= live.slot.duration - 8;

  if (!track || !visible) return null;

  return (
    <section className="clip-outro" aria-label="Music video end credits">
      <div className="clip-ident-mark">
        <span className="um">UM</span><span className="tv">TV</span>
      </div>
      <strong>{edit?.name ?? track.title}</strong>
      <span>{edit ? `${track.artist} - ${track.title}` : track.artist}</span>
      <span>{track.label}</span>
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

function SourceDisclosure({ live }) {
  const visible = live.slot.type === "clip" && live.slotProgress > 0.88;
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

function TestControls({ onNext, onLive, onFeatured, onAddBump }) {
  return (
    <nav className="test-controls" aria-label="Transmission test controls">
      <button type="button" title="Next slot" aria-label="Next slot" onClick={onNext}><FastForward /></button>
      <button type="button" title="Live signal" aria-label="Live signal" onClick={onLive}><Radio /></button>
      <button type="button" title="Open four-minute clip" aria-label="Open four-minute clip" onClick={onFeatured}><RotateCcw /></button>
      <button type="button" title="Add bump" aria-label="Add bump" onClick={onAddBump}><MessageSquarePlus /></button>
    </nav>
  );
}

function App() {
  const [running, setRunning] = useState(true);
  const [retuneTick, setRetuneTick] = useState(0);
  const [debugNow, setDebugNow] = useState(null);
  const [debugStartedAt, setDebugStartedAt] = useState(null);
  const [userBumps, setUserBumps] = useState(readUserBumps);
  const realNow = useLiveClock(running);
  const now = debugNow
    ? new Date(debugNow.getTime() + realNow.getTime() - (debugStartedAt ?? realNow.getTime()))
    : realNow;
  const audioRef = useRef(null);
  const liveRef = useRef(null);
  const live = useMemo(() => getLiveSlot(now), [now, retuneTick]);
  const currentAudio = live.slot.track?.audio ?? live.nextSlot?.track?.audio ?? "/assets/music/Alexander%20Ehlers%20-%20Doomed.mp3";
  const clipTime =
    live.slot.type === "clip"
      ? live.slotElapsed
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

  useEffect(() => {
    window.alert("1337");
    enableSound();
  }, []);

  const enableSound = () => {
    syncAudio();
    audioRef.current?.play().catch(() => {});
    setRunning(true);
    setRetuneTick((value) => value + 1);
  };

  const setDebugTime = (date) => {
    setDebugNow(date);
    setDebugStartedAt(realNow.getTime());
  };

  const jumpToNextSlot = () => {
    const next = new Date(now);
    next.setSeconds(next.getSeconds() + live.slot.duration - live.slotElapsed + 0.25);
    setDebugTime(next);
    setRetuneTick((value) => value + 1);
  };

  const returnLive = () => {
    setDebugNow(null);
    setDebugStartedAt(null);
    setRetuneTick((value) => value + 1);
  };

  const jumpToTrack = (trackId) => {
    const cursor = new Date(now);
    for (let index = 0; index < 800; index += 1) {
      const candidate = getLiveSlot(cursor);
      if (candidate.slot.track?.id === trackId) {
        setDebugTime(cursor);
        setRetuneTick((value) => value + 1);
        return;
      }
      cursor.setMilliseconds(cursor.getMilliseconds() + (candidate.slot.duration - candidate.slotElapsed + 250) * 1000);
    }
  };

  const addUserBump = () => {
    const typed = window.prompt("UMTV BUMP");
    const bump = typed?.replace(/\s+/g, " ").trim().slice(0, 92);
    if (!bump) return;

    setUserBumps((current) => {
      const next = [...current.filter((item) => item !== bump), bump].slice(-32);
      window.localStorage.setItem(USER_BUMPS_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  useEffect(() => {
    const unlock = (event) => {
      enableSound();
      if (event.type === "keydown" && event.key.toLowerCase() === "b" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        addUserBump();
      }
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.umtvDebug = { jumpToNextSlot, returnLive, jumpToFeaturedClip: () => jumpToTrack("zane-little-ill-fated-fantasy"), addBump: addUserBump };
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      delete window.umtvDebug;
    };
  }, [currentAudio, jumpToNextSlot, returnLive]);

  return (
    <main className="broadcast-shell">
      <audio ref={audioRef} src={currentAudio} preload="auto" autoPlay loop />
      <PreloadDeck assets={preloadAssets} />
      <div className="broadcast-frame">
        {live.slot.type === "bumper" ? (
          <Bumper bumper={live.slot.bumper} progress={live.slotProgress} slotId={live.slot.id} userBumps={userBumps} />
        ) : (
          <MusicShot slot={live.slot} clipTime={clipTime} />
        )}
        <EndCredits live={live} />
        <MusicCredits slot={live.slot} clipTime={clipTime} />
        <BlockTag live={live} now={now} />
        <FeaturedClipCue slot={live.slot} clipTime={clipTime} />
        <SourceDisclosure live={live} />
        <SubliminalMealware live={live} />
        <ChannelBug />
        <StaticLayer />
        <TestControls
          onNext={jumpToNextSlot}
          onLive={returnLive}
          onFeatured={() => jumpToTrack("zane-little-ill-fated-fantasy")}
          onAddBump={addUserBump}
        />
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
