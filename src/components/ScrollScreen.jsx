import { useMemo } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../config.js";
import Screen from "./Screen.jsx";

// slightly torn left/right edges
function raggedPolygon() {
  const n = 40;
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push(`${(Math.random() * 1.6).toFixed(2)}% ${((i / n) * 100).toFixed(2)}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(100 - Math.random() * 1.6).toFixed(2)}% ${((i / n) * 100).toFixed(2)}%`);
  return `polygon(${pts.join(",")})`;
}

// wooden rod with gold knobs
function Rod() {
  return (
    <div className="relative z-10 -mx-3 h-7">
      <div className="wood absolute inset-0 rounded-full shadow-[0_8px_18px_rgba(0,0,0,0.55)]" />
      <div className="absolute -left-2.5 top-1/2 h-9 w-4 -translate-y-1/2 rounded-md bg-gradient-to-b from-[#7a5a1c] via-[#f1d37a] to-[#7a5a1c]" />
      <div className="absolute -right-2.5 top-1/2 h-9 w-4 -translate-y-1/2 rounded-md bg-gradient-to-b from-[#7a5a1c] via-[#f1d37a] to-[#7a5a1c]" />
    </div>
  );
}

const BASE = 1.5; // seconds before the first line appears
const STEP = 0.75; // seconds between lines

export default function ScrollScreen({ onRestart }) {
  const clip = useMemo(raggedPolygon, []);
  const { title, paragraphs, signoff } = CONFIG.scroll;
  const total = BASE + (paragraphs.length + 2) * STEP;

  return (
    <Screen className="!justify-start pt-12">
      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* warm light behind the scroll */}
        <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-amber-300/10 blur-3xl" />

        <Rod />
        <div className="paper-roll relative z-[5] -mt-1 h-4 rounded-sm" />

        {/* the sheet unrolls downwards */}
        <div className="drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]">
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            transition={{ delay: 0.7, duration: 2.6, ease: [0.45, 0.05, 0.25, 1] }}
          >
            <div className="parchment px-7 py-9 text-[#3b2410]" style={{ clipPath: clip }}>
              <motion.h1
                className="text-center font-script text-[2.7rem] leading-none text-[#2a3f8f]"
                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: BASE, duration: 1 }}
              >
                {title}
              </motion.h1>

              <motion.div
                className="mx-auto my-5 h-px w-32 bg-gradient-to-r from-transparent via-[#7a5a2a]/70 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: BASE + 0.4, duration: 0.9 }}
              />

              <div className="space-y-4 font-old text-[1.06rem] leading-[1.7]">
                {paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: BASE + 0.6 + i * STEP, duration: 1 }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.div
                className="mt-7 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: BASE + 0.8 + paragraphs.length * STEP, duration: 1 }}
              >
                <p className="font-old italic text-[#5b3d1c]">{signoff}</p>
                <p className="font-script text-4xl text-[#2a3f8f]">Okenna Chimgozirim Jacinta.</p>
                <br/>
                <div className="mx-auto mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#7fb7ff] to-[#1f46c4] text-lg shadow-[0_4px_10px_rgba(0,0,0,0.45),inset_0_-3px_5px_rgba(0,0,60,0.4)]">
                  💙
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="paper-roll relative z-[5] -mb-1 h-4 rounded-sm" />
        <Rod />
      </motion.div>

      {/* back to the start */}
      <motion.button
        type="button"
        onClick={onRestart}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: total + 0.6, duration: 0.9 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="animate-pulse-glow mt-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-royal to-azure px-8 py-3.5 text-base font-medium text-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        Back to the start
      </motion.button>
    </Screen>
  );
}
