import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Background from "./components/Background.jsx";
import LockScreen from "./components/LockScreen.jsx";
import GiftScreen from "./components/GiftScreen.jsx";
import BirthdayScreen from "./components/BirthdayScreen.jsx";
import LetterScreen from "./components/LetterScreen.jsx";
import ScrollScreen from "./components/ScrollScreen.jsx";
import MusicButton from "./components/MusicButton.jsx";

// The whole journey, in order:
// lock → gift → birthday → letter (burns) → scroll → (back to lock)
export default function App() {
  const [stage, setStage] = useState("lock");

  // jump to the top whenever the page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage]);

  return (
    <>
      <Background />
      <MusicButton />
      <AnimatePresence mode="wait">
        {stage === "lock" && <LockScreen key="lock" onUnlock={() => setStage("gift")} />}
        {stage === "gift" && <GiftScreen key="gift" onNext={() => setStage("birthday")} />}
        {stage === "birthday" && <BirthdayScreen key="birthday" onYes={() => setStage("letter")} />}
        {stage === "letter" && <LetterScreen key="letter" onDone={() => setStage("scroll")} />}
        {stage === "scroll" && <ScrollScreen key="scroll" onRestart={() => setStage("lock")} />}
      </AnimatePresence>
    </>
  );
}
