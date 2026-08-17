import React, { useMemo, useCallback } from "react";
import PropTypes from "prop-types";
import ReactTypingEffect from "react-typing-effect";
import { motion } from "framer-motion";
import RobotModel from "../RobotModel";
import drukcraftImage from "../../assets/work_logo/drukcraft.png";
import yoloImage from "../../assets/work_logo/yolo.png";
import gyalsungImage from "../../assets/work_logo/nhdcl.png";
import "./About.css";

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const heroImage = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const About = ({ heroReady = true }) => {
  const stars = useMemo(
    () =>
      Array.from({ length: 18 }).map(() => ({
        left: -10 + Math.random() * 120,
        top: -5 + Math.random() * 110,
        size: 3 + Math.random() * 3,
        delay: Math.random() * 8,
        duration: 3 + Math.random() * 3,
        trail: 140 + Math.random() * 180,
        angle: -40 + Math.random() * 18,
        travelX: 260 + Math.random() * 140,
        travelY: 120 + Math.random() * 160,
      })),
    []
  );

  const highlightCards = useMemo(
    () => [
      {
        title: "Fullstack Delivery",
        description:
          "React, Next.js, Node.js, and Spring Boot — shipping scalable products end to end.",
      },
      {
        title: "Design Systems",
        description:
          "Reusable component libraries, consistent motion, and accessible UI patterns.",
      },
      {
        title: "Rapid Iteration",
        description:
          "Collaborative sprints to turn rough concepts into polished prototypes fast.",
      },
    ],
    []
  );

  const focusAreas = useMemo(
    () => [
      "Obsessed with clear user journeys and thoughtful micro-interactions.",
      "Comfortable across databases, CI/CD tooling, and modern cloud hosting.",
      "Collaborates closely with designers, stakeholders, and engineers.",
    ],
    []
  );

  const handleContactScroll = useCallback(() => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const caseStudies = useMemo(
    () => [
      {
        title: "DrukCraft",
        description:
          "An eCommerce case study focused on clean product discovery, quick browsing, and a smooth checkout flow.",
        image: drukcraftImage,
        figmaLink: "https://www.figma.com/design/vybZPivXbRnkTz4EGv1L21/DrukCraft?node-id=0-1&p=f&t=yRpsD4d3Gm7gxyq3-0",
      },
      {
        title: "Yolo Bhutan",
        description:
          "A full-stack marketplace concept designed to connect local sellers with a more modern shopping experience.",
        image: yoloImage,
        figmaLink: "https://www.figma.com/design/kuaiJYKhfCagT1802YSu6P/Yolo?node-id=0-1&p=f&t=8TM3Q2E4ygGzNdP8-0",
      },
      {
        title: "Gyalsung Academy",
        description:
          "A management interface case study built around clarity, structure, and simple navigation for everyday use.",
        image: gyalsungImage,
        figmaLink: "https://www.figma.com/design/kNpUIxE69WTrFwEDiuNFRS/NHDCL-FMS-Phase-ll?node-id=30-4766&p=f&t=tZFnV4lb5EvD0LdX-0",
      },
    ],
    []
  );

  return (
    <div className="relative overflow-hidden py-24 px-[6vw] md:px-[6vw] lg:px-[4vw] font-sans">
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute -left-28 top-16 h-72 w-72 rounded-full bg-[#8245ec]/25 blur-3xl" />
        <span className="absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 translate-x-1/3 rounded-full bg-[#35c3ff]/15 blur-3xl" />
        <span className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#ff7ad9]/10 blur-3xl" />
      </div>

      <div className="shooting-stars" aria-hidden="true">
        {stars.map((s, index) => (
          <span
            key={index}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              "--star-size": `${s.size}px`,
              "--tail-length": `${s.trail}px`,
              "--tail-rotation": `${s.angle}deg`,
              "--travel-x": `${s.travelX}px`,
              "--travel-y": `${s.travelY}px`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-16 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <motion.div
          className="order-2 text-center lg:order-1 lg:text-left"
          initial="hidden"
          animate={heroReady ? "visible" : "hidden"}
          variants={heroContainer}
        >
          <motion.h1
            variants={heroItem}
            className="font-display mt-6 text-4xl font-semibold text-white sm:text-5xl"
          >
            Hi, I am <span className="text-gradient-aurora">Rinchen</span>
          </motion.h1>
          <motion.div
            variants={heroItem}
            className="mt-4 text-2xl font-semibold text-[#bba4ff] sm:text-3xl"
          >
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                "Fullstack Developer",
                "App Developer",
                "UI/UX Designer",
                "Coder",
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </motion.div>

          <motion.p
            variants={heroItem}
            className="mt-6 text-base text-gray-300 sm:text-lg"
          >
            I am a computer science student at Gyelpozhing College of Information Technology, crafting responsive interfaces, reliable APIs, and experiences that feel effortless. From prototyping to deployment, I enjoy translating ideas into digital products people want to use.
          </motion.p>

          <motion.ul
            variants={heroItem}
            className="mt-8 space-y-3 text-left text-sm text-gray-400"
          >
            {focusAreas.map((area, index) => (
              <li key={area} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-[#8245ec]/20 text-xs text-[#d8c7ff]">
                  •
                </span>
                <span>{area}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={heroItem}
            className="mt-10 grid gap-4 sm:grid-cols-3"
          >
            {highlightCards.map((item) => (
              <div
                key={item.title}
                className="aurora-card rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-left transition duration-300 hover:border-[#8245ec]/50 hover:bg-[#8245ec]/10 hover:shadow-[0_20px_50px_-35px_rgba(130,69,236,0.8)]"
              >
                <p className="font-mono text-sm uppercase tracking-[0.3em] text-gray-500">
                  {item.title}
                </p>
                <p className="mt-3 text-sm text-gray-200">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={heroItem}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-start"
          >
            <motion.a
              href="https://drive.google.com/file/d/1YMjVemHDRyecYm1bFSWwaMuvQQzvRukB/view"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="btn-primary"
            >
              Download CV
              <span aria-hidden>↓</span>
            </motion.a>
            <motion.button
              type="button"
              onClick={handleContactScroll}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="btn-secondary"
            >
              Let’s Talk
              <span aria-hidden>→</span>
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
          initial="hidden"
          animate={heroReady ? "visible" : "hidden"}
          variants={heroImage}
        >
          <div className="relative flex flex-col items-center">
            <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#8245ec]/25 blur-3xl" />
            <RobotModel />
            <p className="font-mono -mt-4 text-sm font-medium uppercase tracking-[0.28em] text-[#d8c7ff]">
              Fullstack Developer
            </p>
          </div>
        </motion.div>

        <div className="order-3 mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f111a]/90 via-[#171226]/90 to-[#120e1f]/90 shadow-[0_28px_70px_-35px_rgba(53,195,255,0.55)] lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#8f9bff]">
                Featured
              </p>
              <h3 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">
                Video Resume
              </h3>
            </div>
            <span className="font-mono rounded-full border border-[#35c3ff]/40 bg-[#35c3ff]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#8be4ff]">
              Coming Soon
            </span>
          </div>

          <div className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6">
            <div className="mx-auto w-full max-w-3xl">
              <div className="aspect-video rounded-2xl border border-dashed border-[#35c3ff]/40 bg-[#35c3ff]/5 px-4 py-8 text-center sm:px-6 sm:py-12">
                <p className="font-mono text-sm uppercase tracking-[0.22em] text-[#8be4ff]">
                  Video Resume
                </p>
                <h4 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
                  Coming Soon
                </h4>
                <p className="mx-auto mt-4 max-w-xl text-sm text-[#d8ecff] sm:text-base">
                  I am currently preparing a polished video resume. Please check
                  back soon.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-4 mx-auto w-full max-w-5xl lg:col-span-2">
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#8f9bff]">
              Case Studies
            </p>
            <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Three visual explorations
            </h3>
            <p className="mx-auto max-w-3xl text-sm leading-7 text-gray-400 lg:mx-0">
              A small selection of product ideas and interface studies where I
              explored layout, hierarchy, and interaction design.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {caseStudies.map((caseStudy) => (
              <article
                key={caseStudy.title}
                className="aurora-card group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg transition duration-500 hover:-translate-y-1 hover:border-[#8245ec]/60 hover:shadow-[0_28px_60px_-32px_rgba(130,69,236,0.75)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    loading="lazy"
                    decoding="async"
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#8f9bff]">
                    Case Study
                  </p>
                  <h4 className="font-display mt-3 text-2xl font-semibold text-white">
                    {caseStudy.title}
                  </h4>
                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {caseStudy.description}
                  </p>

                  <a
                    href={caseStudy.figmaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono mt-6 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:border-[#8245ec]/60 hover:bg-[#8245ec]/15"
                  >
                    View Figma
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

About.propTypes = {
  heroReady: PropTypes.bool,
};

export default About;