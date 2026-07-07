// Audio assets are preferred when present; Web Audio remains as a fallback.
// The AudioContext is created lazily on the first (user-gesture) call.

let ctx: AudioContext | null = null;
let muted = false;
const RASENGAN_SOUND = "/sound/rasengan.mp3";
const JUTSU_SOUND = "/sound/jutsu.mp3";
const CHIDORI_SOUND = "/sound/chidori.mp3";
const SHARINGAN_SOUND = "/sound/sharingan.mp3";

if (typeof window !== "undefined") {
  muted = window.localStorage.getItem("naruto-muted") === "1";
}

export function isMuted() {
  return muted;
}

export function setMuted(v: boolean) {
  muted = v;
  if (typeof window !== "undefined") {
    window.localStorage.setItem("naruto-muted", v ? "1" : "0");
  }
}

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noiseBuffer(c: AudioContext, dur: number) {
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

function playAsset(src: string, volume: number, fallback: () => void) {
  if (typeof window === "undefined") return false;
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = volume;
  audio.play().catch(() => fallback());
  return true;
}

/** Swirling chakra whoosh — plays while the rasengan flies in. */
export function playWhoosh() {
  if (muted) return;
  if (playAsset(RASENGAN_SOUND, 0.72, playSynthWhoosh)) return;
  playSynthWhoosh();
}

/** Crackling electrical chidori sound. */
export function playChidori() {
  if (muted) return;
  if (playAsset(CHIDORI_SOUND, 0.72, () => playJutsu("lightning"))) return;
  playJutsu("lightning");
}

/** Eerie Sharingan genjutsu sound. */
export function playSharingan() {
  if (muted) return;
  if (playAsset(SHARINGAN_SOUND, 0.72, () => playJutsu("genjutsu"))) return;
  playJutsu("genjutsu");
}

function playSynthWhoosh() {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;

  // filtered noise sweeping upward = the "whoosh"
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, 0.55);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 6;
  bp.frequency.setValueAtTime(480, now);
  bp.frequency.exponentialRampToValueAtTime(2600, now + 0.5);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.22, now + 0.08);
  g.gain.exponentialRampToValueAtTime(0.1, now + 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  src.connect(bp).connect(g).connect(c.destination);
  src.start(now);
  src.stop(now + 0.56);

  // vibrato sawtooth = the chakra "hum"
  const osc = c.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(200, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.5);
  const og = c.createGain();
  og.gain.setValueAtTime(0.0001, now);
  og.gain.exponentialRampToValueAtTime(0.05, now + 0.1);
  og.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  const lfo = c.createOscillator();
  lfo.frequency.value = 32;
  const lfg = c.createGain();
  lfg.gain.value = 44;
  lfo.connect(lfg).connect(osc.frequency);
  osc.connect(og).connect(c.destination);
  lfo.start(now);
  osc.start(now);
  osc.stop(now + 0.55);
  lfo.stop(now + 0.55);
}

/** Impact burst — plays the instant the rasengan connects. */
export function playImpact() {
  if (muted) return;
  if (playAsset(JUTSU_SOUND, 0.78, playSynthImpact)) return;
  playSynthImpact();
}

function playSynthImpact() {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;

  // low thud
  const osc = c.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(190, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.25);
  const g = c.createGain();
  g.gain.setValueAtTime(0.5, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
  osc.connect(g).connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.3);

  // bright noise crack
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, 0.25);
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 1100;
  const ng = c.createGain();
  ng.gain.setValueAtTime(0.32, now);
  ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  src.connect(hp).connect(ng).connect(c.destination);
  src.start(now);
  src.stop(now + 0.25);
}

/** Short bright blip — plays as each hand seal locks in. `step` (0-based)
 *  climbs the pitch so a full sequence sounds like a rising ladder. */
export function playSealTick(step = 0) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;
  const osc = c.createOscillator();
  osc.type = "triangle";
  const base = 520 + step * 70;
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 1.5, now + 0.07);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.16, now + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  osc.connect(g).connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

/** Wrong-seal fizzle — a deflating downward wobble. */
export function playFizzle() {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;
  const osc = c.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(300, now);
  osc.frequency.exponentialRampToValueAtTime(70, now + 0.28);
  const g = c.createGain();
  g.gain.setValueAtTime(0.12, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
  const lfo = c.createOscillator();
  lfo.frequency.value = 18;
  const lfg = c.createGain();
  lfg.gain.value = 40;
  lfo.connect(lfg).connect(osc.frequency);
  osc.connect(g).connect(c.destination);
  lfo.start(now);
  osc.start(now);
  osc.stop(now + 0.3);
  lfo.stop(now + 0.3);
}

/** Every jutsu visual archetype — one sound flavour (and one FX family) each. */
export type JutsuSound =
  | "fire"
  | "lightning"
  | "rasengan"
  | "clone"
  | "summon"
  | "transform"
  | "amaterasu"
  | "water"
  | "wind"
  | "earth"
  | "sand"
  | "shadow"
  | "genjutsu"
  | "susanoo"
  | "taijutsu"
  | "kamui";

/** Big signature boom when a jutsu resolves — flavoured per element. */
export function playJutsu(kind: JutsuSound) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;

  // shared low body — a chest-thump
  const body = c.createOscillator();
  body.type = "sine";
  const bg = c.createGain();
  body.connect(bg).connect(c.destination);

  if (kind === "fire" || kind === "amaterasu") {
    // roaring filtered-noise whoosh + low rumble
    body.frequency.setValueAtTime(140, now);
    body.frequency.exponentialRampToValueAtTime(48, now + 0.6);
    bg.gain.setValueAtTime(0.4, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    body.start(now);
    body.stop(now + 0.7);
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 0.8);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(180, now + 0.7);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.35, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    src.connect(bp).connect(ng).connect(c.destination);
    src.start(now);
    src.stop(now + 0.8);
  } else if (kind === "lightning") {
    // sharp electric crackle
    body.frequency.setValueAtTime(90, now);
    bg.gain.setValueAtTime(0.28, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    body.start(now);
    body.stop(now + 0.25);
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 0.5);
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2200;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.3, now);
    // stutter the crackle
    for (let i = 0; i < 6; i++) {
      const t = now + i * 0.04;
      ng.gain.setValueAtTime(0.3, t);
      ng.gain.exponentialRampToValueAtTime(0.02, t + 0.03);
    }
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    src.connect(hp).connect(ng).connect(c.destination);
    src.start(now);
    src.stop(now + 0.4);
  } else if (kind === "rasengan" || kind === "taijutsu") {
    playImpact();
    if (kind === "taijutsu") playWhoosh();
    return;
  } else if (kind === "water") {
    // deep liquid surge — lowpassed noise swell + two sinking droplets
    body.frequency.setValueAtTime(110, now);
    body.frequency.exponentialRampToValueAtTime(40, now + 0.5);
    bg.gain.setValueAtTime(0.3, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    body.start(now);
    body.stop(now + 0.55);
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 0.9);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1400, now);
    lp.frequency.exponentialRampToValueAtTime(260, now + 0.85);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.34, now + 0.12);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    src.connect(lp).connect(ng).connect(c.destination);
    src.start(now);
    src.stop(now + 0.95);
    [640, 460].forEach((f, i) => {
      const t = now + 0.3 + i * 0.16;
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.5, t + 0.16);
      const og = c.createGain();
      og.gain.setValueAtTime(0.0001, t);
      og.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(og).connect(c.destination);
      o.start(t);
      o.stop(t + 0.22);
    });
  } else if (kind === "wind" || kind === "sand") {
    // slicing gale — bright bandpass sweep (grittier + slower for sand)
    body.frequency.setValueAtTime(120, now);
    bg.gain.setValueAtTime(0.14, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    body.start(now);
    body.stop(now + 0.4);
    const dur = kind === "sand" ? 1.0 : 0.7;
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, dur);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = kind === "sand" ? 0.8 : 3.5;
    bp.frequency.setValueAtTime(kind === "sand" ? 420 : 900, now);
    bp.frequency.exponentialRampToValueAtTime(kind === "sand" ? 2100 : 3400, now + dur * 0.55);
    bp.frequency.exponentialRampToValueAtTime(500, now + dur);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.3, now + 0.09);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(bp).connect(ng).connect(c.destination);
    src.start(now);
    src.stop(now + dur + 0.05);
  } else if (kind === "earth") {
    // ground-splitting rumble + rock thuds
    body.frequency.setValueAtTime(80, now);
    body.frequency.exponentialRampToValueAtTime(34, now + 0.7);
    bg.gain.setValueAtTime(0.42, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    body.start(now);
    body.stop(now + 0.75);
    const rum = c.createBufferSource();
    rum.buffer = noiseBuffer(c, 0.8);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 200;
    const rg = c.createGain();
    rg.gain.setValueAtTime(0.34, now);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    rum.connect(lp).connect(rg).connect(c.destination);
    rum.start(now);
    rum.stop(now + 0.85);
    [140, 100].forEach((f, i) => {
      const t = now + 0.1 + i * 0.18;
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.4, t + 0.16);
      const og = c.createGain();
      og.gain.setValueAtTime(0.3, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(og).connect(c.destination);
      o.start(t);
      o.stop(t + 0.2);
    });
  } else if (kind === "shadow" || kind === "genjutsu" || kind === "kamui") {
    // eerie detuned drone that bends downward — unease, not impact
    body.frequency.setValueAtTime(kind === "kamui" ? 320 : 220, now);
    body.frequency.exponentialRampToValueAtTime(55, now + 0.9);
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.exponentialRampToValueAtTime(0.26, now + 0.08);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
    body.start(now);
    body.stop(now + 0.95);
    const o2 = c.createOscillator();
    o2.type = "triangle";
    o2.frequency.setValueAtTime(kind === "kamui" ? 480 : 331, now);
    o2.frequency.exponentialRampToValueAtTime(83, now + 0.9);
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.exponentialRampToValueAtTime(0.12, now + 0.1);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    const lfo = c.createOscillator();
    lfo.frequency.value = 7;
    const lfg = c.createGain();
    lfg.gain.value = 20;
    lfo.connect(lfg).connect(o2.frequency);
    o2.connect(g2).connect(c.destination);
    lfo.start(now);
    o2.start(now);
    o2.stop(now + 0.9);
    lfo.stop(now + 0.9);
  } else if (kind === "susanoo") {
    // colossal swelling gong + slow rumble — something vast materialising
    body.frequency.setValueAtTime(52, now);
    body.frequency.exponentialRampToValueAtTime(38, now + 1.1);
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.exponentialRampToValueAtTime(0.46, now + 0.12);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    body.start(now);
    body.stop(now + 1.2);
    [104, 156, 208].forEach((f, i) => {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now);
      const og = c.createGain();
      og.gain.setValueAtTime(0.0001, now);
      og.gain.exponentialRampToValueAtTime(0.1 / (i + 1), now + 0.15);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      o.connect(og).connect(c.destination);
      o.start(now);
      o.stop(now + 1.1);
    });
  } else if (kind === "clone") {
    // airy triple "poof"
    body.frequency.setValueAtTime(220, now);
    body.frequency.exponentialRampToValueAtTime(80, now + 0.3);
    bg.gain.setValueAtTime(0.2, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    body.start(now);
    body.stop(now + 0.35);
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.06;
      const src = c.createBufferSource();
      src.buffer = noiseBuffer(c, 0.2);
      const bp = c.createBiquadFilter();
      bp.type = "lowpass";
      bp.frequency.value = 1400;
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.18, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      src.connect(bp).connect(ng).connect(c.destination);
      src.start(t);
      src.stop(t + 0.2);
    }
  } else {
    // summon / transform — a resonant swelling gong
    body.frequency.setValueAtTime(kind === "summon" ? 70 : 300, now);
    body.frequency.exponentialRampToValueAtTime(kind === "summon" ? 44 : 120, now + 0.5);
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.exponentialRampToValueAtTime(0.38, now + 0.05);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    body.start(now);
    body.stop(now + 0.6);
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 0.4);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 600;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.2, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    src.connect(bp).connect(ng).connect(c.destination);
    src.start(now);
    src.stop(now + 0.4);
  }
}

export type VillageSound = "leaf" | "sand" | "mist" | "cloud" | "stone";

/** Elemental sting when a village banner is entered — each village gets its
 *  own weather: rustling leaves, sandstorm hiss, watery mist, thunder, rockfall. */
export function playVillage(kind: VillageSound) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;

  if (kind === "leaf") {
    // soft wind sweep + high leaf-rustle ticks
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 1.4);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 2.2;
    bp.frequency.setValueAtTime(600, now);
    bp.frequency.exponentialRampToValueAtTime(1500, now + 0.7);
    bp.frequency.exponentialRampToValueAtTime(500, now + 1.4);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.16, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    src.connect(bp).connect(g).connect(c.destination);
    src.start(now);
    src.stop(now + 1.45);
    for (let i = 0; i < 5; i++) {
      const t = now + 0.15 + i * 0.18;
      const s2 = c.createBufferSource();
      s2.buffer = noiseBuffer(c, 0.06);
      const hp = c.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 3200;
      const g2 = c.createGain();
      g2.gain.setValueAtTime(0.07, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      s2.connect(hp).connect(g2).connect(c.destination);
      s2.start(t);
      s2.stop(t + 0.07);
    }
  } else if (kind === "sand") {
    // gritty swelling sandstorm hiss
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 1.7);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.7;
    bp.frequency.setValueAtTime(500, now);
    bp.frequency.exponentialRampToValueAtTime(2400, now + 0.9);
    bp.frequency.exponentialRampToValueAtTime(700, now + 1.7);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.24, now + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
    src.connect(bp).connect(g).connect(c.destination);
    src.start(now);
    src.stop(now + 1.75);
  } else if (kind === "mist") {
    // hushed watery wash + two sinking droplet blips
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 1.6);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(900, now);
    lp.frequency.exponentialRampToValueAtTime(300, now + 1.6);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.2, now + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    src.connect(lp).connect(g).connect(c.destination);
    src.start(now);
    src.stop(now + 1.65);
    [720, 540].forEach((f, i) => {
      const t = now + 0.5 + i * 0.35;
      const osc = c.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.2);
      const og = c.createGain();
      og.gain.setValueAtTime(0.0001, t);
      og.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      osc.connect(og).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } else if (kind === "cloud") {
    // thunder: bright crack, then a long rolling rumble
    const crack = c.createBufferSource();
    crack.buffer = noiseBuffer(c, 0.18);
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1800;
    const cg = c.createGain();
    cg.gain.setValueAtTime(0.32, now);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    crack.connect(hp).connect(cg).connect(c.destination);
    crack.start(now);
    crack.stop(now + 0.18);
    const rum = c.createBufferSource();
    rum.buffer = noiseBuffer(c, 1.8);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(240, now);
    lp.frequency.exponentialRampToValueAtTime(90, now + 1.8);
    const rg = c.createGain();
    rg.gain.setValueAtTime(0.0001, now + 0.05);
    rg.gain.exponentialRampToValueAtTime(0.34, now + 0.2);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    rum.connect(lp).connect(rg).connect(c.destination);
    rum.start(now + 0.05);
    rum.stop(now + 1.85);
    const sub = c.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(60, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 1.2);
    const sg = c.createGain();
    sg.gain.setValueAtTime(0.3, now + 0.05);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    sub.connect(sg).connect(c.destination);
    sub.start(now + 0.05);
    sub.stop(now + 1.25);
  } else {
    // stone: earthy rumble + three descending rock thuds
    const rum = c.createBufferSource();
    rum.buffer = noiseBuffer(c, 1.3);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 180;
    const rg = c.createGain();
    rg.gain.setValueAtTime(0.0001, now);
    rg.gain.exponentialRampToValueAtTime(0.3, now + 0.15);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
    rum.connect(lp).connect(rg).connect(c.destination);
    rum.start(now);
    rum.stop(now + 1.35);
    [150, 110, 84].forEach((f, i) => {
      const t = now + 0.12 + i * 0.22;
      const osc = c.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.4, t + 0.18);
      const og = c.createGain();
      og.gain.setValueAtTime(0.28, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      osc.connect(og).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  }
}

/** Pleasant two-note chime when a hidden scroll is collected. */
export function playCollect() {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime;
  [880, 1320].forEach((f, i) => {
    const t = now + i * 0.09;
    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, t);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.34);
  });
}
