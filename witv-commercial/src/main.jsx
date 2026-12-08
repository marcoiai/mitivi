import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Clapperboard, FastForward, MessageSquarePlus, Radio, RotateCcw, Sparkles, Subtitles } from "lucide-react";
import { FEATURED_CLIPS, FEATURED_TRACK_IDS } from "./clips";
import { getLiveSlot, MUSIC_SOURCE, OPERATOR_FOOTAGE, SILENT_BUMPERS, TRACKS, VISUAL_MOOD_POOLS, VISUALS } from "./programming";
import "./styles.css";

const BUMPER_DURATION = 8;
const PRELOAD_SLOT_COUNT = 1;
const USER_BUMPS_STORAGE_KEY = "umtv-user-bumps";
const AIR_MODE_PARAMS = ["air", "broadcast", "clean"];
const GENERATED_SHOT_LENGTHS = [5.4, 6.2, 7.1, 4.6, 8.3, 5.8, 6.7, 4.9];
const generatedShotCache = new Map();
const CAPTION_PROGRAM_DEFAULT_LINES = [
  "eu nao assinei nada",
  "isso era pra ser educativo",
  "alguem viu o operador?",
  "repete que agora eu entendi errado",
  "o canal pediu silencio",
];
const CAPTION_PROGRAM_COUNTDOWN = 4;
const CAPTION_PROGRAM_COLLECT = 20;
const CAPTION_PROGRAM_DURATION = 75;
const CAPTION_PROGRAM_CARD_SECONDS = 4.4;
const CAPTION_PROGRAM_SHOTS = [
  { start: 0, end: 8, video: "/assets/videos/fast/toy-loop.mp4", label: "caption-toy-open", x: 0, y: 0, zoom: 1.16, offset: 0 },
  { start: 8, end: 17, video: "/assets/videos/fast/cleopatra.mp4", label: "caption-archive-01", x: -2, y: 0, zoom: 1.18, offset: 2 },
  { start: 17, end: 25, video: "/assets/videos/fast/parade.mp4", label: "caption-crowd-01", x: 1, y: -1, zoom: 1.16, offset: 3 },
  { start: 25, end: 34, video: "/assets/videos/fast/jazz-etude.mp4", label: "caption-stage-01", x: -1, y: 0, zoom: 1.2, offset: 4 },
  { start: 34, end: 42, video: "/assets/videos/fast/dance.mp4", label: "caption-body-01", x: 2, y: 0, zoom: 1.18, offset: 5 },
  { start: 42, end: 51, video: "/assets/videos/fast/times-square.mp4", label: "caption-city-01", x: 0, y: 0, zoom: 1.17, offset: 6 },
  { start: 51, end: 59, video: "/assets/videos/fast/acrobats.mp4", label: "caption-air-01", x: -1, y: 1, zoom: 1.2, offset: 7 },
  { start: 59, end: 67, video: "/assets/videos/fast/demolition.mp4", label: "caption-impact-01", x: 1, y: 0, zoom: 1.22, offset: 8 },
  { start: 67, end: 75, video: "/assets/videos/fast/toy-loop.mp4", label: "caption-toy-exit", x: 0, y: 0, zoom: 1.2, offset: 9 },
];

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

function startsInAirMode() {
  const params = new URLSearchParams(window.location.search);
  return AIR_MODE_PARAMS.some((param) => params.has(param));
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

function uniqueItems(items) {
  return [...new Set(items.filter(Boolean))];
}

function visualPoolFor(slot) {
  const moodPool = VISUAL_MOOD_POOLS[slot.track?.mood] ?? VISUALS;
  return uniqueItems([
    ...moodPool,
    slot.visual,
    ...OPERATOR_FOOTAGE,
    ...VISUALS,
  ]);
}

function generatedShotsFor(slot) {
  const track = slot.track;
  const key = `${track?.id ?? slot.id}-${slot.duration}`;
  const cached = generatedShotCache.get(key);
  if (cached) return cached;

  const visualPool = visualPoolFor(slot);
  const shots = [];
  let cursor = 0;
  const recentVideos = [];
  let shotIndex = 0;

  while (cursor < slot.duration) {
    const length = GENERATED_SHOT_LENGTHS[seededIndex(`${track.id}-length-${shotIndex}`, GENERATED_SHOT_LENGTHS.length)];
    let visualIndex = seededIndex(`${track.id}-visual-${shotIndex}`, visualPool.length);
    for (let attempt = 0; attempt < visualPool.length && recentVideos.includes(visualPool[visualIndex]); attempt += 1) {
      visualIndex = (visualIndex + 1) % visualPool.length;
    }
    const video = visualPool[visualIndex];
    const end = Math.min(slot.duration, cursor + length);
    shots.push({
      start: cursor,
      end,
      video,
      label: `generated-${shotIndex}`,
      x: seededIndex(`${track.id}-x-${shotIndex}`, 9) - 4,
      y: seededIndex(`${track.id}-y-${shotIndex}`, 7) - 3,
      zoom: 1.07 + seededIndex(`${track.id}-zoom-${shotIndex}`, 13) / 100,
      offset: seededIndex(`${track.id}-offset-${shotIndex}`, 12),
    });
    cursor = end;
    recentVideos.push(video);
    if (recentVideos.length > 3) recentVideos.shift();
    shotIndex += 1;
  }

  generatedShotCache.set(key, shots);
  return shots;
}

function findClipShot(clipTime, slot) {
  const featured = FEATURED_CLIPS[slot.track?.id];
  const shots = slot.shots ?? featured?.shots ?? generatedShotsFor(slot);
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
    if (!seen.has(upcoming.id) && (upcoming.track?.audio || upcoming.bumper?.audio || upcoming.visual || upcoming.bumper?.video)) {
      seen.add(upcoming.id);
      assets.push({
        id: upcoming.id,
        audio: upcoming.track?.audio ?? upcoming.bumper?.audio,
        video: upcoming.visual ?? upcoming.bumper?.video,
      });
    }
    cursor.setMilliseconds(cursor.getMilliseconds() + upcoming.duration * 1000 + 250);
  }

  return assets;
}

function Bumper({ bumper, progress, slotId, userBumps, manualText }) {
  if (bumper.video) {
    return <SilentBumper bumper={bumper} progress={progress} />;
  }

  const showUserBump = Boolean(manualText) || (userBumps.length > 0 && seededIndex(`${slotId}-user-bump`, 2) === 0);
  const line1 = manualText ?? (showUserBump ? userBumps[seededIndex(`${slotId}-text`, userBumps.length)] : bumper.line1);
  const line2 = showUserBump ? "UMTV / DO NOT ADJUST" : bumper.line2;

  return (
    <section className={`clip-ident ${manualText ? "manual-bump" : ""}`}>
      <div className="clip-ident-mark">
        <span className="um">UM</span><span className="tv">TV</span>
      </div>
      <p>{line1}</p>
      <span className="bumper-line">{line2}</span>
      <div className="bumper-meter" style={{ transform: `scaleX(${progress})` }} />
    </section>
  );
}

function SilentBumper({ bumper, progress, hideCard = false }) {
  return (
    <section className="silent-bumper" aria-label={bumper.title}>
      <video src={bumper.video} muted loop playsInline autoPlay preload="auto" />
      <div className="silent-bumper-grade" />
      {hideCard ? null : (
        <div className="silent-bumper-card">
          <span>{bumper.title}</span>
          <p>{bumper.text}</p>
          <small>{bumper.credit}</small>
        </div>
      )}
      <div className="silent-bumper-meter" style={{ transform: `scaleX(${progress})` }} />
    </section>
  );
}

function CaptionProgram({ session, onSubmit, onClose }) {
  const [line, setLine] = useState("");
  const [nowMs, setNowMs] = useState(() => Date.now());
  const bumper = session?.bumper ?? SILENT_BUMPERS[0];
  const elapsed = session ? (nowMs - session.startedAt) / 1000 : 0;
  const replayStart = CAPTION_PROGRAM_COUNTDOWN + CAPTION_PROGRAM_COLLECT;
  const doneAt = replayStart + CAPTION_PROGRAM_DURATION;
  const phase = elapsed < CAPTION_PROGRAM_COUNTDOWN ? "countdown" : elapsed < replayStart ? "collect" : elapsed < doneAt ? "replay" : "done";
  const countdown = Math.max(0, Math.ceil(CAPTION_PROGRAM_COUNTDOWN - elapsed));
  const collectRemaining = Math.max(0, Math.ceil(replayStart - elapsed));
  const replayElapsed = Math.max(0, elapsed - replayStart);
  const pickedLines = session?.pickedLines?.length ? session.pickedLines : CAPTION_PROGRAM_DEFAULT_LINES;
  const captionCues = session?.captionCues?.length
    ? session.captionCues
    : buildCaptionCues(pickedLines, "fallback-caption-window");
  const activeCue = captionCues.find((cue) => replayElapsed >= cue.start && replayElapsed < cue.end);
  const captionSlot = {
    id: "caption-window-clip",
    type: "clip",
    duration: CAPTION_PROGRAM_DURATION,
    visual: bumper.video,
    shots: CAPTION_PROGRAM_SHOTS.map((shot, index) => (
      index === 0 || index === CAPTION_PROGRAM_SHOTS.length - 1
        ? { ...shot, video: bumper.video, label: `${shot.label}-source` }
        : shot
    )),
  };
  const progress =
    phase === "countdown" ? elapsed / CAPTION_PROGRAM_COUNTDOWN :
    phase === "collect" ? (elapsed - CAPTION_PROGRAM_COUNTDOWN) / CAPTION_PROGRAM_COLLECT :
    phase === "replay" ? replayElapsed / CAPTION_PROGRAM_DURATION :
    1;

  useEffect(() => {
    if (phase === "done") onClose();
  }, [phase, onClose]);

  useEffect(() => {
    if (!session) return undefined;
    const interval = window.setInterval(() => setNowMs(Date.now()), 120);
    return () => window.clearInterval(interval);
  }, [session]);

  if (!session || phase === "done") return null;

  const submitLine = (event) => {
    event.preventDefault();
    const cleaned = line.replace(/\s+/g, " ").trim().slice(0, 96);
    if (!cleaned) return;
    onSubmit(cleaned);
    setLine("");
  };

  return (
    <section className="caption-program" aria-label="Interactive caption program">
      {phase === "collect" ? (
        <SilentBumper bumper={bumper} progress={Math.min(1, progress)} hideCard />
      ) : null}
      {phase === "replay" ? (
        <MusicShot slot={captionSlot} clipTime={replayElapsed} />
      ) : null}
      {phase === "countdown" ? (
        <div className="caption-program-standby">
          <span>UMTV CAPTION CLIP</span>
          <strong>{countdown}</strong>
          <p>janela de dialogo abrindo</p>
        </div>
      ) : null}
      {phase === "collect" ? (
        <form className="caption-entry" onSubmit={submitLine}>
          <input
            value={line}
            onChange={(event) => setLine(event.target.value)}
            onKeyDown={(event) => event.stopPropagation()}
            placeholder="dialogo..."
            maxLength={96}
            autoFocus
          />
          <button type="submit">send</button>
        </form>
      ) : null}
      {phase === "replay" ? (
        activeCue ? (
          <div className="caption-replay-card">
            <p>{activeCue.text}</p>
          </div>
        ) : null
      ) : null}
      <div className="caption-program-meter" style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }} />
    </section>
  );
}

function buildCaptionCues(lines, seed) {
  const pool = selectCaptionLines(lines.length ? lines : CAPTION_PROGRAM_DEFAULT_LINES, seed);
  const cueCount = Math.min(12, pool.length);
  const step = CAPTION_PROGRAM_DURATION / (cueCount + 1);

  return Array.from({ length: cueCount }, (_, index) => {
    const jitter = seededIndex(`${seed}-caption-jitter-${index}`, 180) / 100 - 0.9;
    const start = Math.max(4, Math.min(CAPTION_PROGRAM_DURATION - 6, (index + 1) * step + jitter));
    return {
      start,
      end: Math.min(CAPTION_PROGRAM_DURATION, start + CAPTION_PROGRAM_CARD_SECONDS),
      text: pool[index],
    };
  });
}

function selectCaptionLines(lines, seed) {
  const uniqueLines = [...new Set(lines.map((item) => item.trim()).filter(Boolean))];
  return uniqueLines
    .map((text, index) => ({ text, rank: seededIndex(`${seed}-caption-select-${index}-${text}`, 100000) }))
    .sort((left, right) => left.rank - right.rank)
    .slice(0, 12)
    .map((item) => item.text);
}

function ManualBump({ text, progress }) {
  return (
    <section className="manual-bump-strip" aria-label="User typed bumper">
      <p>{text}</p>
      <div className="manual-bump-meter" style={{ transform: `scaleX(${progress})` }} />
    </section>
  );
}

function MusicShot({ slot, clipTime, syncKey = 0 }) {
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
  }, [shot.video, shot.label, syncKey]);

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

function MusicCredits({ slot, clipTime, displayElapsed }) {
  const visible = slot.type === "clip" && (clipTime < 9 || displayElapsed < 9);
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
      <div className="outro-credit-stack">
        {edit ? (
          <p>
            <span>Clip:</span>
            <strong>{edit.name}</strong>
          </p>
        ) : null}
        <p>
          <span>Song:</span>
          <strong>{track.title}</strong>
        </p>
        <p>
          <span>Band:</span>
          <strong>{track.artist}</strong>
        </p>
        <p>
          <span>Album:</span>
          <strong>{track.album}</strong>
        </p>
        <p>
          <span>Label:</span>
          <strong>{track.label}</strong>
        </p>
        <p>
          <span>Year:</span>
          <strong>{track.year}</strong>
        </p>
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

function SourceDisclosure({ live }) {
  const visible = live.slot.type === "clip" && live.slotProgress > 0.88;
  return (
    <div className={`source-disclosure ${visible ? "visible" : ""}`}>
      Music source: {MUSIC_SOURCE.license}
    </div>
  );
}

function SubliminalMealware({ live }) {
  const signalStarts = [11 * 60 + 17, 43 * 60 + 9];
  const visible =
    live.slot.type === "clip" &&
    signalStarts.some((start) => live.secondsIntoHour >= start && live.secondsIntoHour < start + 5);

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

function TestControls({
  currentTrackId,
  onNext,
  onLive,
  onReplay,
  onTrackSelect,
  onGospel,
  onFeatured,
  onSilentBumper,
  onCaptionProgram,
  onAddBump,
}) {
  return (
    <nav className="test-controls" aria-label="Transmission test controls">
      <select
        title="Choose track"
        aria-label="Choose track"
        value={currentTrackId ?? ""}
        onChange={(event) => onTrackSelect(event.target.value)}
      >
        <option value="">choose</option>
        {TRACKS.map((track) => (
          <option key={track.id} value={track.id}>
            {track.artist} - {track.title}
          </option>
        ))}
      </select>
      <button type="button" title="Gospel / Jesus" aria-label="Gospel / Jesus" onClick={onGospel}><Sparkles /></button>
      <button type="button" title="Replay current" aria-label="Replay current" onClick={onReplay}><RotateCcw /></button>
      <button type="button" title="Next slot" aria-label="Next slot" onClick={onNext}><FastForward /></button>
      <button type="button" title="Live signal" aria-label="Live signal" onClick={onLive}><Radio /></button>
      <button type="button" title="Open featured clip" aria-label="Open featured clip" onClick={onFeatured}><Clapperboard /></button>
      <button type="button" title="Open silent bumper" aria-label="Open silent bumper" onClick={onSilentBumper}><Clapperboard /></button>
      <button type="button" title="Start caption program" aria-label="Start caption program" onClick={onCaptionProgram}><Subtitles /></button>
      <button type="button" title="Add bump" aria-label="Add bump" onClick={onAddBump}><MessageSquarePlus /></button>
    </nav>
  );
}

function App() {
  const [running, setRunning] = useState(true);
  const [retuneTick, setRetuneTick] = useState(0);
  const [debugNow, setDebugNow] = useState(null);
  const [debugStartedAt, setDebugStartedAt] = useState(null);
  const [featuredDebugIndex, setFeaturedDebugIndex] = useState(0);
  const [userBumps, setUserBumps] = useState(readUserBumps);
  const [manualBump, setManualBump] = useState(null);
  const [captionSession, setCaptionSession] = useState(null);
  const [operatorControlsVisible, setOperatorControlsVisible] = useState(() => !startsInAirMode());
  const [slotDisplayStartedAt, setSlotDisplayStartedAt] = useState(() => Date.now());
  const realNow = useLiveClock(running);
  const now = debugNow
    ? new Date(debugNow.getTime() + realNow.getTime() - (debugStartedAt ?? realNow.getTime()))
    : realNow;
  const audioRef = useRef(null);
  const liveRef = useRef(null);
  const live = useMemo(() => getLiveSlot(now), [now, retuneTick]);
  const currentAudio =
    captionSession?.bumper?.audio ??
    live.slot.bumper?.audio ??
    live.slot.track?.audio ??
    live.nextSlot?.track?.audio ??
    "/assets/music/Alexander%20Ehlers%20-%20Doomed.mp3";
  const clipTime =
    live.slot.type === "clip"
      ? live.slotElapsed
      : (live.slotElapsed / live.slot.duration) * BUMPER_DURATION;
  const manualBumpElapsed = manualBump ? (realNow.getTime() - manualBump.startedAt) / 1000 : BUMPER_DURATION;
  const manualBumpVisible = manualBump && manualBumpElapsed < BUMPER_DURATION;
  const manualBumpProgress = manualBumpVisible ? Math.min(1, Math.max(0, manualBumpElapsed / BUMPER_DURATION)) : 0;
  const slotDisplayElapsed = (realNow.getTime() - slotDisplayStartedAt) / 1000;
  const preloadAssets = useMemo(() => getUpcomingAssets(now, live), [live.slot.id]);

  liveRef.current = live;

  const syncAudio = () => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const latestLive = liveRef.current;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const captionElapsed = captionSession ? (Date.now() - captionSession.startedAt) / 1000 : null;
      audio.currentTime = (captionElapsed ?? latestLive?.slotElapsed ?? 0) % audio.duration;
    }
    audio.volume = 0.76;
  };

  useEffect(() => {
    if (!running || !audioRef.current) return;
    syncAudio();
    audioRef.current.play().catch(() => {});
  }, [currentAudio, retuneTick, running]);

  useEffect(() => {
    window.alert("1337");
    enableSound();
  }, []);

  useEffect(() => {
    setSlotDisplayStartedAt(Date.now());
  }, [live.slot.id, retuneTick]);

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

  const slotStartDate = (date, elapsed) => new Date(date.getTime() - elapsed * 1000 + 120);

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

  const replayCurrentSlot = () => {
    setDebugTime(slotStartDate(now, live.slotElapsed));
    setRetuneTick((value) => value + 1);
  };

  const jumpToTrack = (trackId) => {
    if (!trackId) return;
    const cursor = new Date(now);
    for (let index = 0; index < 800; index += 1) {
      const candidate = getLiveSlot(cursor);
      if (candidate.slot.track?.id === trackId) {
        setDebugTime(slotStartDate(cursor, candidate.slotElapsed));
        setRetuneTick((value) => value + 1);
        return;
      }
      cursor.setMilliseconds(cursor.getMilliseconds() + (candidate.slot.duration - candidate.slotElapsed) * 1000 + 250);
    }
  };

  const jumpToSilentBumper = () => {
    const cursor = new Date(now);
    for (let index = 0; index < 800; index += 1) {
      const candidate = getLiveSlot(cursor);
      if (candidate.slot.bumper?.video) {
        setDebugTime(slotStartDate(cursor, candidate.slotElapsed));
        setRetuneTick((value) => value + 1);
        return;
      }
      cursor.setMilliseconds(cursor.getMilliseconds() + (candidate.slot.duration - candidate.slotElapsed) * 1000 + 250);
    }
  };

  const jumpToFeaturedTrack = () => {
    const trackId = FEATURED_TRACK_IDS[featuredDebugIndex % FEATURED_TRACK_IDS.length];
    setFeaturedDebugIndex((value) => value + 1);
    jumpToTrack(trackId);
  };

  const jumpToGospel = () => jumpToTrack("gichco-jesus-is-my-lord");

  const addUserBump = () => {
    const typed = window.prompt("UMTV BUMP");
    const bump = typed?.replace(/\s+/g, " ").trim().slice(0, 92);
    if (!bump) return;

    setUserBumps((current) => {
      const next = [...current.filter((item) => item !== bump), bump].slice(-32);
      window.localStorage.setItem(USER_BUMPS_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    setManualBump({ text: bump, startedAt: Date.now() });
  };

  const startCaptionProgram = () => {
    const bumper = SILENT_BUMPERS[seededIndex(`${Date.now()}-caption-window`, SILENT_BUMPERS.length)];
    setCaptionSession({
      startedAt: Date.now(),
      bumper,
      submissions: [],
      pickedLines: [],
    });
  };

  const submitCaptionLine = (line) => {
    setCaptionSession((current) => {
      if (!current) return current;
      const submissions = [...current.submissions, line].slice(-24);
      const pickedLines = selectCaptionLines(submissions, `${current.startedAt}-picked`);
      const captionCues = buildCaptionCues(pickedLines, `${current.startedAt}-cues`);
      return { ...current, submissions, pickedLines, captionCues };
    });
  };

  useEffect(() => {
    const unlock = (event) => {
      enableSound();
      const target = event.target;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;
      if (
        !isTyping &&
        event.type === "keydown" &&
        event.key.toLowerCase() === "b" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        addUserBump();
      }
      if (
        !isTyping &&
        event.type === "keydown" &&
        event.key.toLowerCase() === "o" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        setOperatorControlsVisible((visible) => !visible);
      }
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.umtvDebug = {
      jumpToNextSlot,
      returnLive,
      jumpToFeaturedClip: jumpToFeaturedTrack,
      replayCurrentSlot,
      jumpToCoengineers1: () => jumpToTrack("zane-little-ill-fated-fantasy"),
      jumpToCoengineers2: () => jumpToTrack("doomed"),
      jumpToCoengineers3: () => jumpToTrack("whats-it-to-ya-punk"),
      jumpToCoengineers4: () => jumpToTrack("nokings-xxx-rise-up"),
      jumpToCoengineers5: () => jumpToTrack("superare-jailbreak"),
      jumpToCoengineers6: jumpToGospel,
      jumpToGospel,
      jumpToSilentBumper,
      startCaptionProgram,
      addBump: addUserBump,
      showControls: () => setOperatorControlsVisible(true),
      hideControls: () => setOperatorControlsVisible(false),
    };
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      delete window.umtvDebug;
    };
  }, [currentAudio, jumpToNextSlot, returnLive]);

  return (
    <main className="broadcast-shell">
      <audio ref={audioRef} src={currentAudio} preload="auto" autoPlay loop onLoadedMetadata={syncAudio} />
      <PreloadDeck assets={preloadAssets} />
      <div className="broadcast-frame">
        {live.slot.type === "bumper" ? (
          <Bumper bumper={live.slot.bumper} progress={live.slotProgress} slotId={live.slot.id} userBumps={userBumps} />
        ) : (
          <MusicShot slot={live.slot} clipTime={clipTime} syncKey={retuneTick} />
        )}
        {manualBumpVisible ? (
          <ManualBump text={manualBump.text} progress={manualBumpProgress} />
        ) : null}
        <EndCredits live={live} />
        <MusicCredits slot={live.slot} clipTime={clipTime} displayElapsed={slotDisplayElapsed} />
        <BlockTag live={live} now={now} />
        <FeaturedClipCue slot={live.slot} clipTime={clipTime} />
        <SourceDisclosure live={live} />
        <SubliminalMealware live={live} />
        <CaptionProgram
          session={captionSession}
          onSubmit={submitCaptionLine}
          onClose={() => setCaptionSession(null)}
        />
        <ChannelBug />
        <StaticLayer />
        {operatorControlsVisible ? (
          <TestControls
            currentTrackId={live.slot.track?.id}
            onNext={jumpToNextSlot}
            onLive={returnLive}
            onReplay={replayCurrentSlot}
            onTrackSelect={jumpToTrack}
            onGospel={jumpToGospel}
            onFeatured={jumpToFeaturedTrack}
            onSilentBumper={jumpToSilentBumper}
            onCaptionProgram={startCaptionProgram}
            onAddBump={addUserBump}
          />
        ) : null}
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
