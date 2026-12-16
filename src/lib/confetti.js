import confetti from "canvas-confetti";

const COLORS = ["#2a5cff", "#4d8dff", "#8ccaff", "#e3f3ff", "#ffffff", "#d8c48a"];
const base = { colors: COLORS, zIndex: 40, disableForReducedMotion: true };

// Big burst from the middle (gift box opening)
export function burst() {
  confetti({ ...base, particleCount: 110, spread: 90, startVelocity: 48, origin: { x: 0.5, y: 0.55 } });
  setTimeout(() => confetti({ ...base, particleCount: 70, spread: 140, startVelocity: 32, scalar: 1.1, origin: { x: 0.5, y: 0.5 } }), 250);
}

// Two cannons from the sides (birthday page)
export function sides() {
  const end = Date.now() + 1400;
  (function frame() {
    confetti({ ...base, particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.75 } });
    confetti({ ...base, particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.75 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
