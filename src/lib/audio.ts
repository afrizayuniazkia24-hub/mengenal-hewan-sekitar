// Modul audio:
// - Narasi: Web Speech API (bahasa Indonesia).
// - Suara hewan & tepuk tangan: rekaman CC0 (domain publik) dari Freesound.
// - Cadangan: efek suara sintetis (Web Audio API) bila rekaman gagal dimuat.

import kucingUrl from '../assets/audio/kucing.mp3';
import ayamUrl from '../assets/audio/ayam.mp3';
import burungUrl from '../assets/audio/burung.mp3';
import bebekUrl from '../assets/audio/bebek.mp3';
import sapiUrl from '../assets/audio/sapi.mp3';
import tepukUrl from '../assets/audio/tepuk.mp3';

export type SfxName = 'meong' | 'kukuruyuk' | 'kicau' | 'kwek' | 'moo' | 'benar' | 'lembut' | 'klik' | 'kepak';

export type ClipName = 'kucing' | 'ayam' | 'burung' | 'bebek' | 'sapi' | 'tepuk';

export type Sound =
  | { sfx: SfxName }
  | { text: string }
  | { clip: ClipName; fallback: SfxName };

const CLIP_URL: Record<ClipName, string> = {
  kucing: kucingUrl,
  ayam: ayamUrl,
  burung: burungUrl,
  bebek: bebekUrl,
  sapi: sapiUrl,
  tepuk: tepukUrl,
};

let ctx: AudioContext | null = null;
let bus: GainNode | null = null;
let clipEl: HTMLAudioElement | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

// Setiap efek sintetis memakai "bus" baru; bus lama diputus agar suara sebelumnya berhenti.
function newBus(c: AudioContext): GainNode {
  if (bus) {
    try {
      bus.disconnect();
    } catch {
      /* sudah terputus */
    }
  }
  bus = c.createGain();
  bus.gain.value = 0.85;
  bus.connect(c.destination);
  return bus;
}

type Pt = [number, number]; // [detik relatif, frekuensi Hz]

function tone(
  c: AudioContext,
  out: AudioNode,
  t0: number,
  type: OscillatorType,
  pts: Pt[],
  dur: number,
  vol: number,
  lowpass?: number,
) {
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(pts[0][1], t0);
  for (let i = 1; i < pts.length; i++) {
    o.frequency.exponentialRampToValueAtTime(pts[i][1], t0 + pts[i][0]);
  }
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.setValueAtTime(vol, t0 + dur * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  if (lowpass) {
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = lowpass;
    g.connect(f);
    f.connect(out);
  } else {
    g.connect(out);
  }
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function playSynth(name: SfxName): void {
  const c = getCtx();
  if (!c) return;
  const out = newBus(c);
  const t0 = c.currentTime + 0.02;

  switch (name) {
    case 'meong':
      tone(c, out, t0, 'sawtooth', [[0, 420], [0.15, 850], [0.38, 600]], 0.42, 0.2, 1500);
      tone(c, out, t0 + 0.5, 'sawtooth', [[0, 450], [0.15, 900], [0.4, 520]], 0.45, 0.2, 1500);
      break;
    case 'kukuruyuk':
      tone(c, out, t0, 'sawtooth', [[0, 330], [0.45, 880], [0.6, 700], [0.75, 950], [1.3, 600]], 1.4, 0.2, 2200);
      break;
    case 'kicau':
      for (let i = 0; i < 6; i++) {
        tone(c, out, t0 + i * 0.18, 'sine', [[0, 2100 + (i % 2) * 400], [0.05, 3400], [0.11, 2600]], 0.14, 0.14);
      }
      break;
    case 'kwek':
      for (let g = 0; g < 2; g++) {
        for (let i = 0; i < 2; i++) {
          tone(c, out, t0 + g * 0.9 + i * 0.2, 'square', [[0, 820], [0.07, 560]], 0.12, 0.12, 2600);
        }
      }
      break;
    case 'moo':
      tone(c, out, t0, 'sawtooth', [[0, 170], [0.5, 150], [1.4, 105]], 1.5, 0.22, 700);
      break;
    case 'benar':
      [523, 659, 784, 1047].forEach((f, i) => {
        tone(c, out, t0 + i * 0.13, 'triangle', [[0, f]], 0.4, 0.2);
      });
      break;
    case 'lembut':
      tone(c, out, t0, 'sine', [[0, 523], [0.35, 440]], 0.4, 0.08);
      tone(c, out, t0 + 0.35, 'sine', [[0, 392]], 0.5, 0.07);
      break;
    case 'klik':
      tone(c, out, t0, 'sine', [[0, 900]], 0.05, 0.15);
      break;
    case 'kepak':
      noiseBurst(c, out, t0, 0.5, 0.25, 600, 1.2, 2400);
      break;
  }
}

function noiseBurst(
  c: AudioContext,
  out: AudioNode,
  t0: number,
  dur: number,
  vol: number,
  freq: number,
  q: number,
  sweepTo?: number,
) {
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(freq, t0);
  if (sweepTo) bp.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  bp.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp);
  bp.connect(g);
  g.connect(out);
  src.start(t0);
  src.stop(t0 + dur + 0.02);
}

export function playSfx(name: SfxName): void {
  playSynth(name);
}

// ---------- Rekaman (MP3) ----------
export function stopClip(): void {
  if (clipEl) {
    const el = clipEl;
    clipEl = null; // dibuat null dulu agar error "pause" tidak memicu cadangan
    el.onended = null;
    el.onerror = null;
    el.pause();
  }
}

export function playClip(name: ClipName, fallback?: SfxName, onEnd?: () => void): void {
  stopClip();
  const el = new Audio(CLIP_URL[name]);
  clipEl = el;
  const fail = () => {
    if (clipEl !== el) return; // sudah dihentikan secara sengaja
    clipEl = null;
    if (fallback) playSynth(fallback);
    onEnd?.();
  };
  el.onended = () => {
    if (clipEl === el) clipEl = null;
    onEnd?.();
  };
  el.onerror = fail;
  el.play().catch(fail);
}

// ---------- Narasi (Web Speech API) ----------
export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speak(text: string, onEnd?: () => void): void {
  if (!speechSupported()) {
    onEnd?.();
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'id-ID';
  u.rate = 0.85;
  u.pitch = 1.1;
  u.volume = 1;
  const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith('id'));
  if (voice) u.voice = voice;
  let ended = false;
  const done = () => {
    if (!ended) {
      ended = true;
      if (currentUtterance === u) currentUtterance = null;
      onEnd?.();
    }
  };
  u.onend = done;
  u.onerror = done;
  currentUtterance = u;
  synth.speak(u);
}

export function stopAll(): void {
  if (speechSupported()) window.speechSynthesis.cancel();
  stopClip();
  if (bus) {
    try {
      bus.disconnect();
    } catch {
      /* abaikan */
    }
    bus = null;
  }
  currentUtterance = null;
}

// Memutar suara apa pun. onEnd dipanggil saat selesai (atau perkiraan waktunya).
export function playSound(s: Sound, onEnd?: () => void): void {
  if ('text' in s) {
    speak(s.text, onEnd);
    return;
  }
  if ('clip' in s) {
    playClip(s.clip, s.fallback, onEnd);
    return;
  }
  playSynth(s.sfx);
  if (onEnd) window.setTimeout(onEnd, 1800);
}
