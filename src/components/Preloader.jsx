import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = ({ onFinish }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      onFinish?.();
    }, 1500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-[#050414]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-display text-xl font-semibold uppercase tracking-[0.35em] sm:text-2xl"
          >
            <span className="text-[#8245ec]">&lt;</span>
            <span className="text-gradient-aurora">Rinchen/Dawa</span>
            <span className="text-[#8245ec]">&gt;</span>
          </motion.div>

          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10 sm:w-56">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#8245ec] via-[#a855f7] to-[#35c3ff]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="font-mono text-[10px] uppercase tracking-[0.5em] text-gray-500"
          >
            Loading Experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

Preloader.propTypes = {
  onFinish: PropTypes.func,
};

export default Preloader;
