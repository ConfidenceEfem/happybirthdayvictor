import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../config.js";
import { burst } from "../lib/confetti.js";
import { startMusic } from "../lib/music.js";
import Screen from "./Screen.jsx";

function GiftBox({ phase }) {
  const open = phase === "open";
  return (
    <svg viewBox="0 0 240 260" className="relative z-10 w-60 overflow-visible drop-shadow-[0_24px_40px_rgba(42,92,255,0.55)] sm:w-72">
      <defs>
        <linearGradient id="gb-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a7fff" />
          <stop offset="1" stopColor="#12308f" />
        </linearGradient>
        <linearGradient id="gb-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7aa5ff" />
          <stop offset="1" stopColor="#2a55d6" />
        </linearGradient>
        <linearGradient id="gb-rib" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9dbff" />
        </linearGradient>
        <radialGradient id="gb-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#8ccaff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* body */}
      <rect x="40" y="120" width="160" height="124" rx="10" fill="url(#gb-body)" />
      <rect x="148" y="120" width="52" height="124" rx="10" fill="#000" opacity="0.16" />
      <rect x="110" y="120" width="20" height="124" fill="url(#gb-rib)" />

      {/* inside glow once opened */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <rect x="46" y="118" width="148" height="14" rx="7" fill="#0a1a55" />
        <ellipse cx="120" cy="120" rx="70" ry="16" fill="url(#gb-glow)" />
      </motion.g>

      {/* lid + bow (flies off) */}
      <motion.g
        animate={open ? { y: -190, rotate: -28, x: -30, opacity: 0 } : { y: 0, rotate: 0, x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ originX: 0.5, originY: 0.5 }}
      >
        <rect x="28" y="88" width="184" height="42" rx="10" fill="url(#gb-lid)" />
        <rect x="110" y="88" width="20" height="42" fill="url(#gb-rib)" />
        <rect x="28" y="88" width="184" height="12" rx="10" fill="#fff" opacity="0.2" />
        {/* bow */}
        <ellipse cx="90" cy="76" rx="30" ry="15" transform="rotate(-24 90 76)" fill="url(#gb-rib)" stroke="#8fb9f5" strokeWidth="1.5" />
        <ellipse cx="150" cy="76" rx="30" ry="15" transform="rotate(24 150 76)" fill="url(#gb-rib)" stroke="#8fb9f5" strokeWidth="1.5" />
        <ellipse cx="90" cy="77" rx="16" ry="6" transform="rotate(-24 90 77)" fill="#9cc6ff" opacity="0.55" />
        <ellipse cx="150" cy="77" rx="16" ry="6" transform="rotate(24 150 77)" fill="#9cc6ff" opacity="0.55" />
        <circle cx="120" cy="86" r="11" fill="#fff" stroke="#8fb9f5" strokeWidth="1.5" />
      </motion.g>
    </svg>
  );
}

const RISERS = ["💙", "✨", "🦋", "💎", "💙", "✨", "🤍", "💙", "✨", "🦋", "💙", "✨"];

export default function GiftScreen({ onNext }) {
  const [phase, setPhase] = useState("closed"); // closed | shaking | open
  const timers = useRef([]);

  const risers = useMemo(
    () =>
      RISERS.map((e, i) => ({
        e,
        x: (Math.random() - 0.5) * 260,
        y: 170 + Math.random() * 190,
        size: 18 + Math.random() * 18,
        delay: 0.1 + i * 0.12,
      })),
    []
  );

  const openGift = useCallback(() => {
    if (phase !== "closed") return;
    startMusic(); // song starts the moment the gift box is tapped
    setPhase("shaking");
    timers.current.push(
      setTimeout(() => {
        setPhase("open");
        burst();
      }, 750),
      setTimeout(onNext, 750 + 3400)
    );
  }, [phase, onNext]);

  // optional: open by itself
  useEffect(() => {
    if (!CONFIG.autoOpenGift) return;
    const t = setTimeout(openGift, 2600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const words = CONFIG.giftTitle.split(" ");

  return (
    <Screen className="gap-6">
      {/* "This is for you, my love" */}
      <h2 className="text-center font-script text-[3.2rem] leading-[1.05] text-white drop-shadow-[0_0_24px_rgba(77,141,255,0.8)] sm:text-6xl">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="mr-3 inline-block"
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.4 + i * 0.28, duration: 0.9, ease: "easeOut" }}
          >
            {w}
          </motion.span>
        ))}
        <motion.span
          className="inline-block"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: [0, 1.4, 1] }}
          transition={{ delay: 0.4 + words.length * 0.28 + 0.2, duration: 0.7 }}
        >
          💙
        </motion.span>
      </h2>

      {/* the box */}
      <div className="relative mt-4 flex h-[19rem] w-full items-end justify-center sm:h-[22rem]">
        {/* floor glow */}
        <div className="absolute bottom-2 h-10 w-56 rounded-[50%] bg-royal/50 blur-2xl" />

        {/* rays of light */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[38%] h-[34rem] w-[34rem] max-w-none"
          style={{
            x: "-50%",
            y: "-50%",
            background:
              "repeating-conic-gradient(from 0deg, rgba(170,215,255,0.6) 0deg 7deg, transparent 7deg 18deg)",
            WebkitMaskImage: "radial-gradient(circle, #000 0%, transparent 62%)",
            maskImage: "radial-gradient(circle, #000 0%, transparent 62%)",
          }}
          initial={{ opacity: 0, scale: 0.2, rotate: 0 }}
          animate={
            phase === "open"
              ? { opacity: 1, scale: 1, rotate: 360 }
              : { opacity: 0, scale: 0.2, rotate: 0 }
          }
          transition={{
            opacity: { duration: 1.1 },
            scale: { duration: 1.1, ease: "easeOut" },
            rotate: { duration: 28, ease: "linear", repeat: Infinity },
          }}
        />

        <motion.button
          type="button"
          aria-label="Open the gift"
          onClick={openGift}
          className="relative z-10 cursor-pointer bg-transparent outline-none"
          initial={{ opacity: 0, y: 60, scale: 0.7 }}
          animate={
            phase === "shaking"
              ? { opacity: 1, y: 0, scale: [1, 1.05, 1], rotate: [0, -7, 7, -9, 9, -5, 5, 0] }
              : phase === "open"
                ? { opacity: 1, y: 14, scale: 1.04, rotate: 0 }
                : { opacity: 1, y: [0, -12, 0], scale: 1, rotate: 0 }
          }
          transition={
            phase === "closed"
              ? { opacity: { duration: 0.9, delay: 1.2 }, y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 } }
              : { duration: 0.75 }
          }
          whileHover={phase === "closed" ? { scale: 1.05 } : undefined}
        >
          <GiftBox phase={phase} />
        </motion.button>

        {/* things floating out of the box */}
        {phase === "open" &&
          risers.map((r, i) => (
            <motion.span
              key={i}
              className="pointer-events-none absolute bottom-[44%] left-1/2 z-20"
              style={{ fontSize: r.size }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
              animate={{ x: r.x, y: -r.y, opacity: [0, 1, 1, 0], scale: [0.4, 1.1, 1] }}
              transition={{ delay: r.delay, duration: 2.4, ease: "easeOut" }}
            >
              {r.e}
            </motion.span>
          ))}
      </div>

      <motion.p
        className="text-center text-base tracking-wide text-sky"
        initial={{ opacity: 0 }}
        animate={phase === "closed" ? { opacity: [0.45, 1, 0.45] } : { opacity: 0 }}
        transition={phase === "closed" ? { delay: 2, duration: 2.2, repeat: Infinity } : { duration: 0.3 }}
      >
        Tap the gift box to open it 🎁
      </motion.p>

      {/* bright flash right before the next page */}
      {phase === "open" && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-30 bg-ice"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 0.95] }}
          transition={{ duration: 3.3, times: [0, 0.8, 1], ease: "easeIn" }}
        />
      )}
    </Screen>
  );
}
