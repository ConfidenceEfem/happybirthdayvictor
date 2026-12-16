import { CONFIG } from "../config.js";

// One shared audio player for the whole site, so the song keeps playing
// while pages change.
let audio = null;
let fadeTimer = null;
let state = { started: false, muted: false };
const listeners = new Set();

function emit(patch) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getState = () => state;

function fadeTo(target, ms) {
  clearInterval(fadeTimer);
  if (!audio) return;
  const from = audio.volume;
  const steps = Math.max(1, Math.round(ms / 50));
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    audio.volume = Math.min(1, Math.max(0, from + ((target - from) * i) / steps));
    if (i >= steps) clearInterval(fadeTimer);
  }, 50);
}

// Call this from a click/tap handler (browsers only allow sound after a tap).
export function startMusic() {
  if (state.started) return;
  const { src, volume } = CONFIG.music;
  audio = new Audio(`${import.meta.env.BASE_URL}${src}`);
  audio.loop = true;
  audio.volume = 0;
  audio
    .play()
    .then(() => {
      emit({ started: true });
      fadeTo(volume, 2500); // gentle fade-in
    })
    .catch(() => {
      /* if the browser blocks it, the music button lets him start it */
      emit({ started: true, muted: true });
    });
}

export function toggleMusic() {
  if (!audio) return;
  if (state.muted) {
    audio.play().then(() => {
      emit({ muted: false });
      fadeTo(CONFIG.music.volume, 800);
    }).catch(() => {});
  } else {
    fadeTo(0, 500);
    setTimeout(() => audio.pause(), 520);
    emit({ muted: true });
  }
}
