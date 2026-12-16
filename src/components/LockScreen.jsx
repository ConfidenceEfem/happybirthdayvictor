import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../config.js";
import Screen from "./Screen.jsx";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"];

function Padlock({ open, wrong }) {
  return (
    <motion.svg
      viewBox="0 0 64 76"
      className="h-[72px] w-16 overflow-visible drop-shadow-[0_8px_22px_rgba(77,141,255,0.75)]"
      animate={wrong ? { rotate: [0, -9, 9, -6, 6, 0] } : open ? { scale: [1, 1.18, 1] } : { y: [0, -3, 0] }}
      transition={wrong || open ? { duration: 0.6 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="lk-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fd3ff" />
          <stop offset="1" stopColor="#2a5cff" />
        </linearGradient>
        <linearGradient id="lk-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#9db8ec" />
        </linearGradient>
      </defs>
      <motion.path
        d="M18 34 V24 a14 14 0 0 1 28 0 V34"
        fill="none"
        stroke="url(#lk-metal)"
        strokeWidth="6"
        strokeLinecap="round"
        animate={open ? { y: -10, rotate: -34 } : { y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 12 }}
        style={{ originX: 1, originY: 1 }}
      />
      <rect x="8" y="32" width="48" height="38" rx="10" fill="url(#lk-body)" />
      <rect x="8" y="32" width="48" height="14" rx="10" fill="white" opacity="0.18" />
      <circle cx="32" cy="48" r="5" fill="#0b1b4d" />
      <rect x="30" y="50" width="4" height="11" rx="2" fill="#0b1b4d" />
    </motion.svg>
  );
}

export default function LockScreen({ onUnlock }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle"); // idle | wrong | ok
  const len = CONFIG.passcode.length;
  const timers = useRef([]);

  const press = useCallback(
    (d) => {
      if (status !== "idle") return;
      if (d === "clear") return setCode("");
      if (d === "back") return setCode((c) => c.slice(0, -1));
      setCode((c) => (c.length < len ? c + d : c));
    },
    [status, len]
  );

  // check the code as soon as all digits are entered
  useEffect(() => {
    if (code.length !== len) return;
    const t = setTimeout(() => {
      if (code === CONFIG.passcode) {
        setStatus("ok");
        timers.current.push(setTimeout(onUnlock, 1700));
      } else {
        setStatus("wrong");
        timers.current.push(
          setTimeout(() => {
            setCode("");
            setStatus("idle");
          }, 850)
        );
      }
    }, 220);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // physical keyboard support
  useEffect(() => {
    const onKey = (e) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("back");
      else if (e.key === "Escape") press("clear");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  const message =
    status === "ok"
      ? "Unlocked 💙"
      : status === "wrong"
        ? "Hmm, that's not it… try again 💙"
        : "Enter the secret code";

  return (
    <Screen>
      <motion.div
        animate={status === "wrong" ? { x: [0, -14, 14, -10, 10, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.55 }}
        className="relative w-full max-w-[22rem] rounded-[2rem] border border-white/15 bg-white/[0.06] px-6 pb-7 pt-8 shadow-[0_0_90px_-20px_rgba(60,120,255,0.75)] backdrop-blur-xl"
      >
        {/* glow ring on success */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[2rem] border border-sky"
          initial={{ opacity: 0 }}
          animate={{ opacity: status === "ok" ? [0, 1, 0.5] : 0 }}
          transition={{ duration: 1 }}
        />

        <div className="flex flex-col items-center">
          <Padlock open={status === "ok"} wrong={status === "wrong"} />

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-5 font-display text-[1.9rem] font-semibold italic tracking-tight text-white"
          >
            For You, {CONFIG.name}
          </motion.h1>

          <p
            className={`mt-1 h-5 text-sm tracking-wide transition-colors ${
              status === "wrong" ? "text-rose-300" : "text-sky/80"
            }`}
          >
            {message}
          </p>

          {/* the dots */}
          <div className="mt-5 flex gap-4">
            {Array.from({ length: len }).map((_, i) => {
              const filled = i < code.length;
              return (
                <motion.span
                  key={i}
                  animate={{ scale: filled ? [1, 1.35, 1] : 1 }}
                  transition={{ duration: 0.25 }}
                  className={`h-3.5 w-3.5 rounded-full border transition-all duration-200 ${
                    status === "wrong"
                      ? "border-rose-300 bg-rose-300 shadow-[0_0_14px_rgba(253,164,175,0.9)]"
                      : filled
                        ? "border-sky bg-sky shadow-[0_0_14px_rgba(140,202,255,0.95)]"
                        : "border-white/35 bg-transparent"
                  }`}
                />
              );
            })}
          </div>

          {/* the keypad */}
          <div className="mt-7 grid w-full grid-cols-3 gap-3">
            {KEYS.map((k) => (
              <motion.button
                key={k}
                type="button"
                whileTap={{ scale: 0.88 }}
                whileHover={{ backgroundColor: "rgba(77,141,255,0.25)" }}
                onClick={() => press(k)}
                aria-label={k === "back" ? "Delete" : k === "clear" ? "Clear" : k}
                className="flex h-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] text-2xl font-light text-ice shadow-inner shadow-white/5"
              >
                {k === "clear" ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                ) : k === "back" ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z" />
                    <path d="M13 9.5l5 5M18 9.5l-5 5" />
                  </svg>
                ) : (
                  k
                )}
              </motion.button>
            ))}
          </div>

          {CONFIG.hint && (
            <p className="mt-6 text-xs tracking-wide text-ice/55">Hint: {CONFIG.hint}</p>
          )}
        </div>
      </motion.div>
    </Screen>
  );
}
