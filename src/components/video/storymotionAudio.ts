// Client-only warm lullaby & gentle narration helper for StoryMotion previews.
// Strictly triggered on user interaction — never autoplays.

let audioCtx: AudioContext | null = null;
let melodyTimer: number | null = null;
let masterGain: GainNode | null = null;

const LULLABY_NOTES = [261.63, 329.63, 392.0, 440.0, 523.25, 392.0, 329.63, 293.66];

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.14;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playSoftChime(freq: number, volumeScale = 1) {
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  const peak = 0.18 * Math.max(0, Math.min(1, volumeScale));
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0005, peak), now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 1.5);
}

export function setStoryAudioVolume(volume: number) {
  if (!masterGain || !audioCtx) return;
  const safe = Math.max(0, Math.min(1, volume));
  masterGain.gain.setTargetAtTime(0.16 * safe, audioCtx.currentTime, 0.05);
}

export function startLullabyBed(volume = 0.75) {
  stopLullabyBed();
  const ctx = ensureContext();
  if (!ctx) return;
  setStoryAudioVolume(volume);

  let step = 0;
  playSoftChime(LULLABY_NOTES[step % LULLABY_NOTES.length], volume);
  step += 1;

  melodyTimer = window.setInterval(() => {
    const freq = LULLABY_NOTES[step % LULLABY_NOTES.length];
    playSoftChime(freq, volume);
    step += 1;
  }, 1150);
}

export function stopLullabyBed() {
  if (melodyTimer !== null) {
    window.clearInterval(melodyTimer);
    melodyTimer = null;
  }
}

export function speakStoryLine(
  text: string,
  lang: 'vi' | 'en',
  options?: { rate?: number; pitch?: number; volume?: number; onEnd?: () => void }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const clean = text.replace(/[“”"]/g, '').trim();
    if (!clean) return;
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = lang === 'en' ? 'en-US' : 'vi-VN';
    utter.rate = options?.rate ?? 0.92;
    utter.pitch = options?.pitch ?? 1.02;
    utter.volume = Math.max(0, Math.min(1, options?.volume ?? 0.85));

    const voices = window.speechSynthesis.getVoices();
    const targetPrefix = lang === 'en' ? 'en' : 'vi';
    const preferred = voices.find(v => v.lang.toLowerCase().startsWith(targetPrefix));
    if (preferred) utter.voice = preferred;

    if (options?.onEnd) {
      utter.onend = options.onEnd;
      utter.onerror = options.onEnd;
    }
    window.speechSynthesis.speak(utter);
  } catch {
    // Graceful fallback if speech synthesis is unavailable
  }
}

export function stopStorySpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export function stopAllStoryAudio() {
  stopLullabyBed();
  stopStorySpeech();
}
