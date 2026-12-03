import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "@react-three/drei";
import { EASE } from "./ui";

// Ink screen with the name and a thin gold line while the valley loads.
export default function Loader() {
  const { progress, active, loaded } = useProgress();
  const [minTimePassed, setMinTimePassed] = useState(false);
  const [giveUp, setGiveUp] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setMinTimePassed(true), 1400);
    const b = setTimeout(() => setGiveUp(true), 9000); // never block the page
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const done = giveUp || (minTimePassed && loaded > 0 && !active);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06080d]"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <motion.p
            className="font-serif text-5xl text-[#ece6da] md:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            Rinchen <em className="italic text-[#d9a65a]">Dawa</em>
          </motion.p>
          <div className="mt-8 h-px w-48 overflow-hidden bg-white/10">
            <div
              className="h-full bg-[#d9a65a] transition-[width] duration-500 ease-out"
              style={{ width: `${Math.max(8, progress)}%` }}
            />
          </div>
          <p className="font-geistmono mt-4 text-[10px] uppercase tracking-[0.3em] text-[#6f6a60]">Entering the valley</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
