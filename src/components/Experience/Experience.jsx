import React from "react";
import { experiences } from "../../constants";
import SpotlightCard from "../SpotlightCard";
import SectionHeading from "../SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

const Experience = () => {
  return (
    <div className="relative overflow-hidden py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans">
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute left-0 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#8245ec]/25 blur-3xl" />
        <span className="absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 rounded-full bg-[#35c3ff]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          kicker="Journey"
          title="Experience"
          description="Roles that taught me how to scale teams, ship resilient features, and design human-centered interfaces end to end."
        />

        <div className="relative mt-16 pl-8 sm:pl-16">
          <span className="pointer-events-none absolute left-3 top-0 h-full w-px bg-gradient-to-b from-[#8245ec] via-white/40 to-transparent" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <SpotlightCard
                key={experience.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                clipOverflow={false}
                className="aurora-card rounded-3xl border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-lg transition duration-500 hover:border-[#8245ec]/60 hover:shadow-[0_28px_70px_-35px_rgba(130,69,236,0.7)] sm:px-10"
              >
                <span className="absolute -left-8 top-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#18162c] shadow-[0_18px_35px_-20px_rgba(130,69,236,0.9)]">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-10 rounded-full object-cover"
                  />
                </span>

                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {experience.role}
                    </h3>
                    <p className="font-mono mt-1 text-sm uppercase tracking-[0.4em] text-gray-500">
                      {experience.company}
                    </p>
                  </div>
                  <p className="font-mono text-sm font-medium text-gray-400">
                    {experience.date}
                  </p>
                </div>

                <p className="mt-6 text-gray-300">{experience.desc}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="font-mono rounded-full border border-white/10 bg-[#8245ec]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#ccaaff]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
