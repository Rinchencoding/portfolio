import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./ui";
import { SOCIALS } from "./Chapters";

const ITEMS = [
  { id: "top", label: "Prologue" },
  { id: "about", label: "Where it begins" },
  { id: "education", label: "Roots" },
  { id: "skills", label: "The craft" },
  { id: "certificate", label: "Milestones" },
  { id: "experience", label: "Building" },
  { id: "work", label: "Selected work" },
  { id: "contact", label: "Sunrise" },
];

// Floating glass pill: monogram, the chapter you are in, and a menu that
// opens into a full-screen chapter list.
export default function Nav() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ITEMS.findIndex((it) => it.id === e.target.id));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    ITEMS.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const current = ITEMS[Math.max(0, active)];

  return (
    <>
      <header className="fixed inset-x-0 top-5 z-40 flex justify-center px-4">
        <nav className="font-geist flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0d14]/60 p-1.5 pl-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <button onClick={() => go("top")} className="font-serif text-xl text-[#ece6da]" aria-label="Back to the start">
            R<span className="italic text-[#d9a65a]">D</span>
          </button>
          <span className="mx-2 h-4 w-px bg-white/10" />
          <span className="hidden min-w-[190px] items-center gap-3 text-sm text-[#c9c1b2] sm:flex">
            <span className="font-geistmono text-[11px] text-[#d9a65a]">
              {String(Math.max(0, active)).padStart(2, "0")} / 07
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {current.label}
              </motion.span>
            </AnimatePresence>
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative ml-1 flex h-9 items-center gap-3 rounded-full bg-white/[0.06] pl-4 pr-3 text-sm text-[#ece6da] transition-colors duration-500 hover:bg-white/[0.12]"
          >
            {open ? "Close" : "Chapters"}
            <span className="relative h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open ? "top-1.5 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open ? "top-1.5 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col justify-center bg-[#06080d]/85 px-6 backdrop-blur-3xl md:px-[7vw]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ol className="space-y-1 md:space-y-2">
              {ITEMS.map((it, i) => (
                <li key={it.id} className="overflow-hidden">
                  <motion.button
                    onClick={() => go(it.id)}
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.08 + i * 0.05, ease: EASE }}
                    className="group flex items-baseline gap-5 text-left"
                  >
                    <span className="font-geistmono text-xs text-[#d9a65a]">{String(i).padStart(2, "0")}</span>
                    <span
                      className={`font-serif text-4xl transition-colors duration-500 md:text-6xl ${
                        i === active ? "italic text-[#ece6da]" : "text-[#7e786d] group-hover:text-[#ece6da]"
                      }`}
                    >
                      {it.label}
                    </span>
                  </motion.button>
                </li>
              ))}
            </ol>
            <motion.div
              className="font-geist mt-14 flex gap-8 text-sm text-[#9d978b]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            >
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#ece6da]">
                  {s.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
