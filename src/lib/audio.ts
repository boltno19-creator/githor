const AUDIO_SRC = '/audio/orzimessage0.mp3';

const FADE_DURATION_MS = 1500;
const TARGET_VOLUME = 0.65;

let audioEl: HTMLAudioElement | null = null;
let fadeTimer: number | null = null;

function getAudio(): HTMLAudioElement {
  if (!audioEl) {
    audioEl = new Audio(AUDIO_SRC);
    audioEl.loop = true;
    audioEl.preload = 'auto';
    audioEl.volume = 0.1;
    audioEl.addEventListener('error', () => {
      console.warn(`[ORZI Audio] Failed to load ${AUDIO_SRC}`);
    });
  }
  return audioEl;
}

/**
 * Must be called directly from a user gesture (e.g. envelope onClick) so
 * mobile browsers allow playback. Fades from 0.1 to 0.65 over 1.5s.
 */
export function startThemeMusic(): void {
  const audio = getAudio();
  if (fadeTimer !== null) {
    window.clearInterval(fadeTimer);
    fadeTimer = null;
  }
  audio.volume = 0.1;
  const playAttempt = audio.play();
  if (playAttempt) {
    playAttempt.catch(() => {
      // Browser blocked playback or file missing — stay silent, never break the reveal.
    });
  }
  const startedAt = performance.now();
  fadeTimer = window.setInterval(() => {
    if (!audioEl) {
      window.clearInterval(fadeTimer!);
      fadeTimer = null;
      return;
    }
    const progress = Math.min((performance.now() - startedAt) / FADE_DURATION_MS, 1);
    audioEl.volume = 0.1 + (TARGET_VOLUME - 0.1) * progress;
    if (progress >= 1) {
      window.clearInterval(fadeTimer!);
      fadeTimer = null;
    }
  }, 50);
}

export function setMuted(muted: boolean): void {
  const audio = getAudio();
  if (fadeTimer !== null) {
    window.clearInterval(fadeTimer);
    fadeTimer = null;
  }
  audio.muted = muted;
}

export function isMuted(): boolean {
  return audioEl?.muted ?? false;
}
