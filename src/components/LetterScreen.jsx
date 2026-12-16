import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../config.js";
import Screen from "./Screen.jsx";
import BurnEffect from "./BurnEffect.jsx";

const LW = 260; // letter width
const LH = 360; // letter height

/* the letter: beige paper, burgundy + gold + rose details */
function LetterPaper() {
  const { greeting, lines } = CONFIG.letter;
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[6px] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      style={{
        background: "linear-gradient(165deg,#fcf5e6 0%,#f3e4c4 55%,#ead6ae 100%)",
        color: "#4a1220",
      }}
    >
      {/* burgundy header band */}
      <div
        className="absolute inset-x-0 top-0 flex h-[66px] flex-col items-center justify-center"
        style={{ background: "linear-gradient(135deg,#9a2a42 0%,#6b1628 55%,#4f0f1e 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #f6e3b8 1px, transparent 1.4px)",
            backgroundSize: "10px 10px",
          }}
        />
        <span className="relative text-[10px] uppercase tracking-[0.35em] text-[#f3dfb0]">A letter for you</span>
        <span className="relative mt-1 text-lg">💌</span>
      </div>
      {/* gold line */}
      <div
        className="absolute inset-x-0 top-[66px] h-[3px]"
        style={{ background: "linear-gradient(90deg,#b8923f,#f1d98f,#b8923f)" }}
      />
      {/* thin burgundy frame */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 top-[78px] rounded-[4px] border border-[#8c2238]/40" />

      <div className="relative flex h-full flex-col items-center px-7 pb-6 pt-[84px] text-center">
        <p className="font-script text-[2rem] leading-[0.95] text-[#8c2238]">{greeting}</p>
        <div className="my-2.5 flex items-center gap-2 text-[10px] text-[#c9677b]">
          <span className="h-px w-10 bg-[#c9677b]/60" />♥<span className="h-px w-10 bg-[#c9677b]/60" />
        </div>
        <div className="space-y-2 font-old text-[14px] italic leading-snug">
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <p className="mt-auto font-script text-2xl text-[#8c2238]">— {CONFIG.sender}</p>
        <p className="mt-0.5 text-[10px] tracking-[0.5em] text-[#c9677b]">♥ ♥ ♥</p>
      </div>
    </div>
  );
}

/*
  The envelope is drawn in TWO layers so the letter can slide out from
  *inside* it:   back layer (z 1)  <  letter (z 2)  <  front pocket layer (z 3)
  Both layers share exactly the same entrance / exit animation.
*/
function EnvLayer({ z, out, children }) {
  return (
    <motion.div
      className="absolute left-[15px] top-[250px] h-[190px] w-[290px]"
      style={{ zIndex: z }}
      initial={{ opacity: 0, y: 70, scale: 0.7 }}
      animate={out ? { opacity: 0, y: 110, scale: 0.92 } : { opacity: 1, y: 0, scale: 1 }}
      transition={out ? { duration: 0.9, ease: "easeIn" } : { type: "spring", stiffness: 140, damping: 14 }}
    >
      {children}
    </motion.div>
  );
}

const FLAP_SHAPE = { clipPath: "polygon(0 0, 100% 0, 50% 100%)" };

/*
  Timeline
  0.0s  envelope pops in
  1.0s  seal breaks, flap folds open
  2.0s  letter slides out
  3.3s  letter is in front of him  → stays CONFIG.letterSeconds
  then  letter burns → scroll page
*/
export default function LetterScreen({ onDone }) {
  const [phase, setPhase] = useState("closed"); // closed | flap | rise | show | burn
  const [flapUp, setFlapUp] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    at(1000, () => setPhase("flap"));
    at(1430, () => setFlapUp(true));
    at(2000, () => setPhase("rise"));
    at(3300, () => setPhase("show"));
    at(3300 + 1100 + CONFIG.letterSeconds * 1000, () => setPhase("burn"));
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const letterAnim = {
    closed: { y: 258, scale: 0.5 },
    flap: { y: 248, scale: 0.5 },
    rise: { y: -14, scale: 0.72 },
    show: { y: 62, scale: 1 },
    burn: { y: 62, scale: 1 },
  }[phase];

  const out = phase === "show" || phase === "burn";

  return (
    <Screen>
      <div className="relative h-[470px] w-[320px] max-[340px]:scale-90">
        {/* warm glow while burning */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[230px] h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/40 blur-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "burn" ? [0, 0.9, 0.7, 0] : 0 }}
          transition={{ duration: 4.2 }}
        />

        {/* blue light behind the letter */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[230px] h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/35 blur-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "burn" ? 0 : 1 }}
          transition={{ duration: 1.2 }}
        />

        {/* ───── envelope: BACK layer ───── */}
        <EnvLayer z={1} out={out}>
          <div className="absolute inset-0 rounded-md bg-gradient-to-b from-[#2a50c8] to-[#173184] shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
          {/* flap once it has swung open (sits behind the letter) */}
          {flapUp && (
            <motion.div
              className="absolute left-0 top-0 h-[104px] w-full origin-top"
              style={{ transformPerspective: 900 }}
              initial={{ rotateX: 90 }}
              animate={{ rotateX: 180 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="h-full w-full bg-gradient-to-b from-[#1f43b5] to-[#3a66ee]" style={FLAP_SHAPE} />
            </motion.div>
          )}
        </EnvLayer>

        {/* ───── the letter ───── */}
        <motion.div
          className="absolute left-[30px] top-0"
          style={{ width: LW, height: LH, transformOrigin: "50% 0%", zIndex: out ? 6 : 2 }}
          initial={{ y: 258, scale: 0.5 }}
          animate={letterAnim}
          transition={
            phase === "rise"
              ? { duration: 1.3, ease: [0.3, 0.9, 0.3, 1] }
              : phase === "show"
                ? { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.5 }
          }
        >
          <BurnEffect
            width={LW}
            height={LH}
            burning={phase === "burn"}
            duration={3600}
            onComplete={() => setTimeout(onDone, 300)}
          >
            <LetterPaper />
          </BurnEffect>
        </motion.div>

        {/* ───── envelope: FRONT layer (pocket, closed flap, seal) ───── */}
        <EnvLayer z={3} out={out}>
          {/* closed flap folds up, then hands over to the back layer */}
          {!flapUp && (
            <motion.div
              className="absolute left-0 top-0 z-[1] h-[104px] w-full origin-top"
              style={{ transformPerspective: 900 }}
              animate={{ rotateX: phase === "closed" ? 0 : 90 }}
              transition={{ duration: 0.42, ease: "easeIn" }}
            >
              <div className="h-full w-full bg-gradient-to-b from-[#4f7dff] to-[#2d59dc]" style={FLAP_SHAPE} />
            </motion.div>
          )}

          <div
            className="absolute inset-0 z-[2] bg-gradient-to-b from-[#3c69f0] to-[#1d3fb0]"
            style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }}
          />
          <div
            className="pointer-events-none absolute inset-0 z-[2] bg-white/10"
            style={{ clipPath: "polygon(0 100%, 42% 52%, 50% 55%, 58% 52%, 100% 100%, 98% 100%, 50% 58%, 2% 100%)" }}
          />

          {/* wax seal */}
          <motion.div
            className="absolute left-1/2 top-[104px] z-[3] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#9fd3ff] to-[#2a5cff] text-xl shadow-[0_6px_18px_rgba(0,0,0,0.5),inset_0_-3px_6px_rgba(0,0,40,0.4)]"
            animate={
              phase === "closed"
                ? { scale: [1, 1.1, 1], rotate: 0, opacity: 1 }
                : { scale: [1, 1.3, 0], rotate: 40, opacity: [1, 1, 0] }
            }
            transition={phase === "closed" ? { duration: 1.6, repeat: Infinity } : { duration: 0.55 }}
          >
            💙
          </motion.div>
        </EnvLayer>
      </div>
    </Screen>
  );
}
