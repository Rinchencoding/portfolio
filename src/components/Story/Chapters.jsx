import { useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import emailjs from "@emailjs/browser";
import Chapter from "./Chapter";
import { ArrowUpRight, Bezel, Eyebrow, PillLink, Reveal } from "./ui";
import { certificates, education, experiences, projects, SkillsInfo } from "../../constants";
import profile from "../../assets/profile2.jpg";

const gold = (text) => <em className="font-serif italic text-[#d9a65a]">{text}</em>;
const muted = "text-[15px] leading-relaxed text-[#9d978b]";
const hairline = "border-t border-white/[0.08]";

const CASE_STUDIES = {
  DrukCraft: "https://www.figma.com/design/vybZPivXbRnkTz4EGv1L21/DrukCraft?node-id=0-1&p=f&t=yRpsD4d3Gm7gxyq3-0",
  "Yolo Bhutan": "https://www.figma.com/design/kuaiJYKhfCagT1802YSu6P/Yolo?node-id=0-1&p=f&t=8TM3Q2E4ygGzNdP8-0",
  "Gyalsung Academy Web Application":
    "https://www.figma.com/design/kNpUIxE69WTrFwEDiuNFRS/NHDCL-FMS-Phase-ll?node-id=30-4766&p=f&t=tZFnV4lb5EvD0LdX-0",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Rinchencoding" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rinchen-dawa/" },
  { label: "X", href: "https://x.com/RinchenDawa18" },
];

// Opening title. It stays pinned while you scroll and zooms out into the
// distance, as the camera starts its descent into the valley.
export function Prologue() {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45], [1, 0.42]);
  const opacity = useTransform(scrollYProgress, [0.12, 0.45], [1, 0]);
  const filter = useTransform(scrollYProgress, [0.15, 0.45], ["blur(0px)", "blur(14px)"]);
  const y = useTransform(scrollYProgress, [0, 0.45], ["0vh", "-14vh"]);
  const restOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const restY = useTransform(scrollYProgress, [0, 0.18], ["0px", "40px"]);

  return (
    <section id="top" ref={ref} data-journey-stop className="relative h-[200dvh]">
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-end overflow-hidden px-5 pb-28 md:px-[7vw] md:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(6,8,13,0.85)_0%,rgba(6,8,13,0)_60%)]" />
        <motion.div style={{ scale, opacity, filter, y }} className="relative origin-[50%_60%] will-change-transform">
          <Reveal>
            <Eyebrow>Portfolio · Thimphu, Bhutan</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif mt-8 text-[22vw] leading-[0.85] tracking-[-0.02em] text-[#ece6da] md:text-[11rem]">
              Rinchen {gold("Dawa")}
            </h1>
          </Reveal>
        </motion.div>
        <motion.div
          style={{ opacity: restOpacity, y: restY }}
          className="relative mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
        >
          <Reveal delay={0.2} className="max-w-md">
            <p className="font-geist text-lg leading-relaxed text-[#c9c1b2]">
              Fullstack developer and UI/UX designer. This is the path so far, told as a walk through the valley I come
              from.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="flex flex-wrap gap-3">
            <PillLink href="#about">Begin the journey</PillLink>
            <PillLink href="#contact" variant="ghost">
              Get in touch
            </PillLink>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  const focus = [
    "Clear user journeys and thoughtful micro-interactions.",
    "Comfortable across databases, CI/CD tooling and modern cloud hosting.",
    "Works closely with designers, stakeholders and engineers.",
  ];
  return (
    <Chapter
      id="about"
      number="01"
      label="Where it begins"
      side="left"
      title={<>Interfaces that feel {gold("effortless,")} APIs that hold.</>}
    >
      <Reveal className="flex items-center gap-5">
        <Bezel className="h-20 w-20 shrink-0 rounded-[1.4rem]" innerClassName="rounded-[calc(1.4rem-0.375rem)]">
          <img src={profile} alt="Rinchen Dawa" className="h-full w-full object-cover grayscale-[30%]" />
        </Bezel>
        <div>
          <p className="font-serif text-2xl text-[#ece6da]">Rinchen Dawa</p>
          <p className="font-geistmono mt-1 text-[11px] uppercase tracking-[0.2em] text-[#8f897d]">
            Computer Science · GCIT
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <p className={`font-geist mt-8 ${muted}`}>
          I am a computer science student at Gyalpozhing College of Information Technology, crafting responsive
          interfaces, reliable APIs and experiences that feel effortless. From prototype to deployment, I enjoy turning
          ideas into products people want to use.
        </p>
      </Reveal>
      <ul className="mt-10">
        {focus.map((item, i) => (
          <Reveal as="li" key={item} delay={0.15 + i * 0.06} className={`font-geist flex gap-6 py-4 ${hairline}`}>
            <span className="font-geistmono pt-0.5 text-[11px] text-[#d9a65a]">0{i + 1}</span>
            <span className="text-[15px] text-[#d6cfc2]">{item}</span>
          </Reveal>
        ))}
      </ul>
    </Chapter>
  );
}

export function Roots() {
  return (
    <Chapter id="education" number="02" label="Roots" side="right" title={<>Where I {gold("learned")} to build.</>}>
      <ol>
        {education.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 0.08} className={`font-geist py-7 ${hairline}`}>
            <div className="flex items-baseline justify-between gap-6">
              <span className="font-geistmono text-[11px] uppercase tracking-[0.2em] text-[#d9a65a]">{e.date}</span>
              <span className="font-geistmono text-[11px] uppercase tracking-[0.2em] text-[#8f897d]">{e.grade}</span>
            </div>
            <h3 className="font-serif mt-3 text-3xl leading-tight text-[#ece6da]">{e.degree}</h3>
            <p className="mt-1 text-sm text-[#c9c1b2]">{e.school}</p>
            <p className={`mt-3 ${muted}`}>{e.desc}</p>
          </Reveal>
        ))}
      </ol>
    </Chapter>
  );
}

export function Craft() {
  return (
    <Chapter
      id="skills"
      number="03"
      label="The craft"
      side="left"
      title={<>Tools I practise with, {gold("every day.")}</>}
    >
      <Reveal>
        <p className={`font-geist ${muted}`}>
          In Bhutan an archer practises until every arrow lands. I treat my tools the same way.
        </p>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-10">
        {SkillsInfo.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.07} className={`pt-5 ${hairline}`}>
            <p className="font-geistmono text-[11px] uppercase tracking-[0.22em] text-[#d9a65a]">{group.title}</p>
            <ul className="font-geist mt-4 space-y-1.5 text-[15px] text-[#d6cfc2]">
              {group.skills.map((s) => (
                <li key={s.name}>{s.name}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Chapter>
  );
}

export function Milestones() {
  return (
    <Chapter
      id="certificate"
      number="04"
      label="Milestones"
      side="right"
      title={<>Small flags, {gold("carried by the wind.")}</>}
    >
      <Reveal>
        <p className={`font-geist ${muted}`}>One prayer flag on the ridge for each certificate along the way.</p>
      </Reveal>
      <ul className="mt-8">
        {certificates.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.04}>
            <a
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-geist group flex items-center justify-between gap-6 py-4 transition-colors duration-500 hover:text-white ${hairline}`}
            >
              <span>
                <span className="block text-[15px] text-[#ece6da]">{c.title.replace(/ certificate$/i, "")}</span>
                <span className="font-geistmono mt-1 block text-[11px] uppercase tracking-[0.18em] text-[#8f897d]">
                  {c.issuer} · {c.date}
                </span>
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#c9c1b2] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:border-[#d9a65a]/60 group-hover:text-[#d9a65a]">
                <ArrowUpRight />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Chapter>
  );
}

export function Building() {
  return (
    <Chapter
      id="experience"
      number="05"
      label="Building"
      side="left"
      title={<>Where the {gold("work")} happened.</>}
    >
      <ol>
        {experiences.map((x, i) => (
          <Reveal as="li" key={x.id} delay={i * 0.08} className={`font-geist py-8 ${hairline}`}>
            <div className="flex items-center gap-4">
              <img src={x.img} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-white/10" />
              <span className="font-geistmono text-[11px] uppercase tracking-[0.2em] text-[#d9a65a]">{x.date}</span>
            </div>
            <h3 className="font-serif mt-4 text-3xl leading-tight text-[#ece6da]">{x.role}</h3>
            <p className="mt-1 text-sm text-[#c9c1b2]">{x.company}</p>
            <p className={`mt-4 ${muted}`}>{x.desc}</p>
            <p className="font-geistmono mt-5 text-[11px] uppercase leading-6 tracking-[0.14em] text-[#8f897d]">
              {x.skills.join("  ·  ")}
            </p>
          </Reveal>
        ))}
      </ol>
    </Chapter>
  );
}

// Words from Rinchen's own case-study notes, plus what kind of product it is.
const PROJECT_NOTES = {
  DrukCraft: {
    kind: "E-commerce",
    note: "A case study focused on clean product discovery, quick browsing and a smooth checkout flow.",
  },
  "Yolo Bhutan": {
    kind: "Marketplace",
    note: "A full-stack marketplace designed to connect local sellers with a more modern shopping experience.",
  },
  "Gyalsung Academy Web Application": {
    kind: "Management app",
    note: "A management interface built around clarity, structure and simple navigation for everyday use.",
  },
};

const hostOf = (url) => {
  try {
    const u = new URL(url);
    return u.hostname + u.pathname.replace(/\.git$/, "").replace(/\/$/, "");
  } catch {
    return url;
  }
};

function ProjectSlide({ project, index, total }) {
  const meta = PROJECT_NOTES[project.title] || {};
  const links = [
    project.webapp && { label: "Visit live", href: project.webapp },
    project.github && { label: "View code", href: project.github },
    CASE_STUDIES[project.title] && { label: "Case study", href: CASE_STUDIES[project.title] },
  ].filter(Boolean);
  const title = project.title.replace(" Web Application", "");

  return (
    <article className="grid shrink-0 gap-8 md:w-[min(1180px,80vw)] md:grid-cols-[1.3fr_1fr] md:items-center md:gap-14">
      <Bezel className="group">
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
          <span className="flex gap-1.5">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/15" />
            ))}
          </span>
          <span className="font-geistmono mx-auto max-w-[70%] truncate rounded-full bg-white/[0.05] px-4 py-1 text-[11px] text-[#8f897d]">
            {hostOf(links[0]?.href || "")}
          </span>
        </div>
        <div className="aspect-[16/10] overflow-hidden bg-black/40">
          <img
            src={project.image}
            alt={`${title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
          />
        </div>
      </Bezel>

      <div className="font-geist">
        <div className="flex items-center gap-4">
          <span className="font-geistmono text-xs text-[#d9a65a]">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="h-px w-10 bg-white/20" />
          {meta.kind && <Eyebrow>{meta.kind}</Eyebrow>}
        </div>
        <h3 className="font-serif mt-6 text-5xl leading-[0.95] tracking-[-0.01em] text-[#ece6da] md:text-7xl">{title}</h3>
        <p className="mt-6 text-base leading-relaxed text-[#c9c1b2]">{project.description}</p>
        {meta.note && <p className={`mt-3 ${muted}`}>{meta.note}</p>}
        <dl className={`mt-8 grid grid-cols-[5.5rem_1fr] gap-y-3 pt-6 text-sm ${hairline}`}>
          <dt className="font-geistmono pt-0.5 text-[11px] uppercase tracking-[0.2em] text-[#8f897d]">Stack</dt>
          <dd className="text-[#d6cfc2]">{project.tags.join(", ")}</dd>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <PillLink key={l.label} href={l.href} external variant={i === 0 ? "solid" : "ghost"}>
              {l.label}
            </PillLink>
          ))}
        </div>
      </div>
    </article>
  );
}

ProjectSlide.propTypes = {
  project: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};

// Pinned horizontal gallery: the section holds still while vertical
// scrolling slides the projects across. Plain vertical stack on phones.
export function SelectedWork() {
  const section = useRef();
  const track = useRef();
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);

  useLayoutEffect(() => {
    const measure = () =>
      setDistance(window.innerWidth < 768 ? 0 : Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.1, 0.9], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const t = Math.min(1, Math.max(0, (v - 0.1) / 0.8));
    setCurrent(Math.min(projects.length, Math.round(t * (projects.length - 1)) + 1));
  });

  return (
    <section id="work" ref={section} data-journey-stop className="relative md:h-[340vh]">
      <div className="relative flex flex-col justify-center overflow-hidden py-28 md:sticky md:top-0 md:h-[100dvh] md:py-0">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(6,8,13,0.95)_0%,rgba(6,8,13,0.8)_50%,rgba(6,8,13,0.45)_100%)]" />
        <div className="relative flex items-end justify-between gap-8 px-5 md:px-[7vw]">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="font-geistmono text-xs text-[#d9a65a]">06</span>
              <span className="h-px w-10 bg-white/20" />
              <Eyebrow>Selected work</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[2.75rem] leading-[0.98] tracking-[-0.01em] text-[#ece6da] md:text-6xl">
                Things I&apos;ve {gold("made.")}
              </h2>
            </Reveal>
          </div>
          <div className="hidden w-56 md:block">
            <p className="font-geistmono text-right text-xs text-[#c9c1b2]">
              <span className="text-[#d9a65a]">{String(current).padStart(2, "0")}</span> /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
            <div className="mt-3 h-px w-full bg-white/10">
              <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-[#d9a65a]" />
            </div>
          </div>
        </div>
        <motion.div
          ref={track}
          style={{ x }}
          className="relative mt-12 flex flex-col gap-20 px-5 md:mt-14 md:w-max md:flex-row md:gap-[8vw] md:px-[7vw]"
        >
          {projects.map((p, i) => (
            <ProjectSlide key={p.id} project={p} index={i} total={projects.length} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const inputClass =
  "font-geist w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-[#ece6da] placeholder:text-[#6f6a60] outline-none transition-colors duration-500 focus:border-[#d9a65a]/60";

export function Sunrise() {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const send = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs.sendForm("service_61jn8dr", "template_gwls62t", form.current, "8JTLQH4thPcMr1nYn").then(
      () => {
        setStatus("sent");
        form.current.reset();
      },
      () => setStatus("error")
    );
  };

  return (
    <Chapter
      id="contact"
      number="07"
      label="Sunrise"
      side="left"
      title={<>Let&apos;s build what {gold("comes next.")}</>}
    >
      <Reveal>
        <p className={`font-geist ${muted}`}>
          The path keeps going. If you have a project, a role or an idea, I would love to hear about it.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mt-8">
        <Bezel>
          <form ref={form} onSubmit={send} className="grid gap-3 p-5" method="post">
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={inputClass} type="text" name="user_name" placeholder="Your name" required />
              <input className={inputClass} type="email" name="user_email" placeholder="you@example.com" required />
            </div>
            <input className={inputClass} type="text" name="subject" placeholder="Subject" required />
            <textarea className={`${inputClass} min-h-[120px] resize-none`} name="message" placeholder="Message" required />
            <div className="mt-2 flex items-center justify-between gap-4">
              <span className="font-geist text-sm text-[#9d978b]" role="status">
                {status === "sending" && "Sending…"}
                {status === "sent" && "Thank you. I will reply soon."}
                {status === "error" && "That did not go through. Please try again."}
              </span>
              <PillLink type="submit">Send message</PillLink>
            </div>
          </form>
        </Bezel>
      </Reveal>
      <Reveal delay={0.2} className="font-geist mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#ece6da] transition-colors duration-500 hover:text-[#d9a65a]"
          >
            {s.label}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ))}
      </Reveal>
      <p className="font-geistmono mt-16 text-[10px] uppercase tracking-[0.2em] text-[#6f6a60]">
        © {new Date().getFullYear()} Rinchen Dawa · Made in Thimphu
      </p>
    </Chapter>
  );
}
