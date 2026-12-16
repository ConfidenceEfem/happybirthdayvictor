import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getState, subscribe, toggleMusic } from "../lib/music.js";

// Small round button in the corner: shows once the song has started.
export default function MusicButton() {
  const { started, muted } = useSyncExternalStore(subscribe, getState);
  return (
    <AnimatePresence>
      {started && (
        <motion.button
          key="music"
          type="button"
          onClick={toggleMusic}
          aria-label={muted ? "Play music" : "Mute music"}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed right-4 top-4 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ice backdrop-blur-md"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H3v6h3l5 4V5z" />
            {muted ? (
              <path d="M16 9l5 6M21 9l-5 6" />
            ) : (
              <>
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
              </>
            )}
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
