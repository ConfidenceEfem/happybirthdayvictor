import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../config.js";
import { sides } from "../lib/confetti.js";
import Screen from "./Screen.jsx";

/* ───────── big bold letters that spring in one by one ───────── */
function Letters({ text, className = "", delay = 0 }) {
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="text-shine inline-block"
          initial={{ y: 46, opacity: 0, rotateX: -80 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{ delay: delay + i * 0.05, type: "spring", stiffness: 210, damping: 15 }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ───────── rising balloons ───────── */
const BALLOON_COLORS = [
  ["#8ccaff", "#2a5cff"],
  ["#ffffff", "#9cc6ff"],
  ["#4d8dff", "#12308f"],
  ["#bfe0ff", "#4d8dff"],
];

function Balloons() {
  const items = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        left: 4 + ((i * 11) % 92),
        size: 34 + Math.random() * 26,
        dur: 15 + Math.random() * 12,
        delay: -Math.random() * 20,
        dx: `${(Math.random() - 0.5) * 14}vw`,
        c: BALLOON_COLORS[i % BALLOON_COLORS.length],
        id: i,
      })),
    []
  );
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((b) => (
        <svg
          key={b.id}
          viewBox="0 0 40 64"
          className="absolute opacity-70"
          style={{
            left: `${b.left}%`,
            bottom: "-24vh",
            width: b.size,
            "--dx": b.dx,
            animation: `rise ${b.dur}s ease-in-out ${b.delay}s infinite`,
          }}
        >
          <defs>
            <radialGradient id={`bl-${b.id}`} cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor={b.c[0]} />
              <stop offset="1" stopColor={b.c[1]} />
            </radialGradient>
          </defs>
          <ellipse cx="20" cy="21" rx="16" ry="20" fill={`url(#bl-${b.id})`} />
          <ellipse cx="14" cy="13" rx="4" ry="7" fill="#fff" opacity="0.4" transform="rotate(20 14 13)" />
          <path d="M17 41 L20 45 L23 41 Z" fill={b.c[1]} />
          <path d="M20 45 C 14 52, 26 56, 20 63" stroke="#cfe6ff" strokeWidth="0.8" fill="none" opacity="0.7" />
        </svg>
      ))}
    </div>
  );
}

/* ───────── photos ───────── */
function Photo({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy via-[#173184] to-royal text-sky">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
        <span className="text-xs tracking-wide opacity-80">Your photo here 💙</span>
      </div>
    );
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} className="h-full w-full object-cover" draggable={false} />;
}

function PhotoStack({ photos }) {
  const n = photos.length;
  if (n === 0) return null;
  const [front, setFront] = useState(0);

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => setFront((f) => (f + 1) % n), 4200);
    return () => clearInterval(id);
  }, [n, front]);

  const xs = [0, 30, -30];
  const rs = [-2, 8, -8];

  return (
    <button
      type="button"
      onClick={() => setFront((f) => (f + 1) % n)}
      aria-label="Next photo"
      className="relative mx-auto block h-[23rem] w-64 cursor-pointer bg-transparent sm:h-[27rem] sm:w-72"
    >
      {photos.map((p, i) => {
        const o = (i - front + n) % n;
        const k = Math.min(o, 2);
        return (
          <motion.figure
            key={i}
            className="absolute inset-x-0 top-2 m-0 rounded-sm bg-white p-3 pb-3 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)]"
            style={{ zIndex: n - o }}
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            animate={{
              opacity: o > 2 ? 0 : 1,
              x: xs[k],
              y: k * 16,
              rotate: rs[k],
              scale: 1 - k * 0.07,
            }}
            transition={{ type: "spring", stiffness: 110, damping: 15, opacity: { duration: 0.5 } }}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-navy">
              <Photo src={`${import.meta.env.BASE_URL}photos/${p.file}`} alt={p.caption} />
            </div>
            <figcaption className="pt-3 text-center font-script text-2xl leading-none text-navy">{p.caption}</figcaption>
          </motion.figure>
        );
      })}
    </button>
  );
}

/* ───────── "why did you click no" popup ───────── */
function NoModal({ count, onClose }) {
  const msgs = CONFIG.noMessages;
  const m = msgs[Math.min(count, msgs.length) - 1];
  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-5 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-sm overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-[#12275f] to-[#0a1538] p-7 text-center shadow-[0_30px_90px_-10px_rgba(0,0,0,0.8)]"
        initial={{ scale: 0.6, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
      >
        <motion.div
          key={count}
          className="text-7xl"
          animate={{ rotate: [0, -12, 12, -8, 8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 0.8 }}
        >
          {m.emoji}
        </motion.div>
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute top-[4.3rem] text-base"
            style={{ left: i === 0 ? "34%" : "62%" }}
            animate={{ y: [0, 16, 32], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.6 }}
          >
            💧
          </motion.span>
        ))}
        <h3 className="mt-4 font-display text-2xl font-semibold italic text-white">{m.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ice/80">{m.text}</p>
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.04 }}
          onClick={onClose}
          className="animate-pulse-glow mt-6 w-full rounded-full bg-gradient-to-r from-royal to-azure py-3.5 text-base font-medium text-white"
        >
          {CONFIG.noBackLabel}
        </motion.button>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ───────── the page ───────── */
export default function BirthdayScreen({ onYes }) {
  const [noCount, setNoCount] = useState(0);
  const [showNo, setShowNo] = useState(false);

  useEffect(() => {
    const t = setTimeout(sides, 700);
    return () => clearTimeout(t);
  }, []);

  const yesScale = Math.min(1 + noCount * 0.1, 1.35);
  const noScale = Math.max(1 - noCount * 0.1, 0.7);

  return (
    <Screen className="!justify-start gap-0 pt-14">
      <Balloons />

      {/* small chip */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="rounded-full border border-sky/30 bg-white/[0.06] px-4 py-1.5 text-xs uppercase tracking-[0.28em] text-sky backdrop-blur"
      >
        ✦ {CONFIG.chip} ✦
      </motion.div>

      {/* BIG caption */}
      <h1 className="mt-6 text-center font-display font-black uppercase leading-[0.95] drop-shadow-[0_0_34px_rgba(60,120,255,0.75)]">
<Letters
  text="Happy Birthday"
  delay={0.5}
  className="text-[clamp(1.4rem,6.6vw,2.6rem)] tracking-normal whitespace-nowrap"
/>  
      <br />
        <Letters text={CONFIG.name} delay={1.2} className="mt-1 text-[clamp(2.8rem,15.5vw,6.5rem)] tracking-tight" />
      </h1>

      {/* small wishes */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.9 }}
        className="mt-6 max-w-md text-center text-[15px] leading-relaxed text-ice/75"
      >
        {CONFIG.shortWish}
      </motion.p>

      <div className="mt-4 flex max-w-md flex-wrap justify-center gap-2">
        {CONFIG.wishChips.map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.3 + i * 0.18, type: "spring", stiffness: 200, damping: 14 }}
            className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[13px] text-sky backdrop-blur"
          >
            💙 {c}
          </motion.span>
        ))}
      </div>

      {/* pictures */}
      <motion.div
        className="mt-10 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
      >
        <PhotoStack photos={CONFIG.photos} />
      </motion.div>

      {/* the question */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mt-10 w-full max-w-sm rounded-[1.75rem] border border-white/15 bg-white/[0.06] px-6 py-7 text-center shadow-[0_0_80px_-24px_rgba(60,120,255,0.8)] backdrop-blur-xl"
      >
        <p className="font-script text-4xl text-white">{CONFIG.askTitle}</p>
        <p className="mt-2 text-[15px] text-ice/75">{CONFIG.askText}</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <motion.button
            type="button"
            animate={{ scale: yesScale }}
            whileTap={{ scale: yesScale * 0.94 }}
            whileHover={{ scale: yesScale * 1.05 }}
            onClick={onYes}
            className="animate-pulse-glow rounded-full bg-gradient-to-r from-royal to-azure px-7 py-3.5 text-base font-medium text-white"
          >
            {CONFIG.yesLabel}
          </motion.button>
          <motion.button
            type="button"
            animate={{ scale: noScale }}
            whileTap={{ scale: noScale * 0.94 }}
            onClick={() => {
              setNoCount((c) => c + 1);
              setShowNo(true);
            }}
            className="rounded-full border border-white/25 bg-white/[0.05] px-6 py-3.5 text-base text-ice/80"
          >
            {CONFIG.noLabel}
          </motion.button>
        </div>
      </motion.section>

      <div className="h-6" />

      <AnimatePresence>{showNo && <NoModal key="no" count={noCount} onClose={() => setShowNo(false)} />}</AnimatePresence>
    </Screen>
  );
}
