import { motion } from "framer-motion";

// Every page is wrapped in this so they all fade/scale in and out the same way.
export default function Screen({ children, className = "" }) {
  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.97, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 mx-auto flex min-h-dvh w-full flex-col items-center justify-center px-5 py-10 ${className}`}
    >
      {children}
    </motion.main>
  );
}
